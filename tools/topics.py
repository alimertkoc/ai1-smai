"""Konu listesi ve soruların konulara eşlenmesi."""
import re
N1, N2, NS = "AI/notes1.pdf", "AI/notes-2425.pdf", "SMAI/notes.en.pdf"
SL = lambda i: f"AI/slides-part{i}.pdf"
def a1(id, title, part, ch): return dict(id=id, title=title, part="AI1", src=[(N1, "Notlar", ch), (SL(part), "Slaytlar", ch)])
def a2(id, title, ch): return dict(id=id, title=title, part="AI2", src=[(N2, "Notlar", ch)])
def sm(id, title, ch): return dict(id=id, title=title, src=[(NS, "Notlar", ch), ("SMAI/slides.en.pdf", "Slaytlar", ch)])
TOPICS = {
 "ai": [
  a1("prolog", "Prolog ve mantıksal programlama", 1, ["3"]),
  a1("agents", "Rasyonel ajanlar", 1, ["4"]),
  a1("search", "Problem çözme ve arama", 2, ["5"]),
  a1("games", "Oyunlar ve rakipli arama", 2, ["6"]),
  a1("csp", "Kısıt sağlama (CSP)", 2, ["7", "8"]),
  a1("prop", "Önermeler mantığı ve SAT", 3, ["9", "10", "11", "12"]),
  a1("fol", "Birinci derece mantık", 3, ["13", "14"]),
  a1("kr", "Bilgi temsili ve ALC", 3, ["15"]),
  a1("planning", "Planlama", 4, ["16", "17", "18"]),
  a2("prob", "Olasılık ve Bayes kuralı", ["21"]),
  a2("bayesnet", "Bayes ağları", ["22"]),
  a2("decisions", "Karar kuramı ve fayda", ["23"]),
  a2("hmm", "Zamansal modeller ve HMM", ["24"]),
  a2("mdp", "Markov karar süreçleri", ["25"]),
  a2("learning", "Makine öğrenmesi", ["26", "27", "28", "29"]),
  a2("nlp", "Doğal dil işleme", ["30", "31"]),
 ],
 "smai": [
  sm("nat", "Doğal sayılar ve tümevarım", ["2"]),
  sm("mathtalk", "Matematik dili ve ispatlar", ["3"]),
  sm("sets", "Kümeler, bağıntılar, fonksiyonlar", ["4"]),
  sm("sml", "Standard ML", ["5"]),
  sm("graphs", "Çizgeler ve ağaçlar", ["6"]),
  sm("grammars", "Biçimsel diller ve gramerler", ["7"]),
  sm("structures", "Matematiksel yapılar", ["8"]),
  sm("complexity", "Karmaşıklık analizi", ["9"]),
 ]}
RULES = {
 "AI1": [("kr", r"ALC|𝒜ℒ𝒞|Description Lo|Knowledge Rep"), ("csp", r"Assignments|Constraint|CSP|SAT\b.*CSP|Kalah Tourn"), ("planning", r"Planning|STRIPS|Relax|Gripper"),
         ("prop", r"Propositional|PL |Calculi Comp|SAT Solver|Satisfiability"), ("fol", r"Predicate|First-?Order|FOL|Unification|Resolution|Proving|Tableau|Logical Systems|Natural Ded|Definitions"),
         ("games", r"Adversarial|Game|Minimax"), ("agents", r"Agent"), ("search", r"Search|Heuristic"), ("prolog", r"Pro[lL]og|PROLOG")],
 "AI2": [("nlp", r"Language|Grammar|Retrieval|Speech|Seq2Seq|Trigram"), ("bayesnet", r"Bayesian Net|Arrows"), ("hmm", r"Hidden Markov|HMM|Markov Mood|Stock|Stationary|Filtering"),
         ("learning", r"Learn|Neural|Sunbath|Overfit|Classif|Support|Loss|Decision (List|Tree)|Entropy|Information Theory|Weight|Linear|Competition"),
         ("mdp", r"Markov Dec|MDP|Bellman|Value Iter|Decision Processes|Reinforcement"), ("decisions", r"Utility|Decision|Value of Info"),
         ("prob", r"Prob|Bayes|Calcul|Python|Distribution|Basic Rules|Sample|AFT|Chained|TA in|Stochastic|Conditional")],
}
SM = [("grammars", r"Grammar|Parse Tree|Language|Regular"), ("complexity", r"omplexity|Landau|bounds|growth|lgorithm analysis"), ("graphs", r"Graph|Tree"),
      ("structures", r"Structure|polynom|Foobar|Group|Monoid|theor"), ("nat", r"Greatest|[Nn]atural|Adding|Peano|induction"),
      ("sml", r"SML|Mapping|ML\b|List|Function on|Duplicates|Member|datatype"), ("sets", r"[Ss]et|elation|unction|Equivalence|jectiv|Order"), ("mathtalk", r"Math|Aggreg|Proof")]
OVERRIDE = {("ws2425-exam", "Basic Definitions"): "csp", ("ai1-a5", "Basic Definitions"): "csp",
 ("hw", "Higher-Order Functions"): "sml", ("hw", "Set Operations"): "sml", ("hw", "Checking relation properties"): "sml",
 ("hw", "Node Connectivity Relation is an Equivalence Relation"): "graphs", ("hw", "Algorithm complexities"): "complexity",
 ("hw", "Relations among polynomials"): "complexity", ("hw", "Structures"): "complexity"}
def classify(cid, part, sec, title, sid):
    if (sid, title) in OVERRIDE: return OVERRIDE[sid, title]
    R = SM if cid == "smai" else RULES[part]
    if part == "AI1" and re.search(r"Prolog", sec, re.I): return "prolog"
    for s in (title, sec):
        for t, r in R:
            if re.search(r, s): return t
    return None
