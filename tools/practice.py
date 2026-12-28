"""Ekstra soruları sitenin veri biçimine çevirir (build.py tarafından kullanılır)."""
import html, re
import practice_ai, practice_smai
ORDER = {"ai": ["prolog","search","games","csp","prop","fol","kr","planning"], "smai": ["sets","mathtalk","sml","graphs","structures","complexity","grammars"]}
def num(v): return int(v) if v == int(v) else v
def sets(cid):
    exams, probs = [], []
    for s in range(1, 6):
        eid = f"ek{s}"
        exams.append(dict(id=eid, title=f"Deneme {s}", kind="extra", part="AI1" if cid == "ai" else "", minutes=90 if cid == "ai" else 60))
        qs = [q for t in ORDER[cid] for q in {"ai": practice_ai, "smai": practice_smai}[cid].OUT if q[:2] == (s, t)]
        assert len(qs) == len(ORDER[cid])
        for i, (_, t, title, intro, parts) in enumerate(qs, 1):
            li = lambda q, p, a: f'<li>{q} <span class="pts">{num(p)} pt</span>{a}</li>'
            show = lambda sol: f"<div>{intro}</div><ol>" + "".join(li(q, p, f'<div class="sol">{a}</div>' if sol else "") for q, p, a in parts) + "</ol>"
            text = html.unescape(re.sub(r"\s+", " ", re.sub(r"<svg.*?</svg>|<[^>]+>", " ", show(False)))).strip()
            probs.append(dict(id=f"{eid}-{i:02}", exam=eid, num=f"{i}.", title=title, pts=num(sum(p for _, p, _ in parts)), topic=t, q=[], a=[], qh=show(False), ah=show(True), text=text[:900]))
    return exams, probs
