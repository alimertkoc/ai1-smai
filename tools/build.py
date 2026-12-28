#!/usr/bin/env python3
"""KWARC PDF'lerinden soru/cevap görüntüleri ve data/*.js üretir (pip install pymupdf pillow).
Site bunun çalıştırılmasını gerektirmez; yalnızca materyal güncellenince kullanılır."""
import io, json, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import pymupdf as F
from PIL import Image, ImageChops, ImageDraw
sys.path.insert(0, str(Path(__file__).parent))
import practice
from analysis import ANALYSIS
from topics import TOPICS, classify

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "materials", ROOT / "img"
Z = 2.2
HEAD = re.compile(r"^Problem (\d+(?:\.\d+)?)\s*(?:\((.*?)\)?)?\s*$")
PTS = re.compile(r"^([\d.]+) ?(?:pt|Points?|P)\b")
JUNK = re.compile(r"continued ?on ?(the ?)?next ?page|intentionally left blank|^\d+ min$|extra space", re.I)
FIX = {"Overtting": "Overfitting", "Denitions": "Definitions", "Satisability": "Satisfiability", "Fibbonaci": "Fibonacci", "Astar": "A*"}

def lines(p):
    out = []
    for b in p.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"]).strip()
            if t: out.append((F.Rect(l["bbox"]), t, l["spans"][0]["size"], l["spans"][0]["font"]))
    return sorted(out, key=lambda x: (x[0].y0, x[0].x0))

def rules(p):
    return sorted((d["rect"] for d in p.get_drawings() if d["rect"].width > 150 and d["rect"].height < 3), key=lambda r: r.y0)

class Doc:
    """Sayfaları okur, başlıkları ve çözüm bloklarını (yatay çizgiler arası) bulur."""
    def __init__(s, path):
        s.d = F.open(path); s.margin = Path(path).name.startswith('assignments'); s.L = [lines(p) for p in s.d]; s.ev = []; s.hide = [[] for _ in s.d]; s.lim = []
        open_ = None
        for n, p in enumerate(s.d):
            L, top, bot = s.L[n], 0, p.rect.height
            hd = [l for l in L if l[1].startswith("FAU:") and l[0].y0 < 100]
            R = rules(p)
            if hd:
                top = hd[0][0].y1 + 1
                top = max([r.y1 + 1 for r in R if r.y0 < top + 5] or [top])
            ft = [l for l in L if re.fullmatch(r"\d+|[ivx]+", l[1]) and l[0].y0 > p.rect.height * .82 and 230 < l[0].x0 < 330]
            if ft: bot = ft[-1][0].y0 - 1
            s.lim.append((top, bot))
            R = [r for r in R if top < r.y0 < bot]
            start = top if open_ else None
            for r in R:
                if open_ and abs(r.x0 - open_.x0) < 3 and abs(r.x1 - open_.x1) < 3:
                    s.hide[n].append((start, r.y1 + 1)); open_ = None
                if not open_:
                    # "Solution:" aynı satırdaki uzun formüllerden sonra gelebilir; hepsine bak.
                    if any(re.match(r"(Solution|Grading)\s*:", l[1]) and r.y0 - 2 < l[0].y0 < r.y0 + 18 and l[0].x0 > r.x0 - 20 for l in L): open_, start = r, r.y0 - 1
            if open_: s.hide[n].append((start, bot))
            for r, t, z, f in L:
                m = HEAD.match(t)
                if m and "ourier" not in f and (("Bold" in f) or f in ("F51",) or r.x0 < 140) and not s.hidden(n, r.y0 + 2):
                    s.ev.append((n, r.y0 - 3, "P", m[1], m[2] or ""))
                elif z > 12.6 and not s.hidden(n, r.y0 + 2) and re.match(r"^(\d+|Assignment ?\d+.*)$", t):
                    name = " ".join(x[1] for x in L if abs(x[0].y0 - r.y0) < 2 and x[2] > 12.6)
                    if re.search(r"[A-Za-z]{3}", name): s.ev.append((n, r.y0 - 3, "S", "", re.sub(r"^(Assignment ?)?\d+ ?(– )?", "", name)))
        s.ev.sort(key=lambda e: e[:2])
    def hidden(s, n, y): return any(a <= y <= b for a, b in s.hide[n])
    def problems(s):
        sec, out = "", []
        for i, e in enumerate(s.ev):
            if e[2] == "S": sec = e[4]; continue
            end = s.ev[i + 1][:2] if i + 1 < len(s.ev) else (len(s.d) - 1, 9999)
            out.append(dict(num=e[3], title=e[4], sec=sec, a=e[:2], b=end))
        return out
    def spans(s, pr):
        (n0, y0), (n1, y1) = pr["a"], pr["b"]
        for n in range(n0, n1 + 1):
            t, b = s.lim[n]
            t, b = max(t, y0) if n == n0 else t, min(b, y1) if n == n1 else b
            if b - t > 4: yield n, t, b
    def inside(s, pr, vis=None):
        return [l for n, t, b in s.spans(pr) for l in s.L[n] if t <= l[0].y0 + 3 < b and (vis is None or vis != s.hidden(n, (l[0].y0 + l[0].y1) / 2))]
    def ticks(s, pr):
        out = []
        for n, t, b in s.spans(pr):
            for bl in s.d[n].get_text("rawdict")["blocks"]:
                for l in bl.get("lines", []):
                    out += [(n, F.Rect(c["bbox"]), c["c"]) for sp in l["spans"] for c in sp["chars"] if c["c"] in "✓□" and t <= c["bbox"][1] < b]
        return out
    def image(s, pr, mask):
        parts, tick = [], s.ticks(pr) if mask else []
        for n, t, b in s.spans(pr):
            p = s.d[n]; pm = p.get_pixmap(matrix=F.Matrix(Z, Z), alpha=False, clip=F.Rect(0, t, p.rect.width, b))
            im = Image.frombytes("RGB", (pm.width, pm.height), pm.samples); dr = ImageDraw.Draw(im)
            def wipe(r, m=0): dr.rectangle([(r.x0 - m) * Z, (r.y0 - t - m) * Z, (r.x1 + m) * Z, (r.y1 - t + m) * Z], fill="white")
            # QR kodları: kutulardan soldaki, metin olmayan kenar
            edge = im.copy(); wipe(F.Rect(0, t, 80, b))
            for r, x, *_ in s.L[n]:
                if r.x0 < 82 and r.y1 > t and r.y0 < b:
                    q = tuple(round(v) for v in (r.x0 * Z - 2, max(0, (r.y0 - t) * Z), 82 * Z, min(im.height, (r.y1 - t) * Z)))
                    if q[3] > q[1]: im.paste(edge.crop(q), q[:2])
            for r, x, z, _ in s.L[n]:
                if JUNK.search(x) or (s.margin and r.x0 > 480 and (z < 8 or "bjective" in x)): wipe(r, 1)
            if mask:
                # İşaretli kutuların yerine aynı sayfadaki boş bir kutunun pikselleri konur.
                here = [k for k in tick if k[0] == n and t <= k[1].y0 < b]
                marks, boxes = [k[1] for k in here if k[2] == "✓"], [k[1] for k in here if k[2] == "□"]
                near = lambda m, x: abs((m.y0 + m.y1) - (x.y0 + x.y1)) < 6 and abs(m.x0 - x.x0) < 8
                cut = lambda x: tuple(round(v * Z) for v in (x.x0 - 1, (x.y0 + x.y1) / 2 - 6.2 - t, x.x0 + 10, (x.y0 + x.y1) / 2 + 6.2 - t))
                free = next((x for x in boxes if not any(near(m, x) for m in marks)), None)
                clean = im.crop(cut(free)) if free else None
                for m in marks:
                    x = next((x for x in boxes if near(m, x)), m); c = cut(x)
                    dr.rectangle(c, fill="white")
                    if clean: im.paste(clean, c[:2])
                    else: dr.rectangle((c[0] + 4, c[1] + 5, c[0] + 18, c[1] + 19), outline="black", width=1)
                for a, c in s.hide[n]:
                    if c > t and a < b: wipe(F.Rect(0, max(a, t), p.rect.width, min(c, b)))
            parts.append(im)
        return squeeze(parts)
    def pts(s, pr):
        L = s.inside(pr); hits = [(l[0].y0, float(PTS.match(l[1])[1]), l) for l in L if l[0].x0 > 470 and PTS.match(l[1])]
        if not hits: return None
        n, y = pr["a"]; first = [h for h in hits if abs(h[0] - y - 3) < 4 and h[2] in s.L[n]]
        v = first[0][1] if first else sum(h[1] for h in hits)
        # SS20 sınavında toplam puan başlığın biraz altında ve alt puanlarla birlikte yazar.
        if "SS20" in s.d.name and not first and len(hits) > 2 and hits[0][1] * 2 == v: v /= 2
        return int(v) if v == int(v) else v

def squeeze(parts, gap=20):
    """Uzun boş alanları (cevap yazma yerleri) daraltır, kenarları kırpar."""
    W = max(p.width for p in parts); H = sum(p.height for p in parts); im = Image.new("RGB", (W, H), "white"); y = 0
    for p in parts: im.paste(p, (0, y)); y += p.height
    g = ImageChops.invert(im.convert("L")).point(lambda v: 255 if v > 12 else 0)
    box = g.getbbox()
    if not box: return None
    rows = [g.crop((0, y, W, y + 1)).getbbox() is not None for y in range(H)]
    keep, run = [], 0
    for y in range(box[1], box[3]):
        run = 0 if rows[y] else run + 1
        if run <= gap * Z: keep.append(y)
    segs = []
    for y in keep:
        if segs and segs[-1][1] == y: segs[-1][1] = y + 1
        else: segs.append([y, y + 1])
    x0, x1 = max(0, box[0] - 12), min(W, box[2] + 12)
    out = Image.new("RGB", (x1 - x0, len(keep) + 20), "white"); Y = 10
    for a, b in segs: out.paste(im.crop((x0, a, x1, b)), (0, Y)); Y += b - a
    return out

def store(im, path):
    path.parent.mkdir(parents=True, exist_ok=True); im.save(path, "WEBP", quality=82, method=4)
    return path.relative_to(ROOT).as_posix()

def build(job):
    cid, sid, title, kind, part, qf, sf = job
    S = Doc(SRC / sf); sp = S.problems(); log = []
    Q = None if qf == sf else Doc(SRC / qf); qp = Q.problems() if Q else []
    leak = Q is None or any(h for h in Q.hide) or any(c == "✓" for p in qp for *_, c in Q.ticks(p))
    if not leak and len(qp) != len(sp): log.append(f"SAYI FARKI {sid} {len(qp)}/{len(sp)}"); leak = True
    out = []
    for i, p in enumerate(sp):
        D, q = (S, p) if leak else (Q, qp[i])
        if not leak and p["title"] and q["title"] and p["title"][:12] != q["title"][:12]: log.append(f"BAŞLIK {sid}: {q['title']} / {p['title']}")
        t = q["title"] or p["title"] or p["sec"]
        t = "".join(ch for ch in t if ch.isprintable()).replace("ﬁ", "fi")
        for a, b in FIX.items(): t = t.replace(a, b)
        sol = [l for l in S.inside(p) if re.match(r"Solution\s*:", l[1])]
        real = [l for l in sol if "no master solution" not in l[1]]
        has = bool(real) or any(c == "✓" for *_, c in S.ticks(p))
        vis = D.inside(q, True); bad = [l[1] for l in vis if re.match(r"(Solution|Grading)\s*:", l[1])]
        if bad: log.append(f"SIZINTI {sid} {p['num']}")
        pid = f"{sid}-{i + 1:02}"
        r = dict(id=pid, exam=sid, num=q["num"], title=t, pts=D.pts(q) or S.pts(p), topic=classify(cid, part, p["sec"], t, sid),
                 q=[store(D.image(q, leak), OUT / cid / f"{pid}-q.webp")], a=[],
                 text=re.sub(r"\s+", " ", " ".join(l[1] for l in vis))[:900])
        if has: r["a"] = [store(S.image(p, False), OUT / cid / f"{pid}-a.webp")]
        else: log.append(f"çözüm yok {sid} {p['num']} {t}")
        if not r["topic"]: log.append(f"KONU? {sid} {p['sec']} | {t}")
        out.append(r)
    return dict(id=sid, title=title, kind=kind, part=part, pdf=None if leak else f"materials/{qf}", sol=f"materials/{sf}"), out, log

def jobs():
    J = []
    for d in sorted((SRC / "AI/exams").iterdir(), key=lambda d: (d.name[2:4], d.name[:2] == "WS"), reverse=True):
        y = d.name[2:]; part = "AI2" if d.name[:2] == "SS" else "AI1"
        name = f"SS 20{y}" if part == "AI2" else f"WS 20{y[:2]}/{y[2:]}"
        for k, lab in (("exam", "Sınav"), ("retake", "Bütünleme (retake)")):
            fs = [f.name for f in d.glob(f"{k}*.pdf")]
            if fs:
                s = next(f for f in fs if "solutions" in f); q = next(f for f in fs if "solutions" not in f)
                J.append(("ai", f"{d.name.lower()}-{k}", f"{name} {lab}", "exam", part, f"AI/exams/{d.name}/{q}", f"AI/exams/{d.name}/{s}"))
    for part in ("AI1", "AI2"):
        for i in range(1, 13):
            q = f"AI/assignments/{part}/a{i}.pdf"
            if (SRC / q).exists(): J.append(("ai", f"{part.lower()}-a{i}", f"Ödev {i}", "hw", part, q, q.replace(".pdf", "_solved.pdf")))
    J.append(("smai", "ss25-exam", "SS 2025 Sınav", "exam", "", "SMAI/exams/exam-SS25.pdf", "SMAI/exams/exam-SS25-with-solutions.pdf"))
    J.append(("smai", "hw", "SS 2025 Ödevler", "hw", "", "SMAI/assignments.en.pdf", "SMAI/assignments.en.pdf"))
    return J

def toc(cid, t):
    """Notların ve slaytların içindekiler tablosundan sayfa bağlantıları."""
    secs = []
    for f, kind, chapters in t["src"]:
        d = F.open(SRC / f); T = d.get_toc(); on = False
        for l, n, pg in T:
            m = re.match(r"(\d+(?:\.\d+)*) (.+)", n)
            if not m or m[1].split(".")[0] not in chapters or m[1].count(".") > 1: continue
            secs.append(dict(kind=kind, num=m[1], title=re.sub(r'="\w+=', "", m[2]).replace("  ", " "), href=f"materials/{f}#page={pg}", top="." not in m[1]))
    return secs

def main():
    data = {"ai": dict(short="AI", title="Artificial Intelligence", parts=["AI1", "AI2"]), "smai": dict(short="SMAI", title="Symbolic Methods for AI", parts=[])}
    parts = re.split(r"<!--(\S+?)-->", (ROOT / "tools/notes.html").read_text()); notes = {k: v.strip() for k, v in zip(parts[1::2], parts[2::2])}
    with ProcessPoolExecutor() as ex: res = list(ex.map(build, jobs()))
    for cid, c in data.items():
        c["topics"] = [dict(id=t["id"], title=t["title"], part=t.get("part", ""), html=notes[f"{cid}-{t['id']}"], toc=toc(cid, t)) for t in TOPICS[cid]]
        mine = [r for r, j in zip(res, jobs()) if j[0] == cid]
        c["exams"] = [r[0] for r in mine]; c["problems"] = [p for r in mine for p in r[1]]; c["resources"] = resources(cid); c["analysis"] = ANALYSIS[cid]
        ex, ps = practice.sets(cid); c["exams"] += ex; c["problems"] += ps
        (ROOT / "data" / f"{cid}.js").write_text("(window.COURSES ||= {})." + cid + " = " + json.dumps(c, ensure_ascii=False, indent=0) + ";\n")
        print(cid, len(c["exams"]), "set", len(c["problems"]), "soru")
    print("\n".join(x for r in res for x in r[2]))

NAMES = {"notes1.pdf": "AI 1 ders notları (WS 2025/26)", "notes-2425.pdf": "AI 1 + AI 2 ders notları (2024/25)", "glossary.en.pdf": "Terimler sözlüğü", "kalah-slides.pdf": "Kalah projesi slaytları",
         "notes.en.pdf": "SMAI ders notları (SS 2025)", "slides.en.pdf": "SMAI slaytları", "assignments.en.pdf": "Tüm ödevler (çözümlü)",
         "slides-pre1.pdf": "AI 1 slaytları: giriş", "slides-part1.pdf": "AI 1 slaytları: Bölüm I, Prolog ve ajanlar", "slides-part2.pdf": "AI 1 slaytları: Bölüm II, problem çözme", "slides-part3.pdf": "AI 1 slaytları: Bölüm III, bilgi ve çıkarım", "slides-part4.pdf": "AI 1 slaytları: Bölüm IV, planlama"}
LEAKY = {"exams/SS24/exam.en.pdf", "exams/WS2324/exam.pdf", "exams/SS23/retake.pdf"}  # adı çözümsüz ama içinde çözüm var
def resources(cid):
    base = SRC / cid.upper(); out = []
    for f in sorted(base.rglob("*.pdf"), key=lambda f: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", f.relative_to(base).as_posix())]):
        rel = f.relative_to(base).as_posix(); grp = "Sınav PDF'leri" if rel.startswith("exams") else "Ödev PDF'leri" if rel.startswith("assignments/") else "Notlar ve slaytlar"
        out.append(dict(group=grp, title=NAMES.get(f.name, rel.split("/", 1)[-1]), file="materials/" + f.relative_to(SRC).as_posix(), info=("çözüm içerir, " if "solu" in f.name or "solved" in f.name or f.name == "assignments.en.pdf" or rel in LEAKY else "") + f"{f.stat().st_size / 1e6:.1f} MB"))
    return sorted(out, key=lambda r: ["Notlar ve slaytlar", "Sınav PDF'leri", "Ödev PDF'leri"].index(r["group"]))

if __name__ == "__main__": main()
