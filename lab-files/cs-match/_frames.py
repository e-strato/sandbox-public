"""Пример живых данных раунда для лабы cs-match v40 — как они придут из Valve GSI (allplayers, режим зрителя) или GRID: кадры с позициями игроков в координатах МИРА.
Дирижёр 01.12: «игроки ходят вне карты — поправить; мы же будем получать данные — подготовимся, сделаем так, как будем получать».
Запуск: python3 sandbox-project/lab/cs-match/_frames.py  →  _src/d2-r17-frames.json

Как строим пример (в жизни этого шага нет — кадры приходят готовыми):
  точки маршрута (мир) → пиксели радара по описанию радара → кратчайший путь ТОЛЬКО по проходам радара (сетка 256, отступ от стен) → обратно в мир → кадр каждые 0,25 с.
Формат файла — сжатый GSI: { hz, map, radar, players: [ник, сторона], frames: [[t, [[x, y, z, hp, fx, fy] × 10]]] }
  GSI отдаёт: allplayers.<steamid>.position "x, y, z", .forward "fx, fy, fz", .state.health, .state.money, .weapons — то же, только по ключам.
"""
import json, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra

HERE = __file__.rsplit('/', 1)[0]
MAP = sys.argv[1] if len(sys.argv) > 1 else 'de_dust2'
txt = open(f'{HERE}/img/map/src/{MAP}.txt').read()
num = lambda k: float(re.search(rf'"{k}"\s+"([-\d.]+)"', txt).group(1))
PX, PY, SC = num('pos_x'), num('pos_y'), num('scale')
to_px = lambda x, y: ((x - PX) / SC, (PY - y) / SC)
to_w = lambda u, v: (PX + u * SC, PY - v * SC)

G = 256; K = 1024 / G
R = np.asarray(Image.open(f'{HERE}/img/map/src/{MAP}_radar.png').convert('RGBA'))[..., 3] > 100
Rg = np.asarray(Image.fromarray((R * 255).astype(np.uint8)).resize((G, G), Image.BOX)) > 230
walk = nd.binary_erosion(Rg, iterations=2)                 # отступ от стен ≈ 8 px радара ≈ 35 единиц мира
dist = nd.distance_transform_edt(walk)                       # дальше от стен — дешевле: путь идёт серединой прохода
idx = -np.ones((G, G), int); ys, xs = np.nonzero(walk); idx[ys, xs] = np.arange(len(ys))
rows, cols, w = [], [], []
for dy, dx in [(0, 1), (1, 0), (1, 1), (1, -1)]:
    ya, yb, xa, xb = max(0, -dy), G - max(0, dy), max(0, -dx), G - max(0, dx)
    a = idx[ya:yb, xa:xb]; b = idx[ya + dy:yb + dy, xa + dx:xb + dx]
    da = dist[ya:yb, xa:xb]; db = dist[ya + dy:yb + dy, xa + dx:xb + dx]
    m = (a >= 0) & (b >= 0)
    rows += list(a[m]); cols += list(b[m]); w += list(np.hypot(dy, dx) * (1 + 3 / (1 + np.minimum(da, db)[m])))
graph = csr_matrix((np.r_[w, w], (np.r_[rows, cols], np.r_[cols, rows])), shape=(len(ys), len(ys)))


def snap(u, v):
    """точку маршрута — на ближайшую клетку прохода"""
    gy, gx = int(v / K), int(u / K)
    if 0 <= gy < G and 0 <= gx < G and walk[gy, gx]: return gy, gx
    d = (ys - gy) ** 2 + (xs - gx) ** 2; i = int(np.argmin(d)); return ys[i], xs[i]


def route(p, q):
    a, b = idx[snap(*p)], idx[snap(*q)]
    _, pred = dijkstra(graph, indices=a, return_predecessors=True)
    path = [b]
    while path[-1] != a and pred[path[-1]] >= 0: path.append(pred[path[-1]])
    path = path[::-1]
    pts = np.array([[xs[i] * K + K / 2, ys[i] * K + K / 2] for i in path], float)
    if len(pts) > 3: pts = np.stack([nd.uniform_filter1d(pts[:, 0], 5, mode='nearest'), nd.uniform_filter1d(pts[:, 1], 5, mode='nearest')], 1)
    return pts


# точки маршрута и пути раунда 17 — те же, что в csRound.ts (мир)
SW = {k: (float(x), float(y)) for k, x, y in re.findall(r'(\w+): \[(-?\d+), (-?\d+)\]', re.search(r'const SW = \{(.*?)\}', open(f'{HERE}/_src/csRound.ts').read(), re.S).group(1))}
PATHS = {n: [(float(t), p) for t, p in re.findall(r"\[(\d+), '(\w+)'\]", body)] for n, body in re.findall(r"'?(\w+)'?: \[(\[\d+, '\w+'\](?:, \[\d+, '\w+'\])*)\]", re.search(r'const PATHS[^{]*\{(.*?)\n\}', open(f'{HERE}/_src/csRound.ts').read(), re.S).group(1))}
KILLS = {v: float(t) for t, v in re.findall(r"\{ t: ([\d.]+), kind: 'kill', killer: '\w+', victim: '(\w+)'", open(f'{HERE}/_src/csRound.ts').read())}
TEAM = {n: ('T' if n in ['Twistzz', 'jcobbb', 'Neityu', 'frozen', 'JBOEN'] else 'CT') for n in PATHS}
PX_PATHS = {n: [(t, to_px(*SW[p])) for t, p in wp] for n, wp in PATHS.items()}
if MAP != 'de_dust2':
    # другие карты: маршруты по описанию радара — T со спавна на A (3) и B (2), CT со спавна на точки; разброс у каждого свой
    c = lambda k: (num(k + '_x') * 1024, num(k + '_y') * 1024)
    rng = np.random.default_rng(7); PX_PATHS = {}
    tt = [n for n in PATHS if TEAM[n] == 'T']; ct = [n for n in PATHS if TEAM[n] == 'CT']
    for i, n in enumerate(tt):
        site = c('bombA' if i < 3 else 'bombB'); sp = c('TSpawn'); j = rng.normal(0, 14, 4)
        mid = ((sp[0] + site[0]) / 2 + j[0] * 3, (sp[1] + site[1]) / 2 + j[1] * 3)
        PX_PATHS[n] = [(0, (sp[0] + j[2], sp[1] + j[3])), (30, mid), (60, (site[0] + j[0], site[1] + j[1]))]
    for i, n in enumerate(ct):
        site = c('bombA' if i < 3 else 'bombB'); sp = c('CTSpawn'); j = rng.normal(0, 16, 4)
        PX_PATHS[n] = [(0, (sp[0] + j[2], sp[1] + j[3])), (18, (site[0] + j[0], site[1] + j[1])), (70, (site[0] + j[1], site[1] - j[0]))]
HZ, LEN = 4, 115


def track(n):
    """положение во времени: между точками маршрута — по найденному пути с постоянной скоростью"""
    wp = PX_PATHS[n]; segs = []
    for (t0, a), (t1, b) in zip(wp, wp[1:]):
        pts = route(a, b); L = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]
        segs.append((t0, t1, pts, L))
    start = route(wp[0][1], wp[0][1])[0]
    def at(t):
        t = min(t, KILLS.get(n, 1e9))                        # убит — остаётся на месте смерти
        for t0, t1, pts, L in segs:
            if t0 <= t <= t1:
                s = (t - t0) / (t1 - t0) * L[-1]; i = min(int(np.searchsorted(L, s)), len(L) - 1)
                if i == 0: return pts[0]
                k = (s - L[i - 1]) / max(1e-6, L[i] - L[i - 1]); return pts[i - 1] + (pts[i] - pts[i - 1]) * k
        return segs[-1][2][-1] if segs and t > segs[-1][1] else start
    return at


tracks = {n: track(n) for n in PATHS}
frames = []
for f in range(LEN * HZ + 1):
    t = f / HZ; row = []
    for n in PATHS:
        u, v = tracks[n](t); u2, v2 = tracks[n](max(0, t - 0.5))
        x, y = to_w(u, v); fx, fy = u - u2, -(v - v2); l = np.hypot(fx, fy) or 1
        row.append([round(x), round(y), 0, 0 if t >= KILLS.get(n, 1e9) else 100, round(fx / l, 2), round(fy / l, 2)])
    frames.append([t, row])
out = {'hz': HZ, 'map': MAP, 'radar': {'pos_x': PX, 'pos_y': PY, 'scale': SC}, 'players': [[n, TEAM[n]] for n in PATHS], 'frames': frames}
json.dump(out, open(f'{HERE}/_src/' + ('d2-r17' if MAP == 'de_dust2' else MAP) + '-frames.json', 'w'), separators=(',', ':'))
# проверка: ни одна точка не вне прохода радара
bad = sum(1 for _, row in frames for x, y, *_ in row if not R[min(1023, max(0, int(to_px(x, y)[1]))), min(1023, max(0, int(to_px(x, y)[0])))])
print(json.dumps({'frames': len(frames), 'players': len(PATHS), 'outside': bad}))
