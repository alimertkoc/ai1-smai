"""Ekstra soruların hesaplanabilir cevapları: arama sırası, minimax/αβ, CSP, doğruluk tablosu."""
import heapq, itertools
def expand(edges, h, algo, start="A", n=4):
    """Kökten sonra genişletilen ilk n düğüm. Aynı düğüm ikinci kez genişletilmez; eşitlikte alfabetik."""
    succ = {}
    for a, b, c in edges: succ.setdefault(a, []).append((b, c))
    done, out, k = {start}, [], 0; fringe = []
    def push(u, g):
        nonlocal k
        for v, c in sorted(succ.get(u, []), reverse=algo == "dfs"):
            k += 1; G = g + c
            key = {"dfs": (-k,), "bfs": (k,), "ucs": (G, v), "greedy": (h[v], v), "astar": (G + h[v], v)}[algo]
            heapq.heappush(fringe, (key, v, G))
    push(start, 0)
    while fringe and len(out) < n:
        _, v, g = heapq.heappop(fringe)
        if v in done: continue
        done.add(v); out.append(v); push(v, g)
    return out
def dist(edges, goal):
    d = {goal: 0}
    for _ in range(20):
        for a, b, c in edges:
            if b in d: d[a] = min(d.get(a, 1e9), c + d[b])
    return d
def minimax(t, v, n, mx):
    return v[n] if n not in t else (max if mx else min)(minimax(t, v, c, not mx) for c in t[n])
def alphabeta(t, v, root, mx, rev=False):
    seen = set()
    def go(n, a, b, mx):
        seen.add(n)
        if n not in t: return v[n]
        best = -1e9 if mx else 1e9
        for c in sorted(t[n], reverse=rev):
            x = go(c, a, b, not mx)
            if mx:
                best = max(best, x)
                if best >= b: break
                a = max(a, best)
            else:
                best = min(best, x)
                if best <= a: break
                b = min(b, best)
        return best
    go(root, -1e9, 1e9, mx)
    par = {c: p for p in t for c in t[p]}
    return sorted(c for c in par if c not in seen and par[c] in seen)
def csp(D, C):
    V = list(D); return [s for s in (dict(zip(V, x)) for x in itertools.product(*D.values())) if all(c(**s) for c in C)]
def models(f, names):
    return ["".join("FT"[x] for x in s) for s in itertools.product([1, 0], repeat=len(names)) if f(*map(bool, s))]
