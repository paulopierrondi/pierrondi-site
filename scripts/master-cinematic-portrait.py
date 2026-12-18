#!/usr/bin/env python3
"""
Deterministic 4:5 Chiaroscuro Studio Portrait Master Pipeline (AGE-5594).

Reads public/assets/paulo-pierrondi-executive-enhanced.jpg (white backdrop),
extracts an exterior-connected sub-pixel alpha matte without touching interior
highlights (eyes, teeth, buttons, forehead), performs edge color decontamination
to eliminate 100% of the white cutout fringe, and composites onto a 960x1200 (4:5)
obsidian-and-copper (#070605 / #f0a66b) anamorphic studio canvas.
"""

from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
SRC_PATH = ROOT / "public" / "assets" / "paulo-pierrondi-executive-enhanced.jpg"
GRAPH_PATH = ROOT / "public" / "fso" / "context-graph.jpg"
OUT_WEBP = ROOT / "public" / "assets" / "paulo-pierrondi-cinematic-fsi.webp"
OUT_JPG = ROOT / "public" / "assets" / "paulo-pierrondi-cinematic-fsi.jpg"

OUT_W = 960
OUT_H = 1200


def extract_exterior_matte(rgb: np.ndarray) -> np.ndarray:
    """Flood-fill neutral white backdrop from outer border and compute sub-pixel alpha."""
    h, w, _ = rgb.shape
    r = rgb[:, :, 0].astype(np.float32)
    g = rgb[:, :, 1].astype(np.float32)
    b = rgb[:, :, 2].astype(np.float32)

    lum_min = np.minimum(np.minimum(r, g), b)
    lum_max = np.maximum(np.maximum(r, g), b)
    chroma = lum_max - lum_min

    bg_candidate = (lum_min >= 232.0) & (chroma <= 22.0)

    exterior = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        if bg_candidate[0, x]:
            exterior[0, x] = True
            q.append((0, x))
    for y in range(1, h - 12):
        if bg_candidate[y, 0] and not exterior[y, 0]:
            exterior[y, 0] = True
            q.append((y, 0))
        if bg_candidate[y, w - 1] and not exterior[y, w - 1]:
            exterior[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not exterior[ny, nx] and bg_candidate[ny, nx]:
                exterior[ny, nx] = True
                q.append((ny, nx))

    ext_img = Image.fromarray((exterior.astype(np.uint8) * 255))
    band_dilated = np.array(ext_img.filter(ImageFilter.MaxFilter(7)), dtype=np.float32) > 127.0
    transition_band = band_dilated & (~exterior)

    alpha = np.ones((h, w), dtype=np.float32)
    alpha[exterior] = 0.0

    dist_from_white = np.sqrt(
        (255.0 - r) ** 2 + (255.0 - g) ** 2 + (255.0 - b) ** 2
    )
    band_alpha = np.clip((dist_from_white - 15.0) / 74.0, 0.0, 1.0)
    alpha[transition_band] = np.minimum(alpha[transition_band], band_alpha[transition_band])

    alpha_pil = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8))
    choked = alpha_pil.filter(ImageFilter.MinFilter(3))
    blended_choke = 0.58 * np.array(choked, dtype=np.float32) + 0.42 * np.array(alpha_pil, dtype=np.float32)
    feathered = Image.fromarray(np.clip(blended_choke, 0, 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(radius=1.1)
    )
    final_alpha = np.array(feathered, dtype=np.float32) / 255.0
    core_eroded = np.array(alpha_pil.filter(ImageFilter.MinFilter(7)), dtype=np.float32) / 255.0
    final_alpha = np.where(core_eroded > 0.98, 1.0, final_alpha)
    return np.clip(final_alpha, 0.0, 1.0)


def decontaminate_edges(rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """Remove white backdrop spill from semi-transparent boundary pixels."""
    fg = rgb.astype(np.float32).copy()

    interior_mask = (alpha > 0.94).astype(np.float32)[:, :, None]
    weighted = fg * interior_mask
    w_img = [
        np.array(
            Image.fromarray(np.clip(weighted[:, :, c], 0, 255).astype(np.uint8)).filter(
                ImageFilter.GaussianBlur(radius=4.2)
            ),
            dtype=np.float32,
        )
        for c in range(3)
    ]
    m_blur = np.array(
        Image.fromarray(np.clip(interior_mask[:, :, 0] * 255.0, 0, 255).astype(np.uint8)).filter(
            ImageFilter.GaussianBlur(radius=4.2)
        ),
        dtype=np.float32,
    ) / 255.0
    inward_ref = np.stack(w_img, axis=-1) / np.maximum(m_blur[:, :, None], 1e-3)
    inward_ref = np.clip(inward_ref, 0.0, 255.0)

    edge_zone = (alpha > 0.005) & (alpha < 0.97)
    a_exp = np.maximum(alpha[:, :, None], 0.28)
    unpremult = np.clip((fg - (1.0 - a_exp) * 255.0) / a_exp, 0.0, 255.0)

    ref_mix = np.clip(1.0 - alpha, 0.0, 1.0)[:, :, None] ** 0.72
    cleaned = unpremult * (1.0 - ref_mix) + inward_ref * ref_mix
    fg[edge_zone] = cleaned[edge_zone]
    return np.clip(fg, 0.0, 255.0)


def build_studio_backdrop() -> np.ndarray:
    """Create 960x1200 anamorphic obsidian-copper studio canvas with FSI constellation."""
    yy, xx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)
    nx = xx / OUT_W
    ny = yy / OUT_H

    bg = np.zeros((OUT_H, OUT_W, 3), dtype=np.float32)
    bg[:, :, 0] = 7.0
    bg[:, :, 1] = 6.0
    bg[:, :, 2] = 5.0

    # 1. Diagonal anamorphic copper key-light beam from upper-left across studio wall
    beam_axis = (nx * 0.74 + ny * 0.67) - 0.34
    beam_cross = (-nx * 0.67 + ny * 0.74) + 0.12
    anamorphic_beam = np.exp(-(beam_axis ** 2) / 0.065) * np.exp(-(beam_cross ** 2) / 0.32)
    bg[:, :, 0] += anamorphic_beam * 54.0
    bg[:, :, 1] += anamorphic_beam * 31.0
    bg[:, :, 2] += anamorphic_beam * 15.0

    # 2. Warm halo directly behind head/shoulders to separate silhouette cleanly from obsidian
    d_halo = ((nx - 0.48) / 0.42) ** 2 + ((ny - 0.38) / 0.34) ** 2
    halo = np.exp(-d_halo * 1.65)
    bg[:, :, 0] += halo * 28.0
    bg[:, :, 1] += halo * 17.0
    bg[:, :, 2] += halo * 10.0

    # 3. Subtle counter-rim emerald FSI signal glow (right contour)
    d_rim = ((nx - 0.84) / 0.30) ** 2 + ((ny - 0.46) / 0.34) ** 2
    glow_emerald = np.exp(-d_rim * 1.9)
    bg[:, :, 0] += glow_emerald * 7.0
    bg[:, :, 1] += glow_emerald * 25.0
    bg[:, :, 2] += glow_emerald * 18.0

    # 4. Crisp 61K FSDM context-graph constellation behind upper silhouette
    if GRAPH_PATH.exists():
        graph_img = Image.open(GRAPH_PATH).convert("RGB").resize((OUT_W, OUT_W), Image.Resampling.LANCZOS)
        g_canvas = np.zeros((OUT_H, OUT_W, 3), dtype=np.float32)
        g_canvas[20 : 20 + OUT_W, :, :] = np.array(graph_img, dtype=np.float32)
        g_lum = (0.299 * g_canvas[:, :, 0] + 0.587 * g_canvas[:, :, 1] + 0.114 * g_canvas[:, :, 2]) / 255.0
        # Preserve crisp high-luminance nodes & edges without muddy midtones
        g_edges = np.clip((g_lum - 0.17) * 1.85, 0.0, 1.0) ** 1.25
        radial_mask = np.exp(-(((nx - 0.52) / 0.50) ** 2 + ((ny - 0.33) / 0.36) ** 2) * 1.25)
        bg[:, :, 0] += g_edges * radial_mask * 58.0
        bg[:, :, 1] += g_edges * radial_mask * 39.0
        bg[:, :, 2] += g_edges * radial_mask * 23.0

    # 5. Horizontal subtle anamorphic flare line behind neck/shoulders (y ~ 44%)
    flare_line = np.exp(-(((ny - 0.44) / 0.014) ** 2)) * np.exp(-(((nx - 0.5) / 0.46) ** 2))
    bg[:, :, 0] += flare_line * 26.0
    bg[:, :, 1] += flare_line * 16.0
    bg[:, :, 2] += flare_line * 9.0

    return np.clip(bg, 0.0, 255.0)


def main() -> None:
    src_pil = Image.open(SRC_PATH).convert("RGB")
    src_rgb = np.array(src_pil, dtype=np.uint8)

    alpha = extract_exterior_matte(src_rgb)
    fg_clean = decontaminate_edges(src_rgb, alpha)

    # Scale to 1000x1000 (center-cropped horizontally to 960) so eyes sit right at y ~ 36% (rule of thirds!)
    scale_px = 1000
    x_crop = (scale_px - OUT_W) // 2
    fg_pil = Image.fromarray(fg_clean.astype(np.uint8)).resize(
        (scale_px, scale_px), Image.Resampling.LANCZOS
    )
    a_pil = Image.fromarray(np.clip(alpha * 255.0, 0, 255).astype(np.uint8)).resize(
        (scale_px, scale_px), Image.Resampling.LANCZOS
    )

    fg_scaled = np.array(fg_pil, dtype=np.float32)[:, x_crop : x_crop + OUT_W, :]
    a_cropped_pil = a_pil.crop((x_crop, 0, x_crop + OUT_W, scale_px))
    a_scaled = np.array(a_cropped_pil, dtype=np.float32) / 255.0

    # Optical studio rim-light wrap (copper key rim on left/crown, subtle emerald rim on right shoulder)
    a_outer = np.array(a_cropped_pil.filter(ImageFilter.GaussianBlur(radius=6.5)), dtype=np.float32) / 255.0
    rim_wrap = np.clip((1.0 - a_outer) * a_scaled * 1.95, 0.0, 1.0)
    yy_s, xx_s = np.mgrid[0:scale_px, 0:OUT_W].astype(np.float32)
    nsx = xx_s / OUT_W
    nsy = yy_s / scale_px

    copper_rim = rim_wrap * np.clip(1.28 - nsx * 0.95, 0.25, 1.18) * np.clip(1.2 - nsy * 0.55, 0.4, 1.15)
    emerald_rim = rim_wrap * np.clip(nsx * 1.15 - 0.35, 0.0, 0.85) * np.clip(nsy * 1.1, 0.25, 0.9)

    fg_graded = fg_scaled.copy()
    fg_graded[:, :, 0] += copper_rim * 38.0 + emerald_rim * 6.0
    fg_graded[:, :, 1] += copper_rim * 22.0 + emerald_rim * 22.0
    fg_graded[:, :, 2] += copper_rim * 11.0 + emerald_rim * 16.0

    # Chiaroscuro studio falloff on lower blazer torso ONLY (nsy > 0.62), keeping face 100% untouched
    torso_falloff = 1.0 - 0.34 * np.clip((nsy - 0.62) / 0.38, 0.0, 1.0) ** 1.35
    lateral_jacket = 1.0 - 0.22 * np.clip((nsy - 0.58) / 0.42, 0.0, 1.0) * (np.abs(nsx - 0.5) * 2.0) ** 1.4
    fg_graded *= (torso_falloff * lateral_jacket)[:, :, None]
    fg_graded = np.clip(fg_graded, 0.0, 255.0)

    canvas = build_studio_backdrop()

    # Position at y_off = 96 so crown starts around y=155, eyes at y=425 (35.4%), jacket reaches y=1096
    y_off = 96
    y_end = min(OUT_H, y_off + scale_px)
    slice_h = y_end - y_off

    sub_fg = fg_graded[:slice_h, :, :]
    sub_a = a_scaled[:slice_h, :][:, :, None]

    # Smooth obsidian dissolve across bottom 185px of jacket so it melts into #070605
    local_y = np.arange(slice_h, dtype=np.float32)[:, None, None]
    bottom_fade = np.clip((slice_h - local_y) / 185.0, 0.0, 1.0)
    bottom_fade = bottom_fade * bottom_fade * (3.0 - 2.0 * bottom_fade)
    eff_a = sub_a * bottom_fade

    canvas[y_off:y_end, :, :] = sub_fg * eff_a + canvas[y_off:y_end, :, :] * (1.0 - eff_a)

    # Outer cinema lens vignette
    yy, xx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)
    nx = (xx / OUT_W) - 0.5
    ny = (yy / OUT_H) - 0.43
    vignette = 1.0 - np.clip((nx * nx * 1.42 + ny * ny * 1.32) * 0.86, 0.0, 0.50)
    obsidian = np.array([7.0, 6.0, 5.0], dtype=np.float32)[None, None, :]
    canvas = canvas * vignette[:, :, None] + obsidian * (1.0 - vignette[:, :, None])

    out_img = Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8))
    out_img.save(OUT_WEBP, format="WEBP", quality=90, method=6)
    out_img.save(OUT_JPG, format="JPEG", quality=91, optimize=True, progressive=True)
    print(f"Saved {OUT_WEBP} ({OUT_WEBP.stat().st_size} bytes) and {OUT_JPG} ({OUT_JPG.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
