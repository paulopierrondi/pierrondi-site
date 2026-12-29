#!/usr/bin/env python3
"""brain-n8n — local Career Ops n8n harness for Grok and other coders.

CLI-first. Loopback only. Never prints secret values.
API is optional when N8N_API_KEY is already in the process env.

  brain-n8n status
  brain-n8n list
  brain-n8n last --id <workflow-id>
  brain-n8n import --input /path/to/workflow.json
  brain-n8n publish --id <workflow-id>
  brain-n8n unpublish --id <workflow-id>
  brain-n8n execute --id <workflow-id>
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sqlite3
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any
from urllib.parse import quote, urlparse

HOME = Path.home()
DEFAULT_N8N_HOME = HOME / ".n8n-career-ops"
DEFAULT_N8N_BIN = Path("/Users/paulopierrondi/Projects/.tools/n8n/node_modules/.bin/n8n")
DEFAULT_BASE = "http://127.0.0.1:5678"
NODE22_BIN = Path("/opt/homebrew/opt/node@22/bin")
SECRET_RE = re.compile(
    r"(?i)(api[_-]?key|token|secret|password|authorization|bearer)\s*[:=]\s*\S+"
)
ID_RE = re.compile(r"^[A-Za-z0-9._:-]{1,80}$")
WEBHOOK_TYPE = "n8n-nodes-base.webhook"
LIST_PAGE_SIZE = 250
LIST_MAX_PAGES = 20


def redact(text: str) -> str:
    return SECRET_RE.sub(r"\1=[redacted]", str(text or ""))


def die(message: str, code: int = 1) -> None:
    print(redact(message), file=sys.stderr)
    raise SystemExit(code)


def assert_loopback(url: str) -> str:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    if host not in {"127.0.0.1", "localhost", "::1"}:
        die(f"blocked: n8n base must be loopback, got host={host or 'missing'}", 2)
    if parsed.scheme not in {"http", "https"}:
        die(f"blocked: n8n scheme must be http/https, got {parsed.scheme}", 2)
    return url.rstrip("/")


def assert_workflow_id(value: str) -> str:
    if not ID_RE.match(value):
        die(f"invalid workflow id: {value!r}", 2)
    return value


def env_path() -> Path:
    return Path(os.environ.get("N8N_USER_FOLDER") or DEFAULT_N8N_HOME)


def n8n_bin() -> Path:
    configured = os.environ.get("N8N_BIN")
    if configured:
        return Path(configured)
    return DEFAULT_N8N_BIN


def n8n_base() -> str:
    return assert_loopback(os.environ.get("N8N_API_BASE_URL") or DEFAULT_BASE)


def db_path() -> Path:
    configured = os.environ.get("N8N_LOCAL_DB_PATH")
    if configured:
        return Path(configured)
    return env_path() / ".n8n" / "database.sqlite"


def load_local_api_key() -> str:
    env_key = (os.environ.get("N8N_API_KEY") or "").strip()
    if env_key:
        return env_key
    path = db_path()
    if not path.is_file():
        return ""
    try:
        con = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
        try:
            row = con.execute(
                "SELECT apiKey FROM user_api_keys WHERE apiKey IS NOT NULL AND apiKey != '' LIMIT 1"
            ).fetchone()
        finally:
            con.close()
    except sqlite3.Error:
        return ""
    return str(row[0]).strip() if row and row[0] else ""


def api_key_present() -> bool:
    return bool(load_local_api_key())


def api_request(method: str, path: str, payload: dict[str, Any] | None = None, timeout: float = 20.0) -> tuple[int, str]:
    key = load_local_api_key()
    if not key:
        return 0, "n8n_api_key_missing"
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    request = urllib.request.Request(
        f"{n8n_base()}{path}",
        data=body,
        method=method,
        headers={
            "accept": "application/json",
            "content-type": "application/json",
            "X-N8N-API-KEY": key,
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.status, response.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as exc:
        return exc.code, redact(exc.read().decode("utf-8", errors="replace"))
    except Exception as exc:  # noqa: BLE001
        return 0, redact(str(exc))


def n8n_env() -> dict[str, str]:
    env = os.environ.copy()
    home = str(env_path())
    env["N8N_USER_FOLDER"] = home
    env["N8N_HOST"] = env.get("N8N_HOST") or "127.0.0.1"
    env["N8N_LISTEN_ADDRESS"] = env.get("N8N_LISTEN_ADDRESS") or "127.0.0.1"
    env["N8N_PORT"] = env.get("N8N_PORT") or "5678"
    path_parts = [str(NODE22_BIN), str(n8n_bin().parent), env.get("PATH", "")]
    env["PATH"] = os.pathsep.join(part for part in path_parts if part)
    return env


def run_n8n(args: list[str], timeout: int = 120) -> subprocess.CompletedProcess[str]:
    binary = n8n_bin()
    if not binary.exists():
        die(f"n8n CLI not found: {binary}", 127)
    return subprocess.run(
        [str(binary), *args],
        cwd="/Users/paulopierrondi/Projects/career-ops",
        env=n8n_env(),
        text=True,
        capture_output=True,
        timeout=timeout,
        check=False,
    )


def emit_cli(result: subprocess.CompletedProcess[str]) -> int:
    if result.stdout:
        print(redact(result.stdout), end="" if result.stdout.endswith("\n") else "\n")
    if result.stderr:
        print(redact(result.stderr), file=sys.stderr, end="" if result.stderr.endswith("\n") else "\n")
    return result.returncode


def http_get(path: str, timeout: float = 5.0) -> tuple[int, str]:
    url = f"{n8n_base()}{path}"
    request = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            body = response.read().decode("utf-8", errors="replace")
            return response.status, body
    except urllib.error.HTTPError as exc:
        return exc.code, ""
    except Exception as exc:  # noqa: BLE001 — status command must stay fail-soft
        return 0, redact(str(exc))


def cmd_status(_args: argparse.Namespace) -> int:
    code, _body = http_get("/healthz")
    launch = "unknown"
    try:
        uid = os.getuid()
        probe = subprocess.run(
            ["launchctl", "print", f"gui/{uid}/com.paulo.careerops.n8n"],
            capture_output=True,
            text=True,
            timeout=8,
            check=False,
        )
        launch = "loaded" if probe.returncode == 0 else "missing"
    except OSError:
        launch = "unavailable"
    payload = {
        "ok": code == 200,
        "healthz": code,
        "base": n8n_base(),
        "user_folder": str(env_path()),
        "cli": str(n8n_bin()),
        "cli_exists": n8n_bin().exists(),
        "db": str(db_path()),
        "db_readable": db_path().is_file() and os.access(db_path(), os.R_OK),
        "api_key_present": api_key_present(),
        "launchagent": launch,
        "transport": "api" if api_key_present() else "cli",
    }
    print(json.dumps(payload, ensure_ascii=True))
    return 0 if payload["ok"] and payload["cli_exists"] else 1


def cmd_list(_args: argparse.Namespace) -> int:
    return emit_cli(run_n8n(["list:workflow"]))


def workflow_put_body(raw: dict[str, Any]) -> dict[str, Any]:
    body = {
        "name": raw.get("name") or raw.get("id") or "unnamed",
        "nodes": raw.get("nodes") or [],
        "connections": raw.get("connections") or {},
        "settings": raw.get("settings") or {"executionOrder": "v1"},
    }
    if raw.get("staticData") is not None:
        body["staticData"] = raw["staticData"]
    return body


def webhook_paths(workflow: dict[str, Any]) -> set[str]:
    paths = {
        str((node.get("parameters") or {}).get("path") or "")
        for node in workflow.get("nodes") or []
        if node.get("type") == WEBHOOK_TYPE
    }
    return paths - {""}


def find_by_file_id(workflows: list[dict[str, Any]], file_id: str) -> str | None:
    """The public API assigns its own id on create, so the repo id lives on as the webhook path."""
    for workflow in workflows:
        if workflow.get("id") == file_id or file_id in webhook_paths(workflow):
            return str(workflow.get("id"))
    return None


def list_api_workflows() -> list[dict[str, Any]]:
    workflows: list[dict[str, Any]] = []
    cursor = ""
    for _ in range(LIST_MAX_PAGES):
        query = f"?limit={LIST_PAGE_SIZE}" + (f"&cursor={quote(cursor)}" if cursor else "")
        code, body = api_request("GET", f"/api/v1/workflows{query}")
        if code != 200:
            die(f"list failed status={code} detail={redact(body)[:400]}", 1)
        page = json.loads(body)
        workflows.extend(page.get("data") or [])
        cursor = page.get("nextCursor") or ""
        if not cursor:
            return workflows
    die(f"list stopped after {LIST_MAX_PAGES} pages; refusing to guess the workflow id", 1)
    return workflows


def resolve_workflow_id(file_id: str) -> str:
    """Map the id written in the repo file to the id n8n holds. Unresolvable ids pass through."""
    assert_workflow_id(file_id)
    code, _body = api_request("GET", f"/api/v1/workflows/{file_id}")
    if code != 404:
        return file_id
    return find_by_file_id(list_api_workflows(), file_id) or file_id


def cmd_import(args: argparse.Namespace) -> int:
    source = Path(args.input).expanduser().resolve()
    if not source.is_file():
        die(f"workflow file not found: {source}", 2)
    raw = json.loads(source.read_text(encoding="utf-8"))
    file_id = assert_workflow_id(str(raw.get("id") or ""))
    target = resolve_workflow_id(file_id)
    action = "update"
    code, body = api_request("PUT", f"/api/v1/workflows/{target}", workflow_put_body(raw))
    if code == 404:
        # Create without an id: the API rejects one (request/body/id is read-only).
        action = "create"
        code, body = api_request("POST", "/api/v1/workflows", workflow_put_body(raw))
    if code in {200, 201}:
        saved = json.loads(body) if body else {}
        print(json.dumps({
            "ok": True,
            "transport": "api",
            "action": action,
            "id": file_id,
            "n8n_id": saved.get("id"),
            "active": saved.get("active"),
            "status": code,
        }))
        return 0
    die(f"import failed status={code} detail={redact(body)[:400]}", 1)
    return 1


def cmd_publish(args: argparse.Namespace) -> int:
    workflow_id = resolve_workflow_id(args.id)
    code, body = api_request("POST", f"/api/v1/workflows/{workflow_id}/activate")
    if code in {200, 201}:
        print(json.dumps({"ok": True, "transport": "api", "action": "publish", "id": workflow_id, "status": code}))
        return 0
    die(f"publish failed status={code} detail={redact(body)[:400]}", 1)
    return 1


def cmd_unpublish(args: argparse.Namespace) -> int:
    workflow_id = resolve_workflow_id(args.id)
    code, body = api_request("POST", f"/api/v1/workflows/{workflow_id}/deactivate")
    if code in {200, 201}:
        print(json.dumps({"ok": True, "transport": "api", "action": "unpublish", "id": workflow_id, "status": code}))
        return 0
    die(f"unpublish failed status={code} detail={redact(body)[:400]}", 1)
    return 1


def extract_execute_command(workflow_id: str, source: Path | None = None) -> str | None:
    payload: dict[str, Any] | None = None
    if source and source.is_file():
        payload = json.loads(source.read_text(encoding="utf-8"))
    else:
        path = db_path()
        if path.is_file():
            con = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
            try:
                row = con.execute(
                    "SELECT nodes FROM workflow_entity WHERE id = ?",
                    (workflow_id,),
                ).fetchone()
            finally:
                con.close()
            if row and row[0]:
                payload = {"nodes": json.loads(row[0])}
    if not payload:
        return None
    for node in payload.get("nodes") or []:
        if node.get("type") == "n8n-nodes-base.executeCommand":
            command = (node.get("parameters") or {}).get("command")
            if command:
                return str(command)
    return None


def post_webhook(path: str, timeout: float = 8.0) -> tuple[int, str]:
    url = f"{n8n_base()}/webhook/{path.lstrip('/')}"
    request = urllib.request.Request(url, method="POST", data=b"{}", headers={"content-type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.status, response.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as exc:
        return exc.code, ""
    except Exception as exc:  # noqa: BLE001
        return 0, redact(str(exc))


def cmd_execute(args: argparse.Namespace) -> int:
    workflow_id = assert_workflow_id(args.id)
    timeout = max(30, int(args.timeout))
    source = Path(args.input).expanduser().resolve() if args.input else None

    webhook_code, webhook_body = post_webhook(workflow_id)
    if webhook_code in {200, 201, 202}:
        print(json.dumps({"ok": True, "transport": "webhook", "status": webhook_code, "body": redact(webhook_body)[:2000]}))
        return 0

    command = extract_execute_command(resolve_workflow_id(workflow_id), source)
    if command:
        print(json.dumps({"ok": True, "transport": "executeCommand-fallback", "workflow_id": workflow_id}))
        result = subprocess.run(
            ["bash", "-lc", command],
            cwd="/Users/paulopierrondi/Projects/pierrondi-site",
            env=n8n_env(),
            text=True,
            timeout=timeout,
            check=False,
        )
        if result.stdout:
            print(redact(result.stdout), end="" if result.stdout.endswith("\n") else "\n")
        if result.stderr:
            print(redact(result.stderr), file=sys.stderr, end="" if result.stderr.endswith("\n") else "\n")
        return result.returncode

    result = run_n8n(["execute", f"--id={workflow_id}", "--rawOutput"], timeout=timeout)
    if result.returncode != 0 and "port 5679 is already in use" in f"{result.stdout}\n{result.stderr}":
        die(
            "n8n server is already running and N8N_API_KEY is absent; "
            "cannot use CLI execute. Add a webhook or set N8N_API_KEY via brain-env-run.",
            1,
        )
    return emit_cli(result)


def cmd_last(args: argparse.Namespace) -> int:
    workflow_id = resolve_workflow_id(args.id)
    path = db_path()
    if not path.is_file():
        die(f"n8n db not readable: {path}", 1)
    try:
        con = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
    except sqlite3.Error as exc:
        die(f"n8n db open failed: {exc}", 1)
    try:
        row = con.execute(
            """
            SELECT id, workflowId, status, mode, startedAt, stoppedAt
            FROM execution_entity
            WHERE workflowId = ?
            ORDER BY id DESC
            LIMIT 1
            """,
            (workflow_id,),
        ).fetchone()
    except sqlite3.Error as exc:
        die(f"n8n db query failed: {exc}", 1)
    finally:
        con.close()
    if not row:
        print(json.dumps({"ok": True, "workflow_id": workflow_id, "execution": None}))
        return 0
    execution = {
        "id": row[0],
        "workflow_id": row[1],
        "status": row[2],
        "mode": row[3],
        "started_at": row[4],
        "stopped_at": row[5],
    }
    print(json.dumps({"ok": True, "workflow_id": workflow_id, "execution": execution}, default=str))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="brain-n8n", description="Local Career Ops n8n harness")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("status").set_defaults(func=cmd_status)
    sub.add_parser("list").set_defaults(func=cmd_list)
    import_p = sub.add_parser("import")
    import_p.add_argument("--input", required=True)
    import_p.set_defaults(func=cmd_import)
    for name, handler in (("publish", cmd_publish), ("unpublish", cmd_unpublish), ("last", cmd_last)):
        item = sub.add_parser(name)
        item.add_argument("--id", required=True)
        item.set_defaults(func=handler)
    execute = sub.add_parser("execute")
    execute.add_argument("--id", required=True)
    execute.add_argument("--input", help="optional workflow JSON used to recover executeCommand")
    execute.add_argument("--timeout", type=int, default=420)
    execute.set_defaults(func=cmd_execute)
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        result: Any = args.func(args)
        return int(result)
    except subprocess.TimeoutExpired:
        die("n8n CLI timed out", 124)
    except KeyboardInterrupt:
        return 130


if __name__ == "__main__":
    raise SystemExit(main())
