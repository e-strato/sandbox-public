"""Сборка карты CS2 для страницы матча — по правилам «Карты CS: правила» (внутренняя документация/figma-разбор/19-cs-раунды/карта-правила.md).
Лаба cs-match v39 (дирижёр 01.12). Запуск: python3 sandbox-project/lab/cs-match/_map.py de_dust2

Входы (img/map/src/):
  <map>_radar.png  — радар CS2 из файлов игры, 1024 × 1024 (геометрия и зоны — ТОЛЬКО отсюда)
  <map>.txt        — описание радара из игры: pos_x, pos_y, scale (мир → пиксели радара), bombA/B, CTSpawn/TSpawn, verticalsections
  <map>-ref.png    — картинка «фото сверху» (текстура); подписи на ней стираются
Выход: img/map/<map>-map.png — 1024 × 1024 в рамке радара (тот же масштаб и сдвиг), пиксель 2 × 2 (сетка 512), зоны радара поверх.
"""
import sys, re, json
import numpy as np
from PIL import Image
from scipy import ndimage as nd

# правило 3а: цвета карты, если «фото сверху» нет — [тёмный, светлый] (Mirage — песок светлее Dust2, Inferno — терракота и камень)
PALETTE = {'de_mirage': ([128, 106, 76], [240, 222, 182]), 'de_inferno': ([124, 84, 62], [232, 182, 144]), 'default': ([70, 60, 48], [210, 196, 170])}
HERE = __file__.rsplit('/', 1)[0]
MAP = sys.argv[1] if len(sys.argv) > 1 else 'de_dust2'
SRC = f'{HERE}/img/map/src'
GRID, TONES, LINE = 512, 40, 2            # правило 4: сетка 512, 40 тонов; золотое правило — все линии 2 клетки сетки


def radar_info(path):
    """Правило 1: координаты мира → пиксели радара. px = (x − pos_x) / scale, py = (pos_y − y) / scale; % = px / 1024."""
    t = open(path).read()
    num = lambda k: float(re.search(rf'"{k}"\s+"([-\d.]+)"', t).group(1))
    out = {k: num(k) for k in ['pos_x', 'pos_y', 'scale', 'bombA_x', 'bombA_y', 'bombB_x', 'bombB_y', 'CTSpawn_x', 'CTSpawn_y', 'TSpawn_x', 'TSpawn_y']}
    out['levels'] = re.findall(r'"(\w+)"\s*//[^\n]*\n\s*\{\s*"AltitudeMax"\s+"([-\d]+)"\s+"AltitudeMin"\s+"([-\d]+)"', t)
    return out


def clean_labels(ref):
    """Правило 3: стереть подписи (синий текст, белые рамки рядом) — заливка ближайшим соседом + лёгкое размытие + зерно."""
    r, g, b = ref[..., 0], ref[..., 1], ref[..., 2]
    lab = (b > r + 30) & (b > 100)
    white = (r > 210) & (g > 210) & (b > 210) & nd.binary_dilation(lab, iterations=25)
    m = nd.binary_dilation(lab | white, iterations=2)
    _, (iy, ix) = nd.distance_transform_edt(m, return_indices=True)
    sm = np.stack([nd.gaussian_filter(ref[iy, ix][..., c], 2.5) for c in range(3)], -1)
    noise = 1 + np.random.default_rng(3).normal(0, 0.03, ref.shape[:2])[..., None]
    return np.where(m[..., None], sm * noise, ref)


def align(ref, R):
    """Правило 2: картинку подгоняем к радару (масштаб по осям + сдвиг) по совпадению силуэтов, IoU ≥ 0.75."""
    lum = 0.3 * ref[..., 0] + 0.59 * ref[..., 1] + 0.11 * ref[..., 2]
    refm = nd.binary_opening(lum > 28, iterations=2)
    H0, W0 = refm.shape
    ys, xs = np.nonzero(R); ry, rx = np.nonzero(refm)
    sx0 = (rx.max() - rx.min()) / (xs.max() - xs.min()); sy0 = (ry.max() - ry.min()) / (ys.max() - ys.min())
    tx0 = rx.min() - xs.min() * sx0; ty0 = ry.min() - ys.min() * sy0
    Rs = R[::4, ::4]; Yg, Xg = np.mgrid[0:1024:4, 0:1024:4]; best = None
    for sx in np.linspace(sx0 * .96, sx0 * 1.04, 9):
        for sy in np.linspace(sy0 * .96, sy0 * 1.04, 9):
            for dx in range(-12, 13, 3):
                for dy in range(-12, 13, 3):
                    u = (Xg * sx + tx0 + dx).astype(int); v = (Yg * sy + ty0 + dy).astype(int)
                    ok = (u >= 0) & (u < W0) & (v >= 0) & (v < H0); rm = np.zeros_like(Rs); rm[ok] = refm[v[ok], u[ok]]
                    iou = (rm & Rs).sum() / max(1, (rm | Rs).sum())
                    if best is None or iou > best[0]: best = (iou, sx, sy, tx0 + dx, ty0 + dy)
    iou, sx, sy, tx, ty = best
    im = Image.fromarray(np.clip(ref, 0, 255).astype(np.uint8)).transform((1024, 1024), Image.AFFINE, (sx, 0, tx, 0, sy, ty), resample=Image.BICUBIC)
    return np.asarray(im).astype(np.float32), iou


def main():
    info = radar_info(f'{SRC}/{MAP}.txt')
    rad = np.asarray(Image.open(f'{SRC}/{MAP}_radar.png').convert('RGBA')).astype(np.float32)
    R = rad[..., 3] > 100                                            # правило 2: геометрия — только радар
    r, g, b = rad[..., 0], rad[..., 1], rad[..., 2]
    orange = (((r > 150) & (g < 160) & (b < 110) & (r > g + 40)) | ((r > 100) & (r > g + 30) & (r > b + 50))) & R      # точки закладки (у Mirage, Inferno контур тусклее)
    green = (g > r + 30) & (g > b + 25) & (g > 90) & R                 # спавны (у CT — со штриховкой радара)
    import os
    Rl = (0.3 * r + 0.59 * g + 0.11 * b) / 255
    if os.path.exists(f'{SRC}/{MAP}-ref.png'):
        ref = clean_labels(np.asarray(Image.open(f'{SRC}/{MAP}-ref.png').convert('RGB')).astype(np.float32))
        tex, iou = align(ref, R)
    else:
        # правило 3а: «фото сверху» нет — текстура из рисунка радара (ступени, ящики, перепады высот) в цветах карты, с лёгким зерном
        lo, hi = np.percentile(Rl[R], [3, 97]); k = np.clip((Rl - lo) / (hi - lo), 0, 1)
        dark, light = PALETTE.get(MAP, PALETTE['default'])
        tex = np.array(dark, np.float32) + (np.array(light, np.float32) - dark) * k[..., None]
        tex *= 1 + np.random.default_rng(5).normal(0, 0.035, R.shape)[..., None]
        tex = np.where(R[..., None], tex, 0); iou = None
    lum = 0.3 * tex[..., 0] + 0.59 * tex[..., 1] + 0.11 * tex[..., 2]
    texA = nd.binary_opening(lum > 26, iterations=2) if iou is not None else R
    # правило 3: где на картинке темно или пусто, а в радаре есть проход — «под крышей»: рисунок радара (ступени, ящики) тёмным песком, у входа край темнее
    cover = np.zeros_like(R) if iou is None else nd.binary_closing(nd.binary_opening(((texA & (nd.gaussian_filter(lum, 3) < 75)) | (R & ~texA)) & R, iterations=2), iterations=3) & R
    lo, hi = np.percentile(Rl[R], [3, 97]); k = np.clip((Rl - lo) / (hi - lo), 0, 1)
    ind = np.array([62, 48, 32]) + np.array([88, 70, 48]) * k[..., None]
    ind *= np.clip(0.75 + nd.distance_transform_edt(cover)[..., None] / 40, 0.75, 1)
    bl = nd.gaussian_filter(cover.astype(np.float32), 1.2)[..., None]
    out = tex * (1 - bl) + ind * bl
    edge = nd.binary_dilation(cover, iterations=2) & ~cover & R; out[edge] *= 0.7
    # правило 2: силуэт = радар + стена 3 px снаружи (тёмный песок)
    wall = nd.binary_dilation(R, iterations=3) & ~R; out[wall] = [78, 60, 38]
    A = (R | wall)
    rgba = Image.fromarray(np.dstack([np.clip(out, 0, 255), A * 255]).astype(np.uint8), 'RGBA')
    # правило 4: пиксель-арт — сетка 512, 40 тонов, без сглаживания (рисуем 2 × 2)
    small = rgba.resize((GRID, GRID), Image.BOX); a = np.asarray(small)[..., 3]
    q = small.convert('RGB').quantize(colors=TONES, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGBA')
    q.putalpha(Image.fromarray(np.where(a > 110, 255, 0).astype(np.uint8)))
    # золотое правило: все линии — стены и контуры зон — одной ширины LINE клеток сетки; силуэт на сетке чуть упрощён (без зубцов в 1 клетку)
    R5 = np.asarray(Image.fromarray((R * 255).astype(np.uint8)).resize((GRID, GRID), Image.BOX)) > 127
    R5 = nd.binary_closing(nd.binary_opening(R5, iterations=1), iterations=1)
    arr = np.asarray(q).copy()
    arr[..., 3] = np.where(R5, 255, 0)
    wall5 = nd.binary_dilation(R5, iterations=LINE) & ~R5
    arr[wall5] = [78, 60, 38, 255]
    # правило 5: зоны — многоугольники по радару (файл <map>-zones.json, координаты радара 0…1024), контур LINE клеток, только внутри прохода;
    # штрихованная часть (CT в Dust2) — штриховка 45° цветом зоны, как в игре
    from PIL import ImageDraw
    # углы зон сняты вручную — <map>-zones.json; нет файла — зоны из пикселей радара (оранжевый, зелёный), залитые изнутри
    Z = json.load(open(f'{SRC}/{MAP}-zones.json')) if os.path.exists(f'{SRC}/{MAP}-zones.json') else []
    # нет файла — зоны по радару сами: пиксели контура (оранжевые — закладка, зелёные — спавн) в радиусе 130 px от центра из описания радара → выпуклая оболочка
    from scipy.spatial import ConvexHull
    for kind, m, keys in (() if Z else (('site', orange, ['bombA', 'bombB']), ('spawn', green, ['CTSpawn', 'TSpawn']))):
        ys_, xs_ = np.nonzero(m)
        for key in keys:
            cx, cy = info[key + '_x'] * 1024, info[key + '_y'] * 1024
            near = (xs_ - cx) ** 2 + (ys_ - cy) ** 2 < 130 ** 2
            if near.sum() < 30: continue
            P = np.stack([xs_[near], ys_[near]], 1); h = ConvexHull(P)
            Z.append({'name': key, 'kind': kind, 'poly': P[h.vertices].tolist()})
    COL = {'site': (255, 122, 40), 'spawn': (70, 215, 90)}
    for z in Z:
        if True:
            poly = [(x * GRID / 1024, y * GRID / 1024) for x, y in z['poly']]
            fm = Image.new('L', (GRID, GRID), 0); ImageDraw.Draw(fm).polygon(poly, fill=255); fill = np.asarray(fm) > 0
        line = fill & ~nd.binary_erosion(fill, iterations=LINE)
        c = COL[z['kind']]
        if z.get('hatch'):
            yy, xx = np.mgrid[0:GRID, 0:GRID]; hatch = fill & (((xx + yy) // 2) % 3 == 0) & ~line
            arr[hatch & R5] = (arr[hatch & R5] * 0.45 + np.array(c + (255,)) * 0.55).astype(np.uint8)
            dash = line & ((((xx + yy) // 3) % 2) == 0); line = dash
        arr[line & R5] = c + (255,)
    Image.fromarray(arr, 'RGBA').resize((1024, 1024), Image.NEAREST).save(f'{HERE}/img/map/{MAP}-map.png', optimize=True)
    print(json.dumps({'map': MAP, 'iou': None if iou is None else round(float(iou), 3), 'zones': [z.get('name', z['kind']) for z in Z], 'info': {k: v for k, v in info.items() if k != 'levels'}, 'levels': info['levels']}, ensure_ascii=False))


main()
