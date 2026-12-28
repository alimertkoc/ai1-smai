"""SMAI için sınav tarzında ekstra sorular."""
from svg import tree
OUT = []
def P(s, topic, title, intro, parts): OUT.append((s, topic, title, intro, parts))
from practice_ai import c, ul, tab
def mc(*xs): return "<br>".join("□ " + x for x in xs)

# ---------- Sets, relations, functions ----------
P(1, "sets", "Talking about Sets", "Given the sets A = {1,2,3,4} and B = {2,4,6}. Define each of the following operations in MathTalk and apply it to the given sets:", [
 ("Set difference (general formula), and A \\ B", 1.5, "P \\ Q := {x | x ∈ P ∧ x ∉ Q}; A \\ B = {1,3}"),
 ("Union over the differences: (A \\ B) ∪ (B \\ A). Describe this set in one sentence.", 1.5, "{1,3,6}: the elements that are in exactly one of the two sets."),
 ("Power set (general formula), and the number of elements of 𝒫(A)", 1.5, "𝒫(S) := {T | T ⊆ S}; #(𝒫(A)) = 2⁴ = 16"),
 ("Cartesian product (general formula), and (A ∩ B) × {0,1}", 2, "P×Q := {(p,q) | p ∈ P ∧ q ∈ Q}; {(2,0),(2,1),(4,0),(4,1)}"),
 ("Prove or refute: For all sets P, Q we have 𝒫(P) ∪ 𝒫(Q) = 𝒫(P ∪ Q).", 2.5, "False. For P = {1}, Q = {2} we have {1,2} ∈ 𝒫(P ∪ Q), but {1,2} is neither a subset of P nor of Q."),
])
P(2, "sets", "Properties of Relations", "Let R and S be relations on some given set A.", [
 ("Prove or refute: If R and S are transitive, then R ∩ S is transitive.", 3, "True. Let (x,y), (y,z) ∈ R ∩ S. Then both pairs are in R and both are in S. Since R and S are transitive, (x,z) ∈ R and (x,z) ∈ S. Hence (x,z) ∈ R ∩ S."),
 ("Prove or refute: If R and S are transitive, then R ∪ S is transitive.", 3, "False. Let A = {1,2,3}, R = {(1,2)}, S = {(2,3)}. Both are (trivially) transitive, but R ∪ S contains (1,2) and (2,3) and not (1,3)."),
 ("Prove or refute: If R is symmetric and transitive, then R is reflexive.", 3, "False. Let A = {1} and R = ∅. Then R is trivially symmetric and transitive, but (1,1) ∉ R. (The usual “proof” silently assumes that every x is related to some y.)"),
])
P(3, "sets", "Properties of Functions", "Consider the functions f: ℤ → ℤ with f(x) = 2x+1, g: ℤ → ℕ with g(x) = |x|, and h: {0,1,2} → {0,1,2} with h(0)=1, h(1)=2, h(2)=0.", [
 ("Determine for each function whether it is injective and whether it is surjective. Give counterexamples where a property fails.", 4.5, "f: injective, not surjective (0 is not reached, since 2x+1 is odd).<br>g: surjective, not injective (g(1) = g(−1) = 1).<br>h: injective and surjective."),
 ("Give the inverse function where it exists.", 1.5, "Only h is bijective: h⁻¹(0)=2, h⁻¹(1)=0, h⁻¹(2)=1."),
 ("Prove: If u: A → B and v: B → C are injective, then v∘u is injective.", 3, "Let v(u(x)) = v(u(y)). Since v is injective, u(x) = u(y). Since u is injective, x = y. Hence v∘u is injective."),
])
P(4, "sets", "Equivalence Relations and Quotients", "Consider the relation ~ on ℤ given by x ~ y iff x − y is divisible by 4.", [
 ("Prove that ~ is an equivalence relation.", 4, "Reflexive: x − x = 0 = 4·0.<br>Symmetric: if x − y = 4k, then y − x = 4·(−k).<br>Transitive: if x − y = 4k and y − z = 4m, then x − z = 4(k+m)."),
 ("Give the equivalence class [3]<sub>~</sub> and the number of elements of the quotient ℤ/~.", 2, "[3]<sub>~</sub> = {4k+3 | k ∈ ℤ} = {…,−5,−1,3,7,…}. The quotient has 4 elements: [0], [1], [2], [3]."),
 ("Now let x ≈ y iff |x − y| ≤ 1. Is ≈ an equivalence relation? Justify.", 2, "No. It is reflexive and symmetric, but not transitive: 1 ≈ 2 and 2 ≈ 3, but not 1 ≈ 3."),
])
P(5, "sets", "Ordering Relations", "Let M = {1,2,3,6} and let D be the relation on M with (x,y) ∈ D iff x divides y.", [
 ("Give D as a set of pairs.", 2, "{(1,1),(1,2),(1,3),(1,6),(2,2),(2,6),(3,3),(3,6),(6,6)}"),
 ("Is D a partial order? Is it linear? Justify.", 3, "It is a partial order: reflexive (x divides x), antisymmetric (if x divides y and y divides x for positive numbers, then x = y), and transitive (divisibility composes). It is not linear: neither (2,3) nor (3,2) is in D."),
 ("Prove or refute: The converse relation of a partial order R is a partial order.", 3, "True. Reflexive: (x,x) ∈ R gives (x,x) ∈ R⁻¹. Antisymmetric: (x,y),(y,x) ∈ R⁻¹ means (y,x),(x,y) ∈ R, so x = y. Transitive: (x,y),(y,z) ∈ R⁻¹ means (z,y),(y,x) ∈ R, so (z,x) ∈ R and (x,z) ∈ R⁻¹."),
])
# ---------- MathTalk ----------
P(1, "mathtalk", "Truths about Proofs", "", [
 ("Which of the following statements are correct?<br>" + mc("If I have a counterexample for ∀x.A, then ∀x.A is false.", "If I have an example for ∀x.A, then ∀x.A is true.", "If I have an example for ∃x.A, then ∃x.A is true.", "If assuming ¬A leads to a contradiction, then A is true.", "If nobody has found a counterexample for A, then A is true.", "If A ⇒ B is true and B is true, then A is true."), 3, "Correct are the first, the third, and the fourth. An example cannot prove a universal statement, a missing counterexample proves nothing, and the last one is the converse error."),
])
P(2, "mathtalk", "MathTalk", "", [
 ("Write in MathTalk: “Every natural number that is divisible by 6 is divisible by 2.” Use only arithmetic, no divisibility predicate.", 1.5, "∀n∈ℕ. (∃k∈ℕ. n = 6·k) ⇒ (∃m∈ℕ. n = 2·m)"),
 ("Write the set of all square numbers below 1000 in MathTalk.", 1.5, "{n ∈ ℕ | n &lt; 1000 ∧ ∃k∈ℕ. n = k²}"),
 ("Transliterate into natural language: ∀S. (∀x. x ∉ S) ⇒ S = ∅", 1, "Every set that has no elements is the empty set."),
])
P(3, "mathtalk", "Negation and Quantifiers", "", [
 ("Give the negation of ∀x∈ℕ.∃y∈ℕ. x &lt; y ∧ P(y) such that negations only occur directly in front of P or as ≥.", 1.5, "∃x∈ℕ.∀y∈ℕ. x ≥ y ∨ ¬P(y)"),
 ("Explain the difference between ∀x∈ℕ.∃y∈ℕ. x &lt; y and ∃y∈ℕ.∀x∈ℕ. x &lt; y. Which one is true?", 2, "The first says that for every number there is a larger one (which may depend on x); it is true with y = x+1. The second says that a single number is larger than all numbers; it is false, since y &lt; y does not hold."),
 ("Write “there is exactly one x with A(x)” using only ∀, ∃, ∧, ⇒, =.", 1.5, "∃x. A(x) ∧ ∀y. A(y) ⇒ y = x"),
])
P(4, "mathtalk", "Checking a Proof", "Somebody claims: “For all n ∈ ℕ, n = n + 5. Proof: By induction. Assume n = n + 5 (induction hypothesis). Then n + 1 = (n + 5) + 1 = (n + 1) + 5, so the claim holds for n + 1.”", [
 ("What is wrong with this proof?", 1.5, "The base case is missing, and it is false: 0 ≠ 0 + 5. The step case itself is correct, but shows only that the claim is passed on from n to n+1."),
 ("Refute the claim.", 0.5, "Counterexample: n = 0."),
 ("Prove by induction: 0 + 1 + … + n = n(n+1)/2 for all n ∈ ℕ.", 3, "Base case n = 0: both sides are 0.<br>Step case: assume 0+…+n = n(n+1)/2. Then 0+…+n+(n+1) = n(n+1)/2 + (n+1) = (n+1)(n+2)/2, which is the claim for n+1."),
])
P(5, "mathtalk", "Proof Methods", "", [
 ("Prove by contradiction: There is no largest even natural number.", 2, "Assume m is the largest even natural number, m = 2k. Then m + 2 = 2(k+1) is an even natural number and larger than m, which contradicts the assumption."),
 ("Prove: If n² is odd, then n is odd. Name the proof method you use.", 2, "Proof by contraposition: assume n is even, n = 2k. Then n² = 4k² = 2·(2k²) is even. So if n² is odd, n cannot be even."),
 ("What does the abbreviation “iff” mean, and what do you have to prove for a statement “A iff B”?", 1, "“If and only if”. One has to prove both A ⇒ B and B ⇒ A."),
])
# ---------- SML ----------
P(1, "sml", "SML Predicate for Symmetric Relations", "We represent finite relations as lists of pairs. You can use a predicate <code>member : ''a -> ''a list -> bool</code> that checks whether the first argument is an element of the second.", [
 ("Write an SML function <code>converse</code> that computes the converse relation of a list of pairs, and give its type.", 3, c("fun converse nil = nil\n  | converse ((x,y)::R) = (y,x) :: converse R") + "Type: <code>('a * 'b) list -> ('b * 'a) list</code>"),
 ("Write an SML predicate <code>subset</code> that takes two lists and returns true iff every element of the first is an element of the second.", 3, c("fun subset nil L = true\n  | subset (x::xs) L = member x L andalso subset xs L")),
 ("Use these functions to write a predicate <code>symm</code> that returns true iff a relation is symmetric.", 2, c("fun symm R = subset (converse R) R")),
])
P(2, "sml", "Folding", "Recall that <code>foldl f s [x1,x2,x3] = f(x3,f(x2,f(x1,s)))</code> and <code>foldr f s [x1,x2,x3] = f(x1,f(x2,f(x3,s)))</code>.", [
 ("What do <code>foldl op:: nil [1,2,3]</code> and <code>foldr op:: nil [1,2,3]</code> return?", 2, "[3,2,1] and [1,2,3]"),
 ("What do <code>foldl op- 0 [1,2,3]</code> and <code>foldr op- 0 [1,2,3]</code> return?", 2, "foldl: 3−(2−(1−0)) = 2. foldr: 1−(2−(3−0)) = 2. (Both happen to agree here.)"),
 ("Write <code>filter p l</code>, which returns the list of all elements of l satisfying p in their original order, using a fold.", 3, c("fun filter p l =\n  foldr (fn (x,ys) => if p x then x::ys else ys) nil l")),
 ("Give the most general type of your function <code>filter</code>.", 1, "<code>('a -> bool) -> 'a list -> 'a list</code>"),
])
P(3, "sml", "Data Types for Trees", "Consider the SML data type" + c("datatype 'a tree = leaf | node of 'a tree * 'a * 'a tree"), [
 ("Give the SML term for the tree with root 5, left child 3, and right child 8, where 3 and 8 have no further children.", 1.5, "<code>node(node(leaf,3,leaf),5,node(leaf,8,leaf))</code>"),
 ("Write a function <code>size</code> that computes the number of <code>node</code>s of a tree, and give its type.", 2.5, c("fun size leaf = 0\n  | size (node(l,_,r)) = size l + 1 + size r") + "Type: <code>'a tree -> int</code>"),
 ("Write a higher-order function <code>maptree</code> that applies a function to all labels of a tree, and give its type.", 3, c("fun maptree f leaf = leaf\n  | maptree f (node(l,x,r)) = node(maptree f l, f x, maptree f r)") + "Type: <code>('a -> 'b) -> 'a tree -> 'b tree</code>"),
])
P(4, "sml", "Currying and Types", "", [
 ("Give the types of" + c("fun f (x,y) = x + y\nfun g x y = x + y\nfun h k x = k (k x)"), 3, "f : <code>int * int -> int</code><br>g : <code>int -> int -> int</code><br>h : <code>('a -> 'a) -> 'a -> 'a</code>"),
 ("Which of f and g is Cartesian and which is cascaded (curried)? What is the value of <code>map (g 1) [1,2,3]</code>?", 2, "f is Cartesian, g is cascaded. The value is [2,3,4]."),
 ("Write a function <code>curry</code> that turns a Cartesian function with two arguments into the corresponding cascaded one, and give its type.", 3, c("fun curry f x y = f (x,y)") + "Type: <code>('a * 'b -> 'c) -> 'a -> 'b -> 'c</code>"),
])
P(5, "sml", "Lists and Exceptions", "", [
 ("Write a function <code>zip</code> that turns two lists of equal length into a list of pairs. It should raise the exception <code>Length</code> if the lengths differ.", 4, c("exception Length\nfun zip (nil,nil) = nil\n  | zip (x::xs,y::ys) = (x,y) :: zip (xs,ys)\n  | zip _ = raise Length")),
 ("Give the type of <code>zip</code>.", 1, "<code>'a list * 'b list -> ('a * 'b) list</code>"),
 ("Write an expression that returns <code>zip(a,b)</code>, or the empty list if the lengths differ.", 1.5, "<code>zip(a,b) handle Length => nil</code>"),
 ("Rewrite the following function in tail-recursive form: <code>fun len nil = 0 | len (_::t) = 1 + len t</code>. Why can this be useful?", 2.5, c("fun len l =\n  let fun go nil n = n\n        | go (_::t) n = go t (n+1)\n  in go l 0 end") + "The recursive call is the last action, so no stack space is needed per list element."),
])
# ---------- Graphs ----------
T1 = tree({"1":"26","2":"34","4":"5","6":"78"}, label={"1":"+","2":"*","3":"X1","4":"−","5":"X2","6":"*","7":"X3","8":"X1"}, gap=60)
P(1, "graphs", "Expression Trees", "", [
 ("Draw the parse tree of the expression string <code>(X1*(-X2))+(X3*X1)</code> with respect to the usual grammar for arithmetic expressions.", 3, T1),
 ("Write that tree as a labeled graph in terms of concrete sets and functions.", 3, "Nodes {1,…,8} with edges {(1,2),(2,3),(2,4),(4,5),(1,6),(6,7),(6,8)} and the labeling function<br>1 ↦ +, 2 ↦ *, 3 ↦ X1, 4 ↦ −, 5 ↦ X2, 6 ↦ *, 7 ↦ X3, 8 ↦ X1."),
 ("Why would it be wrong to use the labels themselves as the set of nodes?", 2, "X1 and * occur twice, but a set contains each element only once. The occurrences would be identified: X1 would have 2 parents (or the graph would lose edges), so the result would not be a tree."),
])
P(2, "graphs", "Directed Graphs", "Let G = ⟨V,E⟩ with V = {a,b,c,d,e} and E = {(a,b),(a,c),(b,d),(c,d),(d,e)}.", [
 ("Give the indegree and outdegree of d.", 1, "indeg(d) = 2, outdeg(d) = 1"),
 ("Is G a DAG? Is G a tree? Justify.", 2, "G is a DAG, because all edges go forward in the order a, b, c, d, e. It is not a tree, because d has indegree 2."),
 ("Give all paths from a to e and the depth of e.", 2, "⟨a,b,d,e⟩ and ⟨a,c,d,e⟩, both of length 3. The depth of e is 3."),
 ("Remove one edge such that G becomes a tree. Then add one edge such that this tree becomes cyclic.", 2, "Remove (b,d) (or (c,d)). Adding, e.g., (e,a) creates the cycle ⟨a,c,d,e,a⟩."),
 ("How many paths start in a? (A path has length at least 1.)", 1, "6: ending in b and c (1 each), in d (2), and in e (2)."),
])
P(3, "graphs", "Graph Isomorphism", "Let G = ⟨{1,2,3,4},{(1,2),(2,3),(3,1),(3,4)}⟩ and H = ⟨{a,b,c,d},{(b,d),(d,c),(c,b),(d,a)}⟩.", [
 ("Give an isomorphism from G to H.", 3, "Node 3 has outdegree 2 in G and so has d in H, so 3 ↦ d. Then 4 ↦ a (outdegree 0), 1 ↦ c, 2 ↦ b.<br>Check: (1,2)↦(c,b), (2,3)↦(b,d), (3,1)↦(d,c), (3,4)↦(d,a)."),
 ("Prove or refute: Two directed graphs with the same number of nodes and the same number of edges are isomorphic.", 2, "False. ⟨{1,2,3},{(1,2),(2,3)}⟩ and ⟨{1,2,3},{(1,2),(1,3)}⟩: only the second has a node with outdegree 2."),
 ("Can a tree with 8 nodes be isomorphic to a graph with 8 nodes and 8 edges? Justify.", 2, "No. Isomorphisms preserve the number of edges, and a tree with 8 nodes has exactly 7 edges, since every node except the root has indegree 1."),
])
P(4, "graphs", "Trees and SML", "We represent trees by the SML data type" + c("datatype tree = node of int * tree list"), [
 ("Give the mathematical representation ⟨V,E⟩ of the tree <code>node(1,[node(2,[]),node(3,[node(4,[]),node(5,[])])])</code>, using the labels as nodes.", 2, "V = {1,2,3,4,5}, E = {(1,2),(1,3),(3,4),(3,5)}"),
 ("Which nodes are leaves, and what is the depth of the tree?", 1.5, "Leaves: 2, 4, 5. Depth 2."),
 ("Write an SML function that returns the number of leaves of such a tree.", 3, c("fun leaves (node(_,nil)) = 1\n  | leaves (node(_,ts)) = foldl op+ 0 (map leaves ts)")),
 ("When can the labels be used as nodes, as in the first problem?", 1.5, "Only if all labels in the tree are pairwise distinct."),
])
P(5, "graphs", "Proofs about Graphs", "", [
 ("Prove or refute: In every directed graph with finite V, the sum of all indegrees equals the sum of all outdegrees.", 3, "True. Every edge (u,v) contributes exactly 1 to the outdegree of u and exactly 1 to the indegree of v. So both sums equal the number of edges."),
 ("Prove or refute: Every directed graph with finite non-empty V in which every node has outdegree at least 1 has a cyclic path.", 3, "True. Start at any node and always follow an outgoing edge. After #(V) steps we have visited #(V)+1 nodes, so some node occurs twice, and the part between the two occurrences is a cyclic path."),
 ("Prove or refute: If a directed graph has exactly one initial node and is acyclic, then it is a tree.", 2, "False. V = {1,2,3,4}, E = {(1,2),(1,3),(2,4),(3,4)}: node 1 is the only initial node and there are no cycles, but node 4 has indegree 2."),
])
# ---------- Structures ----------
P(1, "structures", "Zorg Structures", "A structure ⟨S,d⟩, where S is a set and d: S×S → ℕ is a total function, is called a <b>zorg</b>, iff" + ul("d(a,b) = 0 iff a = b, for all a,b ∈ S, and", "d(a,b) = d(b,a) for all a,b ∈ S."), [
 ("Provide a function d such that ⟨{1},d⟩ is a zorg.", 1.5, "d(1,1) = 0 (the only possibility)"),
 ("Provide a function d such that ⟨{1,2,3},d⟩ is a zorg.", 2, "E.g., d(x,y) = 0 if x = y, and 1 otherwise; or d(x,y) = |x−y|."),
 ("Prove or refute: If ⟨S,d⟩ and ⟨S′,d′⟩ are zorgs, then ⟨S×S′,d″⟩ with d″((a,b),(a′,b′)) = d(a,a′) + d′(b,b′) is a zorg.", 4, "True. The sum of two natural numbers is 0 iff both are 0. So d″((a,b),(a′,b′)) = 0 iff d(a,a′) = 0 and d′(b,b′) = 0, iff a = a′ and b = b′, iff (a,b) = (a′,b′).<br>Symmetry: d(a,a′)+d′(b,b′) = d(a′,a)+d′(b′,b)."),
 ("Does the claim still hold if we use the product d(a,a′)·d′(b,b′) instead?", 1.5, "No. For S = S′ = {1,2} we get d″((1,1),(1,2)) = d(1,1)·d′(1,2) = 0 although (1,1) ≠ (1,2)."),
])
P(2, "structures", "Blip Structures", "A structure ⟨S,∘⟩, where S is a set and ∘: S×S → S is a total function, is called a <b>blip</b>, iff" + ul("a∘a = a for all a ∈ S and", "a∘b = b∘a for all a,b ∈ S."), [
 ("Provide an operation ∘ such that ⟨{0,1},∘⟩ is a blip.", 2, "E.g., a∘b = min(a,b). (Also max.)"),
 ("Is ⟨𝒫(M),∪⟩ a blip for every set M? Justify.", 2, "Yes: X∪X = X and X∪Y = Y∪X, and the union of two subsets of M is a subset of M."),
 ("Prove or refute: In every blip, ∘ is associative.", 4, "False. Let S = {r,p,s} with r∘p = p∘r = p, p∘s = s∘p = s, r∘s = s∘r = r, and x∘x = x (rock-paper-scissors). Then (r∘p)∘s = p∘s = s, but r∘(p∘s) = r∘s = r."),
])
P(3, "structures", "Flip Structures", "A structure ⟨S,f⟩, where S is a set and f: S → S is a total function, is called a <b>flip</b>, iff f(f(a)) = a for all a ∈ S. An element with f(a) = a is called fixed.", [
 ("Provide a function f such that ⟨{1,2,3},f⟩ is a flip with exactly one fixed element.", 2, "f(1) = 2, f(2) = 1, f(3) = 3"),
 ("Prove: In every flip, f is bijective.", 3, "Injective: if f(a) = f(b), then a = f(f(a)) = f(f(b)) = b. Surjective: every a is the image of f(a), since f(f(a)) = a."),
 ("Prove or refute: If ⟨S,f⟩ and ⟨S,g⟩ are flips, then ⟨S,f∘g⟩ is a flip.", 3, "False. On S = {1,2,3} let f exchange 1 and 2, and g exchange 2 and 3 (the remaining element is fixed). For k = f∘g: k(1) = f(1) = 2, and k(2) = f(3) = 3. So k(k(1)) = 3 ≠ 1."),
])
P(4, "structures", "Leveled Relations", "A structure ⟨S,R,ρ⟩, where S is a set, R ⊆ S×S is a relation, and ρ: S → ℕ is a total function, is called <b>leveled</b>, iff (a,b) ∈ R implies ρ(a) &lt; ρ(b) for all a,b ∈ S.", [
 ("Provide a function ρ such that ⟨{1,2,3},{(1,2),(3,2)},ρ⟩ is leveled.", 2, "ρ(1) = ρ(3) = 0, ρ(2) = 1"),
 ("Show that for R = {(1,2),(2,1)} there is no ρ such that ⟨{1,2},R,ρ⟩ is leveled.", 2, "We would need ρ(1) &lt; ρ(2) and ρ(2) &lt; ρ(1), which is impossible."),
 ("Prove or refute: If ⟨S,R,ρ⟩ is leveled, then R is transitive.", 2, "False. S = {1,2,3}, R = {(1,2),(2,3)}, ρ(x) = x is leveled, but (1,3) ∉ R."),
 ("Prove or refute: If ⟨S,R,ρ⟩ is leveled, then ⟨S,R∘R,ρ⟩ is leveled, where R∘R is the composition of R with itself.", 2, "True. If (a,c) ∈ R∘R, there is a b with (a,b),(b,c) ∈ R. So ρ(a) &lt; ρ(b) &lt; ρ(c)."),
])
P(5, "structures", "Monoids and Modularity", "Recall: a semigroup is a structure ⟨S,∘⟩ with an associative operation ∘. A monoid is a structure ⟨S,∘,e⟩ such that ⟨S,∘⟩ is a semigroup and e∘a = a∘e = a for all a ∈ S.", [
 ("Which of the following are monoids? Justify briefly: ⟨ℕ,+,0⟩, ⟨A*,conc,ε⟩, ⟨ℤ,−,0⟩.", 3, "The first two are monoids. ⟨ℤ,−,0⟩ is not: subtraction is not associative, e.g., (1−1)−1 ≠ 1−(1−1), and 0−a ≠ a for a ≠ 0."),
 ("Prove: The unit of a monoid is unique, i.e., if e and e′ both satisfy the unit axiom, then e = e′.", 2, "e = e∘e′ since e′ is a unit, and e∘e′ = e′ since e is a unit. So e = e′."),
 ("Explain the advantage of defining groups as an extension of monoids.", 1, "Definitions and theorems are inherited: everything proved for monoids holds for all groups without a new proof, and only the new axioms have to be stated."),
 ("Prove or refute: If ⟨S,∘,e⟩ is a monoid and T ⊆ S is closed under ∘, then there is an e′ ∈ T such that ⟨T,∘,e′⟩ is a monoid.", 2, "False. ⟨ℕ,+,0⟩ is a monoid and T = {1,2,3,…} is closed under +, but no e′ ∈ T satisfies e′ + 1 = 1."),
])
# ---------- Complexity ----------
P(1, "complexity", "Time Complexity of an SML Function", "Consider the SML function" + c("fun dup nil = nil\n  | dup (h::t) = h::(h::(dup t))"), [
 ("How many times is the second line executed to compute <code>dup [5,6,2,9]</code>?", 1.5, "4 times, once per list element."),
 ("What is the time complexity Θ(f) of dup in terms of the length of the input list? Justify.", 2, "Θ(n). There is one recursive call per element on a list that is one element shorter, and each call does constant work."),
 ("What is the length of <code>dup(dup(…(dup [1])…))</code> with k applications of dup, and what does that mean for the time complexity of this expression in k?", 2, "2<sup>k</sup>. The i-th application works on a list of length 2<sup>i−1</sup>, so the total is 1+2+…+2<sup>k−1</sup> ∈ Θ(2<sup>k</sup>)."),
 ("Order the Landau sets by specifying proper subsets and equal sets: 𝒪(n³); 𝒪(5); 𝒪(n·log n); 𝒪(3n³+n²); 𝒪(3ⁿ); 𝒪(n)", 3, "𝒪(5) ⊂ 𝒪(n) ⊂ 𝒪(n·log n) ⊂ 𝒪(n³) ≡ 𝒪(3n³+n²) ⊂ 𝒪(3ⁿ)"),
])
P(2, "complexity", "Reversing Lists", "Consider the SML functions" + c("fun rev1 nil = nil\n  | rev1 (h::t) = (rev1 t) @ [h]\n\nfun rev2 l = foldl op:: nil l"), [
 ("Appending <code>xs @ ys</code> takes as many steps as xs has elements. How many append steps are executed for <code>rev1</code> on a list of length 5?", 1.5, "4+3+2+1+0 = 10"),
 ("Give the time complexity Θ(f) of rev1 and rev2 in the length n of the list. Justify.", 3, "rev1: Θ(n²), since 0+1+…+(n−1) = n(n−1)/2 append steps are needed. rev2: Θ(n), since there is one constant-time :: per element."),
 ("Order the Landau sets by specifying proper subsets and equal sets: 𝒪(log n); 𝒪(log(n²)); 𝒪(√n); 𝒪(1); 𝒪(n²); 𝒪(n(n−1)/2)", 3, "𝒪(1) ⊂ 𝒪(log n) ≡ 𝒪(log(n²)) ⊂ 𝒪(√n) ⊂ 𝒪(n(n−1)/2) ≡ 𝒪(n²)<br>since log(n²) = 2·log n."),
])
P(3, "complexity", "Complexity of Loops", "Give the worst-case time complexity Θ(f) of each program fragment as a function of n. Assume that ⟨body⟩ is executed in constant time and does not change i or j.", [
 (c("i := 0\nwhile i < n\n  j := 0\n  while j < 10\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend"), 2, "Θ(n): the body is executed 10·n times."),
 (c("i := 0\nwhile i < n\n  j := i\n  while j < n\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend"), 3, "Θ(n²): the body is executed n+(n−1)+…+1 = n(n+1)/2 times."),
 (c("i := 1\nwhile i < n\n  ⟨body⟩\n  i := 2*i\nend"), 2, "Θ(log n): i takes the values 1, 2, 4, …, so there are about log₂ n iterations."),
])
P(4, "complexity", "Recursion on Numbers", "Consider the SML function" + c("fun bits 0 = 0\n  | bits n = 1 + bits (n div 2)"), [
 ("How many times is the second line executed to compute <code>bits 16</code>? What is the result?", 1.5, "5 times, for the arguments 16, 8, 4, 2, 1. The result is 5."),
 ("What is the time complexity Θ(f) in terms of the number n? And in terms of the length m of the binary representation of n?", 2.5, "Θ(log n), because the argument is halved in each step. Since m is about log₂ n, this is Θ(m)."),
 ("For each pair, decide whether f ∈ 𝒪(g), f ∈ Ω(g), or both (f ∈ Θ(g)):<br>(1) f = n²+100n, g = n²; (2) f = 2ⁿ, g = 3ⁿ; (3) f = n·log n, g = n; (4) f = 2ⁿ⁺³, g = 2ⁿ", 4, "(1) both, (2) only f ∈ 𝒪(g), since (2/3)ⁿ → 0, (3) only f ∈ Ω(g), since log n is unbounded, (4) both, since 2ⁿ⁺³ = 8·2ⁿ."),
])
P(5, "complexity", "Time Complexity of an SML Function", "Consider the SML function" + c("fun tri nil = 1\n  | tri (_::t) = tri t + tri t + tri t"), [
 ("How many times is the second line executed to compute <code>tri [7,7,7]</code>? What is the result?", 2, "1+3+9 = 13 times. The result is 27."),
 ("What is the time complexity Θ(f) in terms of the length of the list? Justify.", 2, "Θ(3ⁿ): every call makes 3 recursive calls on a list that is one element shorter, so the number of calls triples with every additional element."),
 ("Change the function such that it returns the same result in linear time.", 2, c("fun tri nil = 1\n  | tri (_::t) = let val x = tri t in x + x + x end") + "Or <code>3 * tri t</code>. There is now only one recursive call."),
 ("Prove or refute: 3ⁿ ∈ 𝒪(2ⁿ).", 2, "False. 3ⁿ/2ⁿ = (3/2)ⁿ grows beyond every constant c, so there are no c, n₀ with 3ⁿ ≤ c·2ⁿ for all n ≥ n₀."),
])
# ---------- Grammars ----------
P(1, "grammars", "Grammars", "Consider the following phrase structure grammar in BNF form with start symbol E:" + c("E ::= V | (E + E) | L\nL ::= [ ] | [ Es ]\nEs ::= E | E , Es\nV ::= x | y | z"), [
 ("Which of the following strings are derivable from E?<br>" + mc("[x,(y+z)]", "x+y", "[[ ],[x]]", "(x+y+z)", "[x,]"), 2.5, "The first and the third. x+y and (x+y+z) violate the bracketing of sums, and in [x,] an expression is missing after the comma."),
 ("Give a derivation of [x,y].", 2, "E → L → [Es] → [E,Es] → [V,Es] → [x,Es] → [x,E] → [x,V] → [x,y]"),
 ("Is the grammar context-free? Is it regular? Justify.", 2, "It is context-free, because the head of every rule is a single nonterminal. It is not regular, because, e.g., the body (E + E) contains two nonterminals."),
])
P(2, "grammars", "Statements about Grammars", "", [
 ("Which of the following statements are true?<br>" + mc("Every context-free language is context-sensitive or contains the empty string.", "The language of a grammar with finitely many production rules is finite.", "If a grammar has no production rule whose head is the start symbol, its language is empty.", "Two grammars that accept the same language are called equivalent.", "Every language has exactly one grammar."), 2.5, "True: the first, the third, and the fourth. S → aS | a has 2 rules and an infinite language, and a language has many grammars. (Start symbols are nonterminals, so without a rule for S no sentence can be derived.)"),
 ("Give a grammar for the language {aⁿbᵐ | n,m ∈ ℕ, n ≥ 1}.", 2, "S → A B, A → a | A a, B → ε | B b"),
 ("Give a context-free grammar for {aⁿb²ⁿ | n ≥ 1}.", 2, "S → a b b | a S b b"),
])
P(3, "grammars", "Ambiguity", "Consider the grammar with the production rules N ::= 0 | 1 | N − N.", [
 ("Show that the grammar is ambiguous.", 2.5, "The string 1−1−1 has two parse trees: one for (1−1)−1, with the first two subtrees grouped, and one for 1−(1−1)."),
 ("Why is this a problem for evaluating expressions?", 1, "The parse trees have different values: (1−1)−1 = −1 and 1−(1−1) = 1."),
 ("Give an unambiguous grammar for the same language in which − is left-associative.", 2.5, "N ::= D | N − D, D ::= 0 | 1"),
])
P(4, "grammars", "Abstract and Concrete Grammars", "Consider the language of propositional formulas built from the variables p, q with ¬ and ∧.", [
 ("Give a concrete string grammar for fully bracketed formulas.", 2, "F ::= p | q | ¬F | (F ∧ F)"),
 ("Give an SML data type that corresponds to the abstract grammar.", 2, c("datatype form = p | q | neg of form | conj of form * form")),
 ("Give the abstract representation of the string ¬(p ∧ ¬q).", 1, "<code>neg(conj(p,neg q))</code>"),
 ("Explain in 2–3 sentences why programs usually work on the abstract representation.", 2, "An abstract grammar describes trees, so the structure is directly accessible by pattern matching. Brackets, precedences, and spaces only matter in the concrete string syntax. A parser translates strings to trees once, and afterwards these details can be ignored."),
])
T5 = tree({"1":"234","2":"5","4":"678","6":"9","8":"0"}, label={"1":"E","2":"V","3":"·","4":"E","5":"x","6":"V","7":"·","8":"V","9":"y","0":"x"}, gap=52)
P(5, "grammars", "Parse Trees and Parsing", "Consider the grammar with start symbol E and the production rules E ::= V | V · E | V · V and V ::= x | y.", [
 ("Draw a parse tree for the string x·y·x whose lowest E-node uses the rule E ::= V · V.", 2.5, T5),
 ("Which production rule can be removed without changing the language? Justify.", 2, "E ::= V · V. Everything it produces can be derived by E → V · E → V · V using the rule E ::= V."),
 ("Explain the difference between top-down and bottom-up parsing in about 2 sentences.", 2, "Top-down parsing starts with the start symbol and applies production rules until the input string is reached. Bottom-up parsing starts with the string and replaces bodies of rules by their heads until only the start symbol is left."),
 ("Is the language of this grammar regular? Justify.", 1.5, "Yes. It consists of non-empty sequences of x and y separated by ·, for which there is also a regular grammar: E → A x | A y, A → ε | E · (each body is empty or a nonterminal followed by a terminal)."),
])
