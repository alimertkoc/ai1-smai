"""Soru çizimleri: yönlü çizge ve ağaç. Renkler sayfanın yazı rengini izler (currentColor)."""
from math import hypot
def _svg(w, h, body): return f'<svg class="fig" viewBox="0 0 {w:.0f} {h:.0f}" style="max-width:{w:.0f}px" role="img" aria-label="Şekil"><g fill="none" stroke="currentColor" stroke-width="1.3">{"".join(b for b in body if not b.startswith("<text"))}</g><g fill="currentColor" font-size="14" text-anchor="middle">{"".join(b for b in body if b.startswith("<text"))}</g></svg>'
def _t(x, y, s, extra=""): return f'<text x="{x:.1f}" y="{y:.1f}"{extra}>{s}</text>'
def graph(pos, h, edges):
    X = lambda n: (40 + pos[n][0] * 105, 30 + pos[n][1] * 88); o = []
    for a, b, c in edges:
        (x, y), (u, v) = X(a), X(b); L = hypot(u - x, v - y); dx, dy = (u - x) / L, (v - y) / L; R = 23
        ex, ey = u - dx * R, v - dy * R
        o.append(f'<path d="M{x+dx*R:.1f} {y+dy*R:.1f}L{ex:.1f} {ey:.1f}M{ex-dx*9-dy*4:.1f} {ey-dy*9+dx*4:.1f}L{ex:.1f} {ey:.1f}L{ex-dx*9+dy*4:.1f} {ey-dy*9-dx*4:.1f}"/>')
        s = -1 if dx < 0 else 1
        o.append(_t(x + (u - x) * .47 + dy * 10 * s, y + (v - y) * .47 - dx * 10 * s + 5, c))
    for n in pos:
        x, y = X(n); o += [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="22"/>', _t(x, y + 5, f"{n}:{h[n]}")]
    return _svg(510, 330, o)
def tree(t, v=None, mx=None, label=None, gap=46):
    """t: düğüm -> çocuklar; v: yaprak değerleri; label: düğüm -> görünen ad."""
    v, label, pos, k = v or {}, label or {}, {}, [0]
    root = next(n for n in t if not any(n in c for c in t.values()))
    def lay(n, d):
        if n in t:
            for c in t[n]: lay(c, d + 1)
            x = (pos[t[n][0]][0] + pos[t[n][-1]][0]) / 2
        else: x = 24 + k[0] * gap; k[0] += 1
        pos[n] = (x, 24 + d * 64)
    lay(root, 0); o = []
    for n in t:
        for c in t[n]:
            (x, y), (u, w) = pos[n], pos[c]; L = hypot(u - x, w - y); a, b = (u - x) / L * 15, (w - y) / L * 15
            o.append(f'<path d="M{x+a:.1f} {y+b:.1f}L{u-a:.1f} {w-b:.1f}"/>')
    for n, (x, y) in pos.items():
        o += [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="15"/>', _t(x, y + 5, label.get(n, n))]
        if n in v: o.append(_t(x, y + 32, v[n]))
    return _svg(max(x for x, _ in pos.values()) + 24, max(y for _, y in pos.values()) + 40, o)
