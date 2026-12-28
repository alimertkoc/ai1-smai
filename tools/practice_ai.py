"""AI 1 için sınav tarzında ekstra sorular. P(set, konu, başlık, giriş, [(soru, puan, çözüm), ...])"""
from solve import *
from svg import graph, tree
OUT = []
def P(s, topic, title, intro, parts): OUT.append((s, topic, title, intro, parts))
def c(x): return "<pre>" + x.strip("\n").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;") + "</pre>"
def ul(*x): return "<ul>" + "".join(f"<li>{i}</li>" for i in x) + "</ul>"
def tab(head, *rows): return "<table><tr>" + "".join(f"<th>{h}</th>" for h in head) + "</tr>" + "".join("<tr>" + "".join(f"<td>{d}</td>" for d in r) + "</tr>" for r in rows) + "</table>"

# ---------- Prolog ----------
P(1, "prolog", "Reachability in a Graph", "Consider the following Prolog program:" + c("""
edge(a,b).
edge(b,c).
edge(c,a).
edge(c,d).
path(X,Y) :- edge(X,Y).
path(X,Y) :- edge(X,Z), path(Z,Y).
"""), [
 ("Give all function and predicate constants with their arities that make up the first-order signature underlying this program.", 2, "Nullary function constants: a, b, c, d.<br>Binary predicate constants: edge, path."),
 ("Give the first 3 results that Prolog returns for the query <code>path(a,Y)</code>, in order.", 3, "Y=b (first clause), then Y=c, then Y=a. <br>The second clause gives Z=b, so <code>path(b,Y)</code> yields c; its own second clause calls <code>path(c,Y)</code>, whose first fact <code>edge(c,a)</code> yields a."),
 ("What happens for the queries <code>path(d,a)</code> and <code>path(a,e)</code>?", 3, "<code>path(d,a)</code> fails finitely: there is no edge starting in d.<br><code>path(a,e)</code> does not terminate: no path to e exists, but depth-first search follows the cycle a, b, c, a, … forever."),
 ("Interpret each clause as a formula of first-order logic. Can <code>¬path(a,e)</code> be derived from them? Explain in about 1 sentence.", 2, "No. The clauses only state sufficient conditions for path, so there are models in which path(a,e) is true; Prolog's “false” is negation as failure, not a logical consequence."),
])
P(2, "prolog", "Binary Trees", "We represent binary trees with labels at the inner nodes as Prolog terms: <code>leaf</code> is a tree, and <code>node(L,N,R)</code> is the tree with label N, left subtree L and right subtree R." + c("""
mystery(leaf,[]).
mystery(node(L,N,R),Xs) :-
   mystery(L,As), mystery(R,Bs), append(As,[N|Bs],Xs).
""") + "Here <code>append/3</code> is the usual concatenation of lists.", [
 ("What is returned for the query <code>mystery(node(node(leaf,1,leaf),2,node(leaf,3,leaf)),X)</code>?", 2, "X = [1,2,3]"),
 ("Explain in 1 sentence what <code>mystery(T,Xs)</code> computes.", 2, "Xs is the list of labels of T in in-order (left subtree, label, right subtree)."),
 ("Write a predicate <code>mirror(T,S)</code> that holds if S is the mirror image of T, i.e., left and right are swapped at every node.", 3, c("mirror(leaf,leaf).\nmirror(node(L,N,R),node(MR,N,ML)) :- mirror(L,ML), mirror(R,MR).")),
 ("Write a predicate <code>depth(T,D)</code> that computes the depth of T as a Prolog integer (<code>leaf</code> has depth 0). You may use <code>max/2</code> inside <code>is</code>.", 3, c("depth(leaf,0).\ndepth(node(L,_,R),D) :- depth(L,A), depth(R,B), D is max(A,B)+1.")),
])
P(3, "prolog", "Unary Numbers", "Consider the following Prolog program for unary natural numbers:" + c("""
isNat(zero).
isNat(s(N)) :- isNat(N).
add(X,zero,X).
add(X,s(Y),s(Z)) :- add(X,Y,Z).
"""), [
 ("Give all results of the query <code>add(X,Y,s(s(zero)))</code> in the order in which Prolog finds them.", 3, "1. X = s(s(zero)), Y = zero<br>2. X = s(zero), Y = s(zero)<br>3. X = zero, Y = s(s(zero))"),
 ("Define a predicate <code>leq(X,Y)</code> that holds if X ≤ Y. Use only <code>add</code>.", 2, c("leq(X,Y) :- add(X,_,Y).") + "X ≤ Y holds iff some number can be added to X to obtain Y."),
 ("Define a predicate <code>mul(X,Y,Z)</code> that holds if Z is the product of X and Y.", 3, c("mul(_,zero,zero).\nmul(X,s(Y),Z) :- mul(X,Y,W), add(X,W,Z).") + "This mirrors X·0 = 0 and X·(Y+1) = X + X·Y."),
 ("What changes for the query <code>isNat(X)</code> if we swap the first two clauses?", 2, "Originally it returns zero, s(zero), … one after the other. After swapping, Prolog always tries the recursive clause first and never reaches the fact, so it runs forever without any result."),
])
P(4, "prolog", "Propositional Logic in Prolog", "Consider the following Prolog program, in which propositional formulas are represented as Prolog terms and assignments as lists of pairs:" + c("""
look(X,[pair(X,V)|_],V).
look(X,[_|A],V) :- look(X,A,V).

eval(var(X),A,V) :- look(X,A,V).
eval(neg(F),A,V) :- eval(F,A,W), V is 1-W.
eval(and(F,G),A,V) :- eval(F,A,W), eval(G,A,U), V is W*U.
"""), [
 ("Give the Prolog term representing the formula ¬(p ∧ ¬q).", 2, "<code>neg(and(var(p),neg(var(q))))</code>"),
 ("What is returned for the query <code>eval(neg(and(var(p),neg(var(q)))),[pair(p,1),pair(q,0)],V)</code>?", 2, "V = 1−(1·(1−0)) = 0"),
 ("Extend the program with a clause for <code>or(F,G)</code> without using any new arithmetic predicate besides <code>is</code>.", 3, "Via De Morgan, for instance:" + c("eval(or(F,G),A,V) :- eval(neg(and(neg(F),neg(G))),A,V).") + "Alternatively: evaluate F to W and G to U and put <code>V is W+U-W*U</code>."),
 ("Which definition from the course does <code>eval</code> implement, and what is returned if a variable of the formula does not occur in the list?", 3, "It implements the value function 𝓘<sub>φ</sub> of propositional logic for the assignment φ given by the list. If a variable is missing, <code>look</code> reaches the empty list, no clause matches, and the query fails (φ is undefined there)."),
])
P(5, "prolog", "Analyzing a Prolog Program", "Consider the following Prolog program:" + c("""
pre([],_).
pre([X|Xs],[X|Ys]) :- pre(Xs,Ys).

foo(S,L) :- pre(S,L).
foo(S,[_|L]) :- foo(S,L).
"""), [
 ("Explain in 1 sentence each what <code>pre(S,L)</code> and <code>foo(S,L)</code> compute.", 3, "<code>pre(S,L)</code>: S is a prefix of L. <br><code>foo(S,L)</code>: S is a contiguous sublist of L."),
 ("How often does the query <code>foo([a],[a,b,a])</code> succeed? Explain.", 2, "Twice: once for the occurrence at the start of the list and once for the occurrence at the end."),
 ("How often does <code>foo([],[a,b])</code> succeed? Explain.", 2, "Three times: the empty list is a prefix of [a,b], of [b], and of []."),
 ("Now swap the two clauses of <code>foo</code>. For ground queries, how does this affect correctness and efficiency? Explain in about 2 sentences.", 3, "Correctness: no effect, because for finite ground lists both orders terminate and explore the same possibilities. Efficiency: occurrences are now found from the end of the list, so the whole list is traversed before the first test even if S is a prefix, and recursion no longer stops early."),
])

# ---------- Search ----------
POS = [
 dict(A=(2,0),B=(1,1),C=(3,1),D=(0,2),E=(2,2),F=(4,2),G=(0,3),H=(2,3),I=(4,3)),
 dict(A=(2,0),B=(.5,1),C=(2,1),D=(4,1),E=(0,2),F=(1.4,2),G=(2.8,2),H=(4,2),I=(1.4,3)),
 dict(A=(2,0),B=(1,1),C=(3,1),D=(0,2),E=(1.6,2),F=(2.9,2),G=(4,2),H=(1,3),I=(3.4,3)),
 dict(A=(2,0),B=(.5,1),C=(2,1),D=(3.6,1),E=(.5,2),F=(2.4,2),G=(4.2,2),H=(1.5,3),I=(3.6,3)),
 dict(A=(2,0),B=(1,1),C=(3,1),F=(0,2),D=(1.4,2),E=(2.7,2),G=(4,2),H=(1,3),I=(3.4,3))]
GR = [
 (dict(A=9,B=6,C=5,D=7,E=3,F=4,G=6,H=2,I=0),[("A","B",2),("A","C",4),("B","D",1),("B","E",5),("C","E",1),("C","F",3),("D","G",2),("D","H",7),("E","H",2),("F","I",6),("H","I",2)]),
 (dict(A=7,B=5,C=6,D=3,E=8,F=2,G=4,H=1,I=0),[("A","B",3),("A","C",1),("A","D",6),("B","E",1),("B","F",4),("C","F",7),("C","G",2),("D","H",2),("E","I",9),("F","I",3),("G","H",5),("H","I",1)]),
 (dict(A=10,B=7,C=4,D=8,E=5,F=6,G=3,H=2,I=0),[("A","B",1),("A","C",6),("B","D",2),("B","E",4),("C","F",1),("C","G",5),("D","H",9),("E","C",1),("E","H",3),("F","I",4),("G","I",2),("H","I",3)]),
 (dict(A=8,B=4,C=7,D=6,E=3,F=5,G=1,H=2,I=0),[("A","B",5),("A","C",2),("A","D",3),("B","E",2),("C","B",1),("C","F",3),("D","F",1),("D","G",8),("E","H",4),("F","H",3),("G","I",1),("H","I",2)]),
 (dict(A=6,B=5,C=3,D=4,E=2,F=6,G=1,H=3,I=0),[("A","B",1),("A","C",3),("B","D",1),("B","F",3),("C","E",4),("C","G",7),("D","E",1),("D","H",2),("E","G",2),("F","H",1),("G","I",2),("H","I",5)])]
EXTRA = [
 [("Now assume that I is the only goal node. Is h admissible? Is it consistent? Justify your answers.", 4, "h is admissible: the true costs to I are A 9, B 9, C 5, D 9, E 4, F 6, G ∞, H 2, I 0, and h never exceeds them.<br>h is not consistent: for the edge C→E with cost 1 we have h(C) = 5 &gt; 1 + h(E) = 4.")],
 [("Consider the search problem with states S = ℤ, actions {dbl, dec}, T(dbl,s) = {2s}, T(dec,s) = {s−1}, I = {3}, G = {11}. Give the state resulting from the action sequence dbl, dec, dbl.", 1, "3 → 6 → 5 → 10"),
  ("Give an optimal solution for that problem (all actions cost 1).", 2, "dbl, dbl, dec (3 → 6 → 12 → 11). No sequence of at most 2 actions reaches 11."),
  ("Explain whether depth-first search is a good choice for that problem.", 2, "No. The state space is infinite, so there are infinite paths: if dec is tried first, DFS visits 2, 1, 0, −1, … and never returns.")],
 [("Assume that I is the only goal node. Show that h is not admissible, and change as few values as possible so that it becomes admissible.", 4, "h(F) = 6 but the true cost from F is 4; h(G) = 3 but the true cost from G is 2. Both must be lowered, e.g., h(F) = 4 and h(G) = 2. All other values are already at most the true cost, so two changes suffice.")],
 [("For n &gt; 0 consider the search problem whose states are the finite strings over {0,1}, whose actions a₀, a₁ append 0 or 1 and b removes the last character (if there is one), with the empty string as initial state. Goals are the strings of length n in which no two neighboring characters are equal. How many goal states are there?", 1, "2: the strings 0101… and 1010… of length n."),
  ("Which goal does BFS find first for n = 4 if actions are tried in the order a₀, a₁, b?", 1, "0101. The strings of length 4 are generated in lexicographic order."),
  ("Give a non-trivial admissible heuristic for this problem and explain why it is admissible.", 3, "h(s) = |n − length(s)|. Every action changes the length by exactly 1, so at least that many actions are needed. (It is not perfect: it ignores wrong characters that must be removed first.)")],
 [("Let b be the branching factor, d the depth of the shallowest solution and m the maximal depth. Give the space complexity of BFS and of DFS, and explain in 1–2 sentences how iterative deepening combines their advantages.", 3, "BFS: O(b<sup>d</sup>), DFS: O(b·m). Iterative deepening runs depth-limited DFS with growing limits. So it needs only O(b·d) space, but is complete and finds a shallowest solution like BFS; the repeated work does not change the time complexity O(b<sup>d</sup>)."),
  ("Let h₁ and h₂ be admissible heuristics. Which of max(h₁,h₂), h₁+h₂, (h₁+h₂)/2 are always admissible? Which of the admissible ones would you use?", 2, "max(h₁,h₂) and (h₁+h₂)/2 are always admissible; the sum may overestimate. Use the maximum, because it dominates the other one.")],
]
NAME = dict(dfs="depth-first search", bfs="breadth-first search", ucs="uniform-cost search", greedy="greedy search", astar="A*-search")
for i, ((h, e), pos, ex) in enumerate(zip(GR, POS, EXTRA), 1):
    P(i, "search", "Search Algorithms: " + ["Admissibility and Consistency", "An Infinite State Space", "Repairing a Heuristic", "Searching for Strings", "Complexity and Dominance"][i-1], "Consider the directed graph below. Every node is labeled with n : h(n), where n is its name and h(n) its value for heuristic h. Every edge is labeled with its cost." + graph(pos, h, e) +
      "<p>Assume you have already expanded the root node A. In problems 1–5, list the <b>next 4 nodes</b> that will be expanded by the respective algorithm. If there is a tie, break it in alphabetical order. Never expand the same node twice.</p>",
      [(NAME[a], p, ", ".join(expand(e, h, a))) for a, p in zip(NAME, (1, 1, 2, 2, 2))] + ex)

# ---------- Games ----------
T1 = {"A":"BCD","B":"EFG","C":"HIJ","D":"KLM","I":"NO"}
MM = "Consider the following minimax game tree for the <b>%s</b> player's turn. The values at the leaves are the static evaluation function values of those states%s"
MISS = "; some of those values are currently missing."
P(1, "games", "Minimax", MM % ("maximizing", MISS) + tree(T1, dict(F=6,G=8,H=6,N=7,O=3,J=4,K=9,L=3,M=2)), [
 ("Label the nodes I and C with their minimax values.", 2, "I: max(7,3) = 7, C: min(6,7,4) = 4"),
 ("Give every possible label for E that results in the player definitely choosing move B, no matter how ties are broken.", 2, "Any label &gt; 4. The other moves have the values 4 (C) and 2 (D), and min(E,6,8) &gt; 4 iff E &gt; 4."),
 ("Now assume E is labeled with 5, and we use αβ-pruning, expanding child nodes in alphabetical order. Which nodes are pruned?", 3, "O and M.<br>B has value 5. At C, H gives β = 6; N = 7 ≥ 6 cuts off O. At D, L = 3 ≤ 5 cuts off M."),
])
P(2, "games", "Minimax for the Minimizing Player", MM % ("minimizing", MISS) + tree(T1, dict(F=3,G=5,H=6,N=4,O=8,J=2,K=7,L=1,M=9), mx=False), [
 ("Label the nodes I and C with their minimax values.", 2, "I is a Min node: min(4,8) = 4. C is a Max node: max(6,4,2) = 6."),
 ("If possible, label E with a value that results in the player definitely choosing move C. Otherwise, argue why that is impossible.", 2, "Any value &gt; 6, e.g., 7. Then B has value &gt; 6, C has value 6, and D has value 9, so the minimizing player chooses C."),
 ("Now assume E is labeled with 4, and we use αβ-pruning, expanding child nodes in alphabetical order. Which nodes are pruned?", 3, "I (with its children N and O), J, L, and M.<br>B has value 5. At the Max node C, H = 6 ≥ 5 already suffices. At D, K = 7 ≥ 5 already suffices."),
])
T3 = {"A":"BCD","B":"EF","C":"GHI","D":"JK","E":"LM","H":"NO","K":"PQ"}
P(3, "games", "Minimax and Move Ordering", MM % ("maximizing", ".") + tree(T3, dict(L=3,M=6,F=4,G=7,N=2,O=5,I=3,J=8,P=6,Q=9)), [
 ("Give the minimax values of B, C, and D. Which move will the player choose?", 2, "B: min(max(3,6),4) = 4, C: min(7,max(2,5),3) = 3, D: min(8,max(6,9)) = 8. The player chooses D."),
 ("Change the label of a single leaf such that the player definitely chooses B.", 2, "Set J to any value &lt; 4, e.g., 1. Then D has a value &lt; 4 while B has value 4 and C value 3."),
 ("Show that αβ-pruning prunes nothing if child nodes are expanded in alphabetical order.", 2, "After B: α = 4. At C, the values 7 and 5 (β is 7 at H; neither N nor O reaches it) are &gt; 4, and I is the last child. At D, J = 8 &gt; 4 and P = 6 &lt; β = 8, so K must be evaluated completely."),
 ("Which nodes are pruned if we expand child nodes in reverse alphabetical order? What do you conclude?", 3, "D is evaluated first and yields 8. At C, I = 3 ≤ 8 prunes H (with N, O) and G. At B, F = 4 ≤ 8 prunes E (with L, M). So the effect of αβ-pruning depends heavily on the move ordering: good moves should be tried first."),
])
P(4, "games", "Minimax Applicability", "Consider the following game: There is a pile of n &gt; 0 coins. Two players take turns, each removing 1 or 2 coins. The player who takes the last coin wins (utility 1 for a win and −1 for a loss of player Max). Max moves first.", [
 ("Explain why minimax can be used to find an optimal strategy.", 2, "It is a two-player, zero-sum, deterministic game with full information and alternating moves, and it is finite because the pile shrinks with every move."),
 ("Give the minimax values of the initial states for n = 1, 2, 3, 4.", 2, "1, 1, −1, 1. For n = 3, every move leaves 1 or 2 coins, from which Min wins immediately."),
 ("Which move does Max choose for n = 4? For which n does Max lose against optimal play?", 2, "Take 1 coin, leaving 3. Max loses exactly if n is a multiple of 3: whatever Max takes, Min can complete the round to 3 coins."),
 ("Now a player may also put 1 coin back instead of taking coins. How does this affect the applicability of minimax?", 2, "The game is no longer guaranteed to be finite (e.g., take 1, put 1 back, take 1, …), so the game tree has infinite branches and plain minimax search does not terminate."),
])
P(5, "games", "Minimax and Evaluation Functions", MM % ("maximizing", MISS) + tree({"A":"BCD","B":"EFG","C":"HIJ","D":"KLM","G":"NO"}, dict(E=4,F=7,N=1,O=6,H=2,I=9,J=8,L=5,M=6)), [
 ("Label the nodes G, B, and C with their minimax values.", 2, "G: 6, B: min(4,7,6) = 4, C: min(2,9,8) = 2"),
 ("Give all labels for K for which the player definitely chooses D.", 2, "Any label &gt; 4, because then min(K,5,6) &gt; 4."),
 ("Now assume K is labeled with 3, and we use αβ-pruning, expanding child nodes in alphabetical order. Which nodes are pruned?", 2, "I and J (since H = 2 ≤ 4), and L and M (since K = 3 ≤ 4)."),
 ("Explain in about 2 sentences why one uses an evaluation function with a depth limit, and one problem this causes.", 2, "Complete game trees are usually far too big, so search is cut off at some depth and the states there are assessed heuristically. Relevant events just beyond the limit are missed (horizon effect); quiescence search extends the search in such unstable states."),
])

# ---------- CSP ----------
r = range
D1 = dict(a=r(4), b=r(4), c=r(4), d=r(7)); C1 = [lambda a,b,c,d: a<b, lambda a,b,c,d: d==2*c, lambda a,b,c,d: b+c<4, lambda a,b,c,d: a+d>3]
assert csp(D1, C1) == [dict(a=0,b=1,c=2,d=4)]
P(1, "csp", "Solving and Propagation", "Consider the following binary CSP:" + ul("V = {a, b, c, d}", "D<sub>a</sub> = D<sub>b</sub> = D<sub>c</sub> = {0,1,2,3}, D<sub>d</sub> = {0,1,2,3,4,5,6}", "Constraints: a &lt; b, d = 2c, b + c &lt; 4, a + d &gt; 3"), [
 ("Give an inconsistent total assignment.", 1, "Any total assignment that is not a solution, e.g., a = b = c = d = 0."),
 ("Give the unique solution.", 2, "a = 0, b = 1, c = 2, d = 4"),
 ("For which of the pairs (a,b), (b,a), (c,d), (d,c) is the first variable arc-consistent relative to the second?", 2, "Only (c,d): every c has the partner d = 2c.<br>(a,b) fails for a = 3, (b,a) fails for b = 0, (d,c) fails for the odd values of d."),
 ("Assume we have assigned b = 2. Give the domains of the other variables after forward checking.", 2, "D<sub>a</sub> = {0,1}, D<sub>c</sub> = {0,1}, D<sub>d</sub> = {0,…,6}. There is no constraint between b and d, so D<sub>d</sub> does not change."),
 ("Now continue by enforcing arc consistency. What do you observe?", 2, "c ∈ {0,1} reduces D<sub>d</sub> to {0,2} via d = 2c. Then a + d ≤ 1 + 2 = 3, so a + d &gt; 3 empties D<sub>a</sub>. Thus b = 2 cannot be extended to a solution, which forward checking alone did not detect."),
])
P(2, "csp", "Modeling", "Five exams E₁,…,E₅ must be scheduled on the days 1, 2, 3, 4. No student may have two exams on the same day: some students take E₁, E₂ and E₃, and some take E₃ and E₄. E₅ must take place on a later day than E₁. The room is available for at most 2 exams per day.", [
 ("Model this problem as a (not necessarily binary) constraint satisfaction problem ⟨V, D, C⟩.", 5, "V = {E₁,…,E₅}, D<sub>v</sub> = {1,2,3,4} for all v ∈ V.<br>Constraints: E₁≠E₂, E₁≠E₃, E₂≠E₃, E₃≠E₄, E₁&lt;E₅, and for all i&lt;j&lt;k: not (E<sub>i</sub> = E<sub>j</sub> = E<sub>k</sub>)."),
 ("Briefly explain how the solutions correspond to schedules.", 1, "A solution α corresponds to the schedule in which exam E<sub>i</sub> takes place on day α(E<sub>i</sub>)."),
 ("Is your CSP binary? If not, which constraints are responsible?", 1, "No. The room constraints relate 3 variables each."),
 ("Give a solution.", 1, "E.g., E₁=1, E₂=2, E₃=3, E₄=1, E₅=2. Days 1 and 2 hold 2 exams, day 3 holds 1."),
])
D3 = dict(a=r(4), b=r(4), c=r(6), d=r(6)); C3 = [lambda a,b,c,d: a+b==c, lambda a,b,c,d: c<d, lambda a,b,c,d: a>b+1, lambda a,b,c,d: b*d>4]
assert csp(D3, C3) == [dict(a=3,b=1,c=4,d=5)]
P(3, "csp", "Assignments and Solutions", "Consider the CSP given by" + ul("Variables: {a, b, c, d}", "Domains: D<sub>a</sub> = D<sub>b</sub> = {0,1,2,3} and D<sub>c</sub> = D<sub>d</sub> = {0,1,2,3,4,5}", "Constraints: (i) a + b = c, (ii) c &lt; d, (iii) a &gt; b + 1, (iv) b·d &gt; 4"), [
 ("Which constraints make this CSP non-binary?", 1, "Only (i)."),
 ("Give the unique solution.", 2, "a = 3, b = 1, c = 4, d = 5"),
 ("Which statements are true?<br>□ The assignment a = 2, b = 0 is consistent.<br>□ The assignment b = 1, c = 5 is consistent.<br>□ The assignment a = 3, b = 1, c = 4, d = 4 is total and consistent.", 2, "The first two. No constraint relates only b and c, so b = 1, c = 5 violates nothing (although it cannot be extended to a solution). The third is total but violates c &lt; d."),
 ("Give an equivalent binary CSP.", 3, "Replace (i) by a new variable p with domain D<sub>p</sub> = {(x,y) | x,y ∈ {0,1,2,3}, x + y ≤ 5} and the binary constraints a = p₁, b = p₂, and c = p₁ + p₂. The other constraints stay. Every solution extends uniquely by p = (a,b)."),
])
P(4, "csp", "Relating CSP and SAT", "Consider the map coloring problem for the regions W, X, Y, Z with the neighboring pairs W–X, W–Y, X–Y, Y–Z, and the colors r, g.", [
 ("Model the problem as a CSP and explain why it has no solution.", 2, "V = {W,X,Y,Z}, all domains {r,g}, constraints W≠X, W≠Y, X≠Y, Y≠Z. W, X, Y are pairwise neighbors and would need 3 different colors."),
 ("Now we add the color b. Give a set of propositional variables and a CNF formula that is satisfiable iff the coloring problem with 3 colors is solvable.", 4, "Variables P<sub>v,c</sub> for v ∈ V, c ∈ {r,g,b} (“v has color c”), i.e., 12 variables.<br>For every v: P<sub>v,r</sub> ∨ P<sub>v,g</sub> ∨ P<sub>v,b</sub> (at least one color).<br>For every v and every pair c≠c′: ¬P<sub>v,c</sub> ∨ ¬P<sub>v,c′</sub> (at most one color).<br>For every neighboring pair v,w and every c: ¬P<sub>v,c</sub> ∨ ¬P<sub>w,c</sub>."),
 ("How many clauses does your formula have?", 1, "4 + 4·3 + 4·3 = 28"),
 ("Given a solution α of the CSP, give the corresponding satisfying assignment φ.", 1, "φ(P<sub>v,c</sub>) = T iff α(v) = c"),
])
P(5, "csp", "Constraint Graphs", "Consider a binary CSP with variables a, b, c, d, e, f, each with domain {0,1,2}, and the constraints a≠b, b≠c, a≠c, c&lt;d, d≠e, d≠f.", [
 ("Draw the constraint graph. Is it acyclic?", 2, "Edges: a–b, b–c, a–c, c–d, d–e, d–f. It is not acyclic: a, b, c form a cycle."),
 ("Give a smallest cutset and explain how cutset conditioning uses it.", 2, "E.g., {a} (also {b} or {c}). For each of the 3 values of a, we reduce the neighbors' domains by forward checking and solve the remaining acyclic CSP with the efficient algorithm for acyclic constraint graphs."),
 ("Give the domains of c and d after making c and d arc-consistent relative to each other.", 2, "D<sub>c</sub> = {0,1}, D<sub>d</sub> = {1,2}"),
 ("Starting from these domains, which variable(s) may backtracking search with the minimum remaining values heuristic assign first? How does the degree heuristic break the tie?", 2, "c or d, both with 2 remaining values. Both occur in 3 constraints with unassigned variables (c with a, b, d; d with c, e, f), so the degree heuristic does not decide either, and we may pick any of them."),
])

# ---------- Propositional logic ----------
imp = lambda p, q: not p or q
assert models(lambda p,q,r: imp(p,q) and imp(q,not r) and (p or r), "pqr") == ["TTF", "FFT"]
P(1, "prop", "Propositional Logic", "Consider the formula A = (p ⇒ q) ∧ (q ⇒ ¬r) ∧ (p ∨ r) using the propositional variables p, q, r.", [
 ("Give all satisfying assignments for A.", 2, "⟨φ(p),φ(q),φ(r)⟩ ∈ {⟨T,T,F⟩, ⟨F,F,T⟩}"),
 ("Give a formula in DNF that is equivalent to A.", 2, "(p ∧ q ∧ ¬r) ∨ (¬p ∧ ¬q ∧ r)"),
 ("Give a formula B such that A ∧ B is unsatisfiable and A ∨ B is valid.", 2, "B = ¬A (every correct answer is equivalent to it)."),
 ("Is A ⇒ (p ⇔ q) valid? Justify.", 2, "Yes. In both satisfying assignments of A, p and q have the same value; for all other assignments the implication holds trivially."),
])
P(2, "prop", "SAT Solving", "Consider the clause set Δ = {p ∨ q, ¬p ∨ q ∨ r, ¬q ∨ r, ¬r ∨ s, ¬r ∨ ¬s ∨ p}.", [
 ("Explain the unit propagation rule used in DPLL.", 2, "If there is a unit clause, i.e., a clause with a single literal l, then l must be true. Remove all clauses containing l, and remove the complement of l from all other clauses."),
 ("Run DPLL on Δ. Choose splitting variables in alphabetical order and try the value T first. Give all steps.", 4, "No unit clauses, so split on p = T: {q ∨ r, ¬q ∨ r, ¬r ∨ s}. <br>No unit clauses, so split on q = T: {r, ¬r ∨ s}.<br>Unit propagation r = T: {s}. Unit propagation s = T: {}.<br>Δ is satisfiable, e.g., by p = q = r = s = T."),
 ("Is there a satisfying assignment with r = F? Justify.", 2, "No. ¬q ∨ r forces q = F, then p ∨ q forces p = T, and then ¬p ∨ q ∨ r is violated."),
])
P(3, "prop", "Satisfiability and Validity", "Prove or refute each of the following statements about propositional logic.", [
 ("The formula ((p ⇒ q) ∧ (r ⇒ ¬q)) ⇒ (p ⇒ ¬r) is valid.", 3, "True. Assume the premise and p. Then q holds. If r held, ¬q would follow, a contradiction. So ¬r."),
 ("If A ∨ B is valid, then A is valid or B is valid.", 2, "False: A = p, B = ¬p."),
 ("If A ⇒ B is valid and A is satisfiable, then B is satisfiable.", 2, "True. Take an assignment φ satisfying A. Since A ⇒ B is true under φ, B is also true under φ."),
])
assert models(lambda p,q,r: imp(p and imp(q,r), q and r), "pqr") == ["TTT","TTF","FTT","FTF","FFT","FFF"]
P(4, "prop", "Tableaux for Propositional Logic", "Consider the formula A = (p ∧ (q ⇒ r)) ⇒ (q ∧ r).", [
 ("Give a saturated tableau for A<sup>F</sup>.", 4, "A<sup>F</sup><br>(p ∧ (q ⇒ r))<sup>T</sup>, (q ∧ r)<sup>F</sup><br>p<sup>T</sup>, (q ⇒ r)<sup>T</sup><br>Branch on (q ∧ r)<sup>F</sup>:" + ul("q<sup>F</sup>: branch on (q ⇒ r)<sup>T</sup>: q<sup>F</sup> (open) | r<sup>T</sup> (open)", "r<sup>F</sup>: branch on (q ⇒ r)<sup>T</sup>: q<sup>F</sup> (open) | r<sup>T</sup> (closed with r<sup>F</sup>)")),
 ("What does the tableau tell us about the validity of A?", 1, "A is not valid, because the saturated tableau for A<sup>F</sup> has open branches."),
 ("Read off all falsifying assignments for A.", 2, "p<sup>T</sup>, q<sup>F</sup> with r arbitrary: ⟨T,F,T⟩ and ⟨T,F,F⟩. (The open branch with r<sup>F</sup> and q<sup>F</sup> yields the second one again.)"),
])
P(5, "prop", "Resolution and Normal Forms", "Consider the formula A = ((p ⇒ q) ∧ (q ⇒ r) ∧ p) ⇒ (r ∨ s).", [
 ("Give the clause set needed to prove A by resolution.", 2, "The CNF of ¬A: {¬p ∨ q}, {¬q ∨ r}, {p}, {¬r}, {¬s}"),
 ("Prove A by resolution.", 3, "{¬q ∨ r} and {¬r} give {¬q}.<br>{¬p ∨ q} and {¬q} give {¬p}.<br>{¬p} and {p} give the empty clause. So ¬A is unsatisfiable and A is valid. (¬s is not needed.)"),
 ("Assume C is a formula in DNF. Explain how to obtain a CNF of ¬C efficiently.", 2, "By De Morgan: swap all ∧ and ∨ and negate every literal. This is linear in the size of C."),
])

# ---------- First-order logic ----------
P(1, "fol", "Modeling in First-Order Logic", "Consider the following situation:" + ul("Some individuals are persons, some are books.", "Persons may borrow books.", "Every book has exactly one title page, which we want to obtain by a function.", "Alice is a person."), [
 ("Give a signature, i.e., a list of function/predicate symbols with arity.", 3, "Unary predicate symbols: p (person), b (book). Binary predicate symbol: r (borrows). Unary function symbol: t (title page of). Nullary function symbol: alice."),
 ("Formalize: (1) Only persons borrow something, and only books are borrowed. (2) Alice has borrowed every book that nobody else has borrowed.", 4, "(1) ∀x.∀y. r(x,y) ⇒ p(x) ∧ b(y)<br>(2) ∀y. (b(y) ∧ ¬∃x. ¬(x = alice) ∧ r(x,y)) ⇒ r(alice,y)"),
 ("Give a model of the signature with a universe as small as possible in which both formulas and ∃y. b(y) are true.", 3, "D = {1}, 𝓘(alice) = 1, 𝓘(t) = {1 ↦ 1}, 𝓘(p) = 𝓘(b) = {1}, 𝓘(r) = {(1,1)}. Nothing forbids an individual from being both a person and a book."),
])
P(2, "fol", "Proving in Natural Deduction", "Consider first-order logic with unary predicate symbols P and Q.", [
 ("Prove the following formula in the natural deduction calculus:<br>(∀x. P(x) ∧ Q(x)) ⇒ ((∀x. P(x)) ∧ (∃y. Q(y)))", 6, "1. Assume ∀x. P(x) ∧ Q(x). &nbsp; [assumption]<br>2. P(c) ∧ Q(c) for an arbitrary new c. &nbsp; [∀E, 1]<br>3. P(c) &nbsp; [∧E<sub>l</sub>, 2]<br>4. ∀x. P(x) &nbsp; [∀I, 3; c is not free in the open assumption 1]<br>5. Q(c) &nbsp; [∧E<sub>r</sub>, 2]<br>6. ∃y. Q(y) &nbsp; [∃I, 5]<br>7. (∀x. P(x)) ∧ (∃y. Q(y)) &nbsp; [∧I, 4, 6]<br>8. The claim &nbsp; [⇒I, discharging 1]"),
 ("Does the proof still work semantically if we allowed models with an empty universe? Explain in 1–2 sentences.", 2, "No. In an empty universe ∀x. P(x) ∧ Q(x) is trivially true, but ∃y. Q(y) is false. This is why first-order models require a non-empty universe."),
])
P(3, "fol", "Tableaux Calculus", "Consider first-order logic with a binary predicate symbol R.", [
 ("Prove the formula (∃x.∀y. R(x,y)) ⇒ (∀v.∃u. R(u,v)) using the tableau calculus.", 6, "((∃x.∀y. R(x,y)) ⇒ (∀v.∃u. R(u,v)))<sup>F</sup><br>(∃x.∀y. R(x,y))<sup>T</sup><br>(∀v.∃u. R(u,v))<sup>F</sup><br>(∀y. R(c,y))<sup>T</sup> &nbsp; with a new Skolem constant c<br>(∃u. R(u,d))<sup>F</sup> &nbsp; with a new Skolem constant d<br>R(c,Y)<sup>T</sup> &nbsp; with a metavariable Y<br>R(U,d)<sup>F</sup> &nbsp; with a metavariable U<br>Closed by the substitution [d/Y], [c/U]."),
 ("Give a model that refutes the converse (∀v.∃u. R(u,v)) ⇒ (∃x.∀y. R(x,y)).", 3, "D = {0,1}, 𝓘(R) = {(0,0),(1,1)}. Every v has the partner u = v, but no x is related to both 0 and 1."),
])
P(4, "fol", "Unification and Predicate Logic", "We use function symbols f, h (binary), g (unary), a (nullary) and variables X, Y, Z.", [
 ("Compute a most general unifier of f(X, g(Y)) and f(g(Z), X), or argue that none exists.", 2, "Decomposition: X = g(Z), g(Y) = X. Eliminating X gives g(Y) = g(Z), so Y = Z. Mgu: [g(Z)/X], [Z/Y]."),
 ("The same for h(X, g(X)) and h(Y, Y).", 2, "Decomposition: X = Y, g(X) = Y. Eliminating X gives g(Y) = Y, which fails by the occurs check. There is no unifier."),
 ("The same for f(X, f(Y, g(X))) and f(g(Y), f(a, Z)).", 2, "X = g(Y), Y = a, g(X) = Z. Mgu: [a/Y], [g(a)/X], [g(g(a))/Z]."),
 ("Prove or refute: If a formula A with one free variable x is satisfiable, then ∀x.A is satisfiable.", 3, "False. Take A = (P(x) ∧ ∃y.¬P(y)). It is satisfiable, e.g., with D = {0,1}, 𝓘(P) = {0}, φ(x) = 0. But ∀x.A implies both ∀x.P(x) and ∃y.¬P(y), a contradiction."),
])
P(5, "fol", "Resolution", "Consider the signature with unary predicate symbols P, Q, binary predicate symbol R, unary function symbol f, and nullary function symbol a.", [
 ("Prove the following formula using first-order resolution:<br>((∀x. P(x) ⇒ Q(x)) ∧ (∀x. Q(x) ⇒ R(x,f(x))) ∧ P(a)) ⇒ ∃y. R(a,y)", 7, "Negating and transforming to CNF gives the clauses<br>(1) ¬P(X) ∨ Q(X), (2) ¬Q(Z) ∨ R(Z,f(Z)), (3) P(a), (4) ¬R(a,Y).<br>(2)+(4) with [a/Z], [f(a)/Y]: (5) ¬Q(a)<br>(1)+(5) with [a/X]: (6) ¬P(a)<br>(3)+(6): empty clause."),
 ("Why does the negated conclusion ¬∃y. R(a,y) not introduce a Skolem term?", 1, "It is equivalent to ∀y. ¬R(a,y), and universally quantified variables simply become clause variables. Only existential quantifiers are skolemized."),
])

# ---------- Knowledge representation ----------
P(1, "kr", "ALC", "Consider the following ALC signature:" + ul("concept symbols: p (person), b (book), n (novel)", "role symbols: r (has read), w (has written)"), [
 ("Give an ABox stating that Kafka is a person who has written the novel Prozess, and that the person Alice has read it.", 2, "Kafka : p, Prozess : n, Kafka w Prozess, Alice : p, Alice r Prozess"),
 ("Give a TBox stating that every novel is a book and that only persons write anything.", 2, "n ⊑ b, ∃w.⊤ ⊑ p"),
 ("Give a concept for the persons who have written a book but have only read novels.", 2, "p ⊓ ∃w.b ⊓ ∀r.n"),
 ("Translate the concept ∀r.∃w.b to first-order logic.", 2, "∀y. r(x,y) ⇒ ∃z. w(y,z) ∧ b(z), with free variable x"),
])
P(2, "kr", "ALC Semantics", "Consider the ALC model with domain {1,2,3,4}, ⟦A⟧ = {1,2}, ⟦B⟧ = {2,3}, ⟦r⟧ = {(1,2),(1,3),(2,4),(3,3)}.", [
 ("Compute ⟦A ⊓ B̄⟧.", 1, "{1}"),
 ("Compute ⟦∃r.B⟧.", 2, "{1,3}: 1 has the successors 2 and 3, 3 has the successor 3; 2 only has 4, and 4 has none."),
 ("Compute ⟦∀r.B⟧.", 2, "{1,3,4}: 4 is included because it has no r-successors."),
 ("Is the axiom ∀r.B ⊑ ∃r.B true in this model? If not, which concept axiom would exclude such counterexamples?", 2, "No, because of 4. Adding ⊤ ⊑ ∃r.⊤ (everything has an r-successor) guarantees it."),
])
P(3, "kr", "Tableau Calculus for ALC", "We use concept symbols C, D and a role symbol r.", [
 ("Show with the ALC tableau calculus that ∀r.(C ⊓ D) ⊓ ∃r.D̄ is inconsistent.", 4, "x : ∀r.(C ⊓ D) ⊓ ∃r.D̄<br>x : ∀r.(C ⊓ D) &nbsp; and &nbsp; x : ∃r.D̄ &nbsp; [⊓]<br>x r y, y : D̄ &nbsp; [∃, new y]<br>y : C ⊓ D &nbsp; [∀, using x r y]<br>y : C, y : D &nbsp; [⊓]<br>Contradiction: y : D and y : D̄. All branches are closed, so the concept is inconsistent."),
 ("Prove or refute: ∃r.(C ⊓ D) ⊑ ∃r.C ⊓ ∃r.D holds in all models.", 2, "True. If x has an r-successor y in C ⊓ D, then the same y shows x ∈ ∃r.C and x ∈ ∃r.D."),
 ("Prove or refute: ∃r.C ⊓ ∃r.D ⊑ ∃r.(C ⊓ D) holds in all models.", 2, "False. Domain {1,2,3}, ⟦r⟧ = {(1,2),(1,3)}, ⟦C⟧ = {2}, ⟦D⟧ = {3}. Then 1 is in the left but not in the right concept."),
])
P(4, "kr", "Description Logic", "Consider the following ALC setting:" + ul("concepts: d (dog), c (cat), h (human)", "relations: o (owns), f (is afraid of)"), [
 ("Give a concept for the humans who own a dog that is afraid of some cat.", 2, "h ⊓ ∃o.(d ⊓ ∃f.c)"),
 ("Give a TBox that formalizes that nothing is both a dog and a cat, and that cats are only afraid of dogs.", 2, "d ⊓ c ⊑ ⊥, c ⊑ ∀f.d"),
 ("Give the negation normal form of the complement of ∃o.(d ⊓ ∀f.c).", 2, "∀o.(d̄ ⊔ ∃f.c̄)"),
 ("Assume we add inverse roles: x r⁻¹ y holds iff y r x. State that dogs cannot own anything and that every dog is owned by a human.", 2, "d ⊑ ∀o.⊥, d ⊑ ∃o⁻¹.h"),
])
P(5, "kr", "ALC and First-Order Logic", "Consider ALC with concept symbols s (student), c (course), e (exam) and roles t (takes), h (has).", [
 ("Translate the axiom s ⊑ ∃t.(c ⊓ ∃h.e) to first-order logic.", 2, "∀x. s(x) ⇒ ∃y. t(x,y) ∧ c(y) ∧ ∃z. h(y,z) ∧ e(z)"),
 ("Express in ALC, if possible: ∀x.∀y. (s(x) ∧ t(x,y)) ⇒ c(y).", 2, "s ⊑ ∀t.c"),
 ("Express in ALC, if possible: the concept of all individuals that take themselves, i.e., t(x,x).", 2, "This is not possible. ALC concepts can only speak about successors along roles and have no variables to say that a successor is the individual itself."),
 ("Why is ALC often preferred over first-order logic for ontologies, although it is less expressive?", 2, "Its reasoning problems (consistency, subsumption, instance test) are decidable, whereas validity in first-order logic is only semi-decidable. So reasoners always terminate."),
])

# ---------- Planning ----------
P(1, "planning", "Planning Deliveries in STRIPS", "A drone starts at the depot H and must deliver package 1 to X and package 2 to Y and then return to H. Both packages are initially at H. The drone can carry one package at a time and can fly directly between any two different locations L = {H, X, Y}. We use the facts <code>at(o,l)</code>, <code>holds(o)</code>, <code>drone(l)</code>, <code>free</code> for o ∈ {1,2} and l ∈ L.", [
 ("Give the initial state and the goal.", 2, "I = {at(1,H), at(2,H), drone(H), free}<br>G = {at(1,X), at(2,Y), drone(H)}"),
 ("Define the actions fly(l,m), pick(o,l), drop(o,l) by their precondition, add list, and delete list.", 4, tab(["action","pre","add","del"],["fly(l,m), l≠m","drone(l)","drone(m)","drone(l)"],["pick(o,l)","drone(l), at(o,l), free","holds(o)","at(o,l), free"],["drop(o,l)","drone(l), holds(o)","at(o,l), free","holds(o)"])),
 ("Give an optimal plan.", 2, "pick(1,H), fly(H,X), drop(1,X), fly(X,H), pick(2,H), fly(H,Y), drop(2,Y), fly(Y,H). Its length is 8."),
 ("Why do we need the fact <code>free</code> instead of requiring that <code>holds(1)</code> and <code>holds(2)</code> are absent?", 1, "STRIPS preconditions can only require facts to be true. So “holds nothing” must be represented by a separate positive fact."),
 ("Give the value of h⁺ for the initial state.", 2, "6: pick(1,H), pick(2,H), fly(H,X), fly(H,Y), drop(1,X), drop(2,Y). Without deletes, <code>free</code> and drone(H) stay true."),
])
P(2, "planning", "STRIPS and Relaxation", "Consider the STRIPS task given by" + ul("facts: {a, b, c}", "actions: p = ⟨{a},{b},{a}⟩, q = ⟨{b},{c},{b}⟩, r = ⟨{c},{a},∅⟩, where each action is given as a triple of preconditions, add list, and delete list", "initial state: {a}", "goal: {a, c}"), [
 ("Give an optimal plan.", 2, "p, q, r, visiting {b}, {c}, {a,c}"),
 ("Give an optimal delete-relaxed plan.", 2, "p, q, visiting {a,b}, {a,b,c}"),
 ("Give an optimal only-adds-relaxed plan.", 2, "q. Preconditions and deletes are ignored, and only c is missing."),
 ("Compare the three plan lengths and explain what this says about the resulting heuristics.", 2, "3 ≥ 2 ≥ 1. Both relaxations yield admissible heuristics, since every real plan is also a relaxed plan. Delete relaxation ignores less and is therefore at least as informed as only-adds."),
])
P(3, "planning", "Partial Order Planning", "Consider a planning task with initial state ∅, goal {smooth}, and the actions" + tab(["action","pre","add","del"],["wash","∅","clean","dry"],["tumble","∅","dry","∅"],["iron","clean, dry","smooth","∅"]), [
 ("Give all causal links of a partially ordered plan that uses each action once.", 3, "wash –clean→ iron, tumble –dry→ iron, iron –smooth→ Finish"),
 ("Which step clobbers which causal link, and why?", 2, "wash clobbers tumble –dry→ iron: it deletes dry and, without further ordering, could be executed between tumble and iron."),
 ("Explain how promotion or demotion resolves the conflict here.", 2, "Demotion: order wash before tumble. Promotion (wash after iron) is impossible, because iron needs clean from wash."),
 ("Give all linearizations of the resulting plan.", 1, "Only one: wash, tumble, iron."),
])
P(4, "planning", "Admissible Heuristics", "An elevator is on floor 0 or 1 and can hold up to 2 passengers. Initially n passengers wait on floor 0, and the elevator is there. The goal is that all passengers have left the elevator on floor 1. Moving the elevator, one passenger boarding, and one passenger leaving are one action each. For a state s, let w be the number of passengers waiting on floor 0 and b the number of passengers in the elevator.<br>Argue for each heuristic whether it is admissible.", [
 ("h₁(s) = w", 2, "Admissible. Every waiting passenger still has to board, and each boarding is a separate action."),
 ("h₂(s) = 2w + b", 2, "Admissible. Every waiting passenger must board and leave (2 actions), and every passenger in the elevator must leave (1 action)."),
 ("h₃(s) = 4w", 2, "Not admissible. For w = 2, b = 0 and the elevator on floor 0, the plan board, board, move, leave, leave has length 5, but h₃(s) = 8."),
 ("Which of the admissible heuristics would you use for A* and why?", 1, "h₂, because it dominates h₁ (h₂ ≥ h₁ in every state)."),
 ("Which relaxation of the problem has h₂ as its perfect heuristic?", 2, "Drop the elevator's position and capacity: boarding and leaving is always possible, and no moves are needed."),
])
P(5, "planning", "Planning Complexity and Relaxation", "Consider the STRIPS task with initial state {inA}, goal {inC}, and the actions" + tab(["action","pre","add","del"],["goAB","inA","inB","inA"],["goBA","inB","inA","inB"],["getKey","inB","key","∅"],["goAC","inA, key","inC","inA"]), [
 ("Give an optimal plan and the value of h⁺ for the initial state.", 3, "goAB, getKey, goBA, goAC (length 4). h⁺ = 3 with the relaxed plan goAB, getKey, goAC, since inA is never deleted."),
 ("What is the difference between satisficing and optimal planning?", 2, "Satisficing planning looks for any plan, optimal planning for a shortest (cheapest) one."),
 ("Give the complexity class of deciding whether a STRIPS task has a plan.", 1, "PSPACE-complete"),
 ("Show that for a solvable STRIPS task with empty delete lists, the number of facts is an upper bound for the length of an optimal plan.", 3, "Without deletes, the set of true facts never shrinks. In an optimal plan every action must add at least one new fact; otherwise it leaves the state unchanged and could be dropped. So there are at most as many actions as facts."),
])
