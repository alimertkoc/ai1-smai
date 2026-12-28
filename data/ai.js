(window.COURSES ||= {}).ai = {
"short": "AI",
"title": "Artificial Intelligence",
"parts": [
"AI1",
"AI2"
],
"topics": [
{
"id": "prolog",
"title": "Prolog ve mantıksal programlama",
"part": "AI1",
"html": "<ul>\n<li><b>Program</b> = olgular (<code>human(peter).</code>) + kurallar (<code>baş :- gövde.</code>). Değişkenler büyük harfle, sabitler küçük harfle başlar. <code>_</code> anonim değişkendir.</li>\n<li><b>Arama yöntemi:</b> cümleler yukarıdan aşağıya, alt hedefler soldan sağa denenir. Bu, <i>backtracking</i> yapan bir depth-first search'tür. Bu yüzden cümle sırası sonlanmayı etkiler: sol özyinelemeli kural önce gelirse sonsuz döngü oluşur.</li>\n<li><b>Listeler:</b> <code>[H|T]</code>, boş liste <code>[]</code>. Kalıp hep aynıdır: boş liste için taban durum, <code>[H|T]</code> için özyineleme.</li>\n<li><b>Aritmetik:</b> <code>X is Y+1</code> hesaplar ve sağ tarafın bağlı olmasını ister. <code>=</code> yalnızca unification yapar.</li>\n<li><b>Mantıksal okuma:</b> kural bir Horn cümlesidir. Mantıken türetilebilen bir şeyi Prolog, sonsuz dala girdiği için bulamayabilir.</li>\n</ul>\n<pre>append([],L,L).\nappend([H|T],L,[H|R]) :- append(T,L,R).\nreverse([],[]).\nreverse([H|T],R) :- reverse(T,S), append(S,[H],R).</pre>\n<p><b>Sınavda:</b> verilen programın ne hesapladığını açıkla, sorgu sonucunu sırasıyla yaz, cümle sırası değişince ne olur, kısa bir yüklem yaz.</p>",
"toc": [
{
"kind": "Notlar",
"num": "3",
"title": "Logic Programming",
"href": "materials/AI/notes1.pdf#page=52",
"top": true
},
{
"kind": "Notlar",
"num": "3.1",
"title": "Introduction to Logic Programming and ProLog",
"href": "materials/AI/notes1.pdf#page=52",
"top": false
},
{
"kind": "Notlar",
"num": "3.2",
"title": "Programming as Search",
"href": "materials/AI/notes1.pdf#page=56",
"top": false
},
{
"kind": "Slaytlar",
"num": "3",
"title": "Logic Programming",
"href": "materials/AI/slides-part1.pdf#page=4",
"top": true
},
{
"kind": "Slaytlar",
"num": "3.1",
"title": "Introduction to Logic Programming and ProLog",
"href": "materials/AI/slides-part1.pdf#page=5",
"top": false
},
{
"kind": "Slaytlar",
"num": "3.2",
"title": "Programming as Search",
"href": "materials/AI/slides-part1.pdf#page=15",
"top": false
}
]
},
{
"id": "agents",
"title": "Rasyonel ajanlar",
"part": "AI1",
"html": "<ul>\n<li><b>Agent function</b> algı dizilerini eylemlere eşler. <b>Agent program</b> bunu mimari üzerinde gerçekleştirir.</li>\n<li><b>Rasyonel ajan:</b> eldeki algı dizisi ve bilgiyle performans ölçüsünün <i>beklenen</i> değerini en büyütür. Rasyonel olmak her şeyi bilmek değildir.</li>\n<li><b>PEAS:</b> Performance measure, Environment, Actuators, Sensors.</li>\n<li><b>Ortam türleri:</b> fully / partially observable, deterministic / stochastic, episodic / sequential, static / dynamic, discrete / continuous, single / multi-agent.</li>\n<li><b>Ajan türleri:</b> simple reflex, model-based (iç durum tutar), goal-based, utility-based, learning.</li>\n<li><b>Durum gösterimi:</b> atomic (arama), factored (CSP, önermeler mantığı), structured (birinci derece mantık).</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "4",
"title": "Rational Agents: An AI Framework",
"href": "materials/AI/notes1.pdf#page=64",
"top": true
},
{
"kind": "Notlar",
"num": "4.1",
"title": "Introduction: Rationality in Artificial Intelligence",
"href": "materials/AI/notes1.pdf#page=64",
"top": false
},
{
"kind": "Notlar",
"num": "4.2",
"title": "Agent/Env. as a Framework",
"href": "materials/AI/notes1.pdf#page=67",
"top": false
},
{
"kind": "Notlar",
"num": "4.3",
"title": "Good Behavior Rationality",
"href": "materials/AI/notes1.pdf#page=71",
"top": false
},
{
"kind": "Notlar",
"num": "4.4",
"title": "Classifying Environments",
"href": "materials/AI/notes1.pdf#page=73",
"top": false
},
{
"kind": "Notlar",
"num": "4.5",
"title": "Types of Agents",
"href": "materials/AI/notes1.pdf#page=74",
"top": false
},
{
"kind": "Notlar",
"num": "4.6",
"title": "Representing the Environment in Agents",
"href": "materials/AI/notes1.pdf#page=81",
"top": false
},
{
"kind": "Notlar",
"num": "4.7",
"title": "Rational Agents: Summary",
"href": "materials/AI/notes1.pdf#page=83",
"top": false
},
{
"kind": "Slaytlar",
"num": "4",
"title": "Recap of Prerequisites from Math & Theoretical Computer Science",
"href": "materials/AI/slides-part1.pdf#page=30",
"top": true
},
{
"kind": "Slaytlar",
"num": "4.1",
"title": "Recap: Complexity Analysis in AI?",
"href": "materials/AI/slides-part1.pdf#page=31",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.2",
"title": "Recap: Formal Languages and Grammars",
"href": "materials/AI/slides-part1.pdf#page=67",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.3",
"title": "Mathematical Language Recap",
"href": "materials/AI/slides-part1.pdf#page=81",
"top": false
}
]
},
{
"id": "search",
"title": "Problem çözme ve arama",
"part": "AI1",
"html": "<p><b>Search problem</b> ⟨S, A, T, I, G⟩: durumlar, eylemler, geçiş modeli T(a,s) ⊆ S, başlangıç durumları I, hedef durumlar G. Deterministik olması için |T(a,s)| ≤ 1 ve |I| = 1 gerekir. Çözüm, I'dan G'ye götüren eylem dizisidir.</p>\n<table><tr><th>Strateji</th><th>Fringe</th><th>Tam mı?</th><th>Optimal mi?</th><th>Zaman / bellek</th></tr>\n<tr><td>BFS</td><td>FIFO</td><td>b sonluysa</td><td>adım maliyetleri eşitse</td><td>O(b<sup>d</sup>) / O(b<sup>d</sup>)</td></tr>\n<tr><td>UCS</td><td>en küçük g(n)</td><td>adımlar ≥ ε &gt; 0 ise</td><td>evet</td><td>g(n) ≤ C* olan düğümler</td></tr>\n<tr><td>DFS</td><td>LIFO</td><td>sonsuz dallarda hayır</td><td>hayır</td><td>O(b<sup>m</sup>) / O(b·m)</td></tr>\n<tr><td>IDS</td><td>artan derinlik sınırı</td><td>evet</td><td>adım maliyetleri eşitse</td><td>O(b<sup>d</sup>) / O(b·d)</td></tr>\n<tr><td>Greedy</td><td>en küçük h(n)</td><td>genelde hayır</td><td>hayır</td><td>O(b<sup>m</sup>)</td></tr>\n<tr><td>A*</td><td>en küçük g(n)+h(n)</td><td>evet*</td><td>h admissible ise (tree search)</td><td>üstel olabilir</td></tr></table>\n<p class=\"mute\">* Dallanma sonlu ve adım maliyetleri ≥ ε &gt; 0 ise. b: dallanma, d: en sığ çözümün derinliği, m: en büyük derinlik.</p>\n<ul>\n<li><b>Admissible:</b> h(n) ≤ h*(n), yani gerçek maliyeti asla fazla tahmin etmez. <b>Consistent:</b> h(n) ≤ c(a) + h(n′). Hedefte h = 0 iken consistent olan admissible'dır.</li>\n<li><b>Dominance:</b> ikisi de admissible ve h₂ ≥ h₁ ise h₂ tercih edilir. Admissible sezgiseller genelde <i>relaxed problem</i>'in tam çözümünden elde edilir.</li>\n<li><b>Local search:</b> hill climbing yerel tepelerde takılır. Simulated annealing, beam search ve genetic algorithms bunu hafifletir.</li>\n</ul>\n<p><b>Sınavda:</b> çizge üzerinde genişletme sırası neredeyse her sınavda var. Aynı düğümün farklı yollardan yeniden görünmesine ve soruda verilen eşitlik bozma kuralına dikkat et.</p>",
"toc": [
{
"kind": "Notlar",
"num": "5",
"title": "Problem Solving and Search",
"href": "materials/AI/notes1.pdf#page=90",
"top": true
},
{
"kind": "Notlar",
"num": "5.1",
"title": "Problem Solving",
"href": "materials/AI/notes1.pdf#page=90",
"top": false
},
{
"kind": "Notlar",
"num": "5.2",
"title": "Problem Types",
"href": "materials/AI/notes1.pdf#page=94",
"top": false
},
{
"kind": "Notlar",
"num": "5.3",
"title": "Search",
"href": "materials/AI/notes1.pdf#page=98",
"top": false
},
{
"kind": "Notlar",
"num": "5.4",
"title": "Uninformed Search Strategies",
"href": "materials/AI/notes1.pdf#page=101",
"top": false
},
{
"kind": "Notlar",
"num": "5.5",
"title": "Informed Search Strategies",
"href": "materials/AI/notes1.pdf#page=114",
"top": false
},
{
"kind": "Notlar",
"num": "5.6",
"title": "Local Search",
"href": "materials/AI/notes1.pdf#page=128",
"top": false
}
]
},
{
"id": "games",
"title": "Oyunlar ve rakipli arama",
"part": "AI1",
"html": "<ul>\n<li><b>Varsayımlar:</b> iki oyunculu, sıfır toplamlı, sırayla oynanan, deterministik, tam bilgili oyunlar.</li>\n<li><b>Minimax:</b> Max düğümü çocukların en büyüğünü, Min düğümü en küçüğünü alır. Rakibin en iyi oynadığı varsayılır. DFS ile çalışır: zaman O(b<sup>m</sup>), bellek O(b·m).</li>\n<li><b>Evaluation function:</b> derinlik sınırında duruma tahmini değer verir. <b>Horizon problem</b>'e karşı <i>quiescence search</i> kullanılır.</li>\n<li><b>αβ-pruning:</b> α, Max'ın yol üzerinde garantilediği değer; β, Min'in garantilediği değerdir. Min düğümünde değer ≤ α ya da Max düğümünde değer ≥ β olunca kalan çocuklar budanır. Kökün değeri değişmez.</li>\n<li><b>Sıralama önemlidir:</b> en iyi hamleler önce denenirse O(b<sup>m/2</sup>), yani aynı sürede iki kat derinlik.</li>\n<li><b>MCTS:</b> selection, expansion, simulation, backpropagation. Seçimde exploitation ile exploration dengelenir (UCT).</li>\n</ul>\n<p><b>Sınavda:</b> eksik düğüm değerlerini doldur, belirli bir hamleyi seçtiren değerleri bul, budanan düğümleri listele. Her düğümde (α, β) çiftini yazarak ilerle.</p>",
"toc": [
{
"kind": "Notlar",
"num": "6",
"title": "Adversarial Search for Game Playing",
"href": "materials/AI/notes1.pdf#page=134",
"top": true
},
{
"kind": "Notlar",
"num": "6.1",
"title": "Introduction",
"href": "materials/AI/notes1.pdf#page=134",
"top": false
},
{
"kind": "Notlar",
"num": "6.2",
"title": "Minimax Search",
"href": "materials/AI/notes1.pdf#page=138",
"top": false
},
{
"kind": "Notlar",
"num": "6.3",
"title": "Evaluation Functions",
"href": "materials/AI/notes1.pdf#page=146",
"top": false
},
{
"kind": "Notlar",
"num": "6.4",
"title": "Alpha-Beta Search",
"href": "materials/AI/notes1.pdf#page=148",
"top": false
},
{
"kind": "Notlar",
"num": "6.5",
"title": "Monte-Carlo Tree Search (MCTS)",
"href": "materials/AI/notes1.pdf#page=161",
"top": false
},
{
"kind": "Notlar",
"num": "6.6",
"title": "State of the Art",
"href": "materials/AI/notes1.pdf#page=167",
"top": false
},
{
"kind": "Notlar",
"num": "6.7",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=168",
"top": false
},
{
"kind": "Slaytlar",
"num": "6",
"title": "Problem Solving and Search",
"href": "materials/AI/slides-part2.pdf#page=2",
"top": true
},
{
"kind": "Slaytlar",
"num": "6.1",
"title": "Problem Solving",
"href": "materials/AI/slides-part2.pdf#page=3",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.2",
"title": "Problem Types",
"href": "materials/AI/slides-part2.pdf#page=12",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.3",
"title": "Search",
"href": "materials/AI/slides-part2.pdf#page=28",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.4",
"title": "Uninformed Search Strategies",
"href": "materials/AI/slides-part2.pdf#page=37",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.5",
"title": "Informed Search Strategies",
"href": "materials/AI/slides-part2.pdf#page=91",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.6",
"title": "Local Search",
"href": "materials/AI/slides-part2.pdf#page=135",
"top": false
}
]
},
{
"id": "csp",
"title": "Kısıt sağlama (CSP)",
"part": "AI1",
"html": "<ul>\n<li><b>CSP</b> ⟨V, D, C⟩: değişkenler, alanlar, kısıtlar. Kısıtların hepsi unary ya da binary ise <i>binary CSP</i>; constraint network böyle gösterilir.</li>\n<li><b>Atama:</b> <i>partial</i> bazı, <i>total</i> tüm değişkenlere değer verir. <i>Consistent</i>, değer verilmiş değişkenler arasındaki hiçbir kısıtı bozmaz. <b>Çözüm = total + consistent.</b> Consistent bir kısmi atama çözüme genişletilemeyebilir.</li>\n<li><b>Backtracking sıralaması:</b> değişken için <i>MRV</i> (en az değeri kalan), eşitlikte <i>degree</i>; değer için <i>least constraining value</i>.</li>\n<li><b>Forward checking:</b> atanmış bir değişkenle çelişen değerleri komşuların alanından siler.</li>\n<li><b>Arc consistency:</b> u, v'ye göre tutarlıdır ancak ve ancak her d ∈ D<sub>u</sub> için D<sub>v</sub>'de uygun bir değer varsa. Yönlüdür. Forward checking'den güçlüdür.</li>\n<li><b>AC-3:</b> alanı küçülen u için, u'ya bağlı diğer çiftleri yeniden kuyruğa koyar. O(m·k³); m kısıt sayısı, k en büyük alan.</li>\n<li><b>Yapı:</b> bağlantısız bileşenler ayrı çözülür. Acyclic constraint graph O(n·k²) sürede çözülür. <i>Cutset conditioning</i> çizgeyi ağaca indirir.</li>\n<li><b>SAT'a çeviri:</b> her (X, d) için bir önerme değişkeni; \"en az bir\", \"en çok bir\" ve kısıt cümleleri.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "7",
"title": "Constraint Satisfaction Problems",
"href": "materials/AI/notes1.pdf#page=170",
"top": true
},
{
"kind": "Notlar",
"num": "7.1",
"title": "Constraint Satisfaction Problems: Motivation",
"href": "materials/AI/notes1.pdf#page=170",
"top": false
},
{
"kind": "Notlar",
"num": "7.2",
"title": "The Waltz Algorithm",
"href": "materials/AI/notes1.pdf#page=175",
"top": false
},
{
"kind": "Notlar",
"num": "7.3",
"title": "CSP: Towards a Formal Definition",
"href": "materials/AI/notes1.pdf#page=178",
"top": false
},
{
"kind": "Notlar",
"num": "7.4",
"title": "Constraint Networks: Formalizing Binary CSPs",
"href": "materials/AI/notes1.pdf#page=181",
"top": false
},
{
"kind": "Notlar",
"num": "7.5",
"title": "CSP as Search",
"href": "materials/AI/notes1.pdf#page=183",
"top": false
},
{
"kind": "Notlar",
"num": "7.6",
"title": "Conclusion & Preview",
"href": "materials/AI/notes1.pdf#page=189",
"top": false
},
{
"kind": "Notlar",
"num": "8",
"title": "Constraint Propagation",
"href": "materials/AI/notes1.pdf#page=192",
"top": true
},
{
"kind": "Notlar",
"num": "8.1",
"title": "Introduction",
"href": "materials/AI/notes1.pdf#page=192",
"top": false
},
{
"kind": "Notlar",
"num": "8.2",
"title": "Constraint Propagation/Inference",
"href": "materials/AI/notes1.pdf#page=193",
"top": false
},
{
"kind": "Notlar",
"num": "8.3",
"title": "Forward Checking",
"href": "materials/AI/notes1.pdf#page=197",
"top": false
},
{
"kind": "Notlar",
"num": "8.4",
"title": "Arc Consistency",
"href": "materials/AI/notes1.pdf#page=199",
"top": false
},
{
"kind": "Notlar",
"num": "8.5",
"title": "Enforcing Arc Consistency",
"href": "materials/AI/notes1.pdf#page=201",
"top": false
},
{
"kind": "Notlar",
"num": "8.6",
"title": "Decomposition: Two Simple Cases",
"href": "materials/AI/notes1.pdf#page=207",
"top": false
},
{
"kind": "Notlar",
"num": "8.7",
"title": "Cutset Conditioning",
"href": "materials/AI/notes1.pdf#page=211",
"top": false
},
{
"kind": "Notlar",
"num": "8.8",
"title": "Conclusion & Summary",
"href": "materials/AI/notes1.pdf#page=213",
"top": false
},
{
"kind": "Slaytlar",
"num": "7",
"title": "Adversarial Search for Game Playing",
"href": "materials/AI/slides-part2.pdf#page=148",
"top": true
},
{
"kind": "Slaytlar",
"num": "7.1",
"title": "Introduction",
"href": "materials/AI/slides-part2.pdf#page=149",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.2",
"title": "Minimax Search",
"href": "materials/AI/slides-part2.pdf#page=161",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.3",
"title": "Evaluation Functions",
"href": "materials/AI/slides-part2.pdf#page=190",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.4",
"title": "Alpha-Beta Search",
"href": "materials/AI/slides-part2.pdf#page=197",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.5",
"title": "Monte-Carlo Tree Search (MCTS)",
"href": "materials/AI/slides-part2.pdf#page=241",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.6",
"title": "State of the Art",
"href": "materials/AI/slides-part2.pdf#page=316",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.7",
"title": "Conclusion",
"href": "materials/AI/slides-part2.pdf#page=321",
"top": false
},
{
"kind": "Slaytlar",
"num": "8",
"title": "Constraint Satisfaction Problems",
"href": "materials/AI/slides-part2.pdf#page=323",
"top": true
},
{
"kind": "Slaytlar",
"num": "8.1",
"title": "Constraint Satisfaction Problems: Motivation",
"href": "materials/AI/slides-part2.pdf#page=324",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.2",
"title": "The Waltz Algorithm",
"href": "materials/AI/slides-part2.pdf#page=336",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.3",
"title": "CSP: Towards a Formal Definition",
"href": "materials/AI/slides-part2.pdf#page=343",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.4",
"title": "Constraint Networks: Formalizing Binary CSPs",
"href": "materials/AI/slides-part2.pdf#page=350",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.5",
"title": "CSP as Search",
"href": "materials/AI/slides-part2.pdf#page=359",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.6",
"title": "Conclusion & Preview",
"href": "materials/AI/slides-part2.pdf#page=372",
"top": false
}
]
},
{
"id": "prop",
"title": "Önermeler mantığı ve SAT",
"part": "AI1",
"html": "<ul>\n<li><b>Anlam:</b> atama φ formüle T ya da F verir. <i>Satisfiable</i>: bazı φ sağlar. <i>Valid</i>: hepsi sağlar. <i>Falsifiable</i>: bazıları bozar. <i>Unsatisfiable</i>: hiçbiri sağlamaz. A geçerlidir ancak ve ancak ¬A sağlanamazsa.</li>\n<li><b>Entailment</b> H ⊨ A anlamsal, <b>derivability</b> H ⊢ A sözdizimseldir. <i>Soundness</i>: ⊢ ise ⊨. <i>Completeness</i>: ⊨ ise ⊢.</li>\n<li><b>Natural deduction:</b> her bağlaç için introduction ve elimination kuralı. A ⇒ B için A'yı varsay, B'yi türet, varsayımı kapat.</li>\n<li><b>Tableau:</b> A'yı kanıtlamak için A<sup>F</sup> ile başla. Bütün dallar kapanırsa (aynı atom hem T hem F) A geçerlidir. Saturated ve açık bir dal, bir karşı model verir.</li>\n<li><b>Resolution:</b> ¬A'yı CNF'e çevir, cümleleri çözümle, boş cümle □ çıkarsa A geçerlidir.</li>\n<li><b>DPLL:</b> önce <i>unit propagation</i>, sonra <i>splitting</i>. Birim kalmadıkça değişken seçilip T ve F denenir.</li>\n</ul>\n<p>Dallanan tableau kuralları: (A∧B)<sup>F</sup>, (A∨B)<sup>T</sup>, (A⇒B)<sup>T</sup>. Diğerleri aynı dala iki formül ekler.</p>",
"toc": [
{
"kind": "Notlar",
"num": "9",
"title": "Propositional Logic & Reasoning, Part I: Principles",
"href": "materials/AI/notes1.pdf#page=220",
"top": true
},
{
"kind": "Notlar",
"num": "9.1",
"title": "Introduction: Inference with Structured State Representations",
"href": "materials/AI/notes1.pdf#page=220",
"top": false
},
{
"kind": "Notlar",
"num": "9.2",
"title": "Propositional Logic (Syntax/Semantics)",
"href": "materials/AI/notes1.pdf#page=225",
"top": false
},
{
"kind": "Notlar",
"num": "9.3",
"title": "Inference in Propositional Logics",
"href": "materials/AI/notes1.pdf#page=231",
"top": false
},
{
"kind": "Notlar",
"num": "9.4",
"title": "Propositional Natural Deduction Calculus",
"href": "materials/AI/notes1.pdf#page=234",
"top": false
},
{
"kind": "Notlar",
"num": "9.5",
"title": "Predicate Logic Without Quantifiers",
"href": "materials/AI/notes1.pdf#page=238",
"top": false
},
{
"kind": "Notlar",
"num": "9.6",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=242",
"top": false
},
{
"kind": "Notlar",
"num": "10",
"title": "Formal Systems",
"href": "materials/AI/notes1.pdf#page=244",
"top": true
},
{
"kind": "Notlar",
"num": "11",
"title": "Machine-Oriented Calculi for Propositional Logic",
"href": "materials/AI/notes1.pdf#page=248",
"top": true
},
{
"kind": "Notlar",
"num": "11.1",
"title": "Test Calculi",
"href": "materials/AI/notes1.pdf#page=248",
"top": false
},
{
"kind": "Notlar",
"num": "11.2",
"title": "Analytical Tableaux",
"href": "materials/AI/notes1.pdf#page=250",
"top": false
},
{
"kind": "Notlar",
"num": "11.3",
"title": "Resolution for Propositional Logic",
"href": "materials/AI/notes1.pdf#page=257",
"top": false
},
{
"kind": "Notlar",
"num": "11.4",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=263",
"top": false
},
{
"kind": "Notlar",
"num": "12",
"title": "Propositional Reasoning: SAT Solvers",
"href": "materials/AI/notes1.pdf#page=264",
"top": true
},
{
"kind": "Notlar",
"num": "12.1",
"title": "Introduction",
"href": "materials/AI/notes1.pdf#page=264",
"top": false
},
{
"kind": "Notlar",
"num": "12.2",
"title": "Davis-Putnam",
"href": "materials/AI/notes1.pdf#page=266",
"top": false
},
{
"kind": "Notlar",
"num": "12.3",
"title": "DPLL (A Restricted Form of) Resolution",
"href": "materials/AI/notes1.pdf#page=268",
"top": false
},
{
"kind": "Notlar",
"num": "12.4",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=271",
"top": false
}
]
},
{
"id": "fol",
"title": "Birinci derece mantık",
"part": "AI1",
"html": "<ul>\n<li><b>Signature:</b> fonksiyon sembolleri (0-li olanlar sabit) ve yüklem sembolleri, arity'leriyle. <b>Term</b> bireyi, <b>formül</b> doğruluk değerini gösterir.</li>\n<li><b>Model</b> ⟨D, I⟩: boş olmayan evren ve yorum. Değişken ataması φ serbest değişkenlere evrenden değer verir.</li>\n<li><b>Modelleme kalıbı:</b> \"her P, Q'dur\" ∀x. P(x) ⇒ Q(x); \"bazı P, Q'dur\" ∃x. P(x) ∧ Q(x). İkisini karıştırmak klasik hatadır.</li>\n<li><b>Substitution:</b> bağlı değişken yakalanmamalıdır. Gerekirse bağlı değişkeni yeniden adlandır.</li>\n<li><b>ND kuralları:</b> ∀I'da değişken açık varsayımlarda serbest geçmemeli. ∃E'de yeni bir sabit kullanılır.</li>\n<li><b>Free-variable tableau:</b> ∀<sup>T</sup> yeni bir metavariable, ∀<sup>F</sup> Skolem terimi f(X₁,…,Xₙ) üretir; X'ler formüldeki serbest değişkenlerdir. Dallar unification ile kapanır ve ikame bütün tabloya uygulanır.</li>\n<li><b>Unification:</b> f(s̄) = f(t̄) ayrıştır; farklı baş semboller başarısızdır; X = t'yi yerine koy; X, t içinde geçiyorsa başarısızdır (<i>occurs check</i>). Sonuç <i>most general unifier</i>'dır.</li>\n<li><b>Resolution:</b> CNF'e çevir, varoluşsalları Skolem ile kaldır, cümlelerdeki değişkenleri ayır, birleştirip çözümle.</li>\n</ul>\n<p>Birinci derece mantıkta geçerlilik yalnızca semi-decidable'dır.</p>",
"toc": [
{
"kind": "Notlar",
"num": "13",
"title": "First-Order Predicate Logic",
"href": "materials/AI/notes1.pdf#page=274",
"top": true
},
{
"kind": "Notlar",
"num": "13.1",
"title": "Motivation: A more Expressive Language",
"href": "materials/AI/notes1.pdf#page=274",
"top": false
},
{
"kind": "Notlar",
"num": "13.2",
"title": "First-Order Logic",
"href": "materials/AI/notes1.pdf#page=277",
"top": false
},
{
"kind": "Notlar",
"num": "13.3",
"title": "First-Order Natural Deduction",
"href": "materials/AI/notes1.pdf#page=284",
"top": false
},
{
"kind": "Notlar",
"num": "13.4",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=288",
"top": false
},
{
"kind": "Notlar",
"num": "14",
"title": "Automated Theorem Proving in First-Order Logic",
"href": "materials/AI/notes1.pdf#page=290",
"top": true
},
{
"kind": "Notlar",
"num": "14.1",
"title": "First-Order Inference with Tableaux",
"href": "materials/AI/notes1.pdf#page=290",
"top": false
},
{
"kind": "Notlar",
"num": "14.2",
"title": "First-Order Resolution",
"href": "materials/AI/notes1.pdf#page=304",
"top": false
},
{
"kind": "Notlar",
"num": "14.3",
"title": "Logic Programming as Resolution Theorem Proving",
"href": "materials/AI/notes1.pdf#page=307",
"top": false
},
{
"kind": "Notlar",
"num": "14.4",
"title": "Summary: ATP in First-Order Logic",
"href": "materials/AI/notes1.pdf#page=310",
"top": false
}
]
},
{
"id": "kr",
"title": "Bilgi temsili ve ALC",
"part": "AI1",
"html": "<ul>\n<li><b>Semantic network:</b> isa ve inst kenarlarıyla kalıtım. Mantıksal karşılığı description logic'tir.</li>\n<li><b>TBox</b> kavram aksiyomlarını (C ⊑ D, C ≡ D), <b>ABox</b> bireylerle ilgili savları (a : C, a R b) tutar.</li>\n<li><b>ALC kavramları:</b> ⊤, ⊥, atomik, C̄ (değil), C ⊓ D, C ⊔ D, ∃R.C, ∀R.C.</li>\n</ul>\n<table><tr><th>ALC</th><th>Birinci derece mantık (x için)</th></tr>\n<tr><td>C ⊓ D</td><td>C(x) ∧ D(x)</td></tr><tr><td>∃R.C</td><td>∃y. R(x,y) ∧ C(y)</td></tr><tr><td>∀R.C</td><td>∀y. R(x,y) ⇒ C(y)</td></tr><tr><td>C ⊑ D</td><td>∀x. C(x) ⇒ D(x)</td></tr></table>\n<ul>\n<li>∀R.C, hiç R-ardılı olmayan bireyde de doğrudur. \"Yalnızca\" ile \"en az bir\"i ayır.</li>\n<li><b>Tableau:</b> önce negation normal form. ⊓ iki kavramı ekler, ⊔ dallandırır, ∃R.C yeni bir y ile xRy ve y:C ekler, ∀R.C var olan her R-ardılına C ekler. x:C ve x:C̄ dalı kapatır.</li>\n<li><b>Subsumption:</b> C ⊑ D ancak ve ancak C ⊓ D̄ tutarsızsa. ALC'de tutarlılık karar verilebilirdir.</li>\n<li><b>Semantic web:</b> RDF özne-yüklem-nesne üçlüleri, OWL ontoloji dili, SPARQL sorgu dili.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "15",
"title": "Knowledge Representation and the Semantic Web",
"href": "materials/AI/notes1.pdf#page=312",
"top": true
},
{
"kind": "Notlar",
"num": "15.1",
"title": "Introduction to Knowledge Representation",
"href": "materials/AI/notes1.pdf#page=312",
"top": false
},
{
"kind": "Notlar",
"num": "15.2",
"title": "Logic-Based Knowledge Representation",
"href": "materials/AI/notes1.pdf#page=325",
"top": false
},
{
"kind": "Notlar",
"num": "15.3",
"title": "A simple Description Logic: ALC",
"href": "materials/AI/notes1.pdf#page=333",
"top": false
},
{
"kind": "Notlar",
"num": "15.4",
"title": "Description Logics and the Semantic Web",
"href": "materials/AI/notes1.pdf#page=347",
"top": false
}
]
},
{
"id": "planning",
"title": "Planlama",
"part": "AI1",
"html": "<ul>\n<li><b>STRIPS görevi</b> ⟨P, A, I, G⟩: olgular, eylemler, başlangıç, hedef. Eylem = precondition, add list, delete list.</li>\n<li><b>Uygulama:</b> pre(a) ⊆ s ise yeni durum (s \\ del(a)) ∪ add(a). Hedefe G ⊆ s olduğunda ulaşılır.</li>\n<li>Durumda yazmayan olgu yanlıştır. \"Değil\" koşulu gerekiyorsa ayrı bir olgu tanımla, örneğin <code>free(gripper)</code>.</li>\n<li><b>Karmaşıklık:</b> PlanEx (plan var mı) ve PlanLen (en çok B uzunluğunda plan var mı) PSPACE-complete.</li>\n<li><b>Relaxation:</b> sezgisel üretmek için problemi kolaylaştır. Çok gevşetirsen bilgi kalmaz, az gevşetirsen hesaplaması pahalıdır.</li>\n<li><b>Delete relaxation:</b> delete listeleri boşaltılır. <b>h⁺</b> bu gevşetilmiş görevin en kısa plan uzunluğudur; admissible'dır ama hesaplaması NP-hard. <i>Only-adds</i> ayrıca önkoşulları da atar.</li>\n<li><b>Partial order planning:</b> <i>causal link</i> S –p→ T, S'nin T için p'yi sağladığını söyler. p'yi silen adım link'i <i>clobber</i> eder; <i>demotion</i> onu S'den önceye, <i>promotion</i> T'den sonraya koyar. Plan, açık önkoşul ve tehdit kalmayınca tamamdır.</li>\n<li><b>Gerçek dünya:</b> belief state, conditional plan, sensorless planning, execution monitoring ve replanning.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "16",
"title": "Planning I: Framework",
"href": "materials/AI/notes1.pdf#page=358",
"top": true
},
{
"kind": "Notlar",
"num": "16.1",
"title": "Logic-Based Planning",
"href": "materials/AI/notes1.pdf#page=359",
"top": false
},
{
"kind": "Notlar",
"num": "16.2",
"title": "Planning: Introduction",
"href": "materials/AI/notes1.pdf#page=364",
"top": false
},
{
"kind": "Notlar",
"num": "16.3",
"title": "Planning History",
"href": "materials/AI/notes1.pdf#page=369",
"top": false
},
{
"kind": "Notlar",
"num": "16.4",
"title": "STRIPS Planning",
"href": "materials/AI/notes1.pdf#page=372",
"top": false
},
{
"kind": "Notlar",
"num": "16.5",
"title": "Partial Order Planning",
"href": "materials/AI/notes1.pdf#page=377",
"top": false
},
{
"kind": "Notlar",
"num": "16.6",
"title": "PDDL Language",
"href": "materials/AI/notes1.pdf#page=393",
"top": false
},
{
"kind": "Notlar",
"num": "16.7",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=395",
"top": false
},
{
"kind": "Notlar",
"num": "17",
"title": "Planning II: Algorithms",
"href": "materials/AI/notes1.pdf#page=398",
"top": true
},
{
"kind": "Notlar",
"num": "17.1",
"title": "Introduction",
"href": "materials/AI/notes1.pdf#page=398",
"top": false
},
{
"kind": "Notlar",
"num": "17.2",
"title": "How to Relax",
"href": "materials/AI/notes1.pdf#page=400",
"top": false
},
{
"kind": "Notlar",
"num": "17.3",
"title": "Delete Relaxation",
"href": "materials/AI/notes1.pdf#page=412",
"top": false
},
{
"kind": "Notlar",
"num": "17.4",
"title": "The h+Heuristic",
"href": "materials/AI/notes1.pdf#page=418",
"top": false
},
{
"kind": "Notlar",
"num": "17.5",
"title": "Conclusion",
"href": "materials/AI/notes1.pdf#page=430",
"top": false
},
{
"kind": "Notlar",
"num": "18",
"title": "Searching, Planning, and Acting in the Real World",
"href": "materials/AI/notes1.pdf#page=432",
"top": true
},
{
"kind": "Notlar",
"num": "18.1",
"title": "Introduction",
"href": "materials/AI/notes1.pdf#page=432",
"top": false
},
{
"kind": "Notlar",
"num": "18.2",
"title": "The Furniture Coloring Example",
"href": "materials/AI/notes1.pdf#page=434",
"top": false
},
{
"kind": "Notlar",
"num": "18.3",
"title": "Searching/Planning with Non-Deterministic Actions",
"href": "materials/AI/notes1.pdf#page=435",
"top": false
},
{
"kind": "Notlar",
"num": "18.4",
"title": "Agent Architectures based on Belief States",
"href": "materials/AI/notes1.pdf#page=438",
"top": false
},
{
"kind": "Notlar",
"num": "18.5",
"title": "Searching/Planning without Observations",
"href": "materials/AI/notes1.pdf#page=440",
"top": false
},
{
"kind": "Notlar",
"num": "18.6",
"title": "Searching/Planning with Observation",
"href": "materials/AI/notes1.pdf#page=443",
"top": false
},
{
"kind": "Notlar",
"num": "18.7",
"title": "Online Search",
"href": "materials/AI/notes1.pdf#page=447",
"top": false
},
{
"kind": "Notlar",
"num": "18.8",
"title": "Replanning and Execution Monitoring",
"href": "materials/AI/notes1.pdf#page=450",
"top": false
}
]
},
{
"id": "prob",
"title": "Olasılık ve Bayes kuralı",
"part": "AI2",
"html": "<ul>\n<li><b>Temel eşitlikler:</b> P(a ∨ b) = P(a) + P(b) − P(a,b); P(a|b) = P(a,b) / P(b).</li>\n<li><b>Product / chain rule:</b> P(a,b) = P(a|b)·P(b).</li>\n<li><b>Marginalization:</b> P(x) = Σ<sub>y</sub> P(x,y) = Σ<sub>y</sub> P(x|y)·P(y).</li>\n<li><b>Bayes:</b> P(a|b) = P(b|a)·P(a) / P(b). Payda genelde P(b|a)P(a) + P(b|¬a)P(¬a) ile bulunur.</li>\n<li><b>Normalization:</b> P(X|e) = α·P(X,e). α, toplam 1 olacak şekilde seçilir.</li>\n<li><b>Bağımsızlık:</b> P(a,b) = P(a)P(b). <b>Koşullu bağımsızlık:</b> P(a,b|c) = P(a|c)P(b|c). Biri diğerini gerektirmez.</li>\n<li><b>Naive Bayes:</b> P(C, e₁…eₙ) = P(C)·∏ P(eᵢ|C).</li>\n</ul>\n<p><b>Sınavda:</b> metindeki sayıların hangi olasılık olduğunu yaz, Bayes ile hesapla, tablodan toplama yap, küçük bir Python fonksiyonunun hangi olasılık işlemi olduğunu söyle. P(a|¬b) ile P(¬a|b)'yi karıştırma: P(¬a|b) = 1 − P(a|b), ama P(a|¬b) ayrı bir bilgidir.</p>",
"toc": [
{
"kind": "Notlar",
"num": "21",
"title": "Quantifying Uncertainty",
"href": "materials/AI/notes-2425.pdf#page=504",
"top": true
},
{
"kind": "Notlar",
"num": "21.1",
"title": "Probability Theory",
"href": "materials/AI/notes-2425.pdf#page=504",
"top": false
},
{
"kind": "Notlar",
"num": "21.2",
"title": "Probabilistic Reasoning Techniques",
"href": "materials/AI/notes-2425.pdf#page=513",
"top": false
}
]
},
{
"id": "bayesnet",
"title": "Bayes ağları",
"part": "AI2",
"html": "<ul>\n<li><b>Bayes ağı:</b> DAG + her düğüm için P(X | Parents(X)). Tam dağılım: P(x₁…xₙ) = ∏ P(xᵢ | parents(Xᵢ)).</li>\n<li><b>Bağımsızlık:</b> düğüm, ebeveynleri verildiğinde torunu olmayan düğümlerden koşullu bağımsızdır. <b>Markov blanket</b> (ebeveynler, çocuklar, çocukların diğer ebeveynleri) verilince geri kalan her şeyden bağımsızdır.</li>\n<li><b>Kurma:</b> değişkenleri sırala (nedenler önce), her birine öncekilerden yalnızca doğrudan etkili olanları ebeveyn yap. Kötü sıralama gereksiz kenar üretir.</li>\n<li><b>Boyut:</b> Boolean düğümde k ebeveyn için 2<sup>k</sup> bağımsız sayı. Tam tabloda 2<sup>n</sup> − 1.</li>\n<li><b>Çıkarım:</b> query X, evidence e, hidden y: P(X|e) = α Σ<sub>y</sub> P(X,e,y). Çarpanları toplamın dışına al. <i>Variable elimination</i> ara sonuçları saklar.</li>\n<li><b>Özel düğümler:</b> <i>deterministic</i> düğümün değeri ebeveynlerden kesin çıkar. <i>Noisy-or</i>: P(¬x|ebeveynler) = ∏ qᵢ, doğru olan nedenler üzerinden.</li>\n<li>Genel çıkarım NP-hard'dır; <i>polytree</i>'lerde ağ boyutunda doğrusaldır.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "22",
"title": "Probabilistic Reasoning: Bayesian Networks",
"href": "materials/AI/notes-2425.pdf#page=526",
"top": true
},
{
"kind": "Notlar",
"num": "22.1",
"title": "Introduction",
"href": "materials/AI/notes-2425.pdf#page=526",
"top": false
},
{
"kind": "Notlar",
"num": "22.2",
"title": "Constructing Bayesian Networks",
"href": "materials/AI/notes-2425.pdf#page=529",
"top": false
},
{
"kind": "Notlar",
"num": "22.3",
"title": "Inference in Bayesian Networks",
"href": "materials/AI/notes-2425.pdf#page=533",
"top": false
},
{
"kind": "Notlar",
"num": "22.4",
"title": "Conclusion",
"href": "materials/AI/notes-2425.pdf#page=538",
"top": false
}
]
},
{
"id": "decisions",
"title": "Karar kuramı ve fayda",
"part": "AI2",
"html": "<ul>\n<li><b>Beklenen fayda:</b> EU(a|e) = Σ<sub>s′</sub> P(Result(a)=s′ | a,e)·U(s′). <b>MEU ilkesi:</b> EU'yu en büyüten eylemi seç.</li>\n<li><b>Rasyonel tercihler:</b> orderability, transitivity, continuity, substitutability, monotonicity, decomposability. Bunlar sağlanırsa tercihleri temsil eden bir U vardır; pozitif afin dönüşüme kadar tektir.</li>\n<li>Geçişsiz tercihleri olan ajan \"para pompası\" olur: döngüde sürekli ödeme yaptırılabilir.</li>\n<li><b>Paranın faydası</b> genelde içbükeydir: risk averse. Beklenen para ile beklenen fayda aynı şey değildir.</li>\n<li><b>Decision network:</b> chance (oval), action (dikdörtgen), utility (elmas) düğümleri. Her eylem için olasılıkları hesapla, EU'yu bul, en büyüğü seç.</li>\n<li><b>Value of information:</b> VPI(E) = (Σ<sub>e</sub> P(e)·max<sub>a</sub> EU(a|e)) − max<sub>a</sub> EU(a). Negatif olmaz. Karar değişmeyecekse sıfırdır.</li>\n<li><b>Dominance:</b> strict ve stochastic dominance, çok nitelikli seçimlerde seçenek elemeye yarar.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "23",
"title": "Making Simple Decisions Rationally",
"href": "materials/AI/notes-2425.pdf#page=540",
"top": true
},
{
"kind": "Notlar",
"num": "23.1",
"title": "Introduction",
"href": "materials/AI/notes-2425.pdf#page=540",
"top": false
},
{
"kind": "Notlar",
"num": "23.2",
"title": "Decision Networks",
"href": "materials/AI/notes-2425.pdf#page=542",
"top": false
},
{
"kind": "Notlar",
"num": "23.3",
"title": "Preferences and Utilities",
"href": "materials/AI/notes-2425.pdf#page=543",
"top": false
},
{
"kind": "Notlar",
"num": "23.4",
"title": "Utilities",
"href": "materials/AI/notes-2425.pdf#page=545",
"top": false
},
{
"kind": "Notlar",
"num": "23.5",
"title": "Multi-Attribute Utility",
"href": "materials/AI/notes-2425.pdf#page=548",
"top": false
},
{
"kind": "Notlar",
"num": "23.6",
"title": "The Value of Information",
"href": "materials/AI/notes-2425.pdf#page=551",
"top": false
}
]
},
{
"id": "hmm",
"title": "Zamansal modeller ve HMM",
"part": "AI2",
"html": "<ul>\n<li><b>Markov property</b> (birinci derece): X<sub>t</sub> yalnızca X<sub>t−1</sub>'e bağlıdır. <b>Sensor Markov property:</b> E<sub>t</sub> yalnızca X<sub>t</sub>'ye bağlıdır. <b>Stationary:</b> modeller zamanla değişmez.</li>\n<li><b>Matrisler:</b> T<sub>ij</sub> = P(X<sub>t</sub>=j | X<sub>t−1</sub>=i). O<sub>t</sub>, köşegeninde P(e<sub>t</sub> | X<sub>t</sub>=i) olan köşegen matris.</li>\n</ul>\n<table><tr><th>Görev</th><th>Sorulan</th><th>Hesap</th></tr>\n<tr><td>Filtering</td><td>P(X<sub>t</sub> | e<sub>1:t</sub>)</td><td>f<sub>1:t+1</sub> = α·O<sub>t+1</sub>·T<sup>⊤</sup>·f<sub>1:t</sub></td></tr>\n<tr><td>Prediction</td><td>P(X<sub>t+k</sub> | e<sub>1:t</sub>)</td><td>kanıtsız, yalnızca T<sup>⊤</sup> ile çarp</td></tr>\n<tr><td>Smoothing</td><td>P(X<sub>k</sub> | e<sub>1:t</sub>), k &lt; t</td><td>α·f<sub>1:k</sub> × b<sub>k+1:t</sub>, b<sub>k+1:t</sub> = T·O<sub>k+1</sub>·b<sub>k+2:t</sub></td></tr>\n<tr><td>Most likely explanation</td><td>argmax P(x<sub>1:t</sub> | e<sub>1:t</sub>)</td><td>Viterbi: toplam yerine max</td></tr></table>\n<ul><li>En olası dizi, her adımın ayrı ayrı en olası durumu olmak zorunda değildir.</li>\n<li>Gelecek tahmini ilerledikçe dağılım <i>stationary distribution</i>'a yaklaşır (uygun zincirlerde).</li>\n<li>HMM'de durum tek ayrık değişkendir. <b>Dynamic Bayesian network</b> durumu birden çok değişkene böler.</li></ul>",
"toc": [
{
"kind": "Notlar",
"num": "24",
"title": "Temporal Probability Models",
"href": "materials/AI/notes-2425.pdf#page=556",
"top": true
},
{
"kind": "Notlar",
"num": "24.1",
"title": "Modeling Time and Uncertainty",
"href": "materials/AI/notes-2425.pdf#page=556",
"top": false
},
{
"kind": "Notlar",
"num": "24.2",
"title": "Inference: Filtering, Prediction, and Smoothing",
"href": "materials/AI/notes-2425.pdf#page=560",
"top": false
},
{
"kind": "Notlar",
"num": "24.3",
"title": "Hidden Markov Models – Extended Example",
"href": "materials/AI/notes-2425.pdf#page=566",
"top": false
},
{
"kind": "Notlar",
"num": "24.4",
"title": "Dynamic Bayesian Networks",
"href": "materials/AI/notes-2425.pdf#page=568",
"top": false
}
]
},
{
"id": "mdp",
"title": "Markov karar süreçleri",
"part": "AI2",
"html": "<ul>\n<li><b>MDP</b> ⟨S, A, T, s₀, R⟩: durumlar, eylemler, geçiş modeli P(s′|s,a), başlangıç durumu, ödül R(s). Çözüm bir eylem dizisi değil, <b>policy</b> π : S → A'dır.</li>\n<li><b>Discount</b> γ ∈ [0,1]: U([s₀,s₁,…]) = Σ γ<sup>t</sup> R(s<sub>t</sub>). γ &lt; 1 sonsuz dizilerde faydayı sonlu tutar.</li>\n<li><b>Bellman equation:</b> U(s) = R(s) + γ·max<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a)·U(s′).</li>\n<li><b>Value iteration:</b> bu eşitliği güncelleme olarak yinele. γ &lt; 1 iken tek çözüme yakınsar.</li>\n<li><b>Policy iteration:</b> <i>evaluation</i> (max yok, sabit π ile doğrusal denklem sistemi), ardından <i>improvement</i>. Policy değişmeyince dur.</li>\n<li><b>En iyi policy:</b> π*(s) = argmax<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a)·U(s′).</li>\n<li><b>POMDP:</b> durum gözlenemez, sensor model eklenir. Belief state'ler üzerinde bir MDP'ye çevrilir.</li>\n</ul>\n<p><b>Sınavda:</b> verilen durumu MDP olarak yaz. Geçiş modelinde kenarları, başarısız hareketi ve hedef durumu unutma; her (s,a) için olasılıklar 1'e toplanmalı.</p>",
"toc": [
{
"kind": "Notlar",
"num": "25",
"title": "Making Complex Decisions",
"href": "materials/AI/notes-2425.pdf#page=572",
"top": true
},
{
"kind": "Notlar",
"num": "25.1",
"title": "Sequential Decision Problems",
"href": "materials/AI/notes-2425.pdf#page=572",
"top": false
},
{
"kind": "Notlar",
"num": "25.2",
"title": "Utilities over Time",
"href": "materials/AI/notes-2425.pdf#page=575",
"top": false
},
{
"kind": "Notlar",
"num": "25.3",
"title": "Value/Policy Iteration",
"href": "materials/AI/notes-2425.pdf#page=577",
"top": false
},
{
"kind": "Notlar",
"num": "25.4",
"title": "Partially Observable MDPs",
"href": "materials/AI/notes-2425.pdf#page=581",
"top": false
},
{
"kind": "Notlar",
"num": "25.5",
"title": "Online Agents with POMDPs",
"href": "materials/AI/notes-2425.pdf#page=587",
"top": false
}
]
},
{
"id": "learning",
"title": "Makine öğrenmesi",
"part": "AI2",
"html": "<ul>\n<li><b>Inductive learning problem</b> ⟨H, f⟩: hipotez uzayı H, hedef f'nin örnekleri. f ∈ H ise <i>realizable</i>. <b>Ockham's razor:</b> tutarlı olanların en basiti.</li>\n<li><b>Entropy:</b> I(⟨p₁…pₙ⟩) = −Σ pᵢ log₂ pᵢ. Eşit iki sonuç 1 bit, kesin sonuç 0.</li>\n<li><b>Information gain:</b> Gain(A) = I(önce) − Σ<sub>k</sub> P(A=k)·I(A=k). Decision tree en büyük gain'i seçer.</li>\n<li><b>Overfitting:</b> eğitimde iyi, yeni veride kötü. Çareler: pruning, regularization, cross-validation, early stopping.</li>\n<li><b>Loss:</b> L₁ = |y−ŷ|, L₂ = (y−ŷ)², L<sub>0/1</sub>. <i>Empirical loss</i> örneklerdeki ortalama, <i>generalization loss</i> dağılım üzerindeki beklenendir.</li>\n<li><b>Linear regression:</b> kare hatayı en küçült; tek çözümlü kapalı form ya da gradient descent wᵢ ← wᵢ − α·∂Loss/∂wᵢ.</li>\n<li><b>Sınıflandırma:</b> hard threshold için perceptron kuralı wᵢ ← wᵢ + α(y − h(x))·xᵢ. Sigmoid türevlenebilir, gradient descent'e uygundur.</li>\n<li><b>SVM:</b> maximum margin separator; yalnızca support vector'lar belirler. Kernel, veriyi açıkça dönüştürmeden doğrusal olmayan ayrım sağlar.</li>\n<li><b>Neural network:</b> tek katman yalnızca doğrusal ayrılabilirleri öğrenir, XOR için gizli katman gerekir. Back-propagation hatayı çıkıştan geriye dağıtır.</li>\n<li><b>Statistical learning:</b> Bayesian öğrenme bütün hipotezleri ağırlıklar. MAP en büyük P(d|h)P(h)'yi, ML en büyük P(d|h)'yi alır. Uniform prior'da MAP = ML.</li>\n<li><b>Knowledge in learning:</b> hipotezler mantık formülüdür. False negative'de genelleştir, false positive'de özelleştir. Inductive logic programming Horn cümleleri öğrenir.</li>\n<li><b>Reinforcement learning:</b> passive (policy sabit, fayda öğrenilir), active (exploration ile exploitation dengesi).</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "26",
"title": "Learning from Observations",
"href": "materials/AI/notes-2425.pdf#page=594",
"top": true
},
{
"kind": "Notlar",
"num": "26.1",
"title": "Forms of Learning",
"href": "materials/AI/notes-2425.pdf#page=594",
"top": false
},
{
"kind": "Notlar",
"num": "26.2",
"title": "Supervised Learning",
"href": "materials/AI/notes-2425.pdf#page=596",
"top": false
},
{
"kind": "Notlar",
"num": "26.3",
"title": "Learning Decision Trees",
"href": "materials/AI/notes-2425.pdf#page=598",
"top": false
},
{
"kind": "Notlar",
"num": "26.4",
"title": "Using Information Theory",
"href": "materials/AI/notes-2425.pdf#page=601",
"top": false
},
{
"kind": "Notlar",
"num": "26.5",
"title": "Evaluating and Choosing the Best Hypothesis",
"href": "materials/AI/notes-2425.pdf#page=603",
"top": false
},
{
"kind": "Notlar",
"num": "26.6",
"title": "Computational Learning Theory",
"href": "materials/AI/notes-2425.pdf#page=611",
"top": false
},
{
"kind": "Notlar",
"num": "26.7",
"title": "Regression and Classification with Linear Models",
"href": "materials/AI/notes-2425.pdf#page=615",
"top": false
},
{
"kind": "Notlar",
"num": "26.8",
"title": "Support Vector Machines",
"href": "materials/AI/notes-2425.pdf#page=622",
"top": false
},
{
"kind": "Notlar",
"num": "26.9",
"title": "Artificial Neural Networks",
"href": "materials/AI/notes-2425.pdf#page=625",
"top": false
},
{
"kind": "Notlar",
"num": "27",
"title": "Statistical Learning",
"href": "materials/AI/notes-2425.pdf#page=636",
"top": true
},
{
"kind": "Notlar",
"num": "27.1",
"title": "Full Bayesian Learning",
"href": "materials/AI/notes-2425.pdf#page=636",
"top": false
},
{
"kind": "Notlar",
"num": "27.2",
"title": "Approximations of Bayesian Learning",
"href": "materials/AI/notes-2425.pdf#page=639",
"top": false
},
{
"kind": "Notlar",
"num": "27.3",
"title": "Parameter Learning for Bayesian Networks",
"href": "materials/AI/notes-2425.pdf#page=640",
"top": false
},
{
"kind": "Notlar",
"num": "28",
"title": "Reinforcement Learning",
"href": "materials/AI/notes-2425.pdf#page=644",
"top": true
},
{
"kind": "Notlar",
"num": "28.1",
"title": "Reinforcement Learning: Introduction & Motivation",
"href": "materials/AI/notes-2425.pdf#page=644",
"top": false
},
{
"kind": "Notlar",
"num": "28.2",
"title": "Passive Learning",
"href": "materials/AI/notes-2425.pdf#page=645",
"top": false
},
{
"kind": "Notlar",
"num": "28.3",
"title": "Active Reinforcement Learning",
"href": "materials/AI/notes-2425.pdf#page=649",
"top": false
},
{
"kind": "Notlar",
"num": "29",
"title": "Knowledge in Learning",
"href": "materials/AI/notes-2425.pdf#page=652",
"top": true
},
{
"kind": "Notlar",
"num": "29.1",
"title": "Logical Formulations of Learning",
"href": "materials/AI/notes-2425.pdf#page=652",
"top": false
},
{
"kind": "Notlar",
"num": "29.2",
"title": "Inductive Logic Programming",
"href": "materials/AI/notes-2425.pdf#page=655",
"top": false
}
]
},
{
"id": "nlp",
"title": "Doğal dil işleme",
"part": "AI2",
"html": "<ul>\n<li><b>Ambiguity:</b> lexical, syntactic, semantic. Doğal dilin asıl zorluğu budur.</li>\n<li><b>n-gram modeli:</b> P(c<sub>i</sub> | c<sub>1:i−1</sub>) ≈ P(c<sub>i</sub> | c<sub>i−n+1:i−1</sub>). Trigram için sayım: count(abc) / count(ab). Görülmemişler için smoothing. <i>Perplexity</i> küçükse model daha iyidir.</li>\n<li><b>Information retrieval:</b> precision = bulunan ilgili / bulunan; recall = bulunan ilgili / ilgili.</li>\n<li><b>tf-idf:</b> tf(t,d) terimin belgedeki sıklığı, idf(t,D) = log(|D| / t'yi içeren belge sayısı). Her belgede geçen sözcüğün idf'si 0'dır. Benzerlik: cosine = (x·y) / (|x||y|). Logaritma tabanı ve tf tanımını soruya göre kullan.</li>\n<li><b>POS tagging</b> bir HMM problemidir: etiketler gizli durum, sözcükler gözlem.</li>\n<li><b>PCFG:</b> her nonterminal için kural olasılıkları 1'e toplanır. Ağacın olasılığı kullanılan kuralların çarpımı, cümleninki ağaçların toplamıdır. <i>Treebank</i>'ten sayarak öğrenilir.</li>\n<li><b>Word embeddings:</b> CBOW bağlamdan sözcüğü, skip-gram sözcükten bağlamı tahmin eder. Benzer sözcükler yakın vektör alır.</li>\n<li><b>Seq2seq:</b> RNN encoder cümleyi vektöre çevirir, decoder üretir. <i>Attention</i>, decoder'ın her adımda ilgili girdi konumlarına bakmasını sağlar. <i>Transformer</i> özyineleme yerine self-attention ve positional embedding kullanır.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "30",
"title": "Natural Language Processing",
"href": "materials/AI/notes-2425.pdf#page=668",
"top": true
},
{
"kind": "Notlar",
"num": "30.1",
"title": "Introduction to NLP",
"href": "materials/AI/notes-2425.pdf#page=668",
"top": false
},
{
"kind": "Notlar",
"num": "30.2",
"title": "Natural Language and its Meaning",
"href": "materials/AI/notes-2425.pdf#page=669",
"top": false
},
{
"kind": "Notlar",
"num": "30.3",
"title": "Looking at Natural Language",
"href": "materials/AI/notes-2425.pdf#page=672",
"top": false
},
{
"kind": "Notlar",
"num": "30.4",
"title": "Language Models",
"href": "materials/AI/notes-2425.pdf#page=675",
"top": false
},
{
"kind": "Notlar",
"num": "30.5",
"title": "Part of Speech Tagging",
"href": "materials/AI/notes-2425.pdf#page=679",
"top": false
},
{
"kind": "Notlar",
"num": "30.6",
"title": "Text Classification",
"href": "materials/AI/notes-2425.pdf#page=681",
"top": false
},
{
"kind": "Notlar",
"num": "30.7",
"title": "Information Retrieval",
"href": "materials/AI/notes-2425.pdf#page=683",
"top": false
},
{
"kind": "Notlar",
"num": "30.8",
"title": "Information Extraction",
"href": "materials/AI/notes-2425.pdf#page=686",
"top": false
},
{
"kind": "Notlar",
"num": "31",
"title": "Deep Learning for NLP",
"href": "materials/AI/notes-2425.pdf#page=690",
"top": true
},
{
"kind": "Notlar",
"num": "31.1",
"title": "Word Embeddings",
"href": "materials/AI/notes-2425.pdf#page=690",
"top": false
},
{
"kind": "Notlar",
"num": "31.2",
"title": "Recurrent Neural Networks",
"href": "materials/AI/notes-2425.pdf#page=694",
"top": false
},
{
"kind": "Notlar",
"num": "31.3",
"title": "Sequence-to-Sequence Models",
"href": "materials/AI/notes-2425.pdf#page=697",
"top": false
},
{
"kind": "Notlar",
"num": "31.4",
"title": "The Transformer Architecture",
"href": "materials/AI/notes-2425.pdf#page=700",
"top": false
},
{
"kind": "Notlar",
"num": "31.5",
"title": "Large Language Models",
"href": "materials/AI/notes-2425.pdf#page=702",
"top": false
}
]
}
],
"exams": [
{
"id": "ss25-exam",
"title": "SS 2025 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS25/exam.pdf",
"sol": "materials/AI/exams/SS25/exam-with-solutions.pdf"
},
{
"id": "ws2425-exam",
"title": "WS 2024/25 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2425/exam.pdf",
"sol": "materials/AI/exams/WS2425/exam-with-solutions.pdf"
},
{
"id": "ws2425-retake",
"title": "WS 2024/25 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2425/retake.pdf",
"sol": "materials/AI/exams/WS2425/retake-with-solutions.pdf"
},
{
"id": "ss24-exam",
"title": "SS 2024 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": null,
"sol": "materials/AI/exams/SS24/exam-with-solutions.en.pdf"
},
{
"id": "ss24-retake",
"title": "SS 2024 Bütünleme (retake)",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS24/retake.pdf",
"sol": "materials/AI/exams/SS24/retake-with-solutions.pdf"
},
{
"id": "ws2324-exam",
"title": "WS 2023/24 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": null,
"sol": "materials/AI/exams/WS2324/exam-with-solutions.pdf"
},
{
"id": "ws2324-retake",
"title": "WS 2023/24 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2324/retake.pdf",
"sol": "materials/AI/exams/WS2324/retake-with-solutions.pdf"
},
{
"id": "ss23-exam",
"title": "SS 2023 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS23/exam.en.pdf",
"sol": "materials/AI/exams/SS23/exam-with-solutions.en.pdf"
},
{
"id": "ss23-retake",
"title": "SS 2023 Bütünleme (retake)",
"kind": "exam",
"part": "AI2",
"pdf": null,
"sol": "materials/AI/exams/SS23/retake-with-solutions.pdf"
},
{
"id": "ws2223-exam",
"title": "WS 2022/23 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2223/exam.pdf",
"sol": "materials/AI/exams/WS2223/exam-with-solutions.pdf"
},
{
"id": "ws2223-retake",
"title": "WS 2022/23 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2223/retake.pdf",
"sol": "materials/AI/exams/WS2223/retake-with-solutions.pdf"
},
{
"id": "ss22-exam",
"title": "SS 2022 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS22/exam.pdf",
"sol": "materials/AI/exams/SS22/exam-with-solutions.pdf"
},
{
"id": "ss22-retake",
"title": "SS 2022 Bütünleme (retake)",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS22/retake.pdf",
"sol": "materials/AI/exams/SS22/retake-with-solutions.pdf"
},
{
"id": "ws2122-exam",
"title": "WS 2021/22 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2122/exam.pdf",
"sol": "materials/AI/exams/WS2122/exam-with-solutions.pdf"
},
{
"id": "ws2122-retake",
"title": "WS 2021/22 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2122/retake.pdf",
"sol": "materials/AI/exams/WS2122/retake-with-solutions.pdf"
},
{
"id": "ss21-exam",
"title": "SS 2021 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS21/exam.pdf",
"sol": "materials/AI/exams/SS21/exam-with-solutions.pdf"
},
{
"id": "ss21-retake",
"title": "SS 2021 Bütünleme (retake)",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS21/retake.pdf",
"sol": "materials/AI/exams/SS21/retake-with-solutions.pdf"
},
{
"id": "ws2021-exam",
"title": "WS 2020/21 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2021/exam.pdf",
"sol": "materials/AI/exams/WS2021/exam-with-solutions.pdf"
},
{
"id": "ws2021-retake",
"title": "WS 2020/21 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS2021/retake.pdf",
"sol": "materials/AI/exams/WS2021/retake-with-solutions.pdf"
},
{
"id": "ss20-exam",
"title": "SS 2020 Sınav",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS20/exam.pdf",
"sol": "materials/AI/exams/SS20/exam-with-solutions.pdf"
},
{
"id": "ss20-retake",
"title": "SS 2020 Bütünleme (retake)",
"kind": "exam",
"part": "AI2",
"pdf": "materials/AI/exams/SS20/retake-exam.pdf",
"sol": "materials/AI/exams/SS20/retake-exam-with-solutions.pdf"
},
{
"id": "ws1920-exam",
"title": "WS 2019/20 Sınav",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS1920/exam.pdf",
"sol": "materials/AI/exams/WS1920/exam-with-solutions.pdf"
},
{
"id": "ws1920-retake",
"title": "WS 2019/20 Bütünleme (retake)",
"kind": "exam",
"part": "AI1",
"pdf": "materials/AI/exams/WS1920/retake-exam.pdf",
"sol": "materials/AI/exams/WS1920/retake-exam-with-solutions.pdf"
},
{
"id": "ai1-a1",
"title": "Ödev 1",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a1.pdf",
"sol": "materials/AI/assignments/AI1/a1_solved.pdf"
},
{
"id": "ai1-a2",
"title": "Ödev 2",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a2.pdf",
"sol": "materials/AI/assignments/AI1/a2_solved.pdf"
},
{
"id": "ai1-a3",
"title": "Ödev 3",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a3.pdf",
"sol": "materials/AI/assignments/AI1/a3_solved.pdf"
},
{
"id": "ai1-a4",
"title": "Ödev 4",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a4.pdf",
"sol": "materials/AI/assignments/AI1/a4_solved.pdf"
},
{
"id": "ai1-a5",
"title": "Ödev 5",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a5.pdf",
"sol": "materials/AI/assignments/AI1/a5_solved.pdf"
},
{
"id": "ai1-a6",
"title": "Ödev 6",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a6.pdf",
"sol": "materials/AI/assignments/AI1/a6_solved.pdf"
},
{
"id": "ai1-a7",
"title": "Ödev 7",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a7.pdf",
"sol": "materials/AI/assignments/AI1/a7_solved.pdf"
},
{
"id": "ai1-a8",
"title": "Ödev 8",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a8.pdf",
"sol": "materials/AI/assignments/AI1/a8_solved.pdf"
},
{
"id": "ai1-a9",
"title": "Ödev 9",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a9.pdf",
"sol": "materials/AI/assignments/AI1/a9_solved.pdf"
},
{
"id": "ai1-a10",
"title": "Ödev 10",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a10.pdf",
"sol": "materials/AI/assignments/AI1/a10_solved.pdf"
},
{
"id": "ai1-a11",
"title": "Ödev 11",
"kind": "hw",
"part": "AI1",
"pdf": "materials/AI/assignments/AI1/a11.pdf",
"sol": "materials/AI/assignments/AI1/a11_solved.pdf"
},
{
"id": "ai2-a1",
"title": "Ödev 1",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a1.pdf",
"sol": "materials/AI/assignments/AI2/a1_solved.pdf"
},
{
"id": "ai2-a2",
"title": "Ödev 2",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a2.pdf",
"sol": "materials/AI/assignments/AI2/a2_solved.pdf"
},
{
"id": "ai2-a3",
"title": "Ödev 3",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a3.pdf",
"sol": "materials/AI/assignments/AI2/a3_solved.pdf"
},
{
"id": "ai2-a4",
"title": "Ödev 4",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a4.pdf",
"sol": "materials/AI/assignments/AI2/a4_solved.pdf"
},
{
"id": "ai2-a5",
"title": "Ödev 5",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a5.pdf",
"sol": "materials/AI/assignments/AI2/a5_solved.pdf"
},
{
"id": "ai2-a6",
"title": "Ödev 6",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a6.pdf",
"sol": "materials/AI/assignments/AI2/a6_solved.pdf"
},
{
"id": "ai2-a7",
"title": "Ödev 7",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a7.pdf",
"sol": "materials/AI/assignments/AI2/a7_solved.pdf"
},
{
"id": "ai2-a8",
"title": "Ödev 8",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a8.pdf",
"sol": "materials/AI/assignments/AI2/a8_solved.pdf"
},
{
"id": "ai2-a9",
"title": "Ödev 9",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a9.pdf",
"sol": "materials/AI/assignments/AI2/a9_solved.pdf"
},
{
"id": "ai2-a10",
"title": "Ödev 10",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a10.pdf",
"sol": "materials/AI/assignments/AI2/a10_solved.pdf"
},
{
"id": "ai2-a11",
"title": "Ödev 11",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a11.pdf",
"sol": "materials/AI/assignments/AI2/a11_solved.pdf"
},
{
"id": "ai2-a12",
"title": "Ödev 12",
"kind": "hw",
"part": "AI2",
"pdf": "materials/AI/assignments/AI2/a12.pdf",
"sol": "materials/AI/assignments/AI2/a12_solved.pdf"
}
],
"problems": [
{
"id": "ss25-exam-01",
"exam": "ss25-exam",
"num": "1.1",
"title": "Python",
"pts": 9,
"topic": "prob",
"q": [
"img/ai/ss25-exam-01-q.webp"
],
"a": [
"img/ai/ss25-exam-01-a.webp"
],
"text": "Problem 1.1 (Python) 1. Consider the Python program below where 𝐽holds the joint probability distribution of two ran- 4 Points dom variables such that 𝐽[𝑥][𝑦] = 𝑃(𝑋= 𝑥, 𝑌= 𝑦). Which probability-related operation does the function foo compute? def foo(J): res = 0 for x in range(len(J)): for y in range(len(J[x])): res += (x+y)*J[x][y] return res 2. Consider a state space {0, … , 𝑛−1}, a transition model such that 𝑇[𝑖][𝑗] is the probability of 5 Points state 𝑖transitioning into state 𝑗, and a probability distribution of the current state, i.e., 𝑆[𝑖] is the probability of currently being in state 𝑖. Complete the function definition below to return the probability distribution of the state after one transition. def next(T,S):"
},
{
"id": "ss25-exam-02",
"exam": "ss25-exam",
"num": "1.2",
"title": "Working with Distributions",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss25-exam-02-q.webp"
],
"a": [
"img/ai/ss25-exam-02-a.webp"
],
"text": "Problem 1.2 (Working with Distributions) Assume Boolean random variables 𝑋, 𝑌, 𝑍. Their joint probability distribution is given as follows: 𝑥 𝑦 𝑧 𝑃(𝑋= 𝑥, 𝑌= 𝑦, 𝑍= 𝑧) 0 0 0 𝑎 0 0 1 𝑏 𝑐 0 1 0 0 1 1 𝑑 1 0 0 𝑒 1 0 1 𝑓 1 1 0 𝑔 ℎ 1 1 1 1. What is the sample space Ωhere? 2 Points 2. Give all subsets of the probabilities {𝑎, … , ℎ} that must sum to 1. 2 Points 3. In terms of 𝑎, … , ℎ, give 𝑃(𝑋= 0|𝑌= 𝑍). 2 Points 4. If 𝑒= 𝑓= 𝑔= ℎ= 0, under what conditions are 𝑋and 𝑌independent? 2 Points This page was intentionally left blank for extra space"
},
{
"id": "ss25-exam-03",
"exam": "ss25-exam",
"num": "2.1",
"title": "Basic Rules",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss25-exam-03-q.webp"
],
"a": [
"img/ai/ss25-exam-03-a.webp"
],
"text": "Problem 2.1 (Basic Rules) Let 𝐴and 𝐵be Boolean random variables (using values 0 and 1) expressing that 𝐴𝑙𝑖𝑐𝑒and 𝐵𝑜𝑏, re- spectively, will pass a test. Let 𝐻be a Boolean random variable expressing that the test will be hard. You estimate that Alice has a 60% chance to pass in general but only a 30% chance if the test is hard. 8 of the 10 most recent tests were hard, and you expect this to accurately predict the difficulty of the next test. 1. Give the following probabilities: 2 Points 𝑃(𝐻= 1) = 𝑃(𝐴= 1|𝐻= 1) = 2. Calculate the updated probability that the test was hard after finding out that Alice has passed. 3 Points 3. Now assume you know nothing about Alice, but you know that 𝑃(𝐵= 1, 𝐻= 1) = 30% and 3 Points 𝑃(𝐵= 0, 𝐻= 0) = 5%. Calculate the probability that Bob passes. 4. Assume Alice and Bob have only studied together all semester. Explain in about 2 sentences, 2 Points how that knowl"
},
{
"id": "ss25-exam-04",
"exam": "ss25-exam",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss25-exam-04-q.webp"
],
"a": [
"img/ai/ss25-exam-04-a.webp"
],
"text": "Problem 2.2 (Bayesian Networks) Consider the following situation about a car: • Your car is unusable if it is out of gas or if it is broken. These two are the only causes. • You might be late for work if your car does not work or if you oversleep. These two are the only causes. You want to model this situation as a Bayesian network using Boolean random variables. 1. Give an appropriate set of random variables and their meaning. Give a good variable ordering 3 Points and draw the resulting Bayesian network. 2. Give the probability of the car being unusable in terms of the entries of the conditional proba- 2 Points bility table of your network. 3. Now you decide to make the car-unusable node deterministic. Explain (in about 2 sentences) 2 Points why that choice is justified based on the description above, and how it affects the conditional probability table of that node. 4. Now you decide "
},
{
"id": "ss25-exam-05",
"exam": "ss25-exam",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 9,
"topic": "hmm",
"q": [
"img/ai/ss25-exam-05-q.webp"
],
"a": [
"img/ai/ss25-exam-05-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation: • You make daily observations about your business 𝐵. Each day business is either good (𝑏1) or bad (𝑏2). • You know this is caused by the general economic situation 𝐺, which you cannot easily observe, and which can be getting worse (𝑔1), be stable (𝑔2), or getting better (𝑔3). • You have previously obtained the following information: – when the economy gets worse, your business is good 36% of the time, – when the economy is stable, your business is good 84% of the time, – when the economy gets better, your business is good 90% of the time, – half the time, the economy is the same as on the previous day, – when the economy changes from one day to the next, each change is equally likely. You want to model this situation as a hidden Markov model with two families of random variables indexed by day number 𝑑. 1. Give the stat"
},
{
"id": "ss25-exam-06",
"exam": "ss25-exam",
"num": "3.2",
"title": "Decisions and Utility",
"pts": 8,
"topic": "decisions",
"q": [
"img/ai/ss25-exam-06-q.webp"
],
"a": [
"img/ai/ss25-exam-06-a.webp"
],
"text": "Problem 3.2 (Decisions and Utility) You want to calculate the utilities of state sequence⃗𝑠= 𝑠0, 𝑠1, … experienced by an agent. You want to use a reward function 𝑅from states to real numbers. 1. In about 1 sentence, explain the problem of naively computing the total reward as 𝑅(⃗𝑠) = Σ𝑖𝑅(𝑠𝑖). 2 Points 2. Finite horizon and reward discounting are two possible solutions for this problem. 2 Points Explain each in about 1 sentence or 1 formula. 3. Fill in the gaps in the following text: 4 Points Both the value iteration and the policy evaluation algorithms use update rules derived from the equation to iteratively recompute the utility of all states. In each iteration, the utility of each state 𝑠is recomputed by applying one action and adding the of 𝑠and the expected utility of the next state (computed using the current utility values) multiplied by . They differ in which actions are chosen: "
},
{
"id": "ss25-exam-07",
"exam": "ss25-exam",
"num": "4.1",
"title": "Learning for Data with Attributes",
"pts": 9,
"topic": "learning",
"q": [
"img/ai/ss25-exam-07-q.webp"
],
"a": [
"img/ai/ss25-exam-07-a.webp"
],
"text": "Problem 4.1 (Learning for Data with Attributes) Consider the following data observed for some patients during a medical trial of a new drug: Duration of Treatment Dosage Success 1, 2, or 3 weeks 5 or 10 mg/week yes/no no 1 5 yes 1 10 no 2 5 yes 2 10 yes 3 5 yes 3 10 1. Give the decision tree for the attribute order “duration, dosage” that determines the patient’s 3 Points condition given the duration and dosage of the treatment. 2. Give the entropy of the attribute “dosage”. 1 Points 3. Give the entropy of the attribute “duration”. 1 Points To give a logical formulation, we use binary predicate symbols 𝐷𝑢𝑟and 𝐷𝑜𝑠and a unary predicate symbol 𝑆𝑢𝑐. For example, 𝐷𝑢𝑟(𝑝, 2) ∧𝑆𝑢𝑐(𝑝) represents that patient 𝑝was successfully treated for 2 weeks. 4. Give the shortest first-order formula that correctly represents the treatment results for all pa- 2 Points tients 𝑝. 5. Which clause(s) would inducti"
},
{
"id": "ss25-exam-08",
"exam": "ss25-exam",
"num": "4.2",
"title": "Loss",
"pts": 9,
"topic": "learning",
"q": [
"img/ai/ss25-exam-08-q.webp"
],
"a": [
"img/ai/ss25-exam-08-a.webp"
],
"text": "Problem 4.2 (Loss) Our goal is to find a linear approximation ℎ𝑎(𝑥) = 𝑎𝑥for the series of squares 0, 1, 4, 9, 16 of the numbers 0, 1, 2, 3, 4. 1. Model this situation as an inductive learning problem. 2 Points 2. Assuming all 5 possible examples are equally probable, compute the generalized loss using the 3 Points squared error loss function. 3. Explain in about 2 sentences how you would continue to eventually determine that ℎ∗(𝑥) = 2 Points 10𝑥∕3. 4. What is the error rate of ℎ∗? 2 Points"
},
{
"id": "ss25-exam-09",
"exam": "ss25-exam",
"num": "4.3",
"title": "Bayesian Learning",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss25-exam-09-q.webp"
],
"a": [
"img/ai/ss25-exam-09-a.webp"
],
"text": "Problem 4.3 (Bayesian Learning) Consider an experiment with 2 different results 0 and 1. You repeat the experiment 3 times obtaining results 𝑑= (𝑑1, 𝑑2, 𝑑3) = (1, 1, 0). Your hypothesis space contains the functions ℎ𝛽given by ℎ𝛽(𝑖) = 𝛽𝑖for 0 ≤𝛽≤1 where ℎ𝛽(𝑖) is the probability that the 𝑖-th repetition (starting at 𝑖= 1) will yield 1. 1. Calculate 𝑃(𝑑|ℎ1∕2), i.e., the likelihood of the data 𝑑under hypothesis ℎ1∕2. 2 Points 2. Why does it make sense to exclude hypotheses ℎ𝛽for 𝛽> 1? 2 Points 3. Before performing the experiment, you suspected 𝛽to be large and judged the probability of ℎ𝛽 2 Points to be 1 −𝛽. Now that you’ve obtained the data 𝑑, state the formula obtained from Bayes’ rule that updates the probability of ℎ𝛽. 4. Let us call the probability obtained in the previous problem 𝑃(𝛽). Explain in about 2 sentences 2 Points how you can choose a hypothesis using the Maximum a Posteriori"
},
{
"id": "ss25-exam-10",
"exam": "ss25-exam",
"num": "5.1",
"title": "Language Models",
"pts": 6,
"topic": "nlp",
"q": [
"img/ai/ss25-exam-10-q.webp"
],
"a": [
"img/ai/ss25-exam-10-a.webp"
],
"text": "Problem 5.1 (Language Models) Consider a language 𝐿over the alphabet with characters 𝑥, 𝑦, and 𝑧and a corpus for it consisting of the four words 𝑥𝑥𝑥𝑦𝑧 𝑥𝑥𝑥𝑦𝑦 𝑥𝑥𝑥𝑦𝑧𝑦 𝑥𝑥𝑥𝑧𝑦𝑧 You want to build a 3-gram model using random variables 𝑐1, …. 1. Seen as a stationary Markov process, what is the meaning of the 𝑐𝑖and the order of such a model? 2 Points 2. Give the value of 𝑃(𝑐𝑖= 𝑧|𝑐𝑖−2 = 𝑥, 𝑐𝑖−1 = 𝑦) in the resulting model. 2 Points 3. Consider the word prefix 𝑥𝑥𝑥. By applying your model twice, which two characters would be 2 Points predicted to follow?"
},
{
"id": "ss25-exam-11",
"exam": "ss25-exam",
"num": "5.2",
"title": "Information Retrieval",
"pts": 4,
"topic": "nlp",
"q": [
"img/ai/ss25-exam-11-q.webp"
],
"a": [
"img/ai/ss25-exam-11-a.webp"
],
"text": "Problem 5.2 (Information Retrieval) Consider a corpus of 𝑛documents. You have already computed the 𝚝𝚏𝚒𝚍𝚏vector for each document. 1. Informally, explain in about 2 sentences how can you use the 𝚝𝚏𝚒𝚍𝚏vectors to choose the 3 most 2 Points relevant document for the query 𝑞. 2. Let TP, TN, FP, FN be the number of true/false positive/negative results to a query. 2 Points In terms of those, give the definitions of 1. precision: 2. recall:"
},
{
"id": "ws2425-exam-01",
"exam": "ws2425-exam",
"num": "1.1",
"title": "Interpreting and Writing Clauses",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2425-exam-01-q.webp"
],
"a": [
"img/ai/ws2425-exam-01-a.webp"
],
"text": "Problem 1.1 (Interpreting and Writing Clauses) Consider the following sequence of Prolog clauses: descendant(D,X) :- descendant(D,P), parent(P,X). descendant(D,X) :- parent(D,X). sibling(X,Y) :- parent(P,X), parent(P,Y). sibling(william,harry). parent(elizabeth,charles). parent(charles,william). Below, you may abbreviate all names by their first letter. 1. Give all function and predicate constants and their arities that make up the first-order signature 4 Points underlying these clauses. 2. Give a clause that can be used to extend the above with the definition of a binary predicate for 2 Points the niece-or-nephew relation. 3. Interpreting the clauses as a Prolog program, what is output when we execute the query 2 Points descendant(X,Y)? 2 Points 4. Interpreting each clause as a hypothesis in first-order predicate logic, which instances of the formula descendant(X,Y) can be derived?"
},
{
"id": "ws2425-exam-02",
"exam": "ws2425-exam",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2425-exam-02-q.webp"
],
"a": [
"img/ai/ws2425-exam-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) Consider the graph below. Every edge is labeled with its cost. Each node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is its name and ℎ(𝑛) its value for heuristic ℎ. 𝐴∶8 2 1 4 𝐵∶6 𝐶∶8 1 5 5 3 𝐹∶5 𝐷∶5 𝐸∶4 𝐺∶2 1 2 1 𝐻∶0 𝐼∶1 Assume you have already expanded the root node 𝐴. In each problem below, list the next 4 nodes that will be expanded using the respective search algorithm and (if needed) heuristic ℎ. If there is a tie, break it using alphabetical order. 1. depth-first search 1 Points 2. breadth-first search 1 Points 3. uniform-cost search 2 Points 4. greedy search 2 Points 5. 𝐴∗-search 2 Points"
},
{
"id": "ws2425-exam-03",
"exam": "ws2425-exam",
"num": "2.2",
"title": "Search Problems",
"pts": 10,
"topic": "search",
"q": [
"img/ai/ws2425-exam-03-q.webp"
],
"a": [
"img/ai/ws2425-exam-03-a.webp"
],
"text": "Problem 2.2 (Search Problems) Fix the set 𝑉= {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}. Consider the family of deterministic search problems 𝑃𝑛= ⟨𝑆, 𝐴, 𝑇, 𝐼, 𝐺𝑛⟩for 𝑛= 0, 1, 2, … given by • 𝑆is the set of finite sequences over 𝑉. • 𝐴= {𝑏} ∪{𝑎𝑖| 𝑖∈𝑉} • 𝑇is given by – 𝑇(𝑎𝑖, 𝑠) = {𝑠′} where 𝑠′ is 𝑠with 𝑖appended at the end if 𝑠is the empty sequence – 𝑇(𝑏, 𝑠) = { ∅ otherwise, where 𝑠′ is 𝑠without its last element {𝑠′} • 𝐼is the set containing the empty sequence. • 𝐺𝑛is the set of all sequences of distinct elements that sum to 𝑛. For example, 𝐺3 contains (among others) 3 and 0, 3 and 2, 0, 1 but not 1, 1, 1 (whose elements are not distinct) or 1, 3 (whose elements do not sum to 3). 2 Points 1. Give the result of applying the action sequence 𝑎0, 𝑎1, 𝑏, 𝑎2 in the initial state. 2. Assume BFS tries the actions in the order 𝑎0, … , 𝑎9, 𝑏. Which solution will it find first for 𝑃22? 3 Points 3. Give a value o"
},
{
"id": "ws2425-exam-04",
"exam": "ws2425-exam",
"num": "3.1",
"title": "Minimax",
"pts": 7,
"topic": "games",
"q": [
"img/ai/ws2425-exam-04-q.webp"
],
"a": [
"img/ai/ws2425-exam-04-a.webp"
],
"text": "Problem 3.1 (Minimax) Consider the following minimax game tree for the maximizing player’s turn. The values at the leaves are the static evaluation function values of those states; some of those values are currently missing. A B D C J E F H I K L M G 7 8 9 6 2 1 2 N O 5 8 2 Points 1. Label the nodes I and C with their minimax value. 2 Points 2. Give every possible label for the node E that would result in the player definitely choosing move B (no matter how ties are broken). 3 Points 3. Now assume E is labeled with 5, and we use 𝛼𝛽-pruning. We expand child nodes in alphabetical order. Which nodes would be pruned?"
},
{
"id": "ws2425-exam-05",
"exam": "ws2425-exam",
"num": "4.1",
"title": "Basic Definitions",
"pts": 3,
"topic": "csp",
"q": [
"img/ai/ws2425-exam-05-q.webp"
],
"a": [
"img/ai/ws2425-exam-05-a.webp"
],
"text": "Problem 4.1 (Basic Definitions) Consider the following constraint network ⟨𝑉, 𝐷, 𝐶⟩ • 𝑉= {𝑎, 𝑏, 𝑐, 𝑑} • 𝐷𝑎= 𝚋𝚘𝚘𝚕, 𝐷𝑏= 𝐷𝑐= {0, 1, 2, 3}, 𝐷𝑑= {0, 1, 2, 3, 4, 5, 6} • Constraints 𝐶: – if 𝑎, then 𝑏≤2 – if 𝑐< 2, then 𝑎 – 𝑏+ 𝑐< 4 – 𝑏> 𝑑 – 𝑑= 2𝑐 1 Points 1. Give all solutions. 1 Points 2. Give an inconsistent total variable assignment. 3. Give all consistent partial assignments 𝛼such that dom(𝛼) ⊆{𝑎, 𝑏}. 0 Points 4. Assume a CSP algorithm starts by assigning 𝑡𝑟𝑢𝑒to 𝑎. How do the domains of 𝑏, 𝑐, 𝑑change 1 Points after forward checking?"
},
{
"id": "ws2425-exam-06",
"exam": "ws2425-exam",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2425-exam-06-q.webp"
],
"a": [
"img/ai/ws2425-exam-06-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) 1. Fix the signature with propositional variables 𝑝, 𝑞, 𝑟. Give a formula that has exactly 1 satisfying 2 Points assignment. 2. Explain the Unit Propagation rule that is used in DPLL solvers for SAT. 2 Points 3. Assume 𝐶is in CNF, explain how you can get a formula in DNF that is equivalent to ¬𝐶. 2 Points"
},
{
"id": "ws2425-exam-07",
"exam": "ws2425-exam",
"num": "5.2",
"title": "Predicate Logic",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2425-exam-07-q.webp"
],
"a": [
"img/ai/ws2425-exam-07-a.webp"
],
"text": "Problem 5.2 (Predicate Logic) Consider the following signature of predicate logic: • unary function constant 𝑓 • binary function constant 𝑔 • binary predicate constant 𝑝 1. Give a formula that uses all three constants and is a theorem. 2 Points 2. Now consider the formulae 𝐴and 𝐵given by 3 Points 𝐴= ∀𝑥.∀𝑦.𝑝(𝑓(𝑥), 𝑔(𝑥, 𝑦)) 𝐵= ∀𝑥.∀𝑦.𝑝(𝑥, 𝑦) Give a model ⟨𝒟, ℐ⟩that satisfies 𝐴but falsifies 𝐵. 3 Points 3. Prove or refute the following statement: If the formula 𝐴has one free variable 𝑥, and there is a model in which 𝐴is true under all assign- ments, then 𝐴is valid."
},
{
"id": "ws2425-exam-08",
"exam": "ws2425-exam",
"num": "5.3",
"title": "Proving",
"pts": 6,
"topic": "fol",
"q": [
"img/ai/ws2425-exam-08-q.webp"
],
"a": [
"img/ai/ws2425-exam-08-a.webp"
],
"text": "Problem 5.3 (Proving) Consider first-order predicate logic with unary predicate symbols 𝑃and 𝑄. 1. Prove the following formula using tableaux calculus: 6 Points (∀𝑥.𝑃(𝑥) ⇒¬𝑄(𝑥)) ⇒((∃𝑦.𝑃(𝑦)) ⇒¬∀𝑧.𝑄(𝑧))"
},
{
"id": "ws2425-exam-09",
"exam": "ws2425-exam",
"num": "6.1",
"title": "ALC",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2425-exam-09-q.webp"
],
"a": [
"img/ai/ws2425-exam-09-a.webp"
],
"text": "Problem 6.1 (ALC) Consider the following description logic signature • concept symbols: 𝑚(for male), 𝑓(for female) • role symbols: 𝑝(for parent-of), 𝑠(for sibling-of) It is meant to model the world as indicated in the brackets. 2 Points 1. Give an ABox for this signature that declares a woman E, her son C, and his sons W and H. 2. Give a concept describing the set of childless men who have a niece. 2 Points 3. ALC is not good at expressing numeric constraints such as forming the concept of people with 2 Points at least two children. Assume we add a production 𝐹∶∶= ∃𝑛𝑅.𝐹to the grammar that behaves like ∃but requires at-least-𝑛elements instead of at-least-one. Give an appropriate definition of the interpretation of ∃𝑛𝑅.𝐹in a model ⟨𝒟, [[−]]⟩. 4. Give the translation to first-order logic of the axiom (∀𝑝.𝑓) ⊑(∃𝑠.𝑚) 2 Points"
},
{
"id": "ws2425-exam-10",
"exam": "ws2425-exam",
"num": "7.1",
"title": "Planning Deliveries in STRIPS",
"pts": 12,
"topic": "planning",
"q": [
"img/ai/ws2425-exam-10-q.webp"
],
"a": [
"img/ai/ws2425-exam-10-a.webp"
],
"text": "Problem 7.1 (Planning Deliveries in STRIPS) Consider a truck that can carry 4 objects at a time and is supposed to deliver objects 𝑂𝑏𝑗= {𝑉, 𝑊, 𝑋, 𝑌, 𝑍} from location 𝐴to certain locations 𝐿𝑜𝑐= {𝐴, 𝐵, 𝐶, 𝐷} along some roads 𝑅𝑜𝑎𝑑𝑠= {(𝐴, 𝐵), (𝐵, 𝐴), (𝐵, 𝐶), (𝐶, 𝐵), (𝐵, 𝐷), (𝐷, 𝐵)}. We use the following STRIPS task: • facts: {𝚊𝚝(𝑙, 𝑜) | 𝑙∈𝐿𝑜𝑐, 𝑜∈𝑂𝑏𝑗} ∪{𝚝𝚛𝚞𝚌𝚔(𝑙) | 𝑙∈𝐿𝑜𝑐} • the action 𝚖𝚘𝚟𝚎(𝑙, 𝑚, 𝑂) delivers up to 4 objects from 𝑙to 𝑚: for (𝑙, 𝑚) ∈𝑅𝑜𝑎𝑑𝑠and 𝑂⊆𝑂𝑏𝑗, and #(𝑂) ≤4, it is given by – precondition: 𝚊𝚝(𝑙, 𝑜) for all 𝑜∈𝑂, 𝚝𝚛𝚞𝚌𝚔(𝑙) – add list: 𝚊𝚝(𝑚, 𝑜) for all 𝑜∈𝑂, 𝚝𝚛𝚞𝚌𝚔(𝑚) – delete list: same as precondition • initial state: 𝚝𝚛𝚞𝚌𝚔(𝐶), 𝚊𝚝(𝐴, 𝑜) for 𝑜∈𝑂𝑏𝑗 • goal state: 𝚊𝚝(𝐶, 𝑉), 𝚊𝚝(𝐷, 𝑊), 𝚊𝚝(𝐵, 𝑋), 𝚊𝚝(𝐵, 𝑌), 𝚊𝚝(𝐴, 𝑍) 1. Give a sequence of two actions that is applicable in the initial state and give the resulting state. 4 Points 2. Give an optimal plan for the task above. 4 Points ∑ 3. Consi"
},
{
"id": "ws2425-exam-11",
"exam": "ws2425-exam",
"num": "7.2",
"title": "Search as Planning",
"pts": 7,
"topic": "planning",
"q": [
"img/ai/ws2425-exam-11-q.webp"
],
"a": [
"img/ai/ws2425-exam-11-a.webp"
],
"text": "Problem 7.2 (Search as Planning) We saw in the course that planning is a special case of search. Complete the argument below estab- lishing that the converse is also true. 1. Given a search problem ⟨𝑆, 𝐴, 𝑇, 𝐼, 𝐺⟩, we define a planning task ⟨𝑃′, 𝐴′, 𝐼′, 𝐺′⟩as follows: 7 Points • 𝑃′ contains the facts 𝑠𝑡𝑎𝑟𝑡and 𝑖𝑛𝐺𝑜𝑎𝑙as well as one fact 𝑖𝑛( ) for every 𝑠∈ . • 𝐴′ contains the following actions, all given as triples ⟨𝑝𝑟𝑒, 𝑎𝑑𝑑, 𝑑𝑒𝑙⟩of preconditions, add- list, and delete-list: – 𝑖𝑛𝑖𝑡(𝑠) of the form ⟨{𝑠𝑡𝑎𝑟𝑡}, {𝑖𝑛(𝑠)}, {𝑠𝑡𝑎𝑟𝑡}⟩for every 𝑠∈𝐼 – 𝑔𝑜𝑎𝑙(𝑠) of the form ⟨{𝑖𝑛(𝑠)}, {𝑖𝑛𝐺𝑜𝑎𝑙}, {𝑖𝑛(𝑠)}⟩for every 𝑠∈𝐺 – 𝑑𝑜(𝑠, 𝑎, 𝑠′) of the form ⟨𝑖𝑛(𝑠), ⟩for every 𝑠∈𝑆, every 𝑎∈𝐴, , and every 𝑠′ ∈ • 𝐼′ = {𝑠𝑡𝑎𝑟𝑡} • 𝐺′ = {𝑖𝑛𝐺𝑜𝑎𝑙} Now we have a bijection between • solutions 𝑎1, … , 𝑎𝑛(visiting the states 𝑠0, … , 𝑠𝑛) for the search problem, and • plans of the form that the planning task."
},
{
"id": "ws2425-retake-01",
"exam": "ws2425-retake",
"num": "1.1",
"title": "Prolog in Prolog",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2425-retake-01-q.webp"
],
"a": [
"img/ai/ws2425-retake-01-a.webp"
],
"text": "Problem 1.1 (Prolog in Prolog) Consider the following Prolog program that represents Prolog in Prolog, i.e. Prolog terms, literals, and clauses are represented as Prolog terms: 1 isTerm(pterm(F,ARGS)) :- string(F), isTermList(ARGS). 2 isTerm(pvar(X)) :- string(X). 3 4 isTermList([]). 5 isTermList([H|T]) :- isTerm(H), isTermList(T). 6 7 isLiteral(plit(P,ARGS)) :- string(P), isTermList(ARGS). 8 9 isLiteralList([]). 10 isLiteralList([H|T]) :- isLiteral(H), isLiteralList(T). 11 12 isClause(pclause(H,B)) :- isLiteral(H), isLiteralList(B). Here string is a built-in predicate that succeeds if its argument is a string. 1. Explain intuitively what the predicate isClause(pclause(H,B)) computes? 2 Points 2. Write the Prolog clause isNat(succ(N)) :- isNat(N) as a Prolog term relative to the above 3 Points program (i.e., such that isClause succeeds for it). 3. Assume that the Prolog term 𝐶contains no"
},
{
"id": "ws2425-retake-02",
"exam": "ws2425-retake",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2425-retake-02-q.webp"
],
"a": [
"img/ai/ws2425-retake-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) Consider the graph below. Every edge is labeled with its cost. Each node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is its name and ℎ(𝑛) its value for heuristic ℎ. 𝐴∶8 3 1 𝐵∶6 𝐶∶7 5 5 1 2 𝐷∶5 𝐹∶5 𝐸∶4 𝐺∶2 1 2 1 𝐻∶0 𝐼∶1 Assume you have already expanded the root node 𝐴. In each problem below, list the next 4 nodes that will be expanded using the respective search algorithm and (if needed) heuristic ℎ. If there is a tie, break it using alphabetical order of the nodes. 1. Depth-first search 1 Points 2. Breadth-first search 1 Points 3. Uniform-cost search 2 Points 4. Greedy search 2 Points 𝐴∗-search 5. 2 Points"
},
{
"id": "ws2425-retake-03",
"exam": "ws2425-retake",
"num": "2.2",
"title": "Remembering expanded states",
"pts": 6,
"topic": "search",
"q": [
"img/ai/ws2425-retake-03-q.webp"
],
"a": [
"img/ai/ws2425-retake-03-a.webp"
],
"text": "Problem 2.2 (Remembering expanded states) When searching in a graph, it can happen that the same node can be reached along two different paths. When inserting a node 𝑛into the fringe, the search algorithms presented in the course do not check if 𝑛has already been expanded before (duplicate pruning). 1. In about 1 sentence each, explain the advantage and disadvantage of additionally performing 3 Points such a check. 2. Now assume we have implemented such a check. We consider only breadth-first and uniform- 3 Points cost search. Explain in about 2 sentences whether it is correct to simply skip inserting 𝑛into the fringe if 𝑛 has been expanded before."
},
{
"id": "ws2425-retake-04",
"exam": "ws2425-retake",
"num": "2.3",
"title": "Search Problem",
"pts": 7,
"topic": "search",
"q": [
"img/ai/ws2425-retake-04-q.webp"
],
"a": [
"img/ai/ws2425-retake-04-a.webp"
],
"text": "Problem 2.3 (Search Problem) Consider the deterministic search problem ⟨𝒮, 𝒜, 𝒯, ℐ, 𝒢⟩where • 𝒮= ℤ • 𝒜= {−6, −4, 0, 5} • 𝒯(𝑎, 𝑠) = {𝑎+ 𝑠} • ℐ= {0} • 𝒢= {9} 1. Give the state resulting from applying the action sequence −4, 5, 5 to the initial state. 1 Points 2. Give a solution to the problem. 3 Points Explain in about 2 sentences whether depth-first search a good choice for this problem. 3. 2 Points 4. If we change the set 𝒜to {−6, −4, 0, 2}, the problem changes substantially. In what way? 1 Points"
},
{
"id": "ws2425-retake-05",
"exam": "ws2425-retake",
"num": "3.1",
"title": "Minimax",
"pts": 8,
"topic": "games",
"q": [
"img/ai/ws2425-retake-05-q.webp"
],
"a": [
"img/ai/ws2425-retake-05-a.webp"
],
"text": "Problem 3.1 (Minimax) Consider the following minimax game tree for the maximizing player’s turn. The values at the leaves are the static evaluation function values of those states. A B D C J E F H I K L G 5 7 10 6 6 2 Q N P O 5 7 8 8 1. Which move will the player choose? 2 Points 2. What change to the label of only a single node can you make such that the player chooses a 2 Points different move? For the remaining questions: Use 𝛼𝛽-pruning and expand child nodes in alphabetical order. Ignore any change you may have applied in the previous problem. 3. Which nodes would be pruned? 2 Points 4. What change to the labels of the nodes 𝑁and 𝑂can you make such that (no matter how ties 2 Points are broken) 𝐽is pruned but not 𝐼?"
},
{
"id": "ws2425-retake-06",
"exam": "ws2425-retake",
"num": "4.1",
"title": "Assignments, Solutions, and Algorithms",
"pts": 9,
"topic": "csp",
"q": [
"img/ai/ws2425-retake-06-q.webp"
],
"a": [
"img/ai/ws2425-retake-06-a.webp"
],
"text": "Problem 4.1 (Assignments, Solutions, and Algorithms) Consider the CSP given by • Variables: {𝑎, 𝑏, 𝑐, 𝑑} • Domains: 𝐷𝑎= 𝐷𝑏= 𝐷𝑐= 𝐷𝑑= {0, 1, 2, 3} • Constraints: □𝑎+ 𝑏= 3 □2 ≤𝑐⋅𝑑< 4 □𝑎+ 𝑐> 4 □2𝑎+ 𝑏+ 𝑐> 7 1. Mark the constraints that make this CSP non-binary. 1 Points 2. Give all solutions. 3 Points By testing arc-consistency only for the third constraint, which domain values can be eliminated 3. 2 Points immediately? 4. After assigning 𝑎= 2, what is the domain of 𝑐after applying forward-checking using the third 1 Points constraint? 5. Give an equivalent binary CSP. 2 Points"
},
{
"id": "ws2425-retake-07",
"exam": "ws2425-retake",
"num": "5.1",
"title": "Propositional Logic",
"pts": 8,
"topic": "prop",
"q": [
"img/ai/ws2425-retake-07-q.webp"
],
"a": [
"img/ai/ws2425-retake-07-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) Consider the formula 𝐴of propositional logic given by (𝑝∧𝑞) ⇒((𝑝⇒¬𝑞) ⇒𝑞) 1. Give the propositional variables that occur in 𝐴. 2 Points 2. Give all variable assignment that satisfy 𝐴. 2 Points 3. Give a DNF for 𝐴. 2 Points 4. What is the smallest number 𝑛for which we can give 𝑛formulas such that every other formula 2 Points in 𝑝and 𝑞is equivalent to one of them?"
},
{
"id": "ws2425-retake-08",
"exam": "ws2425-retake",
"num": "5.2",
"title": "First-Order Logic",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2425-retake-08-q.webp"
],
"a": [
"img/ai/ws2425-retake-08-a.webp"
],
"text": "Problem 5.2 (First-Order Logic) Consider the formula 𝐀of first-order logic with equality given by (∀𝑥.∃𝑦.𝑝(𝑥, 𝑦)) ⇒(∀𝑥.𝑝(𝑥, 𝑓(𝑥))) over the smallest signature that makes it well-formed. 1. Give that signature. 2 Points 2. Give a model that satisfies 𝐀. 2 Points Now assume 𝐀′ ∶= ∀𝑥.∃𝑦.𝑝(𝑥, 𝑦) is the only axiom. Give a second axiom such that the models 3. 2 Points ⟨𝒟, ℐ⟩that satisfy both axioms are exactly the ones where ℐ(𝑝) (which is a binary relation on 𝒟) also represents a unary function from 𝒟to 𝒟. In about 1 sentence, explain why the dual of 𝐀′ (i.e., with ⇐instead of ⇒) is a theorem. 4. 2 Points"
},
{
"id": "ws2425-retake-09",
"exam": "ws2425-retake",
"num": "5.3",
"title": "Proving in Natural Deduction",
"pts": 6,
"topic": "fol",
"q": [
"img/ai/ws2425-retake-09-q.webp"
],
"a": [
"img/ai/ws2425-retake-09-a.webp"
],
"text": "6 Points Problem 5.3 (Proving in Natural Deduction) Prove the formula (∀𝑥.𝑝(𝑥, 𝑓(𝑥))) ⇒(∀𝑦.∃𝑢.𝑝(𝑦, 𝑢)) using a natural deduction–style proof."
},
{
"id": "ws2425-retake-10",
"exam": "ws2425-retake",
"num": "6.1",
"title": "ALC Description Logic",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2425-retake-10-q.webp"
],
"a": [
"img/ai/ws2425-retake-10-a.webp"
],
"text": "Problem 6.1 (ALC Description Logic) Consider the following 𝒜ℒ𝒞setting: • concepts: 𝖿𝗈𝗈𝖽, 𝖽𝗋𝗂𝗇𝗄, 𝗉𝖾𝗋𝗌𝗈𝗇 • relations: 𝗅𝗂𝗄𝖾𝗌, 𝗀𝗈𝖾𝗌𝖶𝗂𝗍𝗁 We abbreviate every concept/relation by its first letter. 1. Give an 𝒜ℒ𝒞ABox with 1 piece of food and 2 persons that like it. 2 Points 2. Give an 𝒜ℒ𝒞TBox that formalizes the property that any person who likes some food also likes 1 Points some drink. 3. Give an 𝒜ℒ𝒞TBox that formalizes the property that persons cannot be liked. 1 Points 4. Give an 𝒜ℒ𝒞formalization for the concept of persons who only like food that a drink goes with. 2 Points 5. Give the translation to first-order logic of the 𝒜ℒ𝒞statement (∀𝑙.𝑓) ⊑(∃𝑙.𝑑). 2 Points"
},
{
"id": "ws2425-retake-11",
"exam": "ws2425-retake",
"num": "7.1",
"title": "STRIPS Planning",
"pts": 8,
"topic": "planning",
"q": [
"img/ai/ws2425-retake-11-q.webp"
],
"a": [
"img/ai/ws2425-retake-11-a.webp"
],
"text": "Problem 7.1 (STRIPS Planning) Consider a map of Australia. Starting from Sydney (𝑆), we want to visit Darwin (𝐷), Brisbane (𝐵), and Perth (𝑃), passing Adelaide (𝐴). Using 𝐶= {𝐴, 𝐵, 𝐷, 𝑃, 𝑆}, we use the following STRIPS task: • The facts are 𝚊𝚝(𝑥), 𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝑥), and 𝚛𝚘𝚊𝚍(𝑥, 𝑦) for 𝑥, 𝑦∈𝐶. • The actions are 𝚍𝚛𝚒𝚟𝚎(𝑥, 𝑦) for 𝑥, 𝑦∈𝐶with precondition/add-list/delete-list given by, respec- tively, {𝚊𝚝(𝑥), 𝚛𝚘𝚊𝚍(𝑥, 𝑦)}, {𝚊𝚝(𝑦), 𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝑦)}, and {𝚊𝚝(𝑥)}. • The initial state is 𝐼= {𝚊𝚝(𝑆), 𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝑆)} ∪𝑅𝑜𝑎𝑑𝑠where 𝑅𝑜𝑎𝑑𝑠= {𝚛𝚘𝚊𝚍(𝐴, 𝑃), 𝚛𝚘𝚊𝚍(𝐴, 𝐷), 𝚛𝚘𝚊𝚍(𝐷, 𝐴), 𝚛𝚘𝚊𝚍(𝐴, 𝑆), 𝚛𝚘𝚊𝚍(𝑆, 𝐴), 𝚛𝚘𝚊𝚍(𝑆, 𝐵), 𝚛𝚘𝚊𝚍(𝐵, 𝑆)}. • The goal is 𝐺= {𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝐵), 𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝐷), 𝚟𝚒𝚜𝚒𝚝𝚎𝚍(𝑃)}. You may abbreviate all fact/action names by their first letters. 1. Give an optimal plan for this task, or argue why no such plan exists. 2 Points 2. Give an optimal plan for the delete-relaxed task, or argue why no plan exists. 2 Points Let 𝐼′ = "
},
{
"id": "ws2425-retake-12",
"exam": "ws2425-retake",
"num": "7.2",
"title": "Partial Order Planning",
"pts": 4,
"topic": "planning",
"q": [
"img/ai/ws2425-retake-12-q.webp"
],
"a": [
"img/ai/ws2425-retake-12-a.webp"
],
"text": "Problem 7.2 (Partial Order Planning) 1. In about 2 sentences, explain the key properties and significance of the Sussman anomaly. 2 Points 2. In 1-2 sentences, explain the general idea of a causal link. 2 Points"
},
{
"id": "ss24-exam-01",
"exam": "ss24-exam",
"num": "1.1",
"title": "Python",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss24-exam-01-q.webp"
],
"a": [
"img/ai/ss24-exam-01-a.webp"
],
"text": "Problem 1.1 (Python) 4 pt 1. Consider the Python program below. def foo(J,x): px = sum(J[x]) res = [] for y in range(len(J[x])): res.append(J[x][y]/px) return res The input 𝐽represents the joint probability distribution of random variables 𝑋with domain {0, … , 𝑚−1} and 𝑌with domain {0, … , 𝑛−1} in such a way that 𝐽[𝑥][𝑦] = 𝑃(𝑋= 𝑥, 𝑌= 𝑦). The input 𝑥represents an element in the domain of 𝑋. Which probability-related operation does the function foo compute? 4 pt 2. Assume a random variable 𝑋with domain {0, … , 𝑚−1} and distribution 𝐷, i.e., 𝐷[𝑥] = 𝑃(𝑋= 𝑥). Assume that 𝐷[𝑥] is non-zero for some even value of 𝑥. Complete the definition of 𝑝in the program below in such a way that 𝑝(𝐷, 𝑥) returns the condi- tional probability 𝑃(𝑋= 𝑥| 𝑋is even), i.e., the probability of 𝑋= 𝑥under the condition that 𝑋 takes an even value. def even(x): return x % 2 == 0 def p(D,x):"
},
{
"id": "ss24-exam-02",
"exam": "ss24-exam",
"num": "1.2",
"title": "Calculations",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss24-exam-02-q.webp"
],
"a": [
"img/ai/ss24-exam-02-a.webp"
],
"text": "Problem 1.2 (Calculations) Assume random variables 𝑋, 𝑌both with domain {0, 1, 2}. For some outcomes 𝐴, the probabilities are known as follows: 𝐴 𝑃(𝐴) 𝑋= 0 ∧𝑌= 0 𝑎 𝑋= 0 ∧𝑌≠0 𝑏 𝑋≠0 ∧𝑌= 0 𝑐 𝑋≠0 ∧𝑌≠0 𝑑 1. Give all subsets of the probabilities {𝑎, 𝑏, 𝑐, 𝑑} that must sum to 1. 2 pt 2 pt 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑋≠0) or argue why there is not enough information to compute the value. 2 pt 3. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑋> 𝑌) or argue why there is not enough information to compute the value. 2 pt 4. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑋= 0 | 𝑌= 0) or argue why there is not enough information to compute the value. 2 pt 5. Now assume we additionally know 𝑒= 𝑃(𝑋= 𝑌). In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, give 𝑃(𝑋+ 𝑌= 3)."
},
{
"id": "ss24-exam-03",
"exam": "ss24-exam",
"num": "2.1",
"title": "Basic Rules",
"pts": 9,
"topic": "prob",
"q": [
"img/ai/ss24-exam-03-q.webp"
],
"a": [
"img/ai/ss24-exam-03-a.webp"
],
"text": "Problem 2.1 (Basic Rules) Assume you are trying to relate economic development and your business results. You have collected the following data: • The economy does well 40% of the time and badly otherwise. • If your business does well, the economy does well 50% of the time. • If the economy does well, your business does well 70% of the time. You model the problem using two Boolean random variables 𝐸(economy does well) and 𝐵(business does well). You also abbreviate the events 𝐸= 𝑡𝑟𝑢𝑒and 𝐵= 𝑡𝑟𝑢𝑒as 𝑒and 𝑏. 2 pt 1. By filling in the gaps below, state for each number in the text above, which probability it de- scribes. 1. 𝑃( ) = 0.4 2. 𝑃( ) = 0.5 3. 𝑃( ) = 0.7 2 pt 2. Calculate the probability that your business does well. 2 pt 3. If your business does well, you estimate your earnings to be $100/month, otherwise $60/month. Calculate your expected utility (in $/month) if the economy does well."
},
{
"id": "ss24-exam-04",
"exam": "ss24-exam",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss24-exam-04-q.webp"
],
"a": [
"img/ai/ss24-exam-04-a.webp"
],
"text": "Problem 2.2 (Bayesian Networks) Consider the following situation about a day out. • If the sun shines, you are out long, and you did not use sunscreen, you may get sunburned. • If the sun shines or you meet friends, you may stay out long. You want to model this situation as a Bayesian network using Boolean random variables 𝑆(sunshine), 𝑂(staying out long), 𝐵(sunburn), 𝑈(sunscreen used), and 𝐹(meeting friends). 2 pt 1. Using a good variable ordering, model this as a Bayesian network. 2 pt 2. Assume you meet your friends and use sunscreen, and you want to determine the probability of sunburn. What are the query/evidence/hidden variable? For the remaining questions, assume your network is 𝐹←𝑆→𝑂←𝐵→𝑈(which may or may not be a correct solution to the previous question). 3 pt 3. Which probabilities are stored in the conditional probability table of the node 𝑂? Which of those could be omitted an"
},
{
"id": "ss24-exam-05",
"exam": "ss24-exam",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 10,
"topic": "hmm",
"q": [
"img/ai/ss24-exam-05-q.webp"
],
"a": [
"img/ai/ss24-exam-05-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation: • Each year the groundwater level at your location is high or not. • Each year your harvests are good or not. • You want to study the groundwater level by observing the harvests. You choose to model this situation as a stationary first-order hidden Markov model with a stationary sensor model with Markov property, using two families of year-indexed Boolean random variables. 2 pt 1. Give the state and evidence variable and their domains. 3 pt 2. Which probabilities do you need for this model? 2 pt 3. What would change about the answer to the previous question if the HMM were not tationary? 3 pt 4. Assume a sequence 𝑒1, 𝑒2, … of Booleans such that 𝑒𝑎gives the quality of the harvest in year 𝑎= 1, 2, …. Then the filtering algorithm can be written in recursive matrix form as 𝐟1∶𝑎= 𝛼(𝑂𝑎𝑇𝑡𝐟1∶𝑎−1) (where 𝑇𝑡is the transposed tran"
},
{
"id": "ss24-exam-06",
"exam": "ss24-exam",
"num": "3.2",
"title": "Decision Processes and Utility",
"pts": 9,
"topic": "mdp",
"q": [
"img/ai/ss24-exam-06-q.webp"
],
"a": [
"img/ai/ss24-exam-06-a.webp"
],
"text": "Problem 3.2 (Decision Processes and Utility) Consider an agent moving along a rectangular grid of 3 × 3 locations. The agent can stand still, or move 1 location up, down, left, or right except when already at the edge. A movement step succeeds with probability 90%. In the remaining cases, the agent does not move. The agent is initially in the bottom-left corner location. Its goal is to move to the top-right location. 5 pt 1. Model this situation as a Markov Decision Process ⟨𝑆, 𝐴, 𝑇, 𝑠0, 𝑅⟩. Use a reward function that uses a constant reward for non-goal states. 2 pt 2. Give an optimal policy 𝜋∗. 2 pt 3. Now assume the agent is unable to tell whether an action resulted in movement. Explain (in about 2 sentences) how we can still represent this situation as an Markov decision process."
},
{
"id": "ss24-exam-07",
"exam": "ss24-exam",
"num": "4.1",
"title": "Decision Trees and Lists",
"pts": 9,
"topic": "learning",
"q": [
"img/ai/ss24-exam-07-q.webp"
],
"a": [
"img/ai/ss24-exam-07-a.webp"
],
"text": "Problem 4.1 (Decision Trees and Lists) Consider an unknown natural number 𝑁∈{1, … , 10}. You are allowed to ask the following at- tributes/questions about 𝑁: A Is 𝑁prime? (possibly answers: yes, no) B What is 𝑁modulo 3? (possible answers: 0, 1, 2) C Is 𝑁> 5? (possibly answers: yes, no) D Is 𝑁a root of 𝑋2 + 𝑋−7? (possibly answers: yes, no) E What is the result of sin((𝑁+ 0.5)𝜋)? (possibly answers: −1, 1) F What is 𝑁modulo 4? (possible answers: 0, 1, 2, 3) 3 pt 1. Give the shortest (in terms of tree depth) decision tree for identifying 𝑁that uses at most the above questions. 3 pt 2. We can see each question as a random variable. Give the entropies 𝐼(𝐴), 𝐼(𝐶), and 𝐼(𝐷), i.e., the number of bits obtained by asking the question. (Simplify as much as possible without introduc- ing approximate values.) 3 pt 3. Now assume our goal is to learn the function that computes whether any natural number"
},
{
"id": "ss24-exam-08",
"exam": "ss24-exam",
"num": "4.2",
"title": "Classifiers",
"pts": 12,
"topic": "learning",
"q": [
"img/ai/ss24-exam-08-q.webp"
],
"a": [
"img/ai/ss24-exam-08-a.webp"
],
"text": "Problem 4.2 (Classifiers) Consider a set 𝐸of examples of the form (𝑥, 𝑦) where 𝑥∈ℝ2 and 𝑦∈{0, 1}. We want to learn a linear classifier ℎ𝑤with a hard threshold. For the hard threshold, we use 𝒯(𝑢) that returns 1 if 𝑢> 0 and 0 otherwise. 2 pt 1. Give the general form of such a classifier. 3 pt 2. Give a neural network that can be used to represent such a classifier. 2 pt 3. Give the formula for the squared error loss of such a classifier. 1 pt 4. Why is gradient descent not applicable to minimize the loss in this case? 2 pt 5. Instead, we can use the perceptron learning rule to update the weights. What is that rule, and how do we apply it using the examples from 𝐸? 2 pt 6. Now assume our classifiers are multi-layer neural networks and that gradient descent is appli- cable. Explain informally (in about 2 sentences) the basic idea of back-propagation."
},
{
"id": "ss24-exam-09",
"exam": "ss24-exam",
"num": "4.3",
"title": "Inductive Learning",
"pts": 7,
"topic": "learning",
"q": [
"img/ai/ss24-exam-09-q.webp"
],
"a": [
"img/ai/ss24-exam-09-a.webp"
],
"text": "Problem 4.3 (Inductive Learning) Consider the family tree given by the following relations: couple children A, B E, F C, D G F, G H,I Assume we already know the predicate 𝚙𝚊𝚛(𝑥, 𝑦) for 𝑥being a parent of 𝑦. Our goal is to learn the predicate 𝚐𝚙(𝑥, 𝑦) for 𝑥being a grandparent of 𝑦, i.e., to find a formula 𝐷such that ∀𝑥, 𝑦.𝚐𝚙(𝑥, 𝑦) ⇔ 𝐷(𝑥, 𝑦). We do not know 𝐷, but we have the following (counter-)examples for gp: person-pair grandparent A, H yes B, I yes A, E no A, F no A, B no A, C no 1. Give the intended formula 𝐷1, i.e., the correct definition of grandparent. 2 pt 2 pt 2. Give a formula 𝐷2 that is true exactly for the positive examples. 3 pt 3. Explain (in about 3 sentences) the commonalities and pros and cons of learning the formula 𝐷 as 𝐷1 vs. 𝐷2."
},
{
"id": "ss24-exam-10",
"exam": "ss24-exam",
"num": "5.1",
"title": "Information Retrieval",
"pts": 7,
"topic": "nlp",
"q": [
"img/ai/ss24-exam-10-q.webp"
],
"a": [
"img/ai/ss24-exam-10-a.webp"
],
"text": "Problem 5.1 (Information Retrieval) 2 pt 1. Explain (in about 2 sentences) the connection between tfidf and cosine similarity to relate texts. 2 pt 2. Explain (in about 2 sentences) the difference between information retrieval and information extraction. 3 pt 3. Explain (in about 3 sentences) what kind of function is learned in the continuous bag of words algorithm, as used e.g. in Word2Vec, and how the training proceeds."
},
{
"id": "ss24-retake-01",
"exam": "ss24-retake",
"num": "1.1",
"title": "Python",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss24-retake-01-q.webp"
],
"a": [
"img/ai/ss24-retake-01-a.webp"
],
"text": "Problem 1.1 (Python) Below, the input 𝐽represents the joint probability distribution of random variables 𝑋with domain {0, … , 𝑚−1} and 𝑌with domain {0, … , 𝑛−1} in such a way that 𝐽[𝑥][𝑦] = 𝑃(𝑋= 𝑥, 𝑌= 𝑦). All probabilities are represented as floating point numbers. 1. Complete the function below so that it returns the probability distribution of 𝑌. 4 Points def probY(J): 2. Consider the Python program below. 3 Points def foo(J): numXs = len(J) numYs = len(J[0]) for x in range(numXs): for y in range(numYs): px = sum([J[x][v] for v in range(numYs)]) py = sum([J[v][y] for v in range(numXs)]) if J[x][y] != px*py: return False return True Which probability-related operation does the function foo compute? 3. When using the function foo above, which effect may cause it to return an incorrect result? 1 Points"
},
{
"id": "ss24-retake-02",
"exam": "ss24-retake",
"num": "1.2",
"title": "Calculations",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss24-retake-02-q.webp"
],
"a": [
"img/ai/ss24-retake-02-a.webp"
],
"text": "Problem 1.2 (Calculations) Assume random variables 𝑋, 𝑌both with domain {0, 1, 2}. For some outcomes 𝐴, the probabilities are known as follows: 𝐴 𝑃(𝐴) 𝑋= 0 𝑎 𝑋= 0 ∧𝑌= 0 𝑏 𝑋≠0 ∧𝑌= 0 𝑐 𝑋≠0 ∧𝑌≠0 𝑑 1. It is guaranteed that 𝑎, 𝑏, 𝑐, 𝑑∈[0; 1]. What other properties about the numbers 𝑎, 𝑏, 𝑐, 𝑑are 2 Points guaranteed to hold? For example, properties might be of the form 𝑎+ 𝑏= 1 or 𝑎< 𝑏. 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑋= 0 ∣𝑌= 0) or argue why there is not enough information to 2 Points compute the value. 3. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑌≠0) or argue why there is not enough information to compute 2 Points the value. 2 Points 4. In terms of 𝑎, 𝑏, 𝑐, 𝑑, give 𝑃(𝑋+𝑌= 0 ∣𝑋⋅𝑌= 0) or argue why there is not enough information to compute the value. 5. Now assume that 𝑋and 𝑌are independent. Show that 𝑐can be computed from 𝑎and 𝑏. 2 Points"
},
{
"id": "ss24-retake-03",
"exam": "ss24-retake",
"num": "2.1",
"title": "Bayesian Calculations",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss24-retake-03-q.webp"
],
"a": [
"img/ai/ss24-retake-03-a.webp"
],
"text": "Problem 2.1 (Bayesian Calculations) Assume you are trying to relate economic development and your business results. You have collected the following data: • The economy does well 40% of the time and badly otherwise. • Your business does well 30% of the time and badly otherwise. • When your business does well, the economy does well 80% of the time. You model the problem using two Boolean random variables 𝐸(economy does well) and 𝐵(business does well). You also abbreviate the events 𝐸= 𝑡𝑟𝑢𝑒and 𝐵= 𝑡𝑟𝑢𝑒as 𝑒and 𝑏. 2 Points 1. By filling in the gaps below, state for each number in the text above, which probability it de- scribes. 1. 𝑃( ) = 0.4 2. 𝑃( ) = 0.3 3. 𝑃( ) = 0.8 2 Points 2. Calculate the probability that your business does well when the economy does badly. 3. How can you store the joint distribution of 𝐸and 𝐵in a minimally big table? 3 Points"
},
{
"id": "ss24-retake-04",
"exam": "ss24-retake",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss24-retake-04-q.webp"
],
"a": [
"img/ai/ss24-retake-04-a.webp"
],
"text": "Problem 2.2 (Bayesian Networks) Consider the following situation about an alarm clock: • It fails to ring if its batteries are empty. • It fails to ring if it the volume is muted. • You might oversleep if your alarm clock fails. • You might oversleep if you stay up late. You want to model this situation as a Bayesian network using Boolean random variables. 1. Give an appropriate set of random variables and their meaning and draw the Bayesian network 3 Points (using an appropriate variable order). 2. Give the probability of the clock failing in terms of the entries of the conditional probability 2 Points tables of your network. Now you decide to model the failing of the clock as a deterministic node. 3. Explain (in about 3 sentences) whether that decision is justified by the description, and how it 3 Points changes the conditional probability tables of your model. 4. State the probability"
},
{
"id": "ss24-retake-05",
"exam": "ss24-retake",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 11,
"topic": "hmm",
"q": [
"img/ai/ss24-retake-05-q.webp"
],
"a": [
"img/ai/ss24-retake-05-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation: • You make daily observations about your business 𝐵. Each day business is either good (𝑏1) or bad (𝑏2). • You know this is caused by the general economic situation 𝐺, which you cannot easily observe, and which can be getting worse (𝑔1), be stable (𝑔2), or getting better (𝑔3). • You have previously obtained the following information: – when the economy gets worse, your business is good 36% of the time, – when the economy is stable, your business is good 84% of the time, – when the economy gets better, your business is good 90% of the time, – half the time, the economy is the same as on the previous day, – when the economy changes from one day to the next, each change is equally likely. You want to model this situation as a hidden Markov model with two families of random variables indexed by day number 𝑑. 1. Give the stat"
},
{
"id": "ss24-retake-06",
"exam": "ss24-retake",
"num": "3.2",
"title": "Decision Processes and Utility",
"pts": 11,
"topic": "mdp",
"q": [
"img/ai/ss24-retake-06-q.webp"
],
"a": [
"img/ai/ss24-retake-06-a.webp"
],
"text": "Problem 3.2 (Decision Processes and Utility) Consider a robot arranging 9 identical objects into a frame with 9 identical slots. Initially, all objects are stacked next to the frame. Each object can be placed into every one of the 9 slots in two ways: correctly aligned or mis-aligned. The robot’s task is to place one correctly aligned object into each slot. In each move, the agent can do one of the following: • Put the next unplaced object into a free slot. There is a 10% chance the placement is mis-aligned. • Remove a mis-aligned object from the frame and add it back to the stack. • Do nothing. 1. Model this situation as a Markov Decision Process ⟨𝑆, 𝐴, 𝑇, 𝑠0, 𝑅⟩. Use a reward function that 5 Points uses −0.1 for non-goal states. 2. Give an optimal policy 𝜋∗. 2 Points 3. State the Bellman equation for 𝛾= 0.5. Then using initial utilities 𝑈(𝑠) = 0 for all states, 3 Points compute the uti"
},
{
"id": "ss24-retake-07",
"exam": "ss24-retake",
"num": "4.1",
"title": "Decision Trees",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss24-retake-07-q.webp"
],
"a": [
"img/ai/ss24-retake-07-a.webp"
],
"text": "Problem 4.1 (Decision Trees) Consider an unknown natural number 𝑁∈{0, … , 3} that we want to determine from certain Boolean attributes. For example, knowing that 𝑁is positive and even determines that 𝑁= 2. 1. Give the entropies 𝐼(𝑝𝑜𝑠𝑖𝑡𝑖𝑣𝑒) and 𝐼(𝑒𝑣𝑒𝑛). Which of the two has higher information gain? 3 Points 2. Define 3 Boolean-valued attributes of 𝑁such that the following hold: 3 Points • The smallest decision tree for 𝑁using these attributes has depth 2. • There is no decision tree for 𝑁that uses only 2 of the 3 attributes. 3. Now assume our goal is to learn the function that computes whether 𝑁is a square of a natural 2 Points number, using the attributes 𝑝𝑜𝑠𝑖𝑡𝑖𝑣𝑒and 𝑒𝑣𝑒𝑛. We use 𝑁= 0 and 𝑁= 1 as examples. Formally state this situation as an inductive learning problem ⟨ℋ, 𝑇⟩."
},
{
"id": "ss24-retake-08",
"exam": "ss24-retake",
"num": "4.2",
"title": "Statistical Learning",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss24-retake-08-q.webp"
],
"a": [
"img/ai/ss24-retake-08-a.webp"
],
"text": "Problem 4.2 (Statistical Learning) You observe the values below for 50 games of a tennis player. You want to predict the result based on time of day and opponent. Number of Time Opponent wins losses Morning Weaker 5 1 Afternoon Weaker 6 2 Evening Weaker 3 0 Morning Similar 3 3 Afternoon Similar 2 3 Evening Similar 4 5 Morning Stronger 2 2 Afternoon Stronger 1 3 Evening Stronger 1 4 1. What is the hypothesis space for this classification task, seen as a decision tree learning problem? 2 Points 2. Explain (in about 2 sentences) the key characteristic of this data that makes it difficult to use 2 Points decision tree–based classification methods from the lecture and why. 3. Now instead, consider this as a statistical learning problem. As hypotheses, we use the proba- 2 Points bility distributions 𝑃(𝑅𝑒𝑠𝑢𝑙𝑡∣𝑇𝑖𝑚𝑒, 𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡). Relative to the observed data, give the likelihood of the following h"
},
{
"id": "ss24-retake-09",
"exam": "ss24-retake",
"num": "4.3",
"title": "Inductive Learning",
"pts": 6,
"topic": "learning",
"q": [
"img/ai/ss24-retake-09-q.webp"
],
"a": [
"img/ai/ss24-retake-09-a.webp"
],
"text": "Problem 4.3 (Inductive Learning) Assume we already know the predicate 𝚙𝚊𝚛(𝑥, 𝑦) for 𝑥being a parent of 𝑦. Our goal is to learn the predicate 𝚐𝚙(𝑥, 𝑦) for 𝑥being a grandparent of 𝑦, i.e., to find a first-order formula 𝐷such that ∀𝑥, 𝑦.𝚐𝚙(𝑥, 𝑦) ⇔𝐷(𝑥, 𝑦). We do not know 𝐷, but we have the following (counter-)examples for 𝚐𝚙: 𝑥 𝑦 𝚐𝚙(𝑥, 𝑦) A H yes B I yes A E no A F no A B no A C no 1. Give the first-order formula 𝐷that represents 𝚐𝚙(𝑥, 𝑦). 2 Points 2. Explain (in about 2 sentences) the key advantages of using inductive learning to learn a formula 2 Points for 𝚐𝚙as opposed to using the formula that can be derived from a decision tree for the example set. 2 Points 3. Assume that a first-order inductive learning algorithm has partially learned the predicate as the clause 𝚐𝚙(𝑥, 𝑦) ⇐𝚙𝚊𝚛(𝑥, 𝑢) ∧… Give two options of non-recursive literals that the algorithm might reasonably try next to com- plete "
},
{
"id": "ss24-retake-10",
"exam": "ss24-retake",
"num": "5.1",
"title": "Language Models",
"pts": 7,
"topic": "nlp",
"q": [
"img/ai/ss24-retake-10-q.webp"
],
"a": [
"img/ai/ss24-retake-10-a.webp"
],
"text": "Problem 5.1 (Language Models) 1. How many different trigrams does a language with 𝑛words have? 1 Points 2. What is a statistical language model? 2 Points 3. Name two applications of statistical language models. 2 Points 4. Why is it work-intensive in practice to build a good statistical language model for a natural lan- 2 Points guage?"
},
{
"id": "ss24-retake-11",
"exam": "ss24-retake",
"num": "5.2",
"title": "Seq2Seq Translation",
"pts": 4,
"topic": "nlp",
"q": [
"img/ai/ss24-retake-11-q.webp"
],
"a": [
"img/ai/ss24-retake-11-a.webp"
],
"text": "Problem 5.2 (Seq2Seq Translation) 1. Explain (in about 2 sentences) the key idea of seq2seq models for machine translation. 2 Points 2. Explain (in about 2 sentences) the role of beam search in the decoder. 2 Points"
},
{
"id": "ws2324-exam-01",
"exam": "ws2324-exam",
"num": "1.1",
"title": "Analyzing a Prolog Program",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2324-exam-01-q.webp"
],
"a": [
"img/ai/ws2324-exam-01-a.webp"
],
"text": "Problem 1.1 (Analyzing a Prolog Program) Consider the following Prolog program: 1 foo([X|_],X). 2 foo([_|L],X) :- foo(L,X). 3 4 good([], _, _). 5 good([X|Xs], Ys, XYs) :- goodX(X, Ys, XYs), good(Xs, Ys, XYs). 6 7 goodX(X, Ys, [pair(X,Y)|_]) :- foo(Ys, Y). 8 goodX(X, Ys, [_|XYs]) :- goodX(X, Ys, XYs). 1. Give a value for xys such that the query good([1,2], [1,2], xys) returns true. 3 Points 3 Points 2. Which definition from the course does the program good(Xs,Ys,XYs) implement? For the remaining questions, assume we swap the lines 1 and 2. Explain (in about 2 sentences each) how this change effects program’s of the form foo(s,t) regarding 3. ...correctness? 2 Points 2 Points 4. ...efficiency? 4"
},
{
"id": "ws2324-exam-02",
"exam": "ws2324-exam",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2324-exam-02-q.webp"
],
"a": [
"img/ai/ws2324-exam-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) Consider the following directed graph: 𝐴∶10 6 1 3 𝐵∶4 𝐶∶6 2 6 1 2 𝐸∶7 𝐹∶6 𝐺∶4 1 1 1 4 8 𝐷∶7 𝐻∶3 𝐼∶0 5 1 Every node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is the identifier of the node and ℎ(𝑛) is the heuristic for estimating the cost from 𝑛to a goal node. Each node’s children are ordered alphabetically. Every edge is labeled with its actual cost. Assume you have already expanded the node 𝐴. List the next 4 nodes (i.e., excluding 𝐴) that will be expanded using the respective algorithm. If there is a tie, break it using alphabetical order. 1. Depth-first search 1 Points 1 Points 2. Breadth-first search 2 Points 3. uniform-cost search 2 Points 4. greedy search 2 Points 5. 𝐴∗-search"
},
{
"id": "ws2324-exam-03",
"exam": "ws2324-exam",
"num": "2.2",
"title": "Search in an Infinite Tree",
"pts": 6,
"topic": "search",
"q": [
"img/ai/ws2324-exam-03-q.webp"
],
"a": [
"img/ai/ws2324-exam-03-a.webp"
],
"text": "Problem 2.2 (Search in an Infinite Tree) Consider an infinite tree defined as follows: • The root has one child. • Every other node has one more child than its parent. Explain (in about 2 sentences each) what pitfalls we have to watch for (e.g., correctness, complexity, completeness, ...) when tree searchsearching in this tree using ... 1. ...depth-first search. 3 Points 3 Points 2. ...breadth-first search."
},
{
"id": "ws2324-exam-04",
"exam": "ws2324-exam",
"num": "2.3",
"title": "Search Problems",
"pts": 7,
"topic": "search",
"q": [
"img/ai/ws2324-exam-04-q.webp"
],
"a": [
"img/ai/ws2324-exam-04-a.webp"
],
"text": "Problem 2.3 (Search Problems) Consider the family of search problems 𝑃𝑛given for 𝑛= 1, 2, … by ⟨𝒮, 𝒜, 𝒯, ℐ, 𝒢⟩where • 𝒮= {0, 1, … , 𝑛} • 𝒜= {𝑓, 𝑏, 𝑠} • 𝒯is given by – 𝒯(𝑓, 𝑥) = {𝑥⊕2} – 𝒯(𝑏, 𝑥) = {𝑥⊖2} – 𝒯(𝑠, 𝑥) = {𝑥2} ∪𝒮 where ⊕and ⊖are addition/subtraction modulo 𝑛. • ℐ= {0} • 𝒢= {𝑛−1} 2 Points 1. For 𝑛= 19, give the result of applying the action sequence 𝑓, 𝑓, 𝑠in state 0. 2 Points 2. Under what circumstances does this problem have a solution? 2 Points 3. For 𝑛= 15, explain what is special about applying the action sequence 𝑓, 𝑓, 𝑠to state 0. 1 Points 4. Explain (in one sentence) why this problem represents a fully observable environment."
},
{
"id": "ws2324-exam-05",
"exam": "ws2324-exam",
"num": "3.1",
"title": "Minimax",
"pts": 6,
"topic": "games",
"q": [
"img/ai/ws2324-exam-05-q.webp"
],
"a": [
"img/ai/ws2324-exam-05-a.webp"
],
"text": "Problem 3.1 (Minimax) Consider the following minimax game tree for the maximizing player’s turn. The values at the leaves are the static evaluation function values of those states; some of those values are currently missing. A B D C J E F H I K L M G 7 8 9 6 2 1 2 N O 5 3 2 Points 1. Label the nodes I and C with their minimax value. 2 Points 2. If possible, label the node E with an evaluation function value that results in the player definitely choosing move C (no matter how ties are broken). Otherwise, argue why that is impossible. 2 Points 3. Now assume E is labeled with 5, and we use 𝛼𝛽-pruning. We expand child nodes in alphabetical order. Which nodes would be pruned?"
},
{
"id": "ws2324-exam-06",
"exam": "ws2324-exam",
"num": "3.2",
"title": "Assignments and Solutions",
"pts": 5,
"topic": "csp",
"q": [
"img/ai/ws2324-exam-06-q.webp"
],
"a": [
"img/ai/ws2324-exam-06-a.webp"
],
"text": "Problem 3.2 (Assignments and Solutions) Consider the CSP given by • Variables: {𝑎, 𝑏, 𝑐, 𝑑} • Domains: 𝐷𝑎= 𝐷𝑏= {0, 1, 2, 3} and 𝐷𝑐= 𝐷𝑑= {0, 1, 2, 3, 4, 5} • Constraints: □𝑎< 𝑏 □𝑏< 𝑑−𝑐 □𝑑−𝑎> 3 □𝑑= 2𝑐 1 Points 1. Check the constraints that make this CSP non-binary. 2 Points 2. Give the unique solution to this CSP. 2 Points 3. Check the true statements: ✓The assignment 𝑎= 0, 𝑏= 1 is consistent. □ □The assignment 𝑎= 0, 𝑏= 1, 𝑐= 2, 𝑑= 3 is consistent and total. □The assignment 𝑏= 0, 𝑐= 2, 𝑑= 4 is consistent and total."
},
{
"id": "ws2324-exam-07",
"exam": "ws2324-exam",
"num": "4.1",
"title": "Relating CSP and SAT",
"pts": 6,
"topic": "csp",
"q": [
"img/ai/ws2324-exam-07-q.webp"
],
"a": [
"img/ai/ws2324-exam-07-a.webp"
],
"text": "Problem 4.1 (Relating CSP and SAT) Like in the homework problem, we want to relate CSP and SAT. Assume a binary CSP with variables 𝑋1, … , 𝑋𝑛, a finite domain 𝐷𝑖for every 𝑋𝑖, and a constraint 𝐶𝑖𝑗⊆ 2𝐷𝑖× 𝐷𝑗for every 1 ≤𝑖< 𝑗≤𝑛. A solution of this CSP instance is an assignment 𝛼mapping each 𝑋𝑖 to a value in 𝐷𝑖. 1. Give an instance of SAT, i.e., a set 𝑃of propositional variables and a propositional formula 𝐹over 4 Points 𝑃, that is equivalent to this constraint network. 2 Points 2. To show the equivalence, for every assignment 𝛼for the CSP instance, give an assignment 𝜑 for the SAT instance defined in the previous subproblem such that 𝐹is satisfied under 𝜑iff all constraints are satisfied under 𝛼."
},
{
"id": "ws2324-exam-08",
"exam": "ws2324-exam",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2324-exam-08-q.webp"
],
"a": [
"img/ai/ws2324-exam-08-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) Consider the formula 𝐴= ((𝑝∨𝑞) ⇒(𝑝∧𝑞)) ∧((𝑝∨¬𝑞) ⇒(𝑝∨¬𝑟)) using propositional variables 𝑝, 𝑞, 𝑟. 1. Give all satisfying assignments for 𝐴. 2 Points 2 Points 2. Give a formula in DNF that is equivalent to 𝐴. 2 Points 3. Turn 𝐴into a theorem by replacing exactly one occurrence of a connective with a different con- nective."
},
{
"id": "ws2324-exam-09",
"exam": "ws2324-exam",
"num": "5.2",
"title": "Modeling in First-Order Logic",
"pts": 10,
"topic": "fol",
"q": [
"img/ai/ws2324-exam-09-q.webp"
],
"a": [
"img/ai/ws2324-exam-09-a.webp"
],
"text": "Problem 5.2 (Modeling in First-Order Logic) Consider the following situation: • Some individuals are persons, some are animals. • Persons and animals may like other persons or animals. • Alice is a person, and she likes the animal Bubbles. • For every person or animal, we can obtain its mother. 1. Model this situation in first-order logic by giving a signature, i.e., a list of function/predicate sym- 4 Points bols with arity. 2 Points 2. State formulas over your signature that capture the following properties: 1. Every individual is a person or an animal but not both. 2. Every mother likes their offspring. 2 Points 3. Argue (in about 2 sentences) whether there are models with finite universe that satisfy all the properties from the subproblem above. 2 Points 4. Give a model over your signature, i.e., a domain 𝑈and an interpretation ℐ(𝑠) for every func- tion/predicate symbol, in which all"
},
{
"id": "ws2324-exam-10",
"exam": "ws2324-exam",
"num": "5.3",
"title": "Tableaux Calculus",
"pts": 9,
"topic": "fol",
"q": [
"img/ai/ws2324-exam-10-q.webp"
],
"a": [
"img/ai/ws2324-exam-10-a.webp"
],
"text": "Problem 5.3 (Tableaux Calculus) Consider the following tableau where 𝐴= 𝑝∧𝑞∨¬𝑝∧¬𝑞. 𝐴𝖥 (𝑝∧𝑞)𝖥 (¬𝑝∧¬𝑞)𝖥 𝑝𝖥 𝑞𝖥 (¬𝑝)𝖥 (¬𝑞)𝖥 (¬𝑝)𝖥 (¬𝑞)𝖥 𝑝𝖳 𝑞𝖳 𝑝𝖳 𝑞𝖳 1. How can you tell that this tableau is saturated? 2 Points 2 Points 2. How can you tell that from this tableau whether 𝐴is valid? 2 Points 3. Explain how, using the tableau, we can find all satisfying assignments for 𝐴. 3 Points 4. Give the fully saturated tableau for the root 𝐴𝖳."
},
{
"id": "ws2324-exam-11",
"exam": "ws2324-exam",
"num": "6.1",
"title": "ALC",
"pts": 7,
"topic": "kr",
"q": [
"img/ai/ws2324-exam-11-q.webp"
],
"a": [
"img/ai/ws2324-exam-11-a.webp"
],
"text": "Problem 6.1 (ALC) Consider the following description logic signature • concept symbols: 𝑖(for instructor), 𝑠(for student), 𝑐(for course), 𝑝(for program) • role symbol 𝑚(for is-member-of) used for – instructors giving a course – students taking a course – students being enrolled in a degree program – courses being part of a degree program We use an extension of 𝒜ℒ𝒞, in which there are dual roles: there is a role 𝑚−1 that captures the relation has-as-member, e.g., 𝑀𝐾𝑚𝐴𝐼iff 𝐴𝐼𝑚−1 𝑀𝐾. 1. For the first-order signaturesignature above, give an concept axiom that captures that instructors 1 Points can only be members of courses. 2 Points 2. Give a concept axiom for the above signature that captures: courses that are taken by a student, must be given by an instructor. 2 Points 3. Calculate the translation to first-order logic of 𝑠⊑∀𝑚∃𝑚𝑝. 2 Points 4. Given a first-order model ⟨𝒟, ℐ⟩, define an app"
},
{
"id": "ws2324-exam-12",
"exam": "ws2324-exam",
"num": "7.1",
"title": "Admissible Heuristics in Gripper",
"pts": 6,
"topic": "planning",
"q": [
"img/ai/ws2324-exam-12-q.webp"
],
"a": [
"img/ai/ws2324-exam-12-a.webp"
],
"text": "Problem 7.1 (Admissible Heuristics in Gripper) Consider the following situation from the homeworks: • We have two rooms, A and B, one robot initially located in room A, and 𝑛balls that are initially located on the floor in room A. • The goal is to have all balls on the floor in room B. • The robot can move between the rooms and has a gripper for picking up and releasing balls. Moving, picking up, and releasing are one action each. Given state 𝑠, we write 𝑠𝐴and 𝑠𝐵for the number of balls on the floor in room A or B, i.e., 𝑛−𝑠𝐴−𝑠𝐵 is the number of balls held by the robot. For each of the following heuristics, argue (by informal proof or counter-example) whether they are admissible. 2 Points 1. Assume the gripper can hold up to 1 ball at a time. Potential heuristic: ℎ(𝑠) = 𝑛−𝑠𝐵. 2 Points 2. Assume the gripper can hold up to 1 ball at a time. Potential heuristic: ℎ(𝑠) = 4 ⋅𝑠𝐴. 2 Points 3. Ass"
},
{
"id": "ws2324-exam-13",
"exam": "ws2324-exam",
"num": "7.2",
"title": "Relaxation",
"pts": 8,
"topic": "planning",
"q": [
"img/ai/ws2324-exam-13-q.webp"
],
"a": [
"img/ai/ws2324-exam-13-a.webp"
],
"text": "Problem 7.2 (Relaxation) We want to solve a STRIPS planning task. 1. Explain (in about 2 sentences) the purpose of relaxed planning. 2 Points 2 Points 2. Explain (in about 2 sentences) why it is bad to relax too much or too little. Now consider a concrete task given by a finite set 𝐵of size 𝑛and • facts: 𝑖𝑛𝐴(𝑏), 𝑖𝑛𝐵(𝑏), ℎ𝑒𝑙𝑑(𝑏) for 𝑏∈𝐵, 𝑅𝑓𝑟𝑒𝑒, 𝑅𝑖𝑛𝐴, 𝑅𝑖𝑛𝐵 • actionss action precondition add list delete list 𝑚𝑜𝑣𝑒𝐴 𝑅𝑖𝑛𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐵 𝑚𝑜𝑣𝑒𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐴, 𝑅𝑓𝑟𝑒𝑒, 𝑖𝑛𝐴(𝑏) 𝑅𝑓𝑟𝑒𝑒, 𝑖𝑛𝐴(𝑏) 𝑝𝑖𝑐𝑘𝑢𝑝(𝑏) ℎ𝑒𝑙𝑑(𝑏) 𝑅𝑖𝑛𝐵, ℎ𝑒𝑙𝑑(𝑏) 𝑖𝑛𝐵(𝑏), 𝑅𝑓𝑟𝑒𝑒 𝑟𝑒𝑙𝑒𝑎𝑠𝑒(𝑏) ℎ𝑒𝑙𝑑(𝑏) • initial state 𝐼: 𝑖𝑛𝐴(𝑏) for 𝑏∈𝐵, 𝑅𝑓𝑟𝑒𝑒, 𝑅𝑖𝑛𝐴 • goal state: 𝑖𝑛𝐵(𝑏) for 𝑏∈𝐵 3. Let ℎ+ be the heuristic obtained from the delete relaxation. Give the value of ℎ+(𝐼). 2 Points 4. Let ℎ+ be the heuristic obtained from the only-adds relaxation. Give the value of ℎ+(𝐼). 2 Points"
},
{
"id": "ws2324-retake-01",
"exam": "ws2324-retake",
"num": "1.1",
"title": "Analyzing a Prolog Program",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2324-retake-01-q.webp"
],
"a": [
"img/ai/ws2324-retake-01-a.webp"
],
"text": "Problem 1.1 (Analyzing a Prolog Program) Consider the following Prolog program: 1 rch(X,[],X). 2 rch(X,[A|As],Z) :- trns(X,A,Y), rch(Y,As,Z). 3 4 slt(As) :- i(X), g(Z), rch(X,As,Z). 1. Extend this program with clauses so that the query slt([a,b]) succeeds. 3 Points 2. Which definition from the course does the program slt(As) implement? 3 Points For the remaining questions, assume that the predicates i, g, and trns are defined by a finite set of facts. We now reverse the order of the subgoals in line 2, i.e., change line 2 to rch(X,[A|As],Z) :- rch(Y,As,Z), trns(X,A,Y). Explain (in about 2 sentences each) if/how this change affects the query slt(As) regarding 3. ...correctness? 2 Points 4. ...time efficiency? 2 Points"
},
{
"id": "ws2324-retake-02",
"exam": "ws2324-retake",
"num": "2.1",
"title": "Search Algorithms",
"pts": 12,
"topic": "search",
"q": [
"img/ai/ws2324-retake-02-q.webp"
],
"a": [
"img/ai/ws2324-retake-02-a.webp"
],
"text": "6 Problem 2.1 (Search Algorithms) Consider the following directed graph: 1 𝐵∶2 𝐶∶6 8 3 2 7 2 3 3 𝐷∶3 𝐸∶6 𝐹∶6 2 4 6 6 𝐻∶3 𝐼∶0 𝐺∶7 1 8 Every node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is the identifier of the node and ℎ(𝑛) is the heuristic for estimating the cost from 𝑛to a goal node. Each node’s children are ordered alphabetically. Every edge is labeled with its actual cost. 1. Show or refute that the heuristic is admissible. 2 Points 2. Give one example of a transition in that graph that makes the heuristic inconsistent. 2 Points Assume you have already expanded the node 𝐴. List the next 4 nodes (i.e., excluding 𝐴) that will be expanded using the respective algorithm. If there is a tie, break it using alphabetical order. 3. Depth-first search 1 Points 4. Breadth-first search 1 Points 5. uniform-cost search 2 Points 6. greedy search 2 Points 7. 𝐴∗-search 2 Points"
},
{
"id": "ws2324-retake-03",
"exam": "ws2324-retake",
"num": "2.2",
"title": "Search Problems",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2324-retake-03-q.webp"
],
"a": [
"img/ai/ws2324-retake-03-a.webp"
],
"text": "Problem 2.2 (Search Problems) Consider the family of search problems 𝑃𝑛given for 𝑛= 1, 2, … by ⟨𝑆𝑛, 𝐴𝑛, 𝑇𝑛, 𝐼𝑛, 𝐺𝑛⟩where • 𝑆𝑛= {0, 1}𝑛, i.e., states 𝑥∈𝑆𝑛are 𝑛-tuples (𝑥1, … , 𝑥𝑛) • 𝐴𝑛= {𝑙, 𝑟, 𝑖} • 𝑇𝑛is given by – 𝑇𝑛(𝑙, 𝑥) = {(𝑥2, … , 𝑥𝑛, 0)} – 𝑇𝑛(𝑟, 𝑥) = {(0, 𝑥1, … , 𝑥𝑛−1)} – 𝑇𝑛(𝑖, 𝑥) = {𝑢} where * if 𝑥𝑛= 0: 𝑢= (𝑥1, … , 𝑥𝑛−1, 1) * if 𝑥𝑛= 1: 𝑢𝑛= 0 and (if 𝑛> 1) (𝑢1, … , 𝑢𝑛−1) ∈𝑇𝑛−1(𝑖, (𝑥1, … , 𝑥𝑛−1)) • 𝐼= {(0, … , 0)} • 𝐺= {(1, … , 1)} 2 Points 1. For 𝑛= 5, give the result of applying the action sequence 𝑖, 𝑙, 𝑖, 𝑖in the initial state. 2. What is the shortest solution to 𝑃𝑛? 2 Points Now we try to solve 𝑃𝑛using depth-first search. We avoid cycles by only applying an action if it leads to a previously unexpanded state. Discuss this strategy for the particular case of 𝑃𝑛(in about 1-2 sentences each) regarding 3. ...completeness. 2 Points 4. optimality. 2 Points"
},
{
"id": "ws2324-retake-04",
"exam": "ws2324-retake",
"num": "3.1",
"title": "Minimax",
"pts": 5,
"topic": "games",
"q": [
"img/ai/ws2324-retake-04-q.webp"
],
"a": [
"img/ai/ws2324-retake-04-a.webp"
],
"text": "Problem 3.1 (Minimax) Consider the following minimax game tree for the maximizing player’s turn. The values at the leaves are the static evaluation function values of those states; some of those values are currently missing. 𝐴 𝐵 𝐷 𝐶 𝐽 𝐸 𝐹 𝐻 𝐼 𝐾 𝐿 𝐺 2 1 5 7 4 5 8 𝑁 𝑀 3 𝑃 𝑂 1 3 2 Points 1. Label the node 𝐴with its minimax value. 1 Points 2. Which move would be chosen by the player? 3. Which nodes does 𝛼𝛽-pruning prune? We expand child nodes in alphabetical order. 2 Points"
},
{
"id": "ws2324-retake-05",
"exam": "ws2324-retake",
"num": "3.2",
"title": "Minimax Applicability",
"pts": 3,
"topic": "games",
"q": [
"img/ai/ws2324-retake-05-q.webp"
],
"a": [
"img/ai/ws2324-retake-05-a.webp"
],
"text": "Problem 3.2 (Minimax Applicability) Consider the following game: • Initially, 2 players have 10 tokens each, and there is an empty bag of tokens in the center. • The players take turns either putting an odd number of tokens into the bag or taking a non-zero even number of tokens from the bag. • A player loses if they have no more tokens. 1. Explain why minimax can/cannot be used to find a perfect strategy for this game. 3 Points"
},
{
"id": "ws2324-retake-06",
"exam": "ws2324-retake",
"num": "4.1",
"title": "Solving and Propagation",
"pts": 9,
"topic": "csp",
"q": [
"img/ai/ws2324-retake-06-q.webp"
],
"a": [
"img/ai/ws2324-retake-06-a.webp"
],
"text": "Problem 4.1 (Solving and Propagation) Consider the following binary CSP: • 𝑉= {𝑎, 𝑏, 𝑐, 𝑑, 𝑒} • 𝐷𝑎= 𝐷𝑏= 𝐷𝑐= {0, 1, 2, 3}, 𝐷𝑑= 𝐷𝑒= {0, 1, 2, 3, 4, 5} • Constraints: – 𝑎> 1 or 𝑑> 2 – 𝑏⋅𝑒> 8 – 𝑑= 2𝑐 – 𝑎> 𝑏 – 𝑏> 𝑐 1 Points 1. Give an inconsistent total assignment to the variables. 2. Give the two solutions. 3 Points 3. Check the boxes for (𝑣, 𝑤) where 𝑣is arc-consistent relative to 𝑤. 2 Points □(𝑎, 𝑑) □(𝑑, 𝑎) □(𝑐, 𝑑) □(𝑑, 𝑐) 2 Points 4. Now assume you have assigned 𝑏= 2. Give the domains after forward-checking. 5. What additional step can be taken if forward-checking results in a variable domain of size 1? 1 Points"
},
{
"id": "ws2324-retake-07",
"exam": "ws2324-retake",
"num": "4.2",
"title": "Relating CSP and SAT",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2324-retake-07-q.webp"
],
"a": [
"img/ai/ws2324-retake-07-a.webp"
],
"text": "Problem 4.2 (Relating CSP and SAT) We want to reduce SAT to CSP. 2 Points 1. Explain (in 2 sentences) why it is easier and sufficient to reduce SAT to higher-order CSPs (as opposed to reducing SAT to binary CSPs). 2. Show that SAT can be reduced to CSP by defining 5 Points • for every SAT-instance 𝑃a CSP-instance 𝑄= (𝑉, 𝐷, 𝐶) and • a bijection between 𝑄-solutions and satisfying 𝑃-instances"
},
{
"id": "ws2324-retake-08",
"exam": "ws2324-retake",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2324-retake-08-q.webp"
],
"a": [
"img/ai/ws2324-retake-08-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) Consider the formula 𝐴= (𝑝∧𝑞∧¬𝑟) ∨(¬𝑝⇒𝑟) ∨(𝑝∧𝑞∧𝑟) using propositional variables 𝑝, 𝑞, 𝑟. 1. Give all falsifying assignments for 𝐴. 2 Points 2. Give a formula in CNF that is equivalent to 𝐴. 2 Points 3. Give a formula 𝐵such that 𝐴∨(𝐵⇒𝐴) is valid. 2 Points"
},
{
"id": "ws2324-retake-09",
"exam": "ws2324-retake",
"num": "5.2",
"title": "Modeling in First-Order Logic",
"pts": 6,
"topic": "fol",
"q": [
"img/ai/ws2324-retake-09-q.webp"
],
"a": [
"img/ai/ws2324-retake-09-a.webp"
],
"text": "Problem 5.2 (Modeling in First-Order Logic) Consider the following situation: • Some individuals are persons, some are animals. • Individuals may own other individuals. 1. Model this situation in first-order logic by giving a signature, i.e., a list of function/predicate 2 Points symbols with arity. 2. State formulas over your signature that capture the following properties: 2 Points 1. There is a person that owns an animal. 2. Persons cannot be owned. 2 Points 3. Give a model of your signature in which the universe is as small as possible and the above two formulas are true."
},
{
"id": "ws2324-retake-10",
"exam": "ws2324-retake",
"num": "5.3",
"title": "Resolution",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2324-retake-10-q.webp"
],
"a": [
"img/ai/ws2324-retake-10-a.webp"
],
"text": "Problem 5.3 (Resolution) Consider the signature of first-order logic with unary predicate symbol 𝑃, binary predicate symbol 𝑅, and nullary function symbols 𝑎, 𝑏. 1. Prove the following formula using the first-order resolution calculus. 8 Points ∃𝑋∀𝑌∃𝑍∃𝑊(¬𝑃(𝑍) ∧¬𝑅(𝑏, 𝑎)) ∨¬𝑅(𝑎, 𝑏) ∨𝑅(𝑊, 𝑎) ∨(𝑃(𝑌) ∧𝑅(𝑋, 𝑏))"
},
{
"id": "ws2324-retake-11",
"exam": "ws2324-retake",
"num": "6.1",
"title": "ALC",
"pts": 6,
"topic": "kr",
"q": [
"img/ai/ws2324-retake-11-q.webp"
],
"a": [
"img/ai/ws2324-retake-11-a.webp"
],
"text": "Problem 6.1 (ALC) Consider the following ALC signature • concept symbols: 𝑝(for person), 𝑎(for animal) • role symbols: 𝑜(for owns) 1. Give a concept that represents the set of people that own animals. 1 Points 2. Give an axiom that states that people cannot be owned. 2 Points 3. Give an ABox that represents a person Alice owning an animal Bubbles. 1 Points 4. Calculate the translation to first-order logic of the concept ∀𝑜.∃𝑜.𝑎. 2 Points"
},
{
"id": "ws2324-retake-12",
"exam": "ws2324-retake",
"num": "7.1",
"title": "STRIPS and Relaxation",
"pts": 6,
"topic": "planning",
"q": [
"img/ai/ws2324-retake-12-q.webp"
],
"a": [
"img/ai/ws2324-retake-12-a.webp"
],
"text": "Problem 7.1 (STRIPS and Relaxation) Consider the STRIPS task given by • facts: {𝑎, 𝑏, 𝑐, 𝑑} • actions: {𝑝, 𝑞, 𝑟} with 𝑝= ⟨{𝑎}, {𝑏}, {𝑎}⟩, 𝑞= ⟨{𝑐}, {𝑑}, {𝑐}⟩, and 𝑟= ⟨{𝑏}, {𝑐}, {𝑏}⟩, where each action is given as a triple of preconditions, add list, and delete list • initial state: {𝑎} • goal state: {𝑑} 1. Give the optimal plan for this problem. 2 Points 2. Give the optimal delete-relaxed plan for this problem. 2 Points 3. Give the optimal only-adds-relaxed plan for this problem. 2 Points"
},
{
"id": "ws2324-retake-13",
"exam": "ws2324-retake",
"num": "7.2",
"title": "Kinds of Planning",
"pts": 5,
"topic": "planning",
"q": [
"img/ai/ws2324-retake-13-q.webp"
],
"a": [
"img/ai/ws2324-retake-13-a.webp"
],
"text": "Problem 7.2 (Kinds of Planning) 1. Explain (in about 3-5 sentences) the differences between satisficing, optimal, and relaxed plan- 5 Points ning."
},
{
"id": "ss23-exam-01",
"exam": "ss23-exam",
"num": "1.1",
"title": "Python",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss23-exam-01-q.webp"
],
"a": [
"img/ai/ss23-exam-01-a.webp"
],
"text": "Problem 1.1 (Python) 4 pt 1. Consider the Python program below. # input: two lists of real numbers between 0 and 1 def bar(x, y): l = len(x) m = len(y) res = [] for i in range(l): row = [] for j in range(m): row.append(x[i]*y[j]) res.append(row) return res Assuming the inputs represent probability distributions, which probability-related operation does the function bar compute? State any assumptions that need to be made about the inputs. 3 pt 2. Assume random variables 𝑋with domain {0, … , 𝑚−1} and 𝑌with domain {0, … , 𝑛−1}. Assume the Python object 𝐶holds their joint probability distribution 𝑃(𝑋, 𝑌), i.e., 𝐶[𝑖][𝑗] = 𝑃(𝑋= 𝑖, 𝑌= 𝑗). Complete the definition of 𝐸in the program below in such a way that it holds the probability distribution 𝑃(𝑋), i.e., 𝐸[𝑖] = 𝑃(𝑋= 𝑖). # m, n, C are defined as described above E ="
},
{
"id": "ss23-exam-02",
"exam": "ss23-exam",
"num": "1.2",
"title": "Calculations",
"pts": 11,
"topic": "prob",
"q": [
"img/ai/ss23-exam-02-q.webp"
],
"a": [
"img/ai/ss23-exam-02-a.webp"
],
"text": "Problem 1.2 (Calculations) Assume random variables 𝑋, 𝑌both with domain {0, 1, 2}, whose joint probability distribution 𝑃(𝑋, 𝑌) is given by 𝑥 𝑦 𝑃(𝑋= 𝑥, 𝑌= 𝑦) 0 0 𝑎 𝑏 0 1 0 2 𝑐 1 0 𝑑 1 1 𝑒 1 2 𝑓 𝑔 2 0 2 1 ℎ 2 2 𝑖 1. Give all subsets of the probabilities {𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖} that sum to 1. 2 pt 2 pt 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋≠0). 1 pt 3. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 1, 𝑌= 0). 2 pt 4. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 1 | 𝑌= 0). 2 pt 5. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋+ 𝑌= 2). 2 pt 6. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋+ 𝑌= 2 | 𝑋> 𝑌)."
},
{
"id": "ss23-exam-03",
"exam": "ss23-exam",
"num": "2.1",
"title": "Bayesian Calculations",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss23-exam-03-q.webp"
],
"a": [
"img/ai/ss23-exam-03-a.webp"
],
"text": "Problem 2.1 (Bayesian Calculations) Consider a disease with a prevalence of 1∕1000, i.e., 1 in 1000 people have it. You are using a test that gives a yes/no answer for whether a person has the disease. However, the test randomly returns the wrong result 1% of the time. 3 pt 1. Model this situation using random variables. State all probabilities whose values are given in the text. 2 pt 2. Calculate the probability of a test returning yes. 2 pt 3. You are using the test on a person, and it returns yes. Calculate the probability that she has the disease."
},
{
"id": "ss23-exam-04",
"exam": "ss23-exam",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss23-exam-04-q.webp"
],
"a": [
"img/ai/ss23-exam-04-a.webp"
],
"text": "Problem 2.2 (Bayesian Networks) Consider the following situation about a chess game: • The outcome 𝑂can be a win for white (𝑤), a win for black (𝑏), or a draw (𝑑). • The players have experience levels 𝐸𝑤and 𝐸𝑏, whose possible values are fresh (𝑓), experienced (𝑒), and professional (𝑝), and that allow making predictions about the result of a game. • You have placed a bet on the outcome (without knowing the players), and the outcome will de- termine if you gain (𝑔) or lose (𝑙) money (𝑀). You want to model this situation as a Bayesian network. 2 pt 1. Give the set of random variables and their domains. 2 pt 2. Give a good variable ordering and draw the resulting Bayesian network. 2 pt 3. You have already placed the bet. What does that mean for the relationship between 𝑂and 𝑀? How does that affect the memory needed for the conditional probability tables of the network? 2 pt 4. Assume your ne"
},
{
"id": "ss23-exam-05",
"exam": "ss23-exam",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 11,
"topic": "hmm",
"q": [
"img/ai/ss23-exam-05-q.webp"
],
"a": [
"img/ai/ss23-exam-05-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation: • We investigate the rainfall at a certain location. Each year the rainfall is high (𝑟1), medium (𝑟2), or low (𝑟3). • We know this causes a groundwater condition, which is either strong (𝑔1) or weak (𝑔2). We have modeled this situation as a stationary and first-order hidden Markov model with two families of random variables 𝑅𝑎(rainfall) and 𝐺𝑎(groundwater), each indexed by year number 𝑎. Transition Model Sensor Model 0.2 0.5 0.3 0.4 0.6 ⎛ ⎞ ⎛ ⎞ 0.1 0.3 0.6 0.2 0.8 𝑇= 𝑆= ⎜ ⎟ ⎜ ⎟ 0 0.1 0.9 0.25 0.75 ⎝ ⎠ ⎝ ⎠ 1. Give the state and evidence variables and their domains. 2 pt 2 pt 2. Which probabilities are captured by the entries 𝐓𝑖𝑗and 𝐎𝑡𝑖𝑗? 3. The rainfall was high last year and is low this year. Give the probability distribution of this year’s 2 pt groundwater condition. 2 pt 4. What is the purpose of the smoothing algorit"
},
{
"id": "ss23-exam-06",
"exam": "ss23-exam",
"num": "3.2",
"title": "Decision Processes and Utility",
"pts": 11,
"topic": "mdp",
"q": [
"img/ai/ss23-exam-06-q.webp"
],
"a": [
"img/ai/ss23-exam-06-a.webp"
],
"text": "Problem 3.2 (Decision Processes and Utility) Consider an agent moving along a circular arrangement of 8 locations as indicated below. 0 1 2 3 → → → ↑ ↓ 7 6 5 4 ← ← ← The agent’s movement is as follows: • It can move −2, −1, 0, 1, or 2 steps (negative numbers represent backwards movement). • The double steps result in moving 2 locations with probability 60%, and 1 location in the opposite direction otherwise. • The single steps result in moving 1 location with probability 90%, and no move otherwise. • The zero step results in no move. The agent’s goal is to move to location 7. 4 pt 1. Model this situation as a Markov Decision Process ⟨𝒮, 𝒜, 𝒯, 𝑠0, 𝑅⟩. Use a reward function that uses a constant reward for non-goal states. 3 pt 2. State the Bellman equation for 𝛾= 0.5. Then using initial utilities 𝑈(𝑠) = 0 for all states, compute the value of 𝑈(4) after two value iteration steps. 3. Give an"
},
{
"id": "ss23-exam-07",
"exam": "ss23-exam",
"num": "4.1",
"title": "Decision Trees and Lists",
"pts": 9,
"topic": "learning",
"q": [
"img/ai/ss23-exam-07-q.webp"
],
"a": [
"img/ai/ss23-exam-07-a.webp"
],
"text": "Problem 4.1 (Decision Trees and Lists) Consider an unknown word 𝑊∈{𝐼, 𝑦𝑜𝑢, ℎ𝑒, 𝑠ℎ𝑒, 𝑖𝑡, 𝑤𝑒, 𝑡ℎ𝑒𝑦}. You are allowed to ask the following questions about 𝑊: A length of the word; possible answers: 1, 2, 3, 4 B occurrence of the letter ℎ; possible answers: yes/no C last letter of the word; possible answers: 𝐼, 𝑢, 𝑒, 𝑡, 𝑦 D first letter of the word; possible answers: 𝐼, 𝑦, ℎ, 𝑠, 𝑖, 𝑤, 𝑡 3 pt 1. Draw the decision tree for 𝑊that arises from asking the questions in the order given above. (Do not ask additional questions if the word can already be identified.) 2 pt 2. Which choice would the information gain algorithm make first? Justify your answer. 2 pt 3. Give the size of the smallest decision list (measured as the sum of the numbers of literals in all tests) if tests may use arbitrarily many literals of the form 𝑄𝑢𝑒𝑠𝑡𝑖𝑜𝑛= 𝐴𝑛𝑠𝑤𝑒𝑟. 2 pt 4. Give all minimal sets 𝑄⊆{𝐴, 𝐵, 𝐶, 𝐷} of questions for w"
},
{
"id": "ss23-exam-08",
"exam": "ss23-exam",
"num": "4.2",
"title": "Support Vector Machines",
"pts": 9,
"topic": "learning",
"q": [
"img/ai/ss23-exam-08-q.webp"
],
"a": [
"img/ai/ss23-exam-08-a.webp"
],
"text": "Problem 4.2 (Support Vector Machines) Consider the following dataset of points 𝐱1, 𝐱2 = ⟨𝐱1, 𝐱2⟩in ℝ2 that are classified as either 𝑦= +1 or 𝑦= −1: 𝑦 𝐱1 𝐱2 2 3 1 −2 −2 −1 4 −3 −1 1. Give the hypothesis space for finding a linear separator. 2 pt 3 pt 2. Give a linear separator ℎ(𝐱1, 𝐱2) for the dataset. 3. Transform the dataset into a 1-dimensional dataset using the transformation 𝑇(𝐱1, 𝐱2) = 𝐱12 + 2 pt 𝐱22. 2 pt 4. What does it mean, intuitively, if a linear separator exists for a dataset after this transformation?"
},
{
"id": "ss23-exam-09",
"exam": "ss23-exam",
"num": "5.1",
"title": "Part-of-Speech Tagging",
"pts": 6,
"topic": "nlp",
"q": [
"img/ai/ss23-exam-09-q.webp"
],
"a": [
"img/ai/ss23-exam-09-a.webp"
],
"text": "Problem 5.1 (Part-of-Speech Tagging) 2 pt 1. Briefly explain what part-of-speech tagging means. 2 pt 2. What is the role of the width of the prediction window when machine learning POS tags? 2 pt 3. Explain (in about 2 sentences) the role of word embedding when learning POS tags, and the idea behind tfidf."
},
{
"id": "ss23-exam-10",
"exam": "ss23-exam",
"num": "5.2",
"title": "Grammars",
"pts": 6,
"topic": "nlp",
"q": [
"img/ai/ss23-exam-10-q.webp"
],
"a": [
"img/ai/ss23-exam-10-a.webp"
],
"text": "Problem 5.2 (Grammars) Consider the following probabilistic grammar: 𝑆 → 𝑁𝑃𝑉𝑃[1] 𝑁𝑃 → 𝐴𝑟𝑡𝑖𝑐𝑙𝑒𝑁𝑜𝑢𝑛[0.6] | 𝑁𝑎𝑚𝑒[0.4] 𝑉𝑃 → 𝑉𝑒𝑟𝑏[0.5] | 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏𝑁𝑃[0.5] the[0.7] | a[0.3] 𝐴𝑟𝑡𝑖𝑐𝑙𝑒 → stench[0.2] | breeze[0.3] | wumpus[0.5] 𝑁𝑜𝑢𝑛 → John[0.3] | Mary[0.7] 𝑁𝑎𝑚𝑒 → smells[1] 𝑉𝑒𝑟𝑏 → sees[0.6] | shoots[0.4] 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏 → 1. Using this grammar as an example, explain the difference between structurals rule and lexicon. 2 pt 2 pt 2. Give the probability of the sentence John sees the wumpus (You have to give the expression with concrete values plugged in, but you do not have to compute the result.) 2 pt 3. Now assume we do not know the probabilities of the production, and our corpus is John sees the wumpus. The wumpus smells. John shoots the wumpus. Give the probability that we can learn for 𝑁𝑃→𝑁𝑎𝑚𝑒from this corpus. This page was intentionally left blank for extra space This page was intentionally left blank"
},
{
"id": "ss23-retake-01",
"exam": "ss23-retake",
"num": "1.1",
"title": "Python",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss23-retake-01-q.webp"
],
"a": [
"img/ai/ss23-retake-01-a.webp"
],
"text": "Problem 1.1 (Python) 1. We use Python objects 𝑝to hold the joint probability distribution of random variables 𝑋and 𝑌, 4 pt i.e, 𝑝[𝑖][𝑗] = 𝑃(𝑋= 𝑖, 𝑌= 𝑗). Consider the Python program below: def bar(p): res = [] for i in range(len(p)): s = 0 q = p[i] for j in range(len(q)): s += q[j] res.append(s) return res Which probability-related operation does bar implement? 3 pt 2. Possibly using bar from above, write a function cond such that cond(p,i,j) returns the condi- tional probability 𝑃(𝑌= 𝑗∣𝑋= 𝑖). def cond(p,i,j):"
},
{
"id": "ss23-retake-02",
"exam": "ss23-retake",
"num": "1.2",
"title": "Calculations",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss23-retake-02-q.webp"
],
"a": [
"img/ai/ss23-retake-02-a.webp"
],
"text": "Problem 1.2 (Calculations) Assume random variables 𝑋and 𝑌, both with domain {0, 1, 2} with the following conditional prob- ability distribution: 𝑥 𝑦 𝑃(𝑋= 𝑥∣𝑌= 𝑦) 0 0 𝑎 0 1 𝑏 0 2 𝑐 1 0 𝑑 1 1 𝑒 1 2 𝑓 2 0 𝑔 2 1 ℎ 2 2 𝑖 1. Give all subsets of {𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖} whose elements sum to 1. 2 pt 2. In terms of the values 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋≠0 ∣𝑌= 0). 2 pt 3. Which of the following value can be computed from the values 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖? 2 pt □𝑃(𝑋= 0) □𝑃(𝑌= 0) □𝑃(𝑌= 0 ∣𝑋= 0) ✓𝑃(𝑋= 0 ∣𝑌= 0) □ 4. Which property of the values 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖holds iff 𝑋and 𝑌are independent? 2 pt"
},
{
"id": "ss23-retake-03",
"exam": "ss23-retake",
"num": "2.1",
"title": "Bayesian Calculations",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss23-retake-03-q.webp"
],
"a": [
"img/ai/ss23-retake-03-a.webp"
],
"text": "Problem 2.1 (Bayesian Calculations) Consider a disease with a prevalence of 1∕1000, i.e., 1 in 1000 people have it. You are using a test that gives a yes/no answer for whether a person has the disease. However, the test randomly returns the wrong result 1% of the time. 3 pt 1. Model this situation using random variables. State all probabilities whose values are given in the text. 2 pt 2. Calculate the probability of a test returning yes. 2 pt 3. You are using the test on a person, and it returns yes. Calculate the probability that she has the disease."
},
{
"id": "ss23-retake-04",
"exam": "ss23-retake",
"num": "2.2",
"title": "Conditional Bayes Rule",
"pts": 3,
"topic": "prob",
"q": [
"img/ai/ss23-retake-04-q.webp"
],
"a": [
"img/ai/ss23-retake-04-a.webp"
],
"text": "Problem 2.2 (Conditional Bayes Rule) 1. Consider 3 Boolean random variables 𝑋, 𝑌, 𝐶. We write 𝑥, 𝑦, 𝑐for the events where the corre- 3 pt sponding variable is true. Prove that 𝑃(𝑥∣𝑦, 𝑐) = 𝑃(𝑦∣𝑥, 𝑐) ⋅𝑃(𝑥∣𝑐)∕𝑃(𝑦∣𝑐)"
},
{
"id": "ss23-retake-05",
"exam": "ss23-retake",
"num": "2.3",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss23-retake-05-q.webp"
],
"a": [
"img/ai/ss23-retake-05-a.webp"
],
"text": "Problem 2.3 (Bayesian Networks) Consider the following situation about a car: • Your car is unusable if it is out of gas or if it is broken. These two are the only causes. • You might be late for work if your car does not work or if you oversleep. These two are the only causes. You want to model this situation as a Bayesian network using Boolean random variables. 3 pt 1. Give an appropriate set of random variables and their meaning. Give a good variable ordering and draw the resulting Bayesian network. 2 pt 2. Give the probability of the car being unusable in terms of the entries of the conditional probability table of your network. 3. Now you decide to make the car-unusable node deterministic. Explain (in about 2 sentences) 2 pt why that choice is justified based on the description above, and how it affects the conditional probability table of that node. 4. Now you decide to make the la"
},
{
"id": "ss23-retake-06",
"exam": "ss23-retake",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 13,
"topic": "hmm",
"q": [
"img/ai/ss23-retake-06-q.webp"
],
"a": [
"img/ai/ss23-retake-06-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation, which you want to model as a hidden Markov model: • You make daily observations about your business (𝐵), which can go well (𝑏1), average (𝑏2), or badly (𝑏3). • This is caused by the weather (𝑊), which can be good (𝑤1) or bad (𝑤2). Over a period of days 𝑑, you have collected the following probabilities for this causal relationship: 0.4 0.4 0.2 𝑆𝑑 𝑖𝑗= 𝑃(𝐵𝑑= 𝑏𝑗∣𝑊𝑑= 𝑤𝑖) = ( 1∕(2𝑑)) 0.5 −1∕(2𝑑) 0.5 • The weather is influenced by the previous day’s weather as follows: – If the weather is good, it stays good 60% of the time. – If the weather is bad, it stays bad 30% of the time. 2 pt 1. Give the state and evidence variables and their domains. 2 pt 2. Fill in the following sentence: The transition matrix is given by ⎛ ⎞ 𝑇𝑖𝑗= 𝑃( ) = ⎜ ⎟ ⎝ ⎠ 1 pt 3. Explain (in about one sentence) why this model is or is not first-order. 4. Expla"
},
{
"id": "ss23-retake-07",
"exam": "ss23-retake",
"num": "3.2",
"title": "Decision Processes and Utility",
"pts": 10,
"topic": "mdp",
"q": [
"img/ai/ss23-retake-07-q.webp"
],
"a": [
"img/ai/ss23-retake-07-a.webp"
],
"text": "Problem 3.2 (Decision Processes and Utility) Consider an agent moving along 8 locations as indicated below. ↔ ↔ ↔ 0 1 2 3 ↕ ↓ ↑ ↕ ↔ ↔ ↔ 7 6 5 4 The agent’s movement is as follows: • In every state, it can make moves called −1, 0, and 1. • Additionally, in states 1 and 5, it can make a move called 5. • Each move 𝑛, made in location 𝑙moves the agent to location 𝑙⊕𝑛(where ⊕is addition modulo 8). However, 10% of the time, a move fails, and the agent’s location does not change. The agent’s goal is to move to location 7. 4 pt 1. Model this situation as a Markov Decision Process. From now on, consider the policy 𝜋defined by 𝜋(7) = 0 and 𝜋(𝑠) = 1 otherwise. 2. Calculate the probability distribution of the agent’s location after starting in location 0 and mak- 2 pt ing 2 moves according to 𝜋. 3. State the equation for evaluating the policy 𝜋, which we can use to iteratively calculate the utility "
},
{
"id": "ss23-retake-08",
"exam": "ss23-retake",
"num": "4.1",
"title": "Decision Trees and Lists",
"pts": 11,
"topic": "learning",
"q": [
"img/ai/ss23-retake-08-q.webp"
],
"a": [
"img/ai/ss23-retake-08-a.webp"
],
"text": "Problem 4.1 (Decision Trees and Lists) Consider a word 𝑊chosen uniformly from {𝑏𝑎𝑑, 𝑏𝑒𝑑, 𝑏𝑒𝑛𝑑, 𝑝𝑒𝑛𝑑, 𝑝𝑎𝑑, 𝑝𝑒𝑑}. You are allowed to ask the following questions about 𝑊: A length of the word B first letter of the word C second letter of the word D last letter of the word 1. Show that there is no decision tree for 𝑊of depth 2. 2 pt 2. Draw the decision tree for 𝑊that arises from asking the questions in the order A,B,C,D. (Do not 3 pt ask additional questions if the word can already be identified.) 3. Calculate the information gain for all 4 questions. 2 pt 1 pt 4. Which question would the information gain algorithm ask first? 5. Give all minimal sets 𝑄⊆{𝐴, 𝐵, 𝐶, 𝐷} of questions for which the determination 𝑄≻𝑊holds? 1 pt 6. Give two words such that removing them from the choices for 𝑊makes the determination {𝐴, 𝐵} ≻ 2 pt 𝑊hold."
},
{
"id": "ss23-retake-09",
"exam": "ss23-retake",
"num": "4.2",
"title": "Statistical Learning",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss23-retake-09-q.webp"
],
"a": [
"img/ai/ss23-retake-09-a.webp"
],
"text": "Problem 4.2 (Statistical Learning) You observe the values below for 50 games of a tennis player. You want to predict the result based on time of day and opponent. Number of Time Opponent wins losses Morning Weaker 5 1 Afternoon Weaker 6 2 Evening Weaker 3 0 Morning Similar 3 3 Afternoon Similar 2 3 Evening Similar 4 5 Morning Stronger 2 2 Afternoon Stronger 1 3 Evening Stronger 1 4 1. What is the hypothesis space for this situation, seen as a decision tree learning problem? 2 pt 2. Explain (in about 2 sentences) the key characteristic of this data that makes decision tree learning 2 pt inapplicable, and under what circumstances it would be applicable. 2 pt 3. Now instead, consider this as a statistical learning problem. As hypotheses, we use the probability distributions 𝑃(𝑅𝑒𝑠𝑢𝑙𝑡∣𝑇𝑖𝑚𝑒, 𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡). Relative to the observed data, give the likelihood of the following hypothesis: The player’s"
},
{
"id": "ss23-retake-10",
"exam": "ss23-retake",
"num": "5.1",
"title": "Grammars",
"pts": 7,
"topic": "nlp",
"q": [
"img/ai/ss23-retake-10-q.webp"
],
"a": [
"img/ai/ss23-retake-10-a.webp"
],
"text": "Problem 5.1 (Grammars) Consider the following probabilistic grammar: 𝑆 → 𝑁𝑃𝑉𝑃[1] 𝑁𝑃 → 𝐴𝑟𝑡𝑖𝑐𝑙𝑒𝑁𝑜𝑢𝑛[0.6] | 𝑁𝑎𝑚𝑒[0.4] 𝑉𝑃 → 𝑉𝑒𝑟𝑏[0.5] | 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏𝑁𝑃[0.5] 𝐴𝑟𝑡𝑖𝑐𝑙𝑒 → the[0.7] | a[0.3] 𝑁𝑜𝑢𝑛 → stench[0.2] | breeze[0.3] | wumpus[0.5] 𝑁𝑎𝑚𝑒 → John[0.3] | Mary[0.7] 𝑉𝑒𝑟𝑏 → smells[1] 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏 → sees[0.6] | shoots[0.4] 1. Which of the production above comprise the lexicon? 1 pt 2. Explain (in about 2 sentences) why it is practical to separate the lexicon from the other produc- 2 pt tions. 2 pt 3. Give the probability of the sentence Mary shoots the breeze. 4. Explain (in about 2 sentences) how we can use a treebank to learn the probabilities of the pro- 2 pt duction."
},
{
"id": "ss23-retake-11",
"exam": "ss23-retake",
"num": "5.2",
"title": "Information Retrieval",
"pts": 8,
"topic": "nlp",
"q": [
"img/ai/ss23-retake-11-q.webp"
],
"a": [
"img/ai/ss23-retake-11-a.webp"
],
"text": "Problem 5.2 (Information Retrieval) Consider the corpus 𝐷= {𝑑1, 𝑑2, 𝑑3} where • 𝑑1: “The man is tall.” • 𝑑2: “The tall man sees the woman.” • 𝑑3: “The woman shouts at the tall man.” Below we use alphabetical order for the vector components: at, is, man, sees, shouts, tall, the, woman 1. Give the vector tf(_, 𝑑3) 2 pt 2. Give the vector idf(_, 𝐷). 2 pt 3. State the definition of tfidf. 2 pt 4. Explain (in about 2 sentences) the point of using the inverse document frequencyinverse docu- 2 pt ment frequency in the definition of tfidf. Use the word 𝑡ℎ𝑒and the corpus 𝐷as an example."
},
{
"id": "ws2223-exam-01",
"exam": "ws2223-exam",
"num": "1.1",
"title": "First-Order Terms in Prolog",
"pts": 8,
"topic": "prolog",
"q": [
"img/ai/ws2223-exam-01-q.webp"
],
"a": [
"img/ai/ws2223-exam-01-a.webp"
],
"text": "8 pt Problem 1.1 (First-Order Terms in Prolog) Consider the following Prolog program: 1 isSignature([]). 2 isSignature([funSym(Name,Arity)|Tail]) :- 3 string(Name), integer(Arity), Arity >= 0, isSignature(Tail). 4 5 isTerm(_, Vars, var(Name)) :- 6 contains(Vars, Name). 7 isTerm(Sig, Vars, applyFunSym(Name,Args)) :- 8 contains(Sig,funSym(Name,L)), 9 len(Args,L), isTermList(Sig,Vars,Args). 10 11 isTermList(_, _, []). 12 isTermList(Sig, Vars, [T|Ts]) :- 13 isTerm(Sig, Vars, T), isTermList(Sig, Vars, Ts). 14 15 % computes the length of a list 16 len([],0). 17 len([_|T],M) :- len(T,L), M is L+1. 18 19 % checks if a list contains a certain value 20 contains([H|_],H). 21 contains([_|T],X) :- contains(T,X). Here string and integer are built-in predicates that succeed if their argument is a string or an integer, respectively. 1. What does the predicate isTerm(S,V,T) compute? 3 pt 2. What do the f"
},
{
"id": "ws2223-exam-02",
"exam": "ws2223-exam",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2223-exam-02-q.webp"
],
"a": [
"img/ai/ws2223-exam-02-a.webp"
],
"text": "8 pt Problem 2.1 (Search Algorithms) Consider the following graph: 𝐴∶10 3 6 𝐵∶8 𝐶∶9 1 1 5 3 2 𝐸∶5 2 1 𝐷∶7 𝐹∶4 𝐺∶3 1 5 8 1 5 𝐻∶4 𝐼∶0 Every node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is the identifier of the node and ℎ(𝑛) is the heuristic for estimating the cost from 𝑛to a goal node. Every edge is labeled with its actual cost. Assume you have already expanded the node 𝐴. List the next 4 nodes (i.e., exclud- ing 𝐴) that will be expanded using 1. depth-first search 1 pt 2. breadth-first search 1 pt 3. uniform-cost search 2 pt 4. greedy search 2 pt 5. 𝐴∗-search 2 pt If there is a tie, break it using alphabetical order."
},
{
"id": "ws2223-exam-03",
"exam": "ws2223-exam",
"num": "2.2",
"title": "Complexity",
"pts": 4,
"topic": "search",
"q": [
"img/ai/ws2223-exam-03-q.webp"
],
"a": [
"img/ai/ws2223-exam-03-a.webp"
],
"text": "4 pt Problem 2.2 (Complexity) Consider trees with maximal branching factor 𝑏, maximal depth 𝑚, and minimal depth 𝑑of a solution. Give the worst-case complexity classes in 𝑏, 𝑑, and 𝑚(using 𝑂-notation) of 1. time complexity of breadth-first search 1 pt 2. space complexity of breadth-first search 1 pt 3. time complexity of depth-first search 1 pt 4. space complexity of depth-first search 1 pt"
},
{
"id": "ws2223-exam-04",
"exam": "ws2223-exam",
"num": "2.3",
"title": "Search Problems",
"pts": 7,
"topic": "search",
"q": [
"img/ai/ws2223-exam-04-q.webp"
],
"a": [
"img/ai/ws2223-exam-04-a.webp"
],
"text": "7 pt Problem 2.3 (Search Problems) Consider the search problem ⟨𝑆, 𝐴, 𝑇, 𝐼, 𝐺⟩where □𝑆= ℤ× ℤ □𝐴= {𝑋, 𝑌, 𝑀} □𝑇is given by □𝑇(𝑋, (𝑥, 𝑦)) = {(−𝑥, 𝑦)} □𝑇(𝑌, (𝑥, 𝑦)) = {(𝑥, −𝑦)} □𝑇(𝑀, (𝑥, 𝑦)) = {(𝑥+ 1, 𝑦), (𝑥, 𝑦+ 1)} □𝐼= {(0, 0)} □𝐺= {(𝑥, 𝑦) ∈𝑆| 𝑥2 + 𝑦= 8} 1. Check the box of the row that makes this problem non-deterministic. 1 pt 2. Give the possible states resulting from applying the action sequence 𝑀, 𝑋, 𝑌 to the initial state. 2 pt 3. Give a solution of minimal length to this problem. 3 pt 4. Assume we have added an action 𝐷to 𝐴, and we want the successor state after applying 𝐷to be the one where both coordinates are swapped. Give the necessary extension of the transition model. 1 pt"
},
{
"id": "ws2223-exam-05",
"exam": "ws2223-exam",
"num": "3.1",
"title": "Minimax",
"pts": 6,
"topic": "games",
"q": [
"img/ai/ws2223-exam-05-q.webp"
],
"a": [
"img/ai/ws2223-exam-05-a.webp"
],
"text": "6 pt Problem 3.1 (Minimax) Consider the following minimax game tree for the minimizing player’s turn. The values at the leafs are the static evaluation function values of those states; some of those values are currently missing. A B D C J E F H I K L M G 5 7 6 4 1 2 N O 5 3 1. Label the nodes H and C with their minimax values. 2 pt 2. If possible, label the node K with an evaluation function value that results in the player definitely choosing move D (i.e., no matter how E is labeled or how ties are broken). 2 pt Otherwise, argue why that is impossible. 3. If possible, label the node E with an evaluation function value that results in the player definitely choosing move D (i.e., no matter how K is labeled or how ties are broken). 2 pt Otherwise, argue why that is impossible."
},
{
"id": "ws2223-exam-06",
"exam": "ws2223-exam",
"num": "4.1",
"title": "Modeling",
"pts": 6,
"topic": "csp",
"q": [
"img/ai/ws2223-exam-06-q.webp"
],
"a": [
"img/ai/ws2223-exam-06-a.webp"
],
"text": "6 pt Problem 4.1 (Modeling) You want to place 4 items into 3 boxes. The sizes of the items are 𝑆1, 𝑆2, 𝑆3, 𝑆4. The capacities of the boxes are 𝐶1, 𝐶2, 𝐶3. The total of the sizes of the items in each box must not exceed its capacity. Model this problem as a (not necessarily binary) constraint satisfaction problem ⟨𝑉, 𝐷, 𝐶⟩. Briefly explain how the solutions correspond to the placement of the items."
},
{
"id": "ws2223-exam-07",
"exam": "ws2223-exam",
"num": "4.2",
"title": "Solving",
"pts": 8,
"topic": "csp",
"q": [
"img/ai/ws2223-exam-07-q.webp"
],
"a": [
"img/ai/ws2223-exam-07-a.webp"
],
"text": "8 pt Problem 4.2 (Solving) Consider the following binary CSP: • 𝑉= {𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓} • 𝐷𝑎= 𝐷𝑏= 𝐷𝑐= {0, 1, 2, 3}, 𝐷𝑑= 𝐷𝑒= 𝐷𝑓= {0, 1, 2, 3, 4, 5, 6} • Constraints: – 𝑎< 2 or 𝑑> 5 – 𝑏⋅𝑒> 10 – 𝑒< 𝑓 – 𝑑= 2𝑐 – 𝑓2 −𝑏2 > 17 – 𝑎> 𝑐 1. Check the boxes for (𝑣, 𝑤) where 𝑣is not arc-consistent relative to 𝑤. 2 pt □(𝑏, 𝑐) □(𝑐, 𝑏) □(𝑏, 𝑓) □(𝑓, 𝑏) □(𝑐, 𝑑) □(𝑑, 𝑐) 2. Give an inconsistent total assignment to the variables. 1 pt 3. Give the two solutions. 3 pt 4. Now assume we add the constraint 𝑓= 𝑎+ 𝑒. (a) What distinguishes this constraint crucially from the other constraints? 1 pt (b) How does this difference affect constraint propagation? 1 pt"
},
{
"id": "ws2223-exam-08",
"exam": "ws2223-exam",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2223-exam-08-q.webp"
],
"a": [
"img/ai/ws2223-exam-08-a.webp"
],
"text": "6 pt Problem 5.1 (Propositional Logic) We use the propositional variables 𝑃and 𝑄. Consider the formula 𝐴given by (𝑃∨(𝑃⇒𝑄)) ⇒¬(𝑃∧𝑄) 1. Give the interpretation ℐ𝜑(𝐴) for every possible assignment 𝜑, e.g., via a truth table. 2 pt 2. Give some formula in CNF that is equivalent to ¬𝐴. 2 pt 3. Assume we have constructed a saturated tableau with root 𝐴𝐹that has a sin- gle open branch. What useful information about 𝐴can we read off that open branch? 2 pt"
},
{
"id": "ws2223-exam-09",
"exam": "ws2223-exam",
"num": "5.2",
"title": "Predicate Logic",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2223-exam-09-q.webp"
],
"a": [
"img/ai/ws2223-exam-09-a.webp"
],
"text": "8 pt Problem 5.2 (Predicate Logic) Consider the following signature of predicate logic: • unary function symbol 𝑓 • binary function symbol 𝑔 • binary predicate symbol 𝑝 1. Give a formula that uses all three symbols and is a theorem. 2 pt 2. Now consider the formulas 𝐴and 𝐵given by 𝐴= ∀𝑥.∀𝑦.𝑝(𝑓(𝑥), 𝑔(𝑥, 𝑦)) 𝐵= ∀𝑥.∀𝑦.𝑝(𝑥, 𝑦) Give a model ⟨𝐷, ℐ⟩in which 𝐴is true but 𝐵is false. 3 pt 3. Prove or refute the following statement: If the formula 𝐴has one free variable 3 pt 𝑥, and there is a model in which 𝐴is true under all assignments, then 𝐴is a theorem."
},
{
"id": "ws2223-exam-10",
"exam": "ws2223-exam",
"num": "5.3",
"title": "Proving in Tableau Calculus",
"pts": 6,
"topic": "fol",
"q": [
"img/ai/ws2223-exam-10-q.webp"
],
"a": [
"img/ai/ws2223-exam-10-a.webp"
],
"text": "6 pt Problem 5.3 (Proving in Tableau Calculus) We use the propositional variables 𝑃, 𝑄, and 𝑅and define formulas 𝐴, 𝐵, and 𝐶by 𝐴= 𝑄∧(𝑄⇒𝑅) 𝐵= 𝑃⇒𝐴 𝐶= 𝑃⇒𝑅 Prove the formula 𝐵⇒𝐶using the tableaux calculus. This page was intentionally left blank for extra space"
},
{
"id": "ws2223-exam-11",
"exam": "ws2223-exam",
"num": "6.1",
"title": "Description Logic",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2223-exam-11-q.webp"
],
"a": [
"img/ai/ws2223-exam-11-a.webp"
],
"text": "8 pt Problem 6.1 (Description Logic) Consider the following 𝒜ℒ𝒞-setting: • concepts: 𝚜𝚝𝚞𝚍𝚎𝚗𝚝, 𝚒𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛, 𝚌𝚘𝚞𝚛𝚜𝚎, 𝚙𝚎𝚛𝚜𝚘𝚗 • relations: 𝚝𝚊𝚔𝚎𝚜, 𝚐𝚒𝚟𝚎𝚜 We abbreviate every concept/relation by its first letter. 1. Give an 𝒜ℒ𝒞-ABox using individuals 𝐴𝑙𝑖𝑐𝑒, 𝐵𝑜𝑏, and 𝑀𝑎𝑡ℎsuch that 𝐴𝑙𝑖𝑐𝑒 is a student taking the 𝑀𝑎𝑡ℎ-course given by the instructor 𝐵𝑜𝑏. 2 pt You can abbreviate every individual by their first letter. 2. Give an 𝒜ℒ𝒞-TBox with two concept axioms expressing the following: 2 pt (a) Every person is an instructor or a student. (b) Courses are only given by instructors. 3. Consider the model ⟨𝐷, ℐ⟩given by: 2 pt • 𝐷= {𝑀𝐾, 𝐶𝑎𝑟𝑜𝑙, 𝐷𝑜𝑛𝑎𝑙𝑑, 𝐴𝐼1, 𝐴𝐼2} • ℐ(𝚜) = {𝐶𝑎𝑟𝑜𝑙, 𝐷𝑜𝑛𝑎𝑙𝑑} • ℐ(𝚒) = {𝑀𝐾} • ℐ(𝚌) = {𝐴𝐼1, 𝐴𝐼2} • ℐ(𝚙) = {𝑀𝐾, 𝐶𝑎𝑟𝑜𝑙, 𝐷𝑜𝑛𝑎𝑙𝑑} • ℐ(𝚝) = {(𝐶𝑎𝑟𝑜𝑙, 𝐴𝐼1), (𝐷𝑜𝑛𝑎𝑙𝑑, 𝐴𝐼2)} • ℐ(𝚐) = {(𝑀𝐾, 𝐴𝐼1), (𝑀𝐾, 𝐴𝐼2)} We define the concept 𝐺by 𝐺= (∃𝚝.𝚌) ⊔(∃𝚐.𝚌) Give the interpretation ℐ(𝐺). 𝑓𝑜(𝑥) 4. Give t"
},
{
"id": "ws2223-exam-12",
"exam": "ws2223-exam",
"num": "7.1",
"title": "STRIPS",
"pts": 10,
"topic": "planning",
"q": [
"img/ai/ws2223-exam-12-q.webp"
],
"a": [
"img/ai/ws2223-exam-12-a.webp"
],
"text": "10 pt Problem 7.1 (STRIPS) Consider a machine that processes objects 𝑂𝑏𝑗= {𝑂𝑏𝑗1, 𝑂𝑏𝑗2, 𝑂𝑏𝑗3}, which can be at location 𝐴, 𝐵, or 𝐶. Currently all objects are at location 𝐴and unchecked and assembled. Eventually all objects are needed in location 𝐴and checked and assembled. At location 𝐵, objects can be assembled or disassembled. At location 𝐶, disassem- bled objects can be checked. A transporter 𝑇is available (currently at location 𝐴) that can move one object at a time from one location to any other location. 𝑇 𝐴 𝐵 (dis)assembly 𝑂𝑏𝑗1 𝑂𝑏𝑗2 𝑂𝑏𝑗3 𝐶 check We formalize this problem as a STRIPS task where the facts are • 𝚊𝚝(𝑙, 𝑜) for 𝑙∈{𝐴, 𝐵, 𝐶} and 𝑜∈𝑂𝑏𝑗∪{𝑇} • 𝚒𝚜𝙲𝚑(𝑜) and 𝚒𝚜𝙰𝚜𝚜(𝑜) and 𝚒𝚜𝙳𝚒𝚜(𝑜) for 𝑜∈𝑂𝑏𝑗 and the actions are given by table below for any 𝑙, 𝑚∈{𝐴, 𝐵, 𝐶} and 𝑜∈𝑂𝑏𝑗 action precondition add list delete list 𝚖𝚘𝚟𝚎(𝑙, 𝑚, 𝑜) 𝚊𝚝(𝑙, 𝑜) 𝚊𝚝(𝑚, 𝑜) 𝚊𝚝(𝑙, 𝑜) 𝚊𝚜𝚜𝚎𝚖𝚋𝚕𝚎(𝑜) 𝚊𝚝(𝐵, 𝑜) 𝚒𝚜𝙰𝚜𝚜(𝑜) 𝚒𝚜𝙳𝚒𝚜(𝑜"
},
{
"id": "ws2223-retake-01",
"exam": "ws2223-retake",
"num": "1.1",
"title": "Prolog in Prolog",
"pts": 8,
"topic": "prolog",
"q": [
"img/ai/ws2223-retake-01-q.webp"
],
"a": [
"img/ai/ws2223-retake-01-a.webp"
],
"text": "Problem 1.1 (Prolog in Prolog) Consider the following Prolog program that represents Prolog in Prolog, i.e. Prolog terms, literals, and clauses are represented as Prolog terms: 1 isTerm(pterm(F,ARGS)) :- string(F), isTermList(ARGS). 2 isTerm(pvar(X)) :- string(X). 3 4 isTermList([]). 5 isTermList([H|T]) :- isTerm(H), isTermList(T). 6 7 isLiteral(plit(P,ARGS)) :- string(P), isTermList(ARGS). 8 9 isLiteralList([]). 10 isLiteralList([H|T]) :- isLiteral(H), isLiteralList(T). 11 12 isClause(pclause(H,B)) :- isLiteral(H), isLiteralList(B). Here string is a built-in predicate that succeeds if its argument is a string. 1. Write the Prolog clause isNat(succ(N)) :- isNat(N) as a Prolog term relative to the above 3 Points program (i.e., such that isClause succeeds for it). 2. Assume that the Prolog term 𝐶contains no free variables. How is the result of the query 2 Points isClause(𝐶) affected by exc"
},
{
"id": "ws2223-retake-02",
"exam": "ws2223-retake",
"num": "2.1",
"title": "Search Algorithms",
"pts": 10,
"topic": "search",
"q": [
"img/ai/ws2223-retake-02-q.webp"
],
"a": [
"img/ai/ws2223-retake-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) 1 6 Consider the following directed graph: 3 𝐵∶5 𝐶∶6 6 1 2 2 1 𝐷∶7 𝐸∶5 𝐹∶7 𝐺∶3 1 5 8 4 1 5 𝐻∶4 𝐼∶0 Every node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is the identifier of the node and ℎ(𝑛) is the heuristic for estimating the cost from 𝑛to a goal node. Every edge is labeled with its actual cost. 1. Assume that 𝐼is the goal node. Argue whether or not the heuristic is admissible. 2 Points Now assume you have already expanded the node 𝐴. List the next 4 nodes (i.e., excluding 𝐴) that will be expanded using the respective algorithm. If there is a tie, break it using alphabetical order. 2. depth-first search 1 Points 3. breadth-first search 1 Points 4. uniform-cost search 2 Points 5. greedy-search 2 Points 6. 𝐴∗-search 2 Points"
},
{
"id": "ws2223-retake-03",
"exam": "ws2223-retake",
"num": "2.2",
"title": "Search Problems",
"pts": 9,
"topic": "search",
"q": [
"img/ai/ws2223-retake-03-q.webp"
],
"a": [
"img/ai/ws2223-retake-03-a.webp"
],
"text": "Problem 2.2 (Search Problems) Consider the search problem ⟨𝑆, 𝐴, 𝑇, 𝐼, 𝐺⟩where □𝑆= ℤ× ℤ □𝐴= {𝑅, 𝑆, 𝑀} □𝑇is given by □𝑇(𝑅, (𝑥, 𝑦)) = {(𝑥, 0), (0, 𝑦)} □𝑇(𝑆, (𝑥, 𝑦)) = {(𝑦, 𝑥)} □𝑇(𝑀, (𝑥, 𝑦)) = {(𝑥+ 1, 𝑦)} □𝐼= {(0, 0)} □𝐺= {(3, 3)} 1. Check the box of the part of the definition that makes this problem fully observable. 1 Points 2. Give the possible states resulting from applying the action sequence 𝑀, 𝑅, 𝑀to the initial state. 2 Points 3. Which states are reachable from the initial state? 2 Points 4. Give a solution of minimal length to this problem. 2 Points 5. Assume we use ℎ((𝑥, 𝑦)) = 1∕(1 + 𝑥+ 𝑦) as a heuristic. Which actions will a greedy search 2 Points algorithm choose for the first two steps?"
},
{
"id": "ws2223-retake-04",
"exam": "ws2223-retake",
"num": "3.1",
"title": "Minimax",
"pts": 6,
"topic": "games",
"q": [
"img/ai/ws2223-retake-04-q.webp"
],
"a": [
"img/ai/ws2223-retake-04-a.webp"
],
"text": "Problem 3.1 (Minimax) Consider the following minimax game tree for the maximizing player’s turn. The values at the leafs are the static evaluation function values of those states; some of those values are currently missing. A B D C J E F H I K L M G 5 7 6 6 4 1 2 N O 6 4 1. Label the nodes H and C with their minimax values. 2 Points 2. If possible, label the node E with an evaluation function value that results in the player definitely 2 Points choosing move C (no matter how ties are broken). Otherwise, argue why that is impossible. 3. Now assume E is labeled with 5, and we use 𝛼𝛽-pruning. We expand child nodes in alphabetical 2 Points order. Which nodes would be pruned?"
},
{
"id": "ws2223-retake-05",
"exam": "ws2223-retake",
"num": "4.1",
"title": "Modeling",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2223-retake-05-q.webp"
],
"a": [
"img/ai/ws2223-retake-05-a.webp"
],
"text": "7 Points Problem 4.1 (Modeling) You want to schedule a tournament in which teams 𝐴, 𝐵, 𝐶, 𝐷play each other once. The six games must take place over the next 3 days. But team 𝐴must not play twice on the same day. Team 𝐵is only available for the next 2 days. And team 𝐶wants to play against 𝐷a day before playing against anybody else. Model this problem as a constraint satisfaction problem ⟨𝑉, 𝐷, 𝐶⟩. Explain how the solutions corre- spond to the possible match schedules."
},
{
"id": "ws2223-retake-06",
"exam": "ws2223-retake",
"num": "4.2",
"title": "Solving",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2223-retake-06-q.webp"
],
"a": [
"img/ai/ws2223-retake-06-a.webp"
],
"text": "Problem 4.2 (Solving) Consider the following binary CSP: • 𝑉= {𝑎, 𝑏, 𝑐, 𝑑, 𝑒} • 𝐷𝑎= 𝐷𝑏= 𝐷𝑐= {0, 1, 2, 3}, 𝐷𝑑= 𝐷𝑒= {0, 1, 2, 3, 4, 5, 6, 7} • Constraints: ∙𝑒2 −𝑑2 < 18 ∙𝑑= 2𝑐 ∙𝑒−𝑎> 5 ∙𝑎< 𝑏and 𝑏< 𝑐and 𝑑< 𝑒 1. Check the boxes for (𝑣, 𝑤) if 𝑣is arc-consistent relative to 𝑤. 2 Points □(𝑎, 𝑏) □(𝑏, 𝑎) □(𝑎, 𝑒) □(𝑒, 𝑎) □(𝑐, 𝑑) □(𝑑, 𝑐) 2. Give the three solutions. 3 Points 3. Now assume we replace the last constraint with 𝑏< min{𝑐, 𝑑} (where min is the minimum 2 Points operator). Transform the resulting problem into an equivalent binary one."
},
{
"id": "ws2223-retake-07",
"exam": "ws2223-retake",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2223-retake-07-q.webp"
],
"a": [
"img/ai/ws2223-retake-07-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) We use the propositional variables 𝑋, 𝑌, and 𝑍. Consider the formula 𝐴given by (𝑋∧(𝑌⇒𝑍)) ⇒¬(𝑋∧𝑌) 1. Give a satisfying assignment 𝜎and a falsifying assignment 𝜑for 𝐴. 3 Points 2. Which (if any) of the formulas 𝐴and ¬𝐴is a theorem? 1 Points 3. Give the shortest formula in CNF that is equivalent to 𝐴⇒𝐴. 2 Points"
},
{
"id": "ws2223-retake-08",
"exam": "ws2223-retake",
"num": "5.2",
"title": "Predicate Logic",
"pts": 6,
"topic": "fol",
"q": [
"img/ai/ws2223-retake-08-q.webp"
],
"a": [
"img/ai/ws2223-retake-08-a.webp"
],
"text": "Problem 5.2 (Predicate Logic) Consider the following signature of predicate logic: • binary function symbol 𝑓 • unary predicate symbol 𝑝 1. Give a model for that signature. 2 Points 2. Consider the formula 𝐴= 𝑝(𝑥) ∧𝑝(𝑦) and assume a model with universe ℕand ℐ(𝑝) = {0}. 2 Points Give an assignment 𝛼such that ℐ𝛼(𝐴) holds. 3. Prove or refute the following statement: A model that satisfies ∀𝑥.𝑝(𝑥) satisfies all formulas. 2 Points"
},
{
"id": "ws2223-retake-09",
"exam": "ws2223-retake",
"num": "5.3",
"title": "Proving in Tableau Calculus",
"pts": 7,
"topic": "fol",
"q": [
"img/ai/ws2223-retake-09-q.webp"
],
"a": [
"img/ai/ws2223-retake-09-a.webp"
],
"text": "7 Points Problem 5.3 (Proving in Tableau Calculus) We use the propositional variables 𝑃, 𝑄, and 𝑅and the following abbreviations 𝐴= 𝑄∧(𝑃⇒𝑄) 𝐵= 𝑃⇒𝐴 𝐶= 𝑃⇒𝑅 Using the tableau calculus, find a falsifying assignment for the formula 𝐶⇒𝐵."
},
{
"id": "ws2223-retake-10",
"exam": "ws2223-retake",
"num": "6.1",
"title": "Description Logic",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2223-retake-10-q.webp"
],
"a": [
"img/ai/ws2223-retake-10-a.webp"
],
"text": "Problem 6.1 (Description Logic) Consider the following 𝒜ℒ𝒞-setting: • concepts: 𝚙𝚒𝚣𝚣𝚊, 𝚒𝚌𝚎𝚌𝚛𝚎𝚊𝚖, 𝚏𝚘𝚘𝚍, 𝚝𝚘𝚙𝚙𝚒𝚗𝚐 • relations: 𝚌𝚊𝚗𝙷𝚊𝚟𝚎𝚃𝚘𝚙𝚙𝚒𝚗𝚐 • individuals: 𝚖𝚊𝚛𝚐𝚊𝚛𝚒𝚝𝚊, 𝚟𝚊𝚗𝚒𝚕𝚕𝚊, 𝚑𝚊𝚖, 𝚜𝚢𝚛𝚞𝚙 You may abbreviate every concept/relation/individual by its first letter. 1. Give the 𝒜ℒ𝒞-ABox with assertions that model common sense knowledge (e.g., we do not put 2 Points vanilla or syrup on pizza even though it is technically possible). 2. Give an 𝒜ℒ𝒞-TBox with two axioms expressing the following: 2 Points • All food is pizza or icecream. • Only pizza can have toppings. 3. Give an 𝒜ℒ𝒞-TBox in which the concept 𝚙𝚒𝚣𝚣𝚊is inconsistent. 2 Points 4. Give the result of translating the following formula to first-order logic: (∀𝑐.𝑖) ⊑(𝑝⊓𝑡) 2 Points This page was intentionally left blank for extra space"
},
{
"id": "ws2223-retake-11",
"exam": "ws2223-retake",
"num": "7.1",
"title": "STRIPS",
"pts": 10,
"topic": "planning",
"q": [
"img/ai/ws2223-retake-11-q.webp"
],
"a": [
"img/ai/ws2223-retake-11-a.webp"
],
"text": "Problem 7.1 (STRIPS) Consider a machine that processes objects 𝑂𝑏𝑗= {1, 2, 3}, which can be at location 𝐴, 𝐵, or 𝐶. Cur- rently all objects are at location 𝐴and unchecked and assembled. Eventually all objects are needed in location 𝐴and checked and assembled. At location 𝐵, objects can be assembled or disassembled. At location 𝐶, disassembled objects can be checked. A transport system is available that can move exactly two objects at a time from one location to any other location. 𝐴 𝐵 (dis)assembly 1 2 3 𝐶 check We formalize this problem as a STRIPS task where the facts are • position 𝑙∈{𝐴, 𝐵, 𝐶} of object 𝑜∈𝑂𝑏𝑗: 𝚊𝚝(𝑙, 𝑜) • state of object 𝑜∈𝑂𝑏𝑗: 𝚒𝚜𝙲𝚑(𝑜) (checked), 𝚒𝚜𝙰𝚜𝚜(𝑜) (assembled), and 𝚒𝚜𝙳𝚒𝚜(𝑜) (disassembled) and the actions are given by table below for any 𝑙, 𝑚∈{𝐴, 𝐵, 𝐶} and 𝑜, 𝑝∈𝑂𝑏𝑗 action precondition add list delete list 𝚊𝚝(𝑙, 𝑜), 𝚊𝚝(𝑙, 𝑝) 𝚊𝚝(𝑚, 𝑜), 𝚊𝚝(𝑚, 𝑝) 𝚊𝚝(𝑙, 𝑜), 𝚊𝚝(𝑙, 𝑝) 𝚖"
},
{
"id": "ws2223-retake-12",
"exam": "ws2223-retake",
"num": "7.2",
"title": "Planning Complexity",
"pts": 6,
"topic": "planning",
"q": [
"img/ai/ws2223-retake-12-q.webp"
],
"a": [
"img/ai/ws2223-retake-12-a.webp"
],
"text": "Problem 7.2 (Planning Complexity) 1. What is the difference between satisficing and optimal planning? 2 Points 2. Give the named complexity class (e.g., P, NP, etc.) of deciding the existence of a plan for a STRIPS 1 Points problem. 3. Now we consider only STRIPS problems in which all delete lists are empty. Show that the 3 Points number of facts is an upper bound for the length of an optimal plan."
},
{
"id": "ss22-exam-01",
"exam": "ss22-exam",
"num": "1.1",
"title": "Python",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss22-exam-01-q.webp"
],
"a": [
"img/ai/ss22-exam-01-a.webp"
],
"text": "7 pt Problem 1.1 (Python) Consider the Python program below. 1. Which mathematical function does the method foo compute? 2. Assume random variables 𝑋with domain {0, … , 𝑚−1} and 𝑌with domain {0, … , 𝑛−1}. Assume the following Python objects • 𝐶holds the conditional probability distribution 𝑃(𝑋| 𝑌), i.e., 𝐶[𝑖][𝑗] = 𝑃(𝑋= 𝑖| 𝑌= 𝑗). • 𝐷holds the probability distribution 𝑃(𝑌), i.e., 𝐷[𝑗] = 𝑃(𝑌= 𝑗). Complete the definition of 𝐸in the program below in such a way that it holds the probability distribution 𝑃(𝑋), i.e., 𝐸[𝑖] = 𝑃(𝑋= 𝑖). (Hint: This requires relatively little code.) def foo(a,b): l = len(a) m = len(a[0]) n = len(b[0]) res = [] for i in range(l): row = [] for j in range(n): s = 0 for k in range(m): s += a[i][k] * b[k][j] row.append(s) res.append(row) return res E ="
},
{
"id": "ss22-exam-02",
"exam": "ss22-exam",
"num": "1.2",
"title": "Calculations",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss22-exam-02-q.webp"
],
"a": [
"img/ai/ss22-exam-02-a.webp"
],
"text": "10 pt Problem 1.2 (Calculations) Assume three Boolean random variables 𝑋, 𝑌, 𝑍, whose joint distribution 𝑃(𝑋, 𝑌, 𝑍) is given by 𝑃(𝑋= 𝑥, 𝑌= 𝑦, 𝑍= 𝑧) 𝑥 𝑦 𝑧 𝑡𝑟𝑢𝑒 𝑡𝑟𝑢𝑒 𝑡𝑟𝑢𝑒 𝑎 𝑏 𝑡𝑟𝑢𝑒 𝑡𝑟𝑢𝑒 𝑓𝑎𝑙𝑠𝑒 𝑡𝑟𝑢𝑒 𝑓𝑎𝑙𝑠𝑒 𝑡𝑟𝑢𝑒 𝑐 𝑡𝑟𝑢𝑒 𝑓𝑎𝑙𝑠𝑒 𝑓𝑎𝑙𝑠𝑒 𝑑 𝑓𝑎𝑙𝑠𝑒 𝑡𝑟𝑢𝑒 𝑡𝑟𝑢𝑒 𝑒 𝑓𝑎𝑙𝑠𝑒 𝑡𝑟𝑢𝑒 𝑓𝑎𝑙𝑠𝑒 𝑓 𝑔 𝑓𝑎𝑙𝑠𝑒 𝑓𝑎𝑙𝑠𝑒 𝑡𝑟𝑢𝑒 𝑓𝑎𝑙𝑠𝑒 𝑓𝑎𝑙𝑠𝑒 𝑓𝑎𝑙𝑠𝑒 ℎ 1. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, give 𝑃(𝑋= 𝑡𝑟𝑢𝑒, 𝑌= 𝑓𝑎𝑙𝑠𝑒). 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, give 𝑃(𝑋= 𝑡𝑟𝑢𝑒| 𝑌= 𝑓𝑎𝑙𝑠𝑒). 3. Which of the following are true if 𝑌and 𝑍are conditionally independent given 𝑋? □𝑎+ 𝑏+ 𝑒+ 𝑓= 𝑎+ 𝑐+ 𝑒+ 𝑔 □𝑎= (𝑎+ 𝑏) ⋅(𝑎+ 𝑐)∕(𝑎+ 𝑏+ 𝑐+ 𝑑) (if the denominator is non-zero) □𝑒= (𝑓⋅𝑔)∕ℎ(if the denominator is non-zero) □𝑎= 𝑒 This page was intentionally left blank for extra space"
},
{
"id": "ss22-exam-03",
"exam": "ss22-exam",
"num": "2.1",
"title": "Bayes’ Rule",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss22-exam-03-q.webp"
],
"a": [
"img/ai/ss22-exam-03-a.webp"
],
"text": "8 pt Problem 2.1 (Bayes’ Rule) Assume you are trying to predict whether a particular topic comes up in an exam. You have collected the following data: • 30% of all topics come up in the exam. • 50% of all topics come up in the assignments. • If a topic comes up in an exam, it was covered by an assignment 60% of the time. • If a topic comes up in an exam, it also came up in a recent exam 80% of the time. You model this situation using 3 Boolean random variables 𝐸(comes up in exam), 𝐴(covered by assignments), and 𝑅(came up in a recent exam). 1. By filling in the gaps below, state for each number in the text above, which probability it describes. 1. 𝑃( ) = 0.3 2. 𝑃( ) = 0.5 3. 𝑃( | 𝐸= 𝑡𝑟𝑢𝑒) = 0.6 4. 𝑃( | 𝐸= 𝑡𝑟𝑢𝑒) = 0.8 2. When modeling this situation, is it reasonable to assume that 𝐴and 𝑅are stochastically independent? Why (not)? 3. The topic you are interested in was covered by an assignm"
},
{
"id": "ss22-exam-04",
"exam": "ss22-exam",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 14,
"topic": "bayesnet",
"q": [
"img/ai/ss22-exam-04-q.webp"
],
"a": [
"img/ai/ss22-exam-04-a.webp"
],
"text": "14 pt Problem 2.2 (Bayesian Networks) Consider the following situation: • Covid can cause a sickness and/or fever. • Fever itself is dangerous and can cause sickness. • Tests can detect Covid. But a false-positive Covid test may cause sickness via a kind of Placebo effect. • There are no other causal relationships. You want to model this situation using Boolean random variables 𝐶(Covid infec- tion), 𝐹(fever), 𝑆(sickness), and 𝑇(positive Covid test). 1. Give a good variable ordering for forming a Bayesian network for this situa- tion. 2. Give the resulting network. 3. You have a fever, feel sick, and have tested positive for Covid. Now you want to determine if you have Covid. What are the query, evidence, and hidden variables? 4. Assume your network is 𝐶→𝐹→𝑇←𝑆(which may or may not be a correct solution to the above question). Which probabilities are stored in the conditional probability t"
},
{
"id": "ss22-exam-05",
"exam": "ss22-exam",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 11,
"topic": "hmm",
"q": [
"img/ai/ss22-exam-05-q.webp"
],
"a": [
"img/ai/ss22-exam-05-a.webp"
],
"text": "Problem 3.1 (Hidden Markov Models) Consider the following situation: • You make daily observations about your business 𝐵. Each day business is either good (𝑏1) or bad (𝑏2). • You know this is caused by the general economic situation 𝐺, which you can- not easily observe, and which can be getting worse (𝑔1), be stable (𝑔2), or get- ting better (𝑔3). • You have previously obtained the following information: – when the economy gets worse, your business is good 36% of the time, – when the economy is stable, your business is good 84% of the time, – when the economy gets better, your business is good 90% of the time, – half the time, the economy is the same as on the previous day, – when the economy changes from one day to the next, each change is equally likely. You want to model this situation as a hidden Markov model with two families of random variables indexed by day number 𝑑. 2 pt 1. Give"
},
{
"id": "ss22-exam-06",
"exam": "ss22-exam",
"num": "3.2",
"title": "Utility and Decision Processes",
"pts": 10,
"topic": "mdp",
"q": [
"img/ai/ss22-exam-06-q.webp"
],
"a": [
"img/ai/ss22-exam-06-a.webp"
],
"text": "10 pt Problem 3.2 (Utility and Decision Processes) Consider an agent moving on an 8 × 8 grid as indicated in the picture below. The agent can move up, down, right, and left except where restricted by the edges of the grid. Every action results in moving one step in that direction with probability 75% and no move otherwise. The agent’s goal is to get to the location (7, 7). (7, 7) (0, 7) (0, 0) (7, 0) 1. Choose an appropriate reward function and model this situation as a Markov Decision Process. 2. Give an optimal policy 𝜋∗. 3. Now ignore the rewards, and assume we use a fixed utility 𝑖+ 𝑗for the field (𝑖, 𝑗). Compute the expected utility of moving up once in state (1, 1). 4. Now assume the agent is unable to tell whether an action resulted in a move or not. Explain informally how that would change the modeling."
},
{
"id": "ss22-exam-07",
"exam": "ss22-exam",
"num": "4.1",
"title": "Decision Trees and Lists",
"pts": 10,
"topic": "learning",
"q": [
"img/ai/ss22-exam-07-q.webp"
],
"a": [
"img/ai/ss22-exam-07-a.webp"
],
"text": "10 pt Problem 4.1 (Decision Trees and Lists) You observe the set of values below for 6 games of a sports team. You want to predict the result based on weather, location, and opponent. # Weather Location Opponent Result 1 Rainy Home Weak Win Sunny Away Weak Win 2 3 Sunny Home Strong Loss 4 Sunny Away Weak Win 5 Cloudy Away Strong Loss 6 Sunny Home Strong Loss 1. Draw the decision tree that arises if attributes are chosen according to the priority 𝐿𝑜𝑐𝑎𝑡𝑖𝑜𝑛, 𝑊𝑒𝑎𝑡ℎ𝑒𝑟, 𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡. 2. Give all minimal sets 𝐴of attributes such that 𝐴≻𝑅𝑒𝑠𝑢𝑙𝑡. 3. How can such a minimal set 𝐴be exploited to find a decision tree? 4. You want to build a decision list for the result using tests with literals of the form 𝑎𝑡𝑡𝑟𝑖𝑏𝑢𝑡𝑒= 𝑛𝑢𝑚𝑏𝑒𝑟. Give the shortest possible decision list. 5. Now stop using the above observations. Instead, assume some set of obser- vations for which a decision list exists, and assume that the de"
},
{
"id": "ss22-exam-08",
"exam": "ss22-exam",
"num": "4.2",
"title": "Statistical Learning",
"pts": 6,
"topic": "learning",
"q": [
"img/ai/ss22-exam-08-q.webp"
],
"a": [
"img/ai/ss22-exam-08-a.webp"
],
"text": "6 pt Problem 4.2 (Statistical Learning) You observe the values below for 20 games of a sports team. You want to predict the result based on weather and opponent. Number of Weather Opponent wins losses Rainy Weak 3 1 Cloudy Weak 0 1 Sunny Weak 4 2 Rainy Strong 0 2 Cloudy Strong 2 3 Sunny Strong 0 2 1. What is the hypothesis space for this situation, seen as an inductive learning problem? 2. Explain whether we can learn the function by building a decision tree. 3. To apply Bayesian learning, we model this situation as a Bayesian network 𝑊→𝑅←𝑂using random variables 𝑊(weather), 𝑂(opponent), and 𝑅 (game result). What are the resulting entries of the conditional probability table for the cases 1. 𝑃(𝑊= 𝑟𝑎𝑖𝑛𝑦) = 2. 𝑃(𝑅= 𝑤𝑖𝑛| 𝑂= 𝑤𝑒𝑎𝑘) ="
},
{
"id": "ss22-exam-09",
"exam": "ss22-exam",
"num": "4.3",
"title": "Support Vector Machines",
"pts": 6,
"topic": "learning",
"q": [
"img/ai/ss22-exam-09-q.webp"
],
"a": [
"img/ai/ss22-exam-09-a.webp"
],
"text": "6 pt Problem 4.3 (Support Vector Machines) Consider a set of points 𝐱= ⟨𝐱1, 𝐱2⟩in ℝ2 that are classified as either 𝑦= +1 or 𝑦= −1. 1. Give the hypothesis space for finding a linear separator. 2. Given a linear separator ℎ(𝐱), which formula computes the classification 𝑦of a vector 𝐱? 3. What is the point of transforming a dataset into a higher-dimensional space? 4. In this context, briefly discuss the usefulness of the transformation 𝐹(⟨𝐱1, 𝐱2⟩) = ⟨𝐱1, 𝐱2, 𝐱1 + 𝐱2⟩."
},
{
"id": "ss22-exam-10",
"exam": "ss22-exam",
"num": "5.1",
"title": "Information Retrieval",
"pts": 9,
"topic": "nlp",
"q": [
"img/ai/ss22-exam-10-q.webp"
],
"a": [
"img/ai/ss22-exam-10-a.webp"
],
"text": "9 pt Problem 5.1 (Information Retrieval) Consider the following three texts • 𝑑1: “The man is tall.” • 𝑑2: “The tall man sees the woman.” • 𝑑3: “The woman shouts.” Let 𝐷= {𝑑1, 𝑑2, 𝑑3}. Below we use alphabetical order for the vector components: is, man, sees, shouts, tall, the, woman Simplify all results as much as possible without introducing approximate values. 1. What is the idea of cosine similarity for comparing a query against the docu- ments in 𝐷? 2. Give the vector 𝑡𝑓(_, 𝑑2) 3. Give the vector 𝑖𝑑𝑓(_, 𝐷). 4. For 𝑑∈𝐷and a word 𝑡, give the definition of 𝑡𝑓𝑖𝑑𝑓(𝑡, 𝑑, 𝐷). 5. What is the benefit of using 𝑡𝑓𝑖𝑑𝑓instead of 𝑡𝑓for using cosine similarity? This page was intentionally left blank for extra space"
},
{
"id": "ss22-retake-01",
"exam": "ss22-retake",
"num": "1.1",
"title": "Python",
"pts": 7,
"topic": "prob",
"q": [
"img/ai/ss22-retake-01-q.webp"
],
"a": [
"img/ai/ss22-retake-01-a.webp"
],
"text": "7 pt Problem 1.1 (Python) Consider the Python program below. 1. Which operation does the function foo compute? 2. Assume random variables 𝑋with domain {0, … , 𝑚−1} and 𝑌with domain {0, … , 𝑛−1}. Assume the Python object 𝐶holds their joint probability distribution 𝑃(𝑋, 𝑌), i.e., 𝐶[𝑖][𝑗] = 𝑃(𝑋= 𝑖, 𝑌= 𝑗). Complete the definition of 𝐸in the program below in such a way that it holds the probability distribution 𝑃(𝑌| 𝑋= 0), i.e., 𝐸[𝑗] = 𝑃(𝑌= 𝑗| 𝑋= 0). # input: a list of numbers in the interval [0;1] def foo(a): l = len(a) s = 0 for i in range(l): s += a[i] res = [] for i in range(l): res.append(a[i]/s) return res E = Hint: This can be done with relatively little code."
},
{
"id": "ss22-retake-02",
"exam": "ss22-retake",
"num": "1.2",
"title": "Calculations",
"pts": 9,
"topic": "prob",
"q": [
"img/ai/ss22-retake-02-q.webp"
],
"a": [
"img/ai/ss22-retake-02-a.webp"
],
"text": "9 pt Problem 1.2 (Calculations) Assume random variables 𝑋, 𝑌both with domain {0, 1, 2}, whose joint distribution 𝑃(𝑋, 𝑌) is given by 𝑃(𝑋= 𝑥, 𝑌= 𝑦) 𝑥 𝑦 0 0 𝑎 0 1 𝑏 𝑐 0 2 1 0 𝑑 1 1 𝑒 1 2 𝑓 𝑔 2 0 2 1 ℎ 2 2 𝑖 1. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 0). 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 0 | 𝑌= 1). 3. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋≠0 | 𝑌≠1). 4. The table above is redundant. How can it be stored using less space? 5. Now assume 𝑋and 𝑌are stochastically independent. How can the informa- tion in the table be stored using the least space?"
},
{
"id": "ss22-retake-03",
"exam": "ss22-retake",
"num": "2.1",
"title": "Bayes’ Rule",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss22-retake-03-q.webp"
],
"a": [
"img/ai/ss22-retake-03-a.webp"
],
"text": "Problem 2.1 (Bayes’ Rule) Assume you are trying to predict whether a particular topic comes up in an exam. You have collected the following data: • 30% of all topics come up in the exam. • 40% of all topics come up in the tutorials. • If a topic comes up in an exam, it was covered by an assignment 60% of the time. • If a topic comes up in an exam, it came up in a tutorial 80% of the time. You model this situation using 3 Boolean random variables 𝑋(comes up in exam), 𝑆(covered by assignments), and 𝑇(came up in a tutorial). 2 pt 1. By filling in the gaps below, state for each number in the text above, which probability it describes. 1. 𝑃( ) = 0.3 2. 𝑃( ) = 0.4 3. 𝑃( | ) = 0.6 4. 𝑃( | ) = 0.8 2 pt 2. Assume the topic you are interested in did not come up in the exam. Argue if and how we can obtain the probability that it was covered by a tutorial. 4 pt 3. The topic you are interested in was"
},
{
"id": "ss22-retake-04",
"exam": "ss22-retake",
"num": "2.2",
"title": "Bayesian Networks",
"pts": 13,
"topic": "bayesnet",
"q": [
"img/ai/ss22-retake-04-q.webp"
],
"a": [
"img/ai/ss22-retake-04-a.webp"
],
"text": "13 pt Problem 2.2 (Bayesian Networks) Consider the following situation: • Covid and influenza can cause fever. • Fever causes stress. • Tests can detect Covid. But a false-positive Covid-test causes stress as well. • There are no other causal relationships. You want to model this situation using Boolean random variables 𝐶(Covid infec- tion), 𝐼(influenza infection), 𝐹(fever), 𝑆(stress), and 𝑇(positive Covid test). 1. Give a good variable ordering for forming a Bayesian network for this situa- tion. 2. Give the resulting network. 3. You have a fever and have tested positive for Covid. Now you want to de- termine if you have influenza. What are the query, evidence, and hidden variables? 4. Assume your network is 𝐼←𝐶→𝐹←𝑆→𝑇(which may or may not be a correct solution to the above question). Which probabilities are stored in the conditional probability table of node 𝐹? 5. Again using the networ"
},
{
"id": "ss22-retake-05",
"exam": "ss22-retake",
"num": "3.1",
"title": "Hidden Markov Models",
"pts": 13,
"topic": "hmm",
"q": [
"img/ai/ss22-retake-05-q.webp"
],
"a": [
"img/ai/ss22-retake-05-a.webp"
],
"text": "13 pt Problem 3.1 (Hidden Markov Models) Consider the following situation: • You make annual observations about the rainfall at a certain location. Each year the rainfall is high (𝑟1), medium (𝑟2), or low (𝑟3). • You know this is caused by an atmospheric condition, which is either strong (𝑐1) or weak (𝑐2). • You have previously obtained the following information: – when the condition is strong, the rainfall is high 20% and medium 30% of the time, – when the condition is weak, the rainfall is high 35% and medium 15% of the time, – when the condition is strong, it stays strong next year 70% of the time, – when the condition is weak, it becomes strong next year 40% of the time, You want to model this situation as a hidden Markov model with two families of random variables 𝑅𝑎(rainfall) and 𝐶𝑎(condition), each indexed by year number 𝑎. 1. Give the state and evidence variables and their domain"
},
{
"id": "ss22-retake-06",
"exam": "ss22-retake",
"num": "3.2",
"title": "Utility and Decision Processes",
"pts": 10,
"topic": "mdp",
"q": [
"img/ai/ss22-retake-06-q.webp"
],
"a": [
"img/ai/ss22-retake-06-a.webp"
],
"text": "10 pt Problem 3.2 (Utility and Decision Processes) Consider an agent moving along a circular arrangement of 8 locations as indicated below. 0 1 2 3 → → → ↑ ↓ 7 6 5 4 ← ← ← The agent’s movement is as follows: • It can move forward (in arrow direction) or backward (against arrow direc- tion), and in each case it can move carefully or quickly. • The careful moves result in moving 1 step in that direction with probability 60% and no move otherwise. • The quick actions result in moving 1 step in that direction with probability 90% and moving 1 step in the opposite direction otherwise. The agent’s goal is to move to location 0. 1. Choose an appropriate reward function and model this situation as a Markov Decision Process. 2. State the Bellman equation relative to your model. 3. Give an optimal policy 𝜋∗. Hint: This requires deciding whether careful or quick actions lead to the goal faster. 4. "
},
{
"id": "ss22-retake-07",
"exam": "ss22-retake",
"num": "4.1",
"title": "Decision Trees and Lists",
"pts": 10,
"topic": "learning",
"q": [
"img/ai/ss22-retake-07-q.webp"
],
"a": [
"img/ai/ss22-retake-07-a.webp"
],
"text": "10 pt Problem 4.1 (Decision Trees and Lists) Consider an unknown 3-letter word 𝑊= 𝐿1, 𝐿2, 𝐿3 ∈{𝐵𝐴𝑇, 𝐵𝐸𝑇, 𝐶𝐴𝑇, 𝐶𝐴𝑅}. Each letter 𝐿𝑖is currently covered (i.e., it cannot be seen) and can be uncovered individually. 1. Draw the decision tree for 𝑊that arises from uncovering the letters in the order 𝐿1, 𝐿2, 𝐿3. (Do not uncover additional letters if the word can already be identified.) 2. Which choice would the information gain algorithm make first in this case? Justify your answer. 3. Give a decision list in 1-DL for 𝑊using only literals of the form 𝐿𝑖= 𝑋for characters 𝑋. 4. Give all minimal sets 𝐴⊆{𝐿1, 𝐿2, 𝐿3} of letters such that 𝐴≻𝑊. 5. How would we have to change the set of possible words so that the determi- nation {𝐿1, 𝐿2} ≻𝑊holds?"
},
{
"id": "ss22-retake-08",
"exam": "ss22-retake",
"num": "4.2",
"title": "Neural Networks",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss22-retake-08-q.webp"
],
"a": [
"img/ai/ss22-retake-08-a.webp"
],
"text": "8 pt Problem 4.2 (Neural Networks) Consider the neural network without bias given below where • units 1, 2 are inputs, • unit 7 is output, • weights are given by the labels on the edges, and • units 3, 4, 5, 6, 7 are perceptron units with activation function 𝑇(𝑥) = 1 for 𝑥> 0.5 and 𝑇(𝑥) = 0 otherwise. 𝑤13 𝑤35 5 3 1 𝑤57 𝑤14 𝑤36 7 𝑤45 𝑤23 𝑤67 6 2 4 𝑤24 𝑤46 1. There are hidden layers. 2. Assume 𝑤𝑖𝑗= 0.2 for all weights and 𝑎1 = 𝑎2 = 1. Then the resulting output 𝑎7 is ? 3. Assume we remove the edge from 5 to 7. Give two reasons why that would be a bad network to use. 4. Give the formula for the activation 𝑎6 of unit 6 in terms of the inputs 𝑎1 and 𝑎2. 5. Assume the inputs 𝑎1, 𝑎2 are in {0, 1}. Choose weights such that the output 𝑎7 is always 1 (no matter what the inputs are), or argue why that is impossible?"
},
{
"id": "ss22-retake-09",
"exam": "ss22-retake",
"num": "5.1",
"title": "Language Models",
"pts": 7,
"topic": "nlp",
"q": [
"img/ai/ss22-retake-09-q.webp"
],
"a": [
"img/ai/ss22-retake-09-a.webp"
],
"text": "Problem 5.1 (Language Models) 1 pt 1. How many different trigrams does a language with 𝑛words have? 2 pt 2. What is a statistical language model? 2 pt 3. Name two applications of statistical language models. 2 pt 4. Why is it work-intensive in practice to build a good statistical language model for a natural language?"
},
{
"id": "ws2122-exam-01",
"exam": "ws2122-exam",
"num": "1.1",
"title": "Prolog",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2122-exam-01-q.webp"
],
"a": [
"img/ai/ws2122-exam-01-a.webp"
],
"text": "isNat(succ(N)) := isNat(N). Problem 1.1 (Prolog) 10 pt Consider the following Prolog code: isTree(tree(N,Ts)) := isNat(N), isTrees(Ts). isNat(zero). isTrees([H|T]) := isTree(H), isTrees(T). isTrees([]). evaluateNat(succ(N),X) := evaluateNat(N,Y), X is Y+1. evaluateNat(zero,0). ) := % If T is a tree, treeSum(T,S) holds if % S is the sum of the labels of the nodes (evaluated into Prolog integers) . treeSum( treeListSum([],S) := treeListSum([H|T],S) := 1. What do the following queries return: 3 pt (a) isTree(tree(succ(zero),[tree(zero,[]), tree(succ(zero),[])])) (b) isTree(X) If a query returns multiple results, only give the rst two. 2. Complete the implementation of the predicate treeSum. 5 pt isTree(tree(N,Ts)) := write(N), isNat(N), isTrees(Ts). Hint: Use treeListSum as an auxiliary predicate. 3. Assume we change the isTree predicate to 2 pt Why and how does Prolog's search behavior mat"
},
{
"id": "ws2122-exam-02",
"exam": "ws2122-exam",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2122-exam-02-q.webp"
],
"a": [
"img/ai/ws2122-exam-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) 8 pt Consider the following tree with root 0: 0 1 2 3 4 5 6 7 8 Every edge from parent node i to child node j has path cost i. As a heuristic for estimating the distance from node n to a goal node, we use h(n) = 8−n. Assume you have already expanded the root node. List the next 4 nodes that will be expanded using 1. depth- rst search 1 pt 2. breadth- rst search 1 pt 3. uniform-cost search 2 pt 4. greedy search 2 pt 5. A∗-search 2 pt If there is a tie, rst expand the node with the smaller number."
},
{
"id": "ws2122-exam-03",
"exam": "ws2122-exam",
"num": "2.2",
"title": "Search Problems",
"pts": 7,
"topic": "search",
"q": [
"img/ai/ws2122-exam-03-q.webp"
],
"a": [
"img/ai/ws2122-exam-03-a.webp"
],
"text": "Problem 2.2 (Search Problems) 7 pt Consider the search problem (S, A, T, I, G) where  S = Z  A = {−6, −4, 0, 5}  T(a, s) = {a + s}  I = {0}  G = {7} 1. Give the state resulting from applying the action sequence −6, −4, 5 to the initial state. 1 pt 2. Give a solution to the problem. 3 pt 3. Is DFS a good choice for this problem and why (not)? 2 pt 4. If we change the set A to {−6, −4, 0, 2}, the problem changes substantially. In what way? 1 pt"
},
{
"id": "ws2122-exam-04",
"exam": "ws2122-exam",
"num": "3.1",
"title": "Minimax",
"pts": 6,
"topic": "games",
"q": [
"img/ai/ws2122-exam-04-q.webp"
],
"a": [
"img/ai/ws2122-exam-04-a.webp"
],
"text": "Problem 3.1 (Minimax) 6 pt Consider the following minimax game tree (without alpha-beta pruning) for the maxi- mizing player's turn. The values at the leafs are the static evaluation function values of those states; some of those values are currently missing. A B C D E F G H I J K L M 6 5 7 4 1 2 N O 3 5 1. Label the nodes H and C with their minimax values. 2 pt 2. Label the node E with an evaluation function value that results in the player choosing move B. 2 pt 3. Now assume E is labeled 1. Label the node K with an evaluation function value that results in α-β-search pruning (i.e., not visiting) L and M. Assume children of a node are visited in alphabetical order. 2 pt"
},
{
"id": "ws2122-exam-05",
"exam": "ws2122-exam",
"num": "4.1",
"title": "Modeling",
"pts": 6,
"topic": "csp",
"q": [
"img/ai/ws2122-exam-05-q.webp"
],
"a": [
"img/ai/ws2122-exam-05-a.webp"
],
"text": "Problem 4.1 (Modeling) 6 pt You are designing an exam consisting of 4 questions, and you need to assign a positive integer point value to each question. The total points of the exam should be 20. Questions 1 and 2 are hard and should contribute at most 10 points together. Questions 2 and 3 cover essential topics and should contribute at least 12 points together. Question 4 is long and should contribute more points than any of the others. Model this problem as a (not necessarily binary) constraint satisfaction problem (V, D, C). Brie y explain the meaning of the variables. Note: Make sure you give a formally exact de nition, i.e., explicitly de ne the sets V and all sets Dv. You can describe each constraint as a set of tuples or as a formula."
},
{
"id": "ws2122-exam-06",
"exam": "ws2122-exam",
"num": "4.2",
"title": "Solving",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2122-exam-06-q.webp"
],
"a": [
"img/ai/ws2122-exam-06-a.webp"
],
"text": "Problem 4.2 (Solving) 7 pt Consider the following binary CSP:  V = {a, b, c, d}  Da = bool, Db = Dc = {0, 1, 2, 3}, Dd = {0, 1, 2, 3, 4, 5, 6}  Constraints: \u0015 if a, then b ≤2 \u0015 if c < 2, then a \u0015 b + c < 4 \u0015 b > d \u0015 d = 2c 1. Give all pairs (v, w) of variables such that v is not arc-consistent relative to w. 3 pt 2. Give a solution. 1 pt 3. Give an inconsistent total assignment to the variables. 1 pt 4. Assume we assign a to be true, and apply forward-checking. Give the resulting domains Db and Dc. 2 pt"
},
{
"id": "ws2122-exam-07",
"exam": "ws2122-exam",
"num": "5.1",
"title": "Propositional Logic",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2122-exam-07-q.webp"
],
"a": [
"img/ai/ws2122-exam-07-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) 6 pt We use the propositional variables P, Q, R. Consider the formula A given by (P ∨Q) ⇒¬(Q ∧(R ⇒Q)) 1. Using the assignment ϕ(P) = T, ϕ(Q) = F, and ϕ(R) = T, give the value Iϕ(A). 2 pt 2. Argue whether A is valid (i.e., give a proof or a counter-example). 4 pt"
},
{
"id": "ws2122-exam-08",
"exam": "ws2122-exam",
"num": "5.2",
"title": "Definitions",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2122-exam-08-q.webp"
],
"a": [
"img/ai/ws2122-exam-08-a.webp"
],
"text": "Problem 5.2 (De nitions) 8 pt Consider the following signature of rst-order logic:  unary function symbol f  unary predicate symbol P Give counter-examples for the following statements: 1. If a formula A is not a theorem, then ¬A is a theorem. 2 pt 2. Every model that satis es ∀x.P(f(x)) also satis es ∀x.P(x). 3 pt 3. In the model given by universe N, I(P) = {n ∈N|n > 5}, and I(f)(n) = n + 1, we \u0010\u0000 \u0011 \u0001 P(f(x)) ∧¬P(y) ⇒P(f(y)) have Iϕ = T for all assignments ϕ. 3 pt"
},
{
"id": "ws2122-exam-09",
"exam": "ws2122-exam",
"num": "5.3",
"title": "Proving in Natural Deduction",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2122-exam-09-q.webp"
],
"a": [
"img/ai/ws2122-exam-09-a.webp"
],
"text": "Problem 5.3 (Proving in Natural Deduction) 8 pt Complete the following sequent-style natural deduction proof by lling in all boxes: Γ ⊢∀x.P(x) ⇒¬Q(x)Ax Γ ⊢∃y.P(y)Ax ∀E ∃E Γ ⊢∀z.Q(z)Ax Γ ⊢ Γ ⊢ ⇒E ∀E Γ ⊢ Γ ⊢ falseI Γ ⊢ ¬I ⇒I ⇒I \u0000 \u0001 ⊢(∀x.P(x) ⇒¬Q(x)) ⇒ (∃y.P(y)) ⇒¬∀z.Q(z) where we abbreviate Γ = There is a copy of the proof on the next page. You can use it if you mess up and want to start over. This is the same proof as on the previous page. You can use it if you mess up and want to start over. Γ ⊢∀x.P(x) ⇒¬Q(x)Ax Γ ⊢∃y.P(y)Ax ∀E ∃E Γ ⊢∀z.Q(z)Ax Γ ⊢ Γ ⊢ ⇒E ∀E Γ ⊢ Γ ⊢ falseI Γ ⊢ ¬I ⇒I ⇒I \u0000 \u0001 ⊢(∀x.P(x) ⇒¬Q(x)) ⇒ (∃y.P(y)) ⇒¬∀z.Q(z) where we abbreviate Γ ="
},
{
"id": "ws2122-exam-10",
"exam": "ws2122-exam",
"num": "6.1",
"title": "Specifying Properties in ALC",
"pts": 9,
"topic": "kr",
"q": [
"img/ai/ws2122-exam-10-q.webp"
],
"a": [
"img/ai/ws2122-exam-10-a.webp"
],
"text": "Problem 6.1 (Specifying Properties in ALC) 9 pt Consider the following ALC setting:  concepts: human, child, grownup, animal  relations: isChildOf, owns We abbreviate every concept/relation by its rst letter. 1. Give an ALC ABox that is not consistent with the axiom h ⊓∃o.a = ⊥. 2 pt 2. Give an ALC TBox that formalizes the following properties 3 pt  Children and grownups are humans, and humans are children or grownups. No one is both a child and a grownup.  Humans cannot be owned. 3. Give an ALC formalization for the concept of children who have a parent who owns an animal. 2 pt 4. Give the translation to rst-order logic of the ALC statement (∀i.h) ⊑(∃i.g). 2 pt This page was intentionally left blank for extra space"
},
{
"id": "ws2122-exam-11",
"exam": "ws2122-exam",
"num": "7.1",
"title": "STRIPS",
"pts": 12,
"topic": "planning",
"q": [
"img/ai/ws2122-exam-11-q.webp"
],
"a": [
"img/ai/ws2122-exam-11-a.webp"
],
"text": "Problem 7.1 (STRIPS) 12 pt Consider a set of objects Obj = {1, 2, 3, 4, 5, 6} that can be at location A or B. Currently all objects are at location A and unpainted. Eventually all objects are needed in location A and painted. At location B, a painting station is available that can paint up to 3 objects at a time. A robot is available (currently at location A) that can move up to 2 objects at a time from one location to another. Robot Painter O O A B O 1 2 3 4 5 6 O O We formalize this problem as a STRIPS task (P, A, I, G) where the set P of facts contains  at(l, o) for l ∈{A, B} and o ∈Obj ∪{Robot}  painted(o) for o ∈Obj and the set A of actions contains  move(l, m, O) for l, m ∈{A, B}, O ⊆Obj, |O| ≤2 given by \u0015 precondition: at(l, o) for all o ∈O ∪{Robot} \u0015 add list: at(m, o) for all o ∈O ∪{Robot} \u0015 delete list: same as precondition  paint(O) for O ⊆Obj, |O| ≤3 given by \u0015 preconditi"
},
{
"id": "ws2122-exam-12",
"exam": "ws2122-exam",
"num": "7.2",
"title": "Partial Order Planning",
"pts": 8,
"topic": "planning",
"q": [
"img/ai/ws2122-exam-12-q.webp"
],
"a": [
"img/ai/ws2122-exam-12-a.webp"
],
"text": "Problem 7.2 (Partial Order Planning) 8 pt Consider the planning task (P, A, I, G) where  facts P = {p, q, r, s}  actions A = {X, Y, Z} where the preconditions (above the box) and e\u001bects (below the box) of the actions are given by p q p X Y Z ¬p, r ¬p, s q  initial state I = {p}  goal G = {r, s} Our goal is to build a partially ordered plan. Recall that the steps consist of the actions plus the start and nish step; and that the e\u001bect of an action consists of the added facts and the negations of the deleted facts. 1. Give the start step and nish step. 2 pt 2. Give all causal links between the steps. 2 pt 3. Give an example of a step that clobbers a link. 2 pt 4. Give the temporal ordering that yields a partially ordered plan that solves the task. 2 pt When reusing this question, note that (while not relevant in this case) in general the same action can occur multiple times as di\u001berent "
},
{
"id": "ws2122-retake-01",
"exam": "ws2122-retake",
"num": "1.1",
"title": "Prolog",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2122-retake-01-q.webp"
],
"a": [
"img/ai/ws2122-retake-01-a.webp"
],
"text": "Problem 1.1 (Prolog) 10 pt Consider the following Prolog code for propositional logic, where we represent the propositional variables as pv(N) for natural numbers N. isNat(zero). isNat(succ(N)) :- isNat(N). isForm(conj(F,G)) :- isForm(F), isForm(G). isForm(neg(F)) :- isForm(F). isForm(pv(N)) :- isNat(N). 1. What do the following queries return: 3 pt (a) isForm(conj(pv(zero),pv(zero)) (b) isForm(X) If a query returns multiple results, only give the rst two. 2. Write a Prolog program uses such that uses(F,N) holds if the proposi- tional variable with number N occurs in the formula F. 5 pt 3. Assume we change the isForm predicate to 2 pt isForm(conj(F,G)) :- isForm(G), isForm(F). Explain if and how this a\u001bects which results are returned by the query isForm(conj(pv(M),pv(N))). This page was intentionally left blank for extra space"
},
{
"id": "ws2122-retake-02",
"exam": "ws2122-retake",
"num": "2.1",
"title": "Search Algorithms",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2122-retake-02-q.webp"
],
"a": [
"img/ai/ws2122-retake-02-a.webp"
],
"text": "Problem 2.1 (Search Algorithms) 8 pt Consider the following tree with root 0: 0 1 2 1 2 1 3 1 5 3 4 5 6 1 1 7 8 Every edge is labeled with its cost. As a heuristic for estimating the distance from node n to a goal node, we use h(n) = 8 −n. Assume you have already expanded the root node. List the next 4 nodes that will be expanded using 1. depth- rst search 1 pt 2. breadth- rst search 1 pt 3. uniform-cost search 2 pt 4. greedy search 2 pt 5. A∗-search 2 pt If there is a tie, rst expand the node with the smaller number."
},
{
"id": "ws2122-retake-03",
"exam": "ws2122-retake",
"num": "2.2",
"title": "Search Problems",
"pts": 7,
"topic": "search",
"q": [
"img/ai/ws2122-retake-03-q.webp"
],
"a": [
"img/ai/ws2122-retake-03-a.webp"
],
"text": "Problem 2.2 (Search Problems) 7 pt Consider the search problem (S, A, T, I, G) where  S = Z  A = {−2, −1, 0, 1, 2}  T(a, s) = {a · s}  I = {1}  G = {8} 1. Give the state resulting from applying the action sequence −1, 2, −2 to the initial state. 1 pt 2. Give a solution to the problem. 3 pt 3. Assume we try actions in the order −2, −1, 0, 1, 2. Will DFS nd a solu- tion? Why (not)? 2 pt 4. Give all states that are reachable from the initial state. 1 pt"
},
{
"id": "ws2122-retake-04",
"exam": "ws2122-retake",
"num": "3.1",
"title": "Minimax",
"pts": 6,
"topic": "games",
"q": [
"img/ai/ws2122-retake-04-q.webp"
],
"a": [
"img/ai/ws2122-retake-04-a.webp"
],
"text": "Problem 3.1 (Minimax) 6 pt Consider the following minimax game tree (without alpha-beta pruning) for the minimizing player's turn. The values at the leafs are the static evaluation function values of those states; some of those values are currently missing. A B C D E F G H I J K L M 6 5 7 4 1 2 N O 3 5 1. Label the nodes H and C with their minimax values. 2 pt 2. Label the nodes E and K with evaluation function values that result in the player choosing move B. 2 pt 3. Now assume E is labeled 1 and K is labeled 8. Which out of K, L, M are α-β-search pruned (i.e., not visited)? Assume children of a node are visited in alphabetical order. 2 pt"
},
{
"id": "ws2122-retake-05",
"exam": "ws2122-retake",
"num": "4.1",
"title": "Pieces on a 3D Board",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2122-retake-05-q.webp"
],
"a": [
"img/ai/ws2122-retake-05-a.webp"
],
"text": "Problem 4.1 (Pieces on a 3D Board) 7 pt Consider a cubic board of size 3×3×3 (i.e., there are 27 spots to place a piece). We want to place 2 pieces in such a way that no pieces touch via a face in any direction (up/down, left/right, forward/backward). Touches via an edge or a corner are allowed. 1. Model the problem as a constraint satisfaction problem (V, D, C). 6 pt 2. Explain your model brie y by saying how piece placements correspond to the assignments for the problem. 1 pt Make sure you give a formally exact de nition, i.e., explicitly de ne the sets V and all sets Dv. You can describe each constraint as a set of tuples or as a formula."
},
{
"id": "ws2122-retake-06",
"exam": "ws2122-retake",
"num": "4.2",
"title": "Solving",
"pts": 8,
"topic": "csp",
"q": [
"img/ai/ws2122-retake-06-q.webp"
],
"a": [
"img/ai/ws2122-retake-06-a.webp"
],
"text": "Problem 4.2 (Solving) 8 pt Consider the following binary CSP:  V = {a, b, c}  Da = {0, 1, 2}, Db = {0, 1, 2, 3}, Dc = {0, 1, 2, 3, 4}  Constraints: \u0015 if a > b, then b = 2 \u0015 if a < c, then c̸ = 2 \u0015 b + c < 4 and b < c 1. Give all pairs (v, w) of variables such that v is not arc-consistent relative to w. 3 pt 2. Give all solutions. 3 pt 3. Assume we assign a to be 1, and apply forward-checking. Give the result- ing domains Db and Dc. 2 pt"
},
{
"id": "ws2122-retake-07",
"exam": "ws2122-retake",
"num": "5.1",
"title": "Propositional Logic",
"pts": 5,
"topic": "prop",
"q": [
"img/ai/ws2122-retake-07-q.webp"
],
"a": [
"img/ai/ws2122-retake-07-a.webp"
],
"text": "Problem 5.1 (Propositional Logic) 5 pt We use the propositional variables P, Q, R. Consider the formula A given by (P ∨Q) ⇒((R ∨P) ∧(R ⇒Q)) 1. Using the assignment φ(P) = F, φ(Q) = T, and φ(R) = T, give the value Iφ(A). 2 pt 2. Argue whether A is valid (i.e., give a proof or a counter-example). 3 pt"
},
{
"id": "ws2122-retake-08",
"exam": "ws2122-retake",
"num": "5.2",
"title": "Definitions",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2122-retake-08-q.webp"
],
"a": [
"img/ai/ws2122-retake-08-a.webp"
],
"text": "Problem 5.2 (De nitions) 8 pt Consider the following signature of rst-order logic:  binary function symbol f  unary predicate symbol P Give counter-examples for the following statements: 1. For every satis able formula A, the formula ¬A is unsatis able. 2 pt 2. Every model that satis es ∀x.P(f(x, x)) also satis es ∀x.∀y.P(f(x, y)). 3 pt 3. Consider the model with universe Z, I(P) = {n ∈Z|n > 5}, and I(f)(m, n) = m −n. Then for every assignment φ, we have 3 pt \u0000 \u0001 P(f(x, y)) ⇒P(f(y, x)) Iφ = T. This page was intentionally left blank for extra space"
},
{
"id": "ws2122-retake-09",
"exam": "ws2122-retake",
"num": "5.3",
"title": "Proving",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2122-retake-09-q.webp"
],
"a": [
"img/ai/ws2122-retake-09-a.webp"
],
"text": "Problem 5.3 (Proving) 8 pt Prove the following formula using tableaux calculus: \u0000 \u0001 (∀x.P(x) ⇒¬Q(x)) ⇒ (∃y.P(y)) ⇒¬∀z.Q(z)"
},
{
"id": "ws2122-retake-10",
"exam": "ws2122-retake",
"num": "6.1",
"title": "Specifying Properties in ALC",
"pts": 9,
"topic": "kr",
"q": [
"img/ai/ws2122-retake-10-q.webp"
],
"a": [
"img/ai/ws2122-retake-10-a.webp"
],
"text": "Problem 6.1 (Specifying Properties in ALC) 9 pt Consider the following ALC setting:  concepts: human, child, grownup, animal  relations: isChildOf, owns We abbreviate every concept/relation by its rst letter. 1. Give an ALC ABox that is not consistent with the axiom h ⊓∃o.a = ⊥. 2 pt 2. Give an ALC TBox that formalizes the following properties 3 pt  Children and grownups are humans, and humans are children or grownups. No one is both a child and a grownup.  Humans cannot be owned. 3. Give an ALC formalization for the concept of children who have a parent who owns an animal. 2 pt 4. Give the translation to rst-order logic of the ALC statement (∀i.h) ⊑ (∃i.g). 2 pt"
},
{
"id": "ws2122-retake-11",
"exam": "ws2122-retake",
"num": "7.1",
"title": "STRIPS",
"pts": 12,
"topic": "planning",
"q": [
"img/ai/ws2122-retake-11-q.webp"
],
"a": [
"img/ai/ws2122-retake-11-a.webp"
],
"text": "Problem 7.1 (STRIPS) 12 pt Consider a STRIPS task T = ⟨P, A, I, G⟩. Recall that the actions a ∈A are triples (prea, adda, dela). 1. Explain the meaning of prea, adda, and dela. 4 pt 2. What happens if G ⊆I? 2 pt 3. What is the de nition and motivation of the delete relaxation? 3 pt 4. We can de ne a deterministic search problem ⟨S′, A′, T ′, I′, G′⟩where 3 pt  S′ is the power set of P  I′ = I  the solutions are exactly the plans for T . Give (a) the set A′(s) of actions applicable in state s: (b) the state T ′(a, s) resulting from applying action a in state s: (c) the set G′ of goal states: This page was intentionally left blank for extra space"
},
{
"id": "ws2122-retake-12",
"exam": "ws2122-retake",
"num": "7.2",
"title": "Partial Order Planning",
"pts": 8,
"topic": "planning",
"q": [
"img/ai/ws2122-retake-12-q.webp"
],
"a": [
"img/ai/ws2122-retake-12-a.webp"
],
"text": "Problem 7.2 (Partial Order Planning) 8 pt Consider the planning task (P, A, I, G) where  facts P = {a, b, c, d}  actions A = {U, V, W} where the preconditions (above the box) and e\u001bects (below the box) of the actions are given by a b a U V W ¬a, c ¬a, d b  initial state I = {a}  goal G = {c, d} Our goal is to build a partially ordered plan. Recall that each step is an action or the start step or the nish step. 1. Give the start step and nish step. 2 pt 2. Give all causal links between the steps. 2 pt 3. Give an example of a step that clobbers a link. 2 pt 4. Give the temporal ordering that yields a partially ordered plan that solves the task. 2 pt This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ss21-exam-01",
"exam": "ss21-exam",
"num": "1.1",
"title": "Bayesian Rules",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss21-exam-01-q.webp"
],
"a": [
"img/ai/ss21-exam-01-a.webp"
],
"text": "Problem 1.1 (Bayesian Rules) 10 pt 5 pt 1. Assume that, in some area, the prevalence of SARS-CoV-2 infections is 1/10, 000. Moreover, assume that such an infection causes a cough half the time, and that in general on any given day 1 person out of 1, 000 is coughing. Apply Bayes' rule to determine the probability that someone who coughs is infected. 5 pt 2. Assume three random variables A, B, C such that A and B are conditionally inde- pendent given C. You know  the probability distribution of C,  the conditional probability distribution of A given C,  the conditional probability distribution of B given C. In terms of the above, give the formula for the probability distribution of C given the event A = a, B = b. This page was intentionally left blank for extra space"
},
{
"id": "ss21-exam-02",
"exam": "ss21-exam",
"num": "1.2",
"title": "Bayesian Networks",
"pts": 15,
"topic": "bayesnet",
"q": [
"img/ai/ss21-exam-02-q.webp"
],
"a": [
"img/ai/ss21-exam-02-a.webp"
],
"text": "Problem 1.2 (Bayesian Networks) 15 pt Consider the following situation:  You have a rock in your yard, which can feel wet or not.  Rain may cause humidity in the air.  Any one of rain, humidity, and whether the lawn was sprinkled may cause the rock to be wet.  There are no other causal relationships. You want to model this situation using Boolean random variables W (wet rock), R (rain), H (humidity), and S (sprinkling). 2 pt 1. You do not know if it rained today and want to determine that by touching the rock. Which variables are the evidence, query, and hidden variables? 3 pt 2. Give a good variable ordering for forming a Bayesian network for this situation. 3 pt 3. Give the resulting network. 2 pt 4. Which of the variables are deterministic? 2 pt 5. Now assume your network is W →R →H →S (which may or may not be a correct solution to 3. above). How many entries do the conditional pr"
},
{
"id": "ss21-exam-03",
"exam": "ss21-exam",
"num": "2.1",
"title": "Hidden Markov Models",
"pts": 15,
"topic": "hmm",
"q": [
"img/ai/ss21-exam-03-q.webp"
],
"a": [
"img/ai/ss21-exam-03-a.webp"
],
"text": "Problem 2.1 (Hidden Markov Models) 15 pt Consider the following situation:  You make weekly observations about your business with a client. Each week business is either good or bad.  You know this is caused by the mood of your client, who feels either optimistic or pessimistic about the economy.  You have previously obtained the following information: \u0015 when your client is optimistic, they remain optimistic next week 90% of the time, \u0015 when your client is optimistic, your business is good 70% of the time, \u0015 when your client is pessimistic, they remain pessimistic next week 25% of the time, \u0015 when your client is pessimistic, your business is bad 80% of the time, \u0015 your client was optimistic two weeks ago with probability 60%. You want to model this situation as a hidden Markov model with Boolean random variables indexed by week number w. 2 pt 1. Give the state and evidence variables. 1"
},
{
"id": "ss21-exam-04",
"exam": "ss21-exam",
"num": "2.2",
"title": "Markov Decision Processes",
"pts": 10,
"topic": "mdp",
"q": [
"img/ai/ss21-exam-04-q.webp"
],
"a": [
"img/ai/ss21-exam-04-a.webp"
],
"text": "Problem 2.2 (Markov Decision Processes) 10 pt 4 pt 1. Give an optimal policy π∗for the following MDP:  set of states: S = {0, 1, 2, 3, 4, 5} with initial state 0  set of actions for s ∈S: A(s) = {−1, 1}  transition model for s, s′ ∈S and a ∈A(s): P(s′|s, a) is such that \u0015 s′ = (s + a) mod 6 with probability 2/3, \u0015 s′ = (s + 3) mod 6 with probability 1/3.  reward function: R(5) = 1 and R(s) = −0.1 for s ∈S \\ {5} 2 pt 2. State the Bellman equation. 4 pt 3. Complete the following high-level description of the value iteration algorithm:  The algorithm keeps a table U(s) for s ∈S, that is initialized with  In each iteration, it uses the in order to  U(s) will converge to the This page was intentionally left blank for extra space"
},
{
"id": "ss21-exam-05",
"exam": "ss21-exam",
"num": "3.1",
"title": "Decision Trees",
"pts": 15,
"topic": "learning",
"q": [
"img/ai/ss21-exam-05-q.webp"
],
"a": [
"img/ai/ss21-exam-05-a.webp"
],
"text": "Problem 3.1 (Decision Trees) 15 pt You observe the values below for 6 di\u001berent football games of your favorite team. You want to construct a decision tree that predicts the result. # Day Weather Location Opponent Result 1 Monday Rainy Home Weak Win 2 Monday Sunny Home Weak Win Friday Rainy Away Strong Loss 3 4 Sunday Sunny Home Weak Win 5 Friday Cloudy Home Strong Draw 6 Sunday Sunny Home Strong Draw 4 pt 1. Assume you choose attributes in the order Opponent, Location, Weather, Day. Give the resulting decision tree. 1 pt 2. How does the information-theoretic algorithm choose an attribute? 3 pt 3. Without using the above observations, give the formula for the information gain of the attribute Opponent. 3 pt 4. Using the above observations, give the results of  I(P(Result)) =  P(Result = Loss|Opponent = Strong) = You do not have to compute irrational logarithms. 2 pt 5. Give a minimal se"
},
{
"id": "ss21-exam-06",
"exam": "ss21-exam",
"num": "3.2",
"title": "Neural Networks",
"pts": 15,
"topic": "learning",
"q": [
"img/ai/ss21-exam-06-q.webp"
],
"a": [
"img/ai/ss21-exam-06-a.webp"
],
"text": "Problem 3.2 (Neural Networks) 15 pt Consider the neural network below where units 1, 2 are inputs, unit 5 is output, weights are given by the labels on the edges, and units 3, 4, 5 are perceptron units with activation function T(x) = 1 for x > 0.5 and T(x) = 0 otherwise. w13 1 3 w35 w14 5 w23 w45 2 4 w24 1 pt 1. Is it recurrent? 1 pt 2. How many hidden layers does it have? 3 pt 3. Give the formula for the activation a3 of unit 3 in terms of the inputs a1 and a2 and the weights wij. 2 pt 4. Assume wij = 1 for all weights wij and a1 = a2 = 1. What is the resulting output a5? 4 pt 5. Assume a1, a2 ∈{0, 1} and w13 = w23 = 1. Choose appropriate values for the other weights such that the network implements the XOR function, i.e., a5 = a1 XOR a2. 4 pt 6. Complete the high-level description of the back-propagation algorithm on the next page. To learn a target function a5 = f(a1, a2), do the foll"
},
{
"id": "ss21-exam-07",
"exam": "ss21-exam",
"num": "4.1",
"title": "Trigram Models",
"pts": 5,
"topic": "nlp",
"q": [
"img/ai/ss21-exam-07-q.webp"
],
"a": [
"img/ai/ss21-exam-07-a.webp"
],
"text": "Problem 4.1 (Trigram Models) 5 pt 1 pt 1. How many trigrams does a language with 10 words have? 2 pt 2. Explain informally how we can obtain a trigram model for a language L. 2 pt 3. Name two applications of trigram models."
},
{
"id": "ss21-exam-08",
"exam": "ss21-exam",
"num": "4.2",
"title": "Information Retrieval",
"pts": 10,
"topic": "nlp",
"q": [
"img/ai/ss21-exam-08-q.webp"
],
"a": [
"img/ai/ss21-exam-08-a.webp"
],
"text": "Problem 4.2 (Information Retrieval) 10 pt Consider the following two texts  d1: \u0010Information retrieval is hard.\u0011  d2: \u0010Machine learning is very, very hard.\u0011 Let D = {d1, d2}. Below we use alphabetical order for the vector components: hard, information, is, learning, machine, retrieval, very Simplify all results much as possible but without introducing approximate values. 3 pt 1. Give the vector tf(_, d2). 3 pt 2. Give the vector idf(_, D). 2 pt 3. Let q be the query consisting of the word \u0010retrieval\u0011. Give the value tfidf(retrieval, q, D). 2 pt 4. How can we use tfidf for choosing how to rank the texts in D for the query q? This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ss21-retake-01",
"exam": "ss21-retake",
"num": "1.1",
"title": "Bayesian Rules",
"pts": 10,
"topic": "prob",
"q": [
"img/ai/ss21-retake-01-q.webp"
],
"a": [
"img/ai/ss21-retake-01-a.webp"
],
"text": "Problem 1.1 (Bayesian Rules) 10 pt 5 pt 1. Assume a prevalence of SARS-CoV-2 infections in your area of 1/100 (share of people who are infected) and a positive-test rate of 19% (share of tests that return positive). Moreover, assume you you are using a test with a false-positive rate of 1% (share of uninfected people who test positive) and a false-negative rate of 5% (share of infected people who test negative). You have tested positive. Apply Bayes' rule to determine the probability that you are infected. 5 pt 2. Assume three random variables A, B, C such that A and B are conditionally inde- pendent given C. You know  the probability distribution of C,  the conditional probability distribution of A given C,  the conditional probability distribution of B given C. In terms of the above, give the formula for the probability distribution of C given the event A = a, B = b. This page was i"
},
{
"id": "ss21-retake-02",
"exam": "ss21-retake",
"num": "1.2",
"title": "Bayesian Networks",
"pts": 14,
"topic": "bayesnet",
"q": [
"img/ai/ss21-retake-02-q.webp"
],
"a": [
"img/ai/ss21-retake-02-a.webp"
],
"text": "Problem 1.2 (Bayesian Networks) 14 pt Consider the following situation:  To attend university, people need academic quali cation and interest.  Both of those are more likely for people with university-educated fathers.  Interest is also generated by special schooling programs.  There are no other causal relationships. You want to model this situation using Boolean random variables U (attend university), Q (quali ed), I (interested), F (father attended university), and S (covered by a school program). 1. You do not know if a person attends university and want to determine that by asking about their father's education. Which variables are the evidence, query, and hidden variables? 2 pt 2. Give a good variable ordering for forming a Bayesian network for this situation. 3 pt 3. Give the resulting network. 3 pt 4. Now assume your network is Q →F →I ←U →S (which may or may not be a correct"
},
{
"id": "ss21-retake-03",
"exam": "ss21-retake",
"num": "2.1",
"title": "Hidden Markov Models",
"pts": 15,
"topic": "hmm",
"q": [
"img/ai/ss21-retake-03-q.webp"
],
"a": [
"img/ai/ss21-retake-03-a.webp"
],
"text": "Problem 2.1 (Hidden Markov Models) 15 pt Consider the following situation:  You record daily how your mood was. Each day you feel good or bad.  You know this is caused by your daily workload, which is either high, medium, or low.  You have previously assessed the following information: \u0015 high workload makes you feel bad 80% of the time, \u0015 medium workload makes you feel bad 60% of the time, \u0015 low workload makes you feel bad 10% of the time, \u0015 from day to day, your workload never jumps from high to low or vice versa, \u0015 40% of the time, your workload stays the same from one day to the next, \u0015 if your workload is medium, an increased and a decreased workload on the next day are equally likely, \u0015 2 days ago your workload was high. You want to model this situation as a hidden Markov model with random variables indexed by day number d. 2 pt 1. Give the state and evidence variables and their "
},
{
"id": "ss21-retake-04",
"exam": "ss21-retake",
"num": "2.2",
"title": "Markov Decision Processes",
"pts": 10,
"topic": "mdp",
"q": [
"img/ai/ss21-retake-04-q.webp"
],
"a": [
"img/ai/ss21-retake-04-a.webp"
],
"text": "Problem 2.2 (Markov Decision Processes) 10 pt 1. Give an optimal policy π∗for the following MDP: 4 pt  set S of states: integers Z with initial state 0  set of actions for s ∈S: A(s) = {−1, 0, 1}  transition model for s, s′ ∈S and a ∈A(s): P(s′|s, a) is such that ∗s′ = s + a with probability 2/3, ∗s′ = s −a with probability 1/3.  reward function: R(10) = 1 and R(s) = −0.1 for all other states s 2. Assume that all utilities are initialized as U(s) = 0. Perform one round of value iteration using γ = 1. 2 pt 3. Now assume that utilities are initialized as U(s) = R(s). Give the value of U(0) after one round of value iteration using γ = 1. 4 pt This page was intentionally left blank for extra space"
},
{
"id": "ss21-retake-05",
"exam": "ss21-retake",
"num": "3.1",
"title": "Decision Trees",
"pts": 15,
"topic": "learning",
"q": [
"img/ai/ss21-retake-05-q.webp"
],
"a": [
"img/ai/ss21-retake-05-a.webp"
],
"text": "Problem 3.1 (Decision Trees) 15 pt You observe the values below for 6 di\u001berent football games of your favorite team. You want to construct a decision tree that predicts the result. # Day Weather Location Opponent Result 1 Sunday Cloudy Away Strong Draw 2 Wednesday Rainy Away Strong Win 3 Monday Sunny Home Weak Loss Monday Rainy Home Weak Loss 4 5 Monday Cloudy Home Weak Loss Sunday Sunny Away Strong Draw 6 1. Assume you choose attributes in the order Opponent, Location, Weather, Day. Give the resulting decision tree. 4 pt 2. How does the information-theoretic algorithm choose an attribute? 1 pt 3. Without using the above observations, give the formula for the information gain of the attribute Weather. 3 pt 4. Using the above observations, give the results of 2 pt  I(P(Result)) =  P(Result = Loss|Weather = Rainy) = You do not have to compute irrational logarithms. 5. Give all minimal se"
},
{
"id": "ss21-retake-06",
"exam": "ss21-retake",
"num": "3.2",
"title": "Neural Networks",
"pts": 15,
"topic": "learning",
"q": [
"img/ai/ss21-retake-06-q.webp"
],
"a": [
"img/ai/ss21-retake-06-a.webp"
],
"text": "Problem 3.2 (Neural Networks) 15 pt Consider the neural network without bias given below where units 1, 2 are inputs, unit 7 is output, weights are given by the labels on the edges, and units 3, 4, 5, 6, 7 are perceptron units with activation function T(x) = 1 for x > 0.5 and T(x) = 0 otherwise. w13 w35 1 3 5 w57 w14 w36 7 w45 w23 w67 2 4 6 w24 w46 1. Which nodes are part of a hidden layer? 1 pt 2. Which important property of the network changes if we add an edge from 5 to 1? 1 pt 3 pt 3. Give the formula for the activation a5 of unit 5 in terms of the activations a3 and a4 and the weights wij. 4. Assume wij = 1 for all weights wij and a1 = a2 = 1. What is the resulting output a7? 2 pt 5. Assume a1, a2 ∈{0, 1} and w13 = w23 = 1 and w14 = w24 = 0.3 and w35 = w46 = 1 and w57 = 1. Choose appropriate values for the other weights such that the network 4 pt implements the XOR function, i.e., a"
},
{
"id": "ss21-retake-07",
"exam": "ss21-retake",
"num": "4.1",
"title": "Language Models",
"pts": 5,
"topic": "nlp",
"q": [
"img/ai/ss21-retake-07-q.webp"
],
"a": [
"img/ai/ss21-retake-07-a.webp"
],
"text": "Problem 4.1 (Language Models) 5 pt 1. How can we obtain a trigram model for a language? Explain the probability distri- 2 pt bution involved. 2. Explain informally how we can use trigram models to identify the language of a document D. 2 pt 1 pt 3. Explain brie y what named entity recognition is."
},
{
"id": "ss21-retake-08",
"exam": "ss21-retake",
"num": "4.2",
"title": "Information Retrieval",
"pts": 10,
"topic": "nlp",
"q": [
"img/ai/ss21-retake-08-q.webp"
],
"a": [
"img/ai/ss21-retake-08-a.webp"
],
"text": "Problem 4.2 (Information Retrieval) 10 pt Consider the following two texts  d1: \u0010The air is cold.\u0011  d2: \u0010The sun warms the air.\u0011  d3: \u0010The day is over.\u0011 Let D = {d1, d2, d3}. Below we use alphabetical order for the vector components: air, cold, day, is, over, sun, the, warms Simplify all results as much as possible but without introducing approximate values. 1. Give the vector tf(_, d2). 3 pt 2. Give the vector idf(_, D). 3 pt 3. Let w be the word \u0010is\u0011. Give the value tfidf(w, d1, D). 2 pt 4. Now assume we have computed tfidf(x, d, D) for every word x and every d ∈D. 2 pt How do we use those values to rank the texts in D for a query q? This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ws2021-exam-01",
"exam": "ws2021-exam",
"num": "1.1",
"title": "Reading and Understanding Prolog",
"pts": 10,
"topic": "prolog",
"q": [
"img/ai/ws2021-exam-01-q.webp"
],
"a": [
"img/ai/ws2021-exam-01-a.webp"
],
"text": "foo([_|T], X) := foo(T,X). Problem 1.1 (Reading and Understanding Prolog) 10 pt eats(Y,X) := Y=lion, alive(X). eats(mouse,fruit). eats(dog,meat). eats(cat,mouse). animal(X) := eats(X,Y), alive(X), food(Y). animal(Y) := Y=cat. eats(cat,bird). alive(Y) := foo([mouse,cat,lion,bird], Y). food(X) := alive(X). alive(\"dog\"). food(fruit). food(meat). 1. Which answers will the query return for Y? 5 pt  Only the set of answers matters \u0016 order or duplicates do not.  Write \u0010none\u0011 if the query returns no answers. 2. Which answer is returned (a) rst (b) second (\u0010none\u0011 if no answer is returned). 2 pt 3. Add a rule to the program such that the above query does not return an answer. \u0016 3 pt  Indicate exactly where you insert your rule.  You may not add a rule that is ill-formed (e.g., a syntax error, or calling a predicate that does not exist).  You may not use functions from standard library."
},
{
"id": "ws2021-exam-02",
"exam": "ws2021-exam",
"num": "2.1",
"title": "DFS and BFS Concretely",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2021-exam-02-q.webp"
],
"a": [
"img/ai/ws2021-exam-02-a.webp"
],
"text": "Problem 2.1 (DFS and BFS Concretely) 8 pt Consider the in nite tree whose nodes are the natural numbers with root 0. For every node, the children and their order are as follows:  children of 0: 1, 2, 3  children of 1: 4, 5  children of 2: 6, 7  children of 3: 8  children of 4: 9  children of 5: 10  children of 6: 11  children of 9: 12  children of n for n ≥12: n+1  other nodes have no children 1. List the nodes in the order of expansion during (a) depth- rst search 3 pt (b) breadth- rst search 3 pt 2. Assuming the goal state is 7, why does it matter whether we use depth- rst or breadth- rst search? 2 pt This page was intentionally left blank for extra space"
},
{
"id": "ws2021-exam-03",
"exam": "ws2021-exam",
"num": "2.2",
"title": "Heuristics",
"pts": 5,
"topic": "search",
"q": [
"img/ai/ws2021-exam-03-q.webp"
],
"a": [
"img/ai/ws2021-exam-03-a.webp"
],
"text": "Problem 2.2 (Heuristics) 5 pt Consider heuristic search with heuristic function h. 1. Brie y explain what is the same and what is di\u001berent between A∗search and greedy search regarding the decision which node to expand next. 3 pt 2. Is the constant function h(n) = 0 an admissible heuristic for A∗search? 2 pt"
},
{
"id": "ws2021-exam-04",
"exam": "ws2021-exam",
"num": "2.3",
"title": "Adversarial Search",
"pts": 8,
"topic": "games",
"q": [
"img/ai/ws2021-exam-04-q.webp"
],
"a": [
"img/ai/ws2021-exam-04-a.webp"
],
"text": "Problem 2.3 (Adversarial Search) 8 pt Consider the following minimax game tree for the maximizing player's turn. The values at the leaves are the static evaluation function values of those states. A B C D E F G H I J K L M 5 6 7 1 7 4 8 4 9 1. Label each non-leaf node with its minimax value. 4 pt 2. Which move would be selected by the player? 1 pt 3. List the nodes that the alpha-beta algorithm would prune (i.e., not visit). Assume children of a node are visited left-to-right. 3 pt"
},
{
"id": "ws2021-exam-05",
"exam": "ws2021-exam",
"num": "3.1",
"title": "3 Rooks on a Small Board",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2021-exam-05-q.webp"
],
"a": [
"img/ai/ws2021-exam-05-a.webp"
],
"text": "Problem 3.1 (3 Rooks on a Small Board) 7 pt Consider the following problem: We want to place 3 rooks on a 4×7 chess-board such that no two rooks threaten each other. (Rooks move like queens except not diagonally.) Model the problem as a constraint satisfaction problem (V, D, C). Explain your model brie y by saying how rook placements correspond to the assignments for the problem. Note: Make sure you give a formally exact de nition, i.e., explicitly de ne the sets V and all sets Dv. You can describe each constraint as a set of tuples or as a formula."
},
{
"id": "ws2021-exam-06",
"exam": "ws2021-exam",
"num": "3.2",
"title": "CSP Formalization",
"pts": 8,
"topic": "csp",
"q": [
"img/ai/ws2021-exam-06-q.webp"
],
"a": [
"img/ai/ws2021-exam-06-a.webp"
],
"text": "Problem 3.2 (CSP Formalization) 8 pt Consider the following binary CSP:  V = {x, y, z}  Dx = {0, 1, 2}, Dy = {1, 2}, Dz = {0, 1}  Constraints: x̸ = y, y > z 1. Give all pairs (v, w) of variables such that v is arc-consistent relative to w. 3 pt 2. Give all solutions that would remain if we added the constraint x̸ = z. 3 pt 3. Assume we assign y = 1 and apply forward-checking. Give the resulting domains Dx, Dy, Dz. 2 pt"
},
{
"id": "ws2021-exam-07",
"exam": "ws2021-exam",
"num": "4.1",
"title": "Satisfiability and Validity",
"pts": 7,
"topic": "prop",
"q": [
"img/ai/ws2021-exam-07-q.webp"
],
"a": [
"img/ai/ws2021-exam-07-a.webp"
],
"text": "Problem 4.1 (Satis ability and Validity) 7 pt Prove or refute each of the following statements about rst-order logic: \u0010\u0000 \u0001\u0011 \u0000 \u0001 \u0001 \u0000 ∀x.P(x) ∨Q(x) ⇒ ∀x.P(x) ∨ ∀x.Q(x) 1. The formula is satis able. 3 pt 2. If A is not satis able, then ¬A is valid. 4 pt"
},
{
"id": "ws2021-exam-08",
"exam": "ws2021-exam",
"num": "4.2",
"title": "Proving in Natural Deduction",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws2021-exam-08-q.webp"
],
"a": [
"img/ai/ws2021-exam-08-a.webp"
],
"text": "Problem 4.2 (Proving in Natural Deduction) 8 pt Prove the following formula using natural deduction: \u0000 \u0001 (P ⇒Q) ⇒ P ⇒(P ∧Q) This page was intentionally left blank for extra space"
},
{
"id": "ws2021-exam-09",
"exam": "ws2021-exam",
"num": "5.1",
"title": "Specifying Properties in ALC",
"pts": 7,
"topic": "kr",
"q": [
"img/ai/ws2021-exam-09-q.webp"
],
"a": [
"img/ai/ws2021-exam-09-a.webp"
],
"text": "Problem 5.1 (Specifying Properties in ALC) 7 pt Consider the following ALC setting:  concepts: man, woman,  relations: parentOf, spouseOf 1. Give ALC expressions for (a) the concept of all persons in a homosexual marriage 2 pt (b) the statement that all men with children are married 2 pt 2. Translate to rst-order logic the ALC statement (∃p.(m ⊓w)) ⊑∀s.m ⊔w. 3 pt Note: You may abbreviate every concept/relation by its rst letter in your solution."
},
{
"id": "ws2021-exam-10",
"exam": "ws2021-exam",
"num": "5.2",
"title": "Induction on ALC",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2021-exam-10-q.webp"
],
"a": [
"img/ai/ws2021-exam-10-a.webp"
],
"text": "Problem 5.2 (Induction on ALC) 8 pt Consider the following fragment of the ALC grammar for concepts C: C ::= a | ⊤| C ⊓C | ∀r.C where a and r represent the names of atomic concepts and relations. We de ne a substitution s to be a mapping from atomic concepts a to concepts C. By induction on C, de ne a function f such that f(C, s) is the concept that arises from C by substituting every a with s(a)."
},
{
"id": "ws2021-exam-11",
"exam": "ws2021-exam",
"num": "6.1",
"title": "Planning Deliveries in STRIPS",
"pts": 12,
"topic": "planning",
"q": [
"img/ai/ws2021-exam-11-q.webp"
],
"a": [
"img/ai/ws2021-exam-11-a.webp"
],
"text": "Problem 6.1 (Planning Deliveries in STRIPS) 12 pt Consider a truck that can carry 2 objects at a time and is supposed to deliver objects Obj = {V, W, X, Y } from location A to certain locations Loc = {A, B, C, D} along some roads Roads = {{A, B}, {B, C}, {B, D}}. We use the following STRIPS task:  facts: {at(l, o) | l ∈Loc, o ∈Obj} ∪{truck(l) | l ∈Loc}  actions move(l, m, O) for {l, m} ∈Roads, O ⊆Obj, |O| ≤2 given by \u0015 precondition: at(l, o) for all o ∈O, truck(l) \u0015 add list: at(m, o) for all o ∈O, truck(m) \u0015 delete list: same as precondition  initial state: truck(A), at(A, o) for o ∈Obj  goal state: at(C, V ), at(D, W), at(B, X), at(B, Y ) 1. Give an action that is applicable in the initial state and the resulting successor state. 4 pt 2. Give an optimal plan for the task above. 4 pt 3. Argue why the following heuristic h is not admissible: for any state s, let h(s) be the number of"
},
{
"id": "ws2021-exam-12",
"exam": "ws2021-exam",
"num": "6.2",
"title": "Partial Order Planning",
"pts": 7,
"topic": "planning",
"q": [
"img/ai/ws2021-exam-12-q.webp"
],
"a": [
"img/ai/ws2021-exam-12-a.webp"
],
"text": "Problem 6.2 (Partial Order Planning) 7 pt Consider partial-order planning. 1. Given a STRIPS task Π := ⟨P, A, I, G⟩, what are the components of a partially ordered plan? 4 pt 2. What are the conditions on a partially ordered plan to be complete and consistent? 2 pt 3. How can we turn such a plan into a solution of the original planning task? 1 pt This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ws2021-retake-01",
"exam": "ws2021-retake",
"num": "1.1",
"title": "Reading and Writing Prolog",
"pts": 15,
"topic": "prolog",
"q": [
"img/ai/ws2021-retake-01-q.webp"
],
"a": [
"img/ai/ws2021-retake-01-a.webp"
],
"text": "Problem 1.1 (Reading and Writing Prolog) 15 pt Note: The negation-normal-form of a formula F is a formula equivalent to F in which negations only occur immediately in front of propositional variables. For example, the negation-normal form of ¬(P ∧Q) is ¬P ∨¬Q. Consider the following partial Prolog program for computing the negation-normal form: contains([H|_],H). contains([_|T],X) :- contains(T,X). isForm(pv(A)) :- contains([\"p\", \"q\"], A). isForm(conj(F,G)) :- isForm(F), isForm(G). isForm(disj(F,G)) :- isForm(F), isForm(G). isForm(neg(F)) :- isForm(F). nnf(pv(A),H) :- . nnf(conj(F,G), H) :- . nnf(disj(F,G), H) :- . nnf(neg(pv(A)),H) :- . nnf(neg(neg(F)), H) :- . nnf(neg(conj(F,G)), H) :- . nnf(neg( ), H) :- . 4 pt 1. Give the rst three results in order that are returned by the query isForm(F)? 3 pt 2. Complete the following query such that it can be used as a test case for the program: n"
},
{
"id": "ws2021-retake-02",
"exam": "ws2021-retake",
"num": "2.1",
"title": "DFS and BFS Concretely",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws2021-retake-02-q.webp"
],
"a": [
"img/ai/ws2021-retake-02-a.webp"
],
"text": "Problem 2.1 (DFS and BFS Concretely) 8 pt Consider the in nite tree whose nodes are the natural numbers with root 0. For every node, the children and their order are as follows:  children of 0: 1, 7, 11  children of 1: 2, 5  children of 2: 3  children of 3: 4  children of 5: 6  children of 7: 8, 10  children of 8: 9  children of 11: 12  children of n for n ≥12: n+1  other nodes have no children 1. List the nodes in the order of expansion during (a) depth- rst search 3 pt (b) breadth- rst search 3 pt 2. Assuming the goal state is 7, how does it matter whether we use depth- rst or breadth- rst search? 2 pt This page was intentionally left blank for extra space"
},
{
"id": "ws2021-retake-03",
"exam": "ws2021-retake",
"num": "2.2",
"title": "Heuristics",
"pts": 5,
"topic": "search",
"q": [
"img/ai/ws2021-retake-03-q.webp"
],
"a": [
"img/ai/ws2021-retake-03-a.webp"
],
"text": "Problem 2.2 (Heuristics) 5 pt Consider A∗search with path cost function g and heuristic function h. 3 pt 1. What is the e\u001bect of using the heuristic h(n) = 0? 2 pt 2. What is the e\u001bect of using the path cost as the heuristic, i.e., if we put h(n) = g(n)?"
},
{
"id": "ws2021-retake-04",
"exam": "ws2021-retake",
"num": "2.3",
"title": "Adversarial Search",
"pts": 8,
"topic": "games",
"q": [
"img/ai/ws2021-retake-04-q.webp"
],
"a": [
"img/ai/ws2021-retake-04-a.webp"
],
"text": "Problem 2.3 (Adversarial Search) 8 pt Consider the following minimax game tree for the minimizing player's turn. The values at the leaves are the static evaluation function values of those states. A B C D E F G H I J K L M 5 6 7 1 6 4 8 4 9 1. Label each non-leaf node with its minimax value. 4 pt 2. Which move would be selected by the player? 1 pt 3. List the nodes that the alpha-beta algorithm would prune (i.e., not visit). Assume children of a node are visited left-to-right. 3 pt"
},
{
"id": "ws2021-retake-05",
"exam": "ws2021-retake",
"num": "3.1",
"title": "4 Rooks on a Small Board",
"pts": 7,
"topic": "csp",
"q": [
"img/ai/ws2021-retake-05-q.webp"
],
"a": [
"img/ai/ws2021-retake-05-a.webp"
],
"text": "Problem 3.1 (4 Rooks on a Small Board) 7 pt Consider the following problem: We want to place 4 rooks on a 3×3 chess-board such that no two rooks threaten each other. (Rooks move like queens except not diagonally.) Model the problem as a constraint satisfaction problem (V, D, C). Use your model to argue brie y but rigorously why this problem is unsatis able. Note: Make sure you give a formally exact de nition, i.e., explicitly de ne the sets V and all sets Dv. You can describe each constraint as a set of tuples or as a formula."
},
{
"id": "ws2021-retake-06",
"exam": "ws2021-retake",
"num": "3.2",
"title": "CSP Formalization",
"pts": 8,
"topic": "csp",
"q": [
"img/ai/ws2021-retake-06-q.webp"
],
"a": [
"img/ai/ws2021-retake-06-a.webp"
],
"text": "Problem 3.2 (CSP Formalization) 8 pt Consider the following binary CSP:  V = {x, y, z}  Dx = {0, 1, 2}, Dy = {1, 2}, Dz = {0, 1}  Constraints: x < y, y̸ = z, x > z 1. Give all pairs (v, w) of variables such that v is arc-consistent relative to w. 3 pt 2. Give all solutions. 2 pt 3. What is special about the constraint y̸ = z? 1 pt 4. Assume we assign y = 1 and apply forward-checking. Give the resulting domains Dx, Dy, Dz. 2 pt"
},
{
"id": "ws2021-retake-07",
"exam": "ws2021-retake",
"num": "4.1",
"title": "Satisfiability and Validity",
"pts": 6,
"topic": "prop",
"q": [
"img/ai/ws2021-retake-07-q.webp"
],
"a": [
"img/ai/ws2021-retake-07-a.webp"
],
"text": "Problem 4.1 (Satis ability and Validity) 6 pt Consider propositional logic with propositional variables {P, Q, R}. For each of the follow- ing statements, give a counter-example that refutes it: 2 pt \u0000 \u0001 (P ∧Q) ∨(Q ∧R) ⇒(¬P ∨¬R) is satis ed by all assignments. 1. The formula 2 pt 2. If a formula F cannot be proved in the natural deduction calculus, then ¬F is valid. 2 pt 3. If, for two formulas F, G, all assignments satisfy F ⇒G and no assignment satis es F, then no assignment satis es G."
},
{
"id": "ws2021-retake-08",
"exam": "ws2021-retake",
"num": "4.2",
"title": "Proving in Natural Deduction",
"pts": 9,
"topic": "fol",
"q": [
"img/ai/ws2021-retake-08-q.webp"
],
"a": [
"img/ai/ws2021-retake-08-a.webp"
],
"text": "Problem 4.2 (Proving in Natural Deduction) 9 pt Prove the following formula using natural deduction: \u0000 \u0001 (∀x.P(x)) ⇒ (∀y.P(y) ⇒Q(y)) ⇒∀z.Q(z) This page was intentionally left blank for extra space"
},
{
"id": "ws2021-retake-09",
"exam": "ws2021-retake",
"num": "5.1",
"title": "Specifying Properties in ALC",
"pts": 9,
"topic": "kr",
"q": [
"img/ai/ws2021-retake-09-q.webp"
],
"a": [
"img/ai/ws2021-retake-09-a.webp"
],
"text": "Problem 5.1 (Specifying Properties in ALC) 9 pt Consider the following ALC setting:  concepts: animal, plant  relations: eats We abbreviate every concept/relation by its rst letter. Note: For the purposes of this question, carnivores are the animals that eat other animals, and herbivores are the animals that only eat plants. 1. Give ALC expressions for 3 pt (a) the concept of all herbivores 3 pt (b) the statement that carnivores do not eat each other 3 pt 2. Assume a domain D and interpretations A ⊆D, P ⊆D, and E ⊆D × D of a, p, \u0000 \u0001 and e, respectively. Give the semantics of the formula ∀e. (∃e.a) ⊓(∃e.p) ."
},
{
"id": "ws2021-retake-10",
"exam": "ws2021-retake",
"num": "5.2",
"title": "Extending ALC",
"pts": 8,
"topic": "kr",
"q": [
"img/ai/ws2021-retake-10-q.webp"
],
"a": [
"img/ai/ws2021-retake-10-a.webp"
],
"text": "Problem 5.2 (Extending ALC) 8 pt Consider ALC concepts as given by the grammar C ::= a | ⊤| ⊥| C | C ⊓C | C ⊔C | ∃R.C | ∀R.C and with the  semantics that maps every concept C to JCK ⊆D,  translation to rst-order logic with equality that translates every concept C to a fo(x) formula C with free variable x, both de ned by induction on concepts. We want to extend ALC with the following two concept constructors:  C −D for the C's that are not D's  ∃!R.C for objects that are connected via role R to at most one C Give the cases that we must add to grammar, semantics, and translation to obtain that extension."
},
{
"id": "ws2021-retake-11",
"exam": "ws2021-retake",
"num": "6.1",
"title": "Planning Deliveries in STRIPS",
"pts": 12,
"topic": "planning",
"q": [
"img/ai/ws2021-retake-11-q.webp"
],
"a": [
"img/ai/ws2021-retake-11-a.webp"
],
"text": "Problem 6.1 (Planning Deliveries in STRIPS) 12 pt Consider a truck that can carry 4 objects at a time and is supposed to deliver objects Obj = {V, W, X, Y, Z} from location A to certain locations Loc = {A, B, C, D} along some roads Roads = {{A, B}, {B, C}, {B, D}}. We use the following STRIPS task:  facts: {at(l, o) | l ∈Loc, o ∈Obj} ∪{truck(l) | l ∈Loc}  actions move(l, m, O) for {l, m} ∈Roads, O ⊆Obj, |O| ≤4 given by \u0015 precondition: at(l, o) for all o ∈O, truck(l) \u0015 add list: at(m, o) for all o ∈O, truck(m) \u0015 delete list: same as precondition  initial state: truck(C), at(A, o) for o ∈Obj  goal state: at(C, V ), at(D, W), at(B, X), at(B, Y ), at(A, Z) 1. Give a sequence of two actions that is applicable in the initial state and give the resulting state. 4 pt 2. Give an optimal plan for the task above. 4 pt 3. Consider the following heuristics: h(s) = 1 P o∈Obj d(s, o) where d(s, o) "
},
{
"id": "ss20-exam-01",
"exam": "ss20-exam",
"num": "1.1",
"title": "Basic Probability",
"pts": 6,
"topic": "prob",
"q": [
"img/ai/ss20-exam-01-q.webp"
],
"a": [
"img/ai/ss20-exam-01-a.webp"
],
"text": "Problem 1.1 (Basic Probability) Let A, B, C be Boolean random variables. Which of the following equalities are always 6 pt true? Justify each of your answers in one sentence. Each justiﬁcation is worth half of the points for that equality. 1. P(b) = P(a, b) + P(¬a, b) 2. P(a) = P(a|b) + P(a|¬b) 3. P(a, b) = P(a) · P(b) 4. P(a, b|c) · P(c) = P(c, a|b) · P(b) 5. P(a ∨b) = P(a) + P(b) 6. P(a, ¬b) = (1 −P(b|a)) · P(a)"
},
{
"id": "ss20-exam-02",
"exam": "ss20-exam",
"num": "1.2",
"title": "Bayesian Networks",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss20-exam-02-q.webp"
],
"a": [
"img/ai/ss20-exam-02-a.webp"
],
"text": "Problem 1.2 (Bayesian Networks) Consider the following Bayesian network with Boolean variables: 10 pt A1 A2 X1 X2 X3 2 pt 1. Give the deﬁnition of conditional independence. 3 pt 2. Which nodes in the network are conditionally independent with X1 given A1? Explain why. 3 pt 3. Give an example of two nodes from the network above that are stochastically inde- pendent. Explain why they are stochastically independent. 2 pt 4. What exactly (formal criterion) does an arrow between two nodes in a Bayesian network mean for the associated events? This page was intentionally left blank for extra space"
},
{
"id": "ss20-exam-03",
"exam": "ss20-exam",
"num": "1.3",
"title": "Arrows in Bayesian Networks",
"pts": 2,
"topic": "bayesnet",
"q": [
"img/ai/ss20-exam-03-q.webp"
],
"a": [
"img/ai/ss20-exam-03-a.webp"
],
"text": "Problem 1.3 (Arrows in Bayesian Networks) Suppose that in a Bayesian network N we have variables C1, E1, C2, and E2, such that C1 2 pt causes E1 and C2 causes E2. 1. How do we call an arrow going from C1 to E1? 2. How do we call an arrow going from E2 to C2?"
},
{
"id": "ss20-exam-04",
"exam": "ss20-exam",
"num": "2.1",
"title": "Expected Utility",
"pts": 6,
"topic": "decisions",
"q": [
"img/ai/ss20-exam-04-q.webp"
],
"a": [
"img/ai/ss20-exam-04-a.webp"
],
"text": "Problem 2.1 (Expected Utility) 6 pt 4 pt 1. What is the formal(!) deﬁnition of expected utility? What is the meaning of every variable in the deﬁning equation? 2 pt 2. How do we use expected utility to make decisions?"
},
{
"id": "ss20-exam-05",
"exam": "ss20-exam",
"num": "2.2",
"title": "The Value of Information",
"pts": 4,
"topic": "decisions",
"q": [
"img/ai/ss20-exam-05-q.webp"
],
"a": [
"img/ai/ss20-exam-05-a.webp"
],
"text": "Problem 2.2 (The Value of Information) Chef Giordana runs a kitchen that provides food for a large organisation. A salad is sold 4 pt for e6 and costs e4 to prepare. Therefore, the contribution per salad is e2. At present Giordana must decide in advance how many salads to prepare each day (40 or 60). Actual demand will also be 40 or 60 each day. So Giordana’s payoﬀtable looks as follows: Demand Probability 40 salads 60 salads 40 0.4 e80 e0 60 0.6 e80 e120 Thus, the expected utility for making 40 salads is 80 and the expected utility for making 60 salads is 72. Based on these expected values without additional information, Giordana would choose to make 40 salads per day with an EU of e80 per day. She is considering a new ordering system, where the customers must order their salad online the day before. With this new system Giordana will know for certain the daily demand 24 hours in advanc"
},
{
"id": "ss20-exam-06",
"exam": "ss20-exam",
"num": "2.3",
"title": "Decision Network",
"pts": 6,
"topic": "decisions",
"q": [
"img/ai/ss20-exam-06-q.webp"
],
"a": [
"img/ai/ss20-exam-06-a.webp"
],
"text": "Problem 2.3 (Decision Network) You try to decide on whether to take an umbrella to Uni. Obviously, it’s useful to do so if 6 pt it rains when you go back home, but it’s annoying to carry around if it doesn’t even rain. Here are the states you could end up in: • happy (or relieved) if it doesn’t rain and you did not bring an umbrella, • annoyed if it doesn’t rain and you brought an umbrella, • wet if it rains and you did not bring an umbrella, • dry if it rains and you brought an umbrella. You look at the weather forecast, which has two possible values: sunny and rainy. You come up with this decision network: Weather Forecast State Umbrella 2 pt 1. Decision networks are extensions of Bayesian networks, which additional kinds of nodes do decision networks have? For each kind give an example from the network above. 4 pt 2. How would you compute whether or not to take an umbrella, assuming y"
},
{
"id": "ss20-exam-07",
"exam": "ss20-exam",
"num": "2.4",
"title": "Markov Decision Procedures",
"pts": 9,
"topic": "mdp",
"q": [
"img/ai/ss20-exam-07-q.webp"
],
"a": [
"img/ai/ss20-exam-07-a.webp"
],
"text": "Problem 2.4 (Markov Decision Procedures) 9 pt 3 pt 1. How do Markov decision procedures diﬀer from (simple) decision networks? 4 pt 2. What do we use the value iteration and policy iteration for? How do they diﬀer? 2 pt 3. What is the diﬀerence between partially observable Markov decision procedures and normal MDPs? This page was intentionally left blank for extra space"
},
{
"id": "ss20-exam-08",
"exam": "ss20-exam",
"num": "3.1",
"title": "Stock Market Predictions",
"pts": 12,
"topic": "hmm",
"q": [
"img/ai/ss20-exam-08-q.webp"
],
"a": [
"img/ai/ss20-exam-08-a.webp"
],
"text": "Problem 3.1 (Stock Market Predictions) You bought SpaceY stock recently and try to predict whether to buy more or sell. The 12 pt stock market is in one of two possible states; bull state or bear state. In a bull state, it will (in the long term) be advantageous to buy stock; in a bear state it will be more advantageous to sell. If the market is in a bull state, the probability it will still be in a bull state tomorrow is 60%. If it is in a bear state, the probability it will remain so tomorrow is 80%. If the market is in a bull state, the probability that your stock will rise that day is 90%. If it is in a bear state, your stock will more likely fall (with 60% probability). 1 pt 1. What are the observable and unobservable variables in this model? 1 pt 2. If we consider this as a hidden Markov model, what is its transition matrix T? Remember that we use transition matrices to compute the"
},
{
"id": "ss20-exam-09",
"exam": "ss20-exam",
"num": "3.2",
"title": "Stationary",
"pts": 3,
"topic": "hmm",
"q": [
"img/ai/ss20-exam-09-q.webp"
],
"a": [
"img/ai/ss20-exam-09-a.webp"
],
"text": "Problem 3.2 (Stationary) Deﬁne what it means for a Markov model to be stationary, and why we are interested in 3 pt stationarity."
},
{
"id": "ss20-exam-10",
"exam": "ss20-exam",
"num": "4.1",
"title": "Decision List",
"pts": 10,
"topic": "learning",
"q": [
"img/ai/ss20-exam-10-q.webp"
],
"a": [
"img/ai/ss20-exam-10-a.webp"
],
"text": "Problem 4.1 (Decision List) Construct a decision list to classify the data below. The tests should be as small as possible 10 pt (in terms of attributes), breaking ties among tests with the same number of attributes by selecting the one that classiﬁes the greatest number of examples correctly. If multiple tests have the same number of attributes and classify the same number of examples, then break the tie using attributes with lower index numbers (e.g., select A1 over A2). Example A1 A2 A3 A4 y x1 1 0 0 0 1 x2 1 0 1 1 1 0 1 0 0 1 x3 x4 0 1 1 0 0 This page was intentionally left blank for extra space"
},
{
"id": "ss20-exam-11",
"exam": "ss20-exam",
"num": "4.2",
"title": "Information Theory",
"pts": 2,
"topic": "learning",
"q": [
"img/ai/ss20-exam-11-q.webp"
],
"a": [
"img/ai/ss20-exam-11-a.webp"
],
"text": "Problem 4.2 (Information Theory) Explain why it is possible (even common) that the learning curve (example given below) 2 pt never gets to 100% correctness, even for large example sets."
},
{
"id": "ss20-exam-12",
"exam": "ss20-exam",
"num": "4.3",
"title": "Information Entropy",
"pts": 4,
"topic": "learning",
"q": [
"img/ai/ss20-exam-12-q.webp"
],
"a": [
"img/ai/ss20-exam-12-a.webp"
],
"text": "Problem 4.3 (Information Entropy) Explain and deﬁne information entropy. 4 pt"
},
{
"id": "ss20-exam-13",
"exam": "ss20-exam",
"num": "4.4",
"title": "Sunbathing",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss20-exam-13-q.webp"
],
"a": [
"img/ai/ss20-exam-13-a.webp"
],
"text": "Problem 4.4 (Sunbathing) Eight people go sunbathing. Some of them got a sunburn, others didn’t: 8 pt Name Hair Lotion Result Sarah Light No Sunburned Dana Light Yes None Alex Dark Yes None Light No Sunburned Annie Julie Light No None Pete Dark No None John Dark No None Ruth Light No None 2 pt 1. Which quantity does the decision tree learning algorithm use to pick the attribute to split on? Write down the formula for it. 4 pt 2. Compute it for for the attributes Hair and Lotion. It is enough to give the formula and insert the correct values for the variables, you do not need to compute the ﬁnal value. 2 pt 3. Which one would the algorithm pick for the next step? Explain what happens next. Note that Name is only an index, not a (meaningful) attribute! This page was intentionally left blank for extra space"
},
{
"id": "ss20-exam-14",
"exam": "ss20-exam",
"num": "4.5",
"title": "Overfitting",
"pts": 3,
"topic": "learning",
"q": [
"img/ai/ss20-exam-14-q.webp"
],
"a": [
"img/ai/ss20-exam-14-a.webp"
],
"text": "Problem 4.5 (Overﬁtting) Explain what overﬁtting means and why we want to avoid it. 3 pt This page was intentionally left blank for extra space This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ss20-retake-01",
"exam": "ss20-retake",
"num": "1.1",
"title": "Medical Bayesian Network",
"pts": 10,
"topic": "bayesnet",
"q": [
"img/ai/ss20-retake-01-q.webp"
],
"a": [
"img/ai/ss20-retake-01-a.webp"
],
"text": "Problem 1.1 (Medical Bayesian Network) 10 pt Both Malaria and Meningitis can cause a fever, which can be measured by checking for a high body temperature. Of course you may also have a high body temperature for other reasons. We consider the following random variables for a given patient:  Mal: The patient has malaria.  Men: The patient has meningitis.  HBT: The patient has a high body temperature.  Fev: The patient has a fever. Consider the following Bayesian network for this situation: Fev HBT Men Mal 1. Explain the purpose of the edges in the network regarding the conditional probability table. 2. What would have happened if we had constructed the network using the variable order Mal, Men, Fev, HBT? Would that have led to a better network? 3. How do we compute the probability the patient has malaria, given that he has a fever? State the query variables, hidden variables and eviden"
},
{
"id": "ss20-retake-02",
"exam": "ss20-retake",
"num": "1.2",
"title": "Bayesian Rules",
"pts": 8,
"topic": "prob",
"q": [
"img/ai/ss20-retake-02-q.webp"
],
"a": [
"img/ai/ss20-retake-02-a.webp"
],
"text": "Problem 1.2 (Bayesian Rules) 8 pt For each of the following principles, state the key formula and explain the variables occur- ring in it: 1. Bayes rule 2. Marginalization"
},
{
"id": "ss20-retake-03",
"exam": "ss20-retake",
"num": "1.3",
"title": "Stochastic and Conditional independence",
"pts": 6,
"topic": "prob",
"q": [
"img/ai/ss20-retake-03-q.webp"
],
"a": [
"img/ai/ss20-retake-03-a.webp"
],
"text": "Problem 1.3 (Stochastic and Conditional independence) 6 pt Consider the following random variables:  three ips C1, C2, and C3 of the same fair coin, which can be heads or tails  the variable E which is 1 if both C1 and C2 are heads and 0 otherwise  the variable F which is 1 if both C2 and C3 are heads and 0 otherwise Out of the above 5 random variables, 1. give three random variables X, Y, Z such that X and Y are stochastically independent but not conditionally independent given Z, 2. give three random variables X, Y, Z such that X and Y are not stochastically inde- pendent but conditionally independent given Z."
},
{
"id": "ss20-retake-04",
"exam": "ss20-retake",
"num": "2.1",
"title": "Expected Utility",
"pts": 6,
"topic": "decisions",
"q": [
"img/ai/ss20-retake-04-q.webp"
],
"a": [
"img/ai/ss20-retake-04-a.webp"
],
"text": "Problem 2.1 (Expected Utility) 6 pt What is the formal(!) de nition of expected utility? Explain every variable in the de ning equation. This page was intentionally left blank for extra space"
},
{
"id": "ss20-retake-05",
"exam": "ss20-retake",
"num": "2.2",
"title": "Textbook Decisions",
"pts": 15,
"topic": "decisions",
"q": [
"img/ai/ss20-retake-05-q.webp"
],
"a": [
"img/ai/ss20-retake-05-a.webp"
],
"text": "Problem 2.2 (Textbook Decisions) 15 pt Abby has to decide whether to buy Russell&Norveig for 100$. There are three boolean variables involved in this decision: B indicating whether Abby buys the book, M indicating whether Abby knows the material in the book perfectly anyway and P indicating that Abby passes the course. Additionally, we use a utility node U. Abby's utility function is additive, so U(B) = −100. Furthermore, she evaluates passing the course with a utility of U(P) = 2000. The course has an open book nal exam, so B and P are not independent given M. Assume the conditional probabilities P(P|B, M), P(P|B, ¬M), P(P|¬B, M), P(P|¬B, ¬M), P(M|B), P(M|¬B) are given. 1. Draw the decision network for this problem. 2. Explain precisely how to compute the utility of buying the book."
},
{
"id": "ss20-retake-06",
"exam": "ss20-retake",
"num": "3.1",
"title": "Markov Decision Procedures",
"pts": 12,
"topic": "mdp",
"q": [
"img/ai/ss20-retake-06-q.webp"
],
"a": [
"img/ai/ss20-retake-06-a.webp"
],
"text": "Problem 3.1 (Markov Decision Procedures) 12 pt 1. What are the mathematical components of an unambiguous Markov decision proce- dure? 2. What is the Bellman equation and what algorithm is it used for? How does that algorithm work? 3. What is the di\u001berence between partially observable MDPs and normal MDPs?"
},
{
"id": "ss20-retake-07",
"exam": "ss20-retake",
"num": "3.2",
"title": "Stock Market Predictions",
"pts": 10,
"topic": "hmm",
"q": [
"img/ai/ss20-retake-07-q.webp"
],
"a": [
"img/ai/ss20-retake-07-a.webp"
],
"text": "Problem 3.2 (Stock Market Predictions) 10 pt You bought SpaceY stock recently and try to predict whether to buy more or sell. The stock market is in one of two possible states; bull state or bear state. In a bull state, it will (in the long term) be advantageous to buy stock; in a bear state it will be more advantageous to sell. If the market is in a bull state, the probability it will still be in a bull state tomorrow is 60%. If it is in a bear state, the probability it will remain so tomorrow is 80%. 1. If we consider this as a hidden Markov model, what are the random variable, its domain, and its transition matrix T? 2. In terms of the stock market example, explain what probabilities are computed by prediction, ltering and smoothing. You do not need to give the formulas. This page was intentionally left blank for extra space"
},
{
"id": "ss20-retake-08",
"exam": "ss20-retake",
"num": "4.1",
"title": "Sunbathing",
"pts": 12,
"topic": "learning",
"q": [
"img/ai/ss20-retake-08-q.webp"
],
"a": [
"img/ai/ss20-retake-08-a.webp"
],
"text": "Problem 4.1 (Sunbathing) 12 pt Eight people go sunbathing. They are categorized by the attributes Hair and Lotion and the result of whether they got sunburned. Name Hair Lotion Result: Sunburned Sarah Light No Yes Dana Light Yes No Dark Yes No Alex Annie Light No Yes Julie Light No No Pete Dark No No Dark No No John Ruth Light No No 1. Which quantity does the information theoretic decision tree learning algorithm use to pick the attribute to split on? 2. Compute that quantity for the attributes Hair and Lotion. (Simplify as much as you can without computing logarithms.) 3. Assuming the logarithms are computed, how does the algorithm pick the attribute?"
},
{
"id": "ss20-retake-09",
"exam": "ss20-retake",
"num": "4.2",
"title": "XOR Neural Network",
"pts": 8,
"topic": "learning",
"q": [
"img/ai/ss20-retake-09-q.webp"
],
"a": [
"img/ai/ss20-retake-09-a.webp"
],
"text": "Problem 4.2 (XOR Neural Network) 8 pt Consider the following neural network with  inputs a1 and a2 \u001a 1 if Σjwjiaj > bi  units 3, 4, 5 with activation functions such that ai ← 0 otherwise  weights wij as given by the labels on the edges 1 1 3 −1 1 5 1 1 2 4 −1 5 pt 1. Assume b1 = b2 = b3 = 0 and inputs a1 = a2 = 1. What are the resulting activations a3, a4, and a5? 3 pt 2. Choose appropriate values for b1, b2, and b3 such that the network implements the XOR function."
},
{
"id": "ss20-retake-10",
"exam": "ss20-retake",
"num": "4.3",
"title": "Overfitting",
"pts": 3,
"topic": "learning",
"q": [
"img/ai/ss20-retake-10-q.webp"
],
"a": [
"img/ai/ss20-retake-10-a.webp"
],
"text": "Problem 4.3 (Over tting) 3 pt Explain what over tting means and why we want to avoid it."
},
{
"id": "ss20-retake-11",
"exam": "ss20-retake",
"num": "4.4",
"title": "Information Theory",
"pts": 5,
"topic": "learning",
"q": [
"img/ai/ss20-retake-11-q.webp"
],
"a": [
"img/ai/ss20-retake-11-a.webp"
],
"text": "Problem 4.4 (Information Theory) 5 pt Consider the learning curve, which gives the percentage of correct answers on the test set in terms of the size of the training set. 1. Informally describe the typical shape of this curve. 2. In practice, does the correctness commonly reach 100%? Brie y justify your answer. This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-01",
"exam": "ws1920-exam",
"num": "1.1",
"title": "Girls are witches",
"pts": 6,
"topic": "prolog",
"q": [
"img/ai/ws1920-exam-01-q.webp"
],
"a": [
"img/ai/ws1920-exam-01-a.webp"
],
"text": "6 pt Problem 1.1 (Girls are witches) Consider the following logic argument (after Monty Python): • A witch is a female who burns. • Things burn - because they’re made of wood. • Wood ﬂoats. • What else ﬂoats on water? A duck. • If something has the same weight as a duck it must ﬂoat. • A duck and scales are fetched. A girl and the duck balance perfectly. 1. Write the given statements as a ProLog knowledge base. 2. How would you check whether – according to this knowledge base – a particular girl Mary is a witch? 3. Justify whether Mary is a witch – according to your knowledge base."
},
{
"id": "ws1920-exam-02",
"exam": "ws1920-exam",
"num": "1.2",
"title": "Prolog Fibonacci",
"pts": 6,
"topic": "prolog",
"q": [
"img/ai/ws1920-exam-02-q.webp"
],
"a": [
"img/ai/ws1920-exam-02-a.webp"
],
"text": "6 pt Problem 1.2 (Prolog Fibbonaci) Write a ProLog program which computes the n-th Fibonacci number. This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-03",
"exam": "ws1920-exam",
"num": "2.1",
"title": "Search",
"pts": 2,
"topic": "search",
"q": [
"img/ai/ws1920-exam-03-q.webp"
],
"a": [
"img/ai/ws1920-exam-03-a.webp"
],
"text": "2 pt Problem 2.1 Does a ﬁnite state space always lead to a ﬁnite search tree? How about a ﬁnite space state that is a tree? Justify your answers."
},
{
"id": "ws1920-exam-04",
"exam": "ws1920-exam",
"num": "2.2",
"title": "Relaxed Problem",
"pts": 8,
"topic": "planning",
"q": [
"img/ai/ws1920-exam-04-q.webp"
],
"a": [
"img/ai/ws1920-exam-04-a.webp"
],
"text": "8 pt Problem 2.2 (Relaxed Problem) The relaxed version of a search problem P is a problem P ′ with the same states as P, such that any solution of P is also a solution of P ′. More precisely, if s′ is a successor of s in P, it is also a successor in P ′ with the same cost. Prove or refute that for any state s, the cost c′(s) of the optimal path between s and the goal in P ′ is an admissible A∗heuristic for P. Hint: Think about the graphical representation of the problems."
},
{
"id": "ws1920-exam-05",
"exam": "ws1920-exam",
"num": "2.3",
"title": "Uninformed search",
"pts": 4,
"topic": "search",
"q": [
"img/ai/ws1920-exam-05-q.webp"
],
"a": [
"img/ai/ws1920-exam-05-a.webp"
],
"text": "4 pt Problem 2.3 (Uninformed search) Apply uniform cost search and iterative deepening on the following tree exhaustively (the goal is not node G!). A 2 1 B C 2 1 3 2 D E F G 2 1 H I 1 J List the nodes in the order they are expanded for uniform cost search and iterative deepening. For iterative deepening, write out each iteration in a new line. For uniform cost, assume that when nodes have the same cost, they get expanded left to right. 1. Iterative deepening: 2. Uniform cost: This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-06",
"exam": "ws1920-exam",
"num": "3.1",
"title": "Game Tree",
"pts": 10,
"topic": "games",
"q": [
"img/ai/ws1920-exam-06-q.webp"
],
"a": [
"img/ai/ws1920-exam-06-a.webp"
],
"text": "10 pt Problem 3.1 (Game Tree) Consider the following game tree. Assume it is the maximizing player’s turn to move. The values at the leaves are the static evaluation function values of the states at each of those nodes. A B C D E F G H I J K Q L M N O P R S T U V W X Y Z 4 8 9 3 2 -2 9 -1 8 4 3 6 5 7 1 4 pt 1. Label each non-leaf node with its minimax value. 1 pt 2. Which move would be selected by Max? 3 pt 3. List the nodes that the alpha-beta algorithm would prune (i.e., not visit). Assume children of a node are visited left-to-right. 2 pt 4. In general (i.e., not just for the tree shown above), if we traverse a game tree by visiting children in right-to-left order instead of left-to-right, can this result in a change to (a) the minimax value computed at the root? (b) The number of nodes pruned by the alpha-beta algorithm? This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-07",
"exam": "ws1920-exam",
"num": "4.1",
"title": "Constraint Satisfaction Problems & Inference",
"pts": 16,
"topic": "csp",
"q": [
"img/ai/ws1920-exam-07-q.webp"
],
"a": [
"img/ai/ws1920-exam-07-a.webp"
],
"text": "16 pt Problem 4.1 Consider solving the 4-queens problem as a constraint satisfaction problem. That is, place 4 queens on a 4 × 4 board such that no queen is in the same row, column or diagonal as any other queen. One way to formulate this problem is to have a variable for each queen, and binary constraints between each pair of queens indicating that they cannot be in the same row, column or diagonal. Assuming the i-th queen is put somewhere in the i-th column, then the possible values in the domain for each variable are the row numbers in which it could be placed. Say we initially assign queen Q1 the unique value 3, meaning Q1 is placed in column 1 and row 3. This results in an initial constraint graph given by the set of candidate values of each variable is shown inside the node: Q1 ∈{3} Q2 ∈{1, 2, 3, 4} Q3 ∈{1, 2, 3, 4} Q4 ∈{1, 2, 3, 4} 4 pt 1. Apply forward checking and give the remai"
},
{
"id": "ws1920-exam-08",
"exam": "ws1920-exam",
"num": "5.1",
"title": "Natural Deduction",
"pts": 7,
"topic": "fol",
"q": [
"img/ai/ws1920-exam-08-q.webp"
],
"a": [
"img/ai/ws1920-exam-08-a.webp"
],
"text": "7 pt Problem 5.1 (Natural Deduction) Prove (or disprove) the validity of the following formulae in Natural Deduction: 2 pt 1. ((P ⇒Q) ∧P) ⇒Q 5 pt 2. (¬Q ⇒¬P) ⇒(P ⇒¬¬Q) This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-09",
"exam": "ws1920-exam",
"num": "5.2",
"title": "First-Order Tableau",
"pts": 5,
"topic": "fol",
"q": [
"img/ai/ws1920-exam-09-q.webp"
],
"a": [
"img/ai/ws1920-exam-09-a.webp"
],
"text": "5 pt Problem 5.2 (First-Order Tableau) Prove or refute the following formula using the ﬁrst-order free variable tableaux calculus. 1 and f ∈Σf We have P, R ∈Σp 1. (∀X P(X) ⇒R(f(X))) ⇒(∃X P(X)) ⇒(∃Y R(Y ))"
},
{
"id": "ws1920-exam-10",
"exam": "ws1920-exam",
"num": "5.3",
"title": "Unification",
"pts": 3,
"topic": "fol",
"q": [
"img/ai/ws1920-exam-10-q.webp"
],
"a": [
"img/ai/ws1920-exam-10-a.webp"
],
"text": "3 pt Problem 5.3 (Uniﬁcation) Give a most general uniﬁer of the terms A = f(X, g(Y, X)) and B = f(Y, Z). Give one more uniﬁer that is NOT most general and justify why it is not."
},
{
"id": "ws1920-exam-11",
"exam": "ws1920-exam",
"num": "6.1",
"title": "Tableau-Calculus for ALC",
"pts": 7,
"topic": "kr",
"q": [
"img/ai/ws1920-exam-11-q.webp"
],
"a": [
"img/ai/ws1920-exam-11-a.webp"
],
"text": "7 pt Problem 6.1 (Tableau-Calculus for ALC) Prove that the following concept is inconsistent using TALC: (∀takes GLOIN ⊔∀takes AI1) ⊓∃takes (AI1 ⊓GLOIN) Remember that in ALC quantiﬁers bind tightly, so ∀takes GLOIN ⊔∀takes AI1 means (∀takes GLOIN) ⊔(∀takes AI1). Hint: Use the judgment x: C in TALC, where C is the concept above. This page was intentionally left blank for extra space"
},
{
"id": "ws1920-exam-12",
"exam": "ws1920-exam",
"num": "7.1",
"title": "Planning",
"pts": 18,
"topic": "planning",
"q": [
"img/ai/ws1920-exam-12-q.webp"
],
"a": [
"img/ai/ws1920-exam-12-a.webp"
],
"text": "18 pt Problem 7.1 Consider the following problem. A fused bulb hangs out of reach from the ceiling. A robot needs to repair the bulb. The room also contains a box. Pushing that box into the correct position, and climbing onto the box, will bring the bulb into reach for the robot. The exercise is to model this problem as a STRIPS planning task. In doing so, assume the following framework. The robot is currently at position “A”, the fused bulb is at position “B”, and the box is at position “C”. The robot and box are at the same height “Low”, the fused bulb is at height “High”. By climbing onto the box, the robot changes from “Low” to “High”; vice versa when climbing oﬀthe box. The actions available for the robot are “Go” from one place to another (only possible if the robot is at “Low”), “Push” an object from one place to another (only possible if the robot and object are at “Low”), “Climb"
},
{
"id": "ws1920-retake-01",
"exam": "ws1920-retake",
"num": "1.1",
"title": "A PROLOG warm-up",
"pts": 4,
"topic": "prolog",
"q": [
"img/ai/ws1920-retake-01-q.webp"
],
"a": [],
"text": "4 pt Problem 1.1 (A PROLOG warm-up) Given as a ProLog fragment we have clauses for natural numbers. nat(zero). nat(s(X)):−nat(X). Write unary predicates even/1 and odd/1 with the obvious meanings as well as a binary predicate leq for the “less or equal” relation on natural numbers."
},
{
"id": "ws1920-retake-02",
"exam": "ws1920-retake",
"num": "1.2",
"title": "Query for Ancestry",
"pts": 4,
"topic": "prolog",
"q": [
"img/ai/ws1920-retake-02-q.webp"
],
"a": [],
"text": "4 pt Problem 1.2 (Query for Ancestry) Write the following facts in ProLog, write a ProLog predicate ancestor/2, and query the database to ﬁnd out whether Helen is Harry’s ancestor. To write down the facts, only use the predicates mother/2 and father/2. • Helen is Saul’s mother, • Saul is James’ father, • James is Harry’s father. Hint: It may be a good idea to write a parent/2 predicate. Only use it to write the predicate ancestor/2."
},
{
"id": "ws1920-retake-03",
"exam": "ws1920-retake",
"num": "2.1",
"title": "Search in a graph",
"pts": 8,
"topic": "search",
"q": [
"img/ai/ws1920-retake-03-q.webp"
],
"a": [],
"text": "8 pt Problem 2.1 (Search in a graph) Look at the following graph and complete the tables below. S is the start state and G is the goal state, the step costs are given as labels on the edges. In the table below, enter the labels of the nodes in the order they are visited by the respective search strategy. Remember that the search ends once the goal state is visited. If two nodes have equal chances to be visited, take the leftmost one ﬁrst. Search method Sequence of nodes BFS DFS Uniform cost Iterative deepening (step size 2) In the table below, complete the table with Yes or No for the respective search strategies and properties. Property BFS DFS Uniform Cost Iterative Deepening Optimal Complete"
},
{
"id": "ws1920-retake-04",
"exam": "ws1920-retake",
"num": "2.2",
"title": "Admissibility limits",
"pts": 5,
"topic": "search",
"q": [
"img/ai/ws1920-retake-04-q.webp"
],
"a": [],
"text": "5 pt Problem 2.2 (Admissibility limits) The condition for a heuristic h(n) to be admissible is that for all nodes n holds that (0 ≤h(n) ≤h∗(n)), where h∗(n) is the true cost from n to goal. What happens when for all nodes, h(n) = 0 and when h(n) = h∗(n) ?"
},
{
"id": "ws1920-retake-05",
"exam": "ws1920-retake",
"num": "2.3",
"title": "A* vs. Greedy",
"pts": 5,
"topic": "search",
"q": [
"img/ai/ws1920-retake-05-q.webp"
],
"a": [],
"text": "5 pt Problem 2.3 (Astar vs. Greedy) Shortly explain the principle of operation of the A* search. Explain (in few sentences) how it diﬀers from the greedy search?"
},
{
"id": "ws1920-retake-06",
"exam": "ws1920-retake",
"num": "3.1",
"title": "Game Tree",
"pts": 10,
"topic": "games",
"q": [
"img/ai/ws1920-retake-06-q.webp"
],
"a": [],
"text": "10 pt Problem 3.1 (Game Tree) Consider the following game tree. Assume it is the maximizing player’s turn to move. The values under the leaves are the static evaluation function values of the states at each of those nodes. A B C D E F G H J K L 4 5 6 3 8 M N O P 3 2 7 9 3 pt 1. What is the minimax value of node A? 1 pt 2. Which move would be selected by Max? 4 pt 3. List the nodes that the alpha-beta algorithm would prune (i.e., not visit). Assume children of a node are visited left-to-right. 2 pt 4. In general (i.e., not just for the tree shown above), if we traverse a game tree by visiting children in right-to-left order instead of left-to-right, can this result in a change to (a) the minimax value computed at the root? (b) The number of nodes pruned by the alpha-beta algorithm? This page was intentionally left blank for extra space"
},
{
"id": "ws1920-retake-07",
"exam": "ws1920-retake",
"num": "4.1",
"title": "Arc consistency",
"pts": 5,
"topic": "csp",
"q": [
"img/ai/ws1920-retake-07-q.webp"
],
"a": [],
"text": "5 pt Problem 4.1 (Arc consistency) Deﬁne the concept of arc consistency."
},
{
"id": "ws1920-retake-08",
"exam": "ws1920-retake",
"num": "4.2",
"title": "Scheduling CS Classes",
"pts": 10,
"topic": "csp",
"q": [
"img/ai/ws1920-retake-08-q.webp"
],
"a": [],
"text": "10 pt Problem 4.2 (Scheduling CS Classes) You are in charge of scheduling for computer science classes that meet Mondays, Wednes- days and Fridays. There are 5 classes that meet on these days and 3 professors who will be teaching these classes. You are constrained by the fact that each professor can only teach one class at a time. The classes are: • Class 1 - Intro to Artiﬁcial Intelligence: meets 8:30-9:30am, • Class 2 - Intro to Programming: meets 8:00-9:00am, • Class 3 - Natural Language Processing: meets 9:00-10:00am, • Class 4 - Machine Learning: meets 9:30-10:30am, • Class 5 - Computer Vision: meets 9:00-10:00am. The professors are: • Professor A, who is available to teach Classes 1, 2, 3, 4, 5. • Professor B, who is available to teach Classes 3 and 4. • Professor C, who is available to teach Classes 2, 3, 4, and 5. 3 pt 1. Formulate this problem as a CSP problem in which there is "
},
{
"id": "ws1920-retake-09",
"exam": "ws1920-retake",
"num": "5.1",
"title": "Natural Deduction",
"pts": 8,
"topic": "fol",
"q": [
"img/ai/ws1920-retake-09-q.webp"
],
"a": [],
"text": "8 pt Problem 5.1 (Natural Deduction) Prove the validity of the following formulae in Natural Deduction. Do not forget to mark your assumptions! 4 pt 1. (A ∨B) ⇒(B ∨A) Recall that case distinction can be done with ∨-Elimination. 4 pt 2. (A ⇒B) ⇒((B ⇒C) ⇒(A ⇒C))"
},
{
"id": "ws1920-retake-10",
"exam": "ws1920-retake",
"num": "5.2",
"title": "First-Order Tableaux",
"pts": 7,
"topic": "fol",
"q": [
"img/ai/ws1920-retake-10-q.webp"
],
"a": [],
"text": "7 pt Problem 5.2 (First-Order Tableaux) Prove or refute the following formulae using the ﬁrst-order free variable tableaux calculus. We have P, Q ∈Σp 1. (∀X P(X) ⇒Q(X)) ⇒((∀Y P(Y )) ⇒(∀Z Q(Z))) This page was intentionally left blank for extra space"
},
{
"id": "ws1920-retake-11",
"exam": "ws1920-retake",
"num": "6.1",
"title": "Tableau-Calculus for ALC",
"pts": 7,
"topic": "kr",
"q": [
"img/ai/ws1920-retake-11-q.webp"
],
"a": [],
"text": "7 pt Problem 6.1 (Tableau-Calculus for ALC) Prove that the following concept is inconsistent using TALC: (∀takes GLOIN ⊔∀takes AI1) ⊓∃takes (AI1 ⊓GLOIN) Remember that in ALC quantiﬁers bind tightly, so ∀takes GLOIN ⊔∀takes AI1 means (∀takes GLOIN) ⊔(∀takes AI1). Hint: Use the judgment x: C in TALC, where C is the concept above. This page was intentionally left blank for extra space"
},
{
"id": "ws1920-retake-12",
"exam": "ws1920-retake",
"num": "7.1",
"title": "Planning Bike Repair",
"pts": 10,
"topic": "planning",
"q": [
"img/ai/ws1920-retake-12-q.webp"
],
"a": [],
"text": "10 pt Problem 7.1 (Planning Bike Repair) Consider the following problem. A bicycle has a front wheel and a back wheel installed and both wheels have a ﬂat tire. A robot needs to repair the bicycle. The room also contains a tire pump and a box with all the other equipment needed by the robot to repair a bicycle. The robot can repair a wheel with the help of the box and the tire pump when the robot and the three objects are at the same position. The bicycle is repaired when the robot has done a ﬁnal overall check which requires both tires to be repaired and to be installed on the bicycle again. For this check, the box is also needed at the same position as the bicycle and the robot. The exercise is to model this problem as a STRIPS planning task. In doing so, assume the following framework. The robot is currently at position “A”, the bicycle is at position “B”, and the “Frontwheel” and the"
},
{
"id": "ai1-a1-01",
"exam": "ai1-a1",
"num": "1.1",
"title": "Basic Prolog Functions",
"pts": null,
"topic": "prolog",
"q": [
"img/ai/ai1-a1-01-q.webp"
],
"a": [
"img/ai/ai1-a1-01-a.webp"
],
"text": "Problem 1.1 (Basic Prolog Functions) Implement the functions listed below in Prolog. Note that many of them are built-in, but we ask you create your own predicate. 1. a predicate reversing a list Test case: ?- myReverse([1,2,3,4,2,5],R). R = [5, 2, 4, 3, 2, 1]. 2. a predicate removing multiple occurrences of elements in a list Test case: ?- removeDuplicates([1,1,1,1,2,2,3,4,1,2,7],A). A = [1, 2, 3, 4, 7]. Hint: You may want to implement a helper predicate delete(X,LS,RS), that removes all instances of X in LS and returns the result in RS. 3. a predicate for zipping two lists zip takes two lists and outputs a list of pairs (represented as 2-element lists) of elements at the same index in the two lists. If the lists do not have the same length, the zipped list contains only as many pairs as the shorter list. Create a Prolog predicate with 3 arguments: the first two are the two lists to zip"
},
{
"id": "ai1-a1-02",
"exam": "ai1-a1",
"num": "1.2",
"title": "Prolog",
"pts": null,
"topic": "prolog",
"q": [
"img/ai/ai1-a1-02-q.webp"
],
"a": [
"img/ai/ai1-a1-02-a.webp"
],
"text": "Problem 1.2 1. Program a Prolog predicate uadd for addition and umult for multiplication in unary representation. Hint: The number 3 in unary representation is the Prolog term s(s(s(o))), i.e. application of the arbitrary function s to an arbitrary argument o iterated three times. Hint: Note that Prolog does not allow you to program (binary) functions, so you must come up with a three-place predicate. You should use add(X,Y,Z) to mean 𝑋+𝑌= 𝑍and program the recursive equations 𝑋+0 = 𝑋(base case) and 𝑋+ 𝑠(𝑌) = 𝑠(𝑋+ 𝑌). 2. Write a Prolog predicate u b that computes the 𝑛th Fibonacci Number (0, 1, 1, 2, 3, 5, 8, 13,...add the last two to get the next), using the addition predicate above. If you have mastered addition and multiplication, feel free to try your hands on exponentiation as well."
},
{
"id": "ai1-a1-03",
"exam": "ai1-a1",
"num": "1.3",
"title": "Binary Tree",
"pts": null,
"topic": "prolog",
"q": [
"img/ai/ai1-a1-03-q.webp"
],
"a": [
"img/ai/ai1-a1-03-a.webp"
],
"text": "Problem 1.3 (Binary Tree) A binary tree of (in this case) natural numbers is inductively defined as either • an expression of the form tree(n,t1,t2) where n is a natural number (the label of the node) and t1 and t2 are themselves binary trees (the children of that node) • or nil for the empty tree. (Normally a tree cannot be empty, but it is more convenient here to allow an empty tree as well.) In particular, the nodes of the form tree(n,nil,nil) are the leaf nodes of the tree, the others are the inner nodes. An example tree in Prolog would be: tree(1,tree(2,nil,nil),tree(2,nil,nil)) 1. Write a Prolog predicate construct that constructs a binary tree out of a list of (distinct) numbers such that for every subtree tree(n,t1,t2) all values in t1 are smaller than n and all values in t2 are larger than n. Note that there are usually multiple such trees for every list. One example is: ?- cons"
},
{
"id": "ai1-a2-01",
"exam": "ai1-a2",
"num": "2.1",
"title": "Agents",
"pts": null,
"topic": "agents",
"q": [
"img/ai/ai1-a2-01-q.webp"
],
"a": [],
"text": "Problem 2.1 For each of the following agent architectures, develop a PEAS description of the task environment. Additionally, characterize the environments of these agents according to the properties discussed in the lecture. Where not “obvious”, justify your choice with a short sentence. Finally, choose suitable designs for the agents. 1. Robot soccer player 2. Internet book-shop agent (that is: an agent for book shops that stocks up on books depending on demand) 3. Autonomous Mars rover 4. Mathematical theorem prover 5. First-person shooter (Counterstrike, Unreal Tournament etc.)"
},
{
"id": "ai1-a2-02",
"exam": "ai1-a2",
"num": "2.2",
"title": "Agents",
"pts": null,
"topic": "agents",
"q": [
"img/ai/ai1-a2-02-q.webp"
],
"a": [
"img/ai/ai1-a2-02-a.webp"
],
"text": "Problem 2.2 Explain the difference between agent function and agent program. How many agent programs can there be for a given agent function?"
},
{
"id": "ai1-a2-03",
"exam": "ai1-a2",
"num": "2.3",
"title": "Agents",
"pts": null,
"topic": "agents",
"q": [
"img/ai/ai1-a2-03-q.webp"
],
"a": [
"img/ai/ai1-a2-03-a.webp"
],
"text": "Problem 2.3 Explain the commonalities of and the differences between the performance mea- sure and the utility function."
},
{
"id": "ai1-a2-04",
"exam": "ai1-a2",
"num": "2.4",
"title": "Towers of Hanoi",
"pts": null,
"topic": "agents",
"q": [
"img/ai/ai1-a2-04-q.webp"
],
"a": [
"img/ai/ai1-a2-04-a.webp"
],
"text": "Problem 2.4 (Towers of Hanoi) The Towers of Hanoi is a puzzle. It consists of three pegs (𝐴, 𝐵, and 𝐶) and a number of disks of different sizes, which can slide onto any peg. The puzzle starts with the disks in a stack in ascending order of size on one peg, the smallest at the top, thus making a conical shape. The objective of the puzzle is to move all disks from peg 𝐴to peg 𝐵, while obeying the following rules: 1. only one disk can be moved at a time, 2. each move consists of taking the upper disk from one of the stacks and placing it on top of another stack or on an empty peg, 3. no larger disk may be placed on top of a smaller disk. The idea of the algorithm (for 𝑁> 1) is to move the top 𝑁−1 disks onto the auxiliary peg, then move the bottom disk to the destination peg, and finally moving the remaining 𝑁−1 disks from the auxiliary peg to the destination peg. 1. Write a Prolog predicat"
},
{
"id": "ai1-a3-01",
"exam": "ai1-a3",
"num": "3.1",
"title": "Search Algorithms",
"pts": null,
"topic": "search",
"q": [
"img/ai/ai1-a3-01-q.webp"
],
"a": [
"img/ai/ai1-a3-01-a.webp"
],
"text": "Problem 3.1 (Search Algorithms) Consider the following directed graph: 𝐴∶10 1 6 3 𝐵∶5 𝐶∶6 6 1 2 2 1 𝐷∶7 𝐸∶5 𝐹∶7 𝐺∶3 1 5 8 4 1 5 𝐻∶4 𝐼∶0 Every node is labeled with 𝑛∶ℎ(𝑛) where 𝑛is the identifier of the node and ℎ(𝑛) is the heuristic for estimating the cost from 𝑛to a goal node. Every edge is labeled with its actual cost. 1. Assume that 𝐼is the goal node. Argue whether or not the heuristic is admis- sible. As presented in the notes, the same state may be inserted into the fringe mul- tiple times if it is encountered along multiple paths. The second insertion may happen before or after the first one has been expanded. • before: Here both nodes are in the fringe at the same time, and a practical implementation can easily remove duplicates from the fringe as follows: – DFS: keep the later node – BFS: keep the earlier node – UCS, 𝐴∗: keep the node with the lower cost – greedy: keep either nod"
},
{
"id": "ai1-a3-02",
"exam": "ai1-a3",
"num": "3.2",
"title": "Formally Modeling a Search Problem",
"pts": null,
"topic": "search",
"q": [
"img/ai/ai1-a3-02-q.webp"
],
"a": [
"img/ai/ai1-a3-02-a.webp"
],
"text": "Problem 3.2 (Formally Modeling a Search Problem) Consider the Towers of Hanoi for 7 disks initially stacked on peg A. Is this problem deterministic? Is it fully observable? Formally model it as a search problem in the sense of the mathematical definition from the slides. Explain how your mathematical definition models the problem. Note that the formal model only defines the problem — we are not looking for solutions here. Note that modeling the problem corresponds to defining it in a programming language, except that we use mathematics instead of a programminglanguage. Then explaining the model corresponds to documenting your implementation."
},
{
"id": "ai1-a3-03",
"exam": "ai1-a3",
"num": "3.3",
"title": "Heuristic Searches",
"pts": null,
"topic": "search",
"q": [
"img/ai/ai1-a3-03-q.webp"
],
"a": [
"img/ai/ai1-a3-03-a.webp"
],
"text": "Problem 3.3 (Heuristic Searches) Consider the graph of Romanian cities with edges labeled with costs 𝑐(𝑚, 𝑛) of going from 𝑚to 𝑛. 𝑐(𝑚, 𝑛) is always bigger than the straight-line distance from 𝑚 to 𝑛. 𝑐(𝑚, 𝑛) is infinite if there is no edge. Our search algorithm keeps: • a list 𝐸of expanded nodes 𝑛together with the cost 𝑔(𝑛) of the cheapest path to 𝑛found so far, • a fringe 𝐹containing the unexpanded neighbors of expanded nodes. We want to find a cheap path from Lugoj to Bucharest. Initially, 𝐸is empty, and 𝐹contains only Lugoj. We terminate if 𝐸contains Bucharest. Expansion of a node 𝑛in 𝐹moves it from 𝐹to 𝐸and adds to 𝐹every neighbor of 𝑛that is not already in 𝐸or 𝐹. We obtain 𝑔(𝑛) by minimizing 𝑔(𝑒) + 𝑐(𝑒, 𝑛) over expanded nodes 𝑒. As a heuristic ℎ(𝑛), we use the straight-line distance from 𝑛to Bucharest as given by the table in the lectures. Explain how the following algorithms choose"
},
{
"id": "ai1-a3-04",
"exam": "ai1-a3",
"num": "3.4",
"title": "Heuristics",
"pts": null,
"topic": "search",
"q": [
"img/ai/ai1-a3-04-q.webp"
],
"a": [
"img/ai/ai1-a3-04-a.webp"
],
"text": "Problem 3.4 (Heuristics) Consider heuristic search with heuristic ℎ. 1. Briefly explain what is the same and what is different between 𝐴∗search and greedy search regarding the decision which node to expand next. 2. Is the constant function ℎ(𝑛) = 0 an admissible heuristic for 𝐴∗search?"
},
{
"id": "ai1-a3-05",
"exam": "ai1-a3",
"num": "3.5",
"title": "Tree Search in ProLog",
"pts": null,
"topic": "search",
"q": [
"img/ai/ai1-a3-05-q.webp"
],
"a": [
"img/ai/ai1-a3-05-a.webp"
],
"text": "Problem 3.5 (Tree Search in ProLog) Implement the following tree search algorithms in Prolog: 1. BFS 2. DFS 3. Iterative Deepening (with step size 1) Remarks: • In the lectures, we talked about expanding nodes. That is relevant in many AI applications where the tree is not built yet (and maybe even too big to hold in memory), such as game trees in move-based games or decision trees of agents interacting with an environment. In those cases, when visiting a node, we have to expand it, i.e., compute what its children are. In this problem, we work with smaller trees where the search algorithm re- ceives the fully expanded tree as input. The algorithm must still visit every node and perform some operation on it — the search algorithm determines in which order the nodes are visited. In our case, the operation will be to write out the label of the node. • In the lectures, we worked with goal no"
},
{
"id": "ai1-a4-01",
"exam": "ai1-a4",
"num": "4.1",
"title": "Games for Adversarial Search",
"pts": null,
"topic": "games",
"q": [
"img/ai/ai1-a4-01-q.webp"
],
"a": [],
"text": "Problem 4.1 (Games for Adversarial Search) Consider the following properties a game can have. A 2 players alternating moves I discrete state space C players have complete information about state F finite number of move options per state E deterministic successor states n T games guaranteed to terminate U terminal state has zero-sum utility. For each of the following games, state whether the game violates the property; fill in the corresponding letters (no spaces) into the box or write \"none\". 1. 2-player poker (until one player is bankrupted): 2. Backgammon: 3. Wrestling (one 5 minute round): 4. Connect Four: 5. Rock-Paper-Scissors (with a repeat to break ties): 6. Meta-Game (player 1’s first move is to choose a game that satisfies all proper- ties, subsequent moves play that game):"
},
{
"id": "ai1-a4-02",
"exam": "ai1-a4",
"num": "4.2",
"title": "Game Tree",
"pts": null,
"topic": "games",
"q": [
"img/ai/ai1-a4-02-q.webp"
],
"a": [
"img/ai/ai1-a4-02-a.webp"
],
"text": "Problem 4.2 (Game Tree) Consider the following game tree. Assume it is the maximizing player’s turn to move. The values at the leaves are the evaluation function values of the states at each of those nodes. A B D C J E F H I K G Q U N V W L M P R T X Y Z O S 5 7 8 9 3 9 8 3 6 4 2 -2 -1 4 1 1. Compute the minimax game value of nodes A, B, C, and D. 2. Max would select move 3. List the nodes that the alpha-beta algorithm would prune (i.e., not visit). As- sume children of a node are visited left-to-right. 4. What reordering of the evaluation function values at the bottom would prune as many branches as possible?"
},
{
"id": "ai1-a4-03",
"exam": "ai1-a4",
"num": "4.3",
"title": "Minimax Applicability",
"pts": null,
"topic": "games",
"q": [
"img/ai/ai1-a4-03-q.webp"
],
"a": [
"img/ai/ai1-a4-03-a.webp"
],
"text": "Problem 4.3 (Minimax Applicability) Consider the following game: • Initially, 2 players have 10 tokens each, and there is an empty bag of tokens in the center. • The players take turns either putting an odd number of tokens into the bag or taking a non-zero even number of tokens from the bag. • A player loses if they have no more tokens. Explain why minimax can/cannot be used to find a perfect strategy for this game."
},
{
"id": "ai1-a4-04",
"exam": "ai1-a4",
"num": "4.4",
"title": "Minimax Search in ProLog",
"pts": null,
"topic": "games",
"q": [
"img/ai/ai1-a4-04-q.webp"
],
"a": [
"img/ai/ai1-a4-04-a.webp"
],
"text": "Problem 4.4 (Minimax Search in ProLog) Consider the following game: 1. There is a pile of 𝑛matches in the middle. 2. Two players alternate taking away 1, 2, or 3 matches. 3. The winner is whoever takes the last match. Solve this game (for all values of 𝑛) by implementing the minimax algorithm in Prolog. Specifically, implement exactly the following • a Prolog predicate value(S,P) that holds if player P wins from initial state S, • where the Prolog constructor state(N,P) represents the game state with N remaining matches and player P going next, • where we represent players P using 1 for the starting player and −1 for the opponent. Note: A partial solution will be explained in the tutorials, especially the use of \\+ for negation-as-failure and ! for cut."
},
{
"id": "ai1-a5-01",
"exam": "ai1-a5",
"num": "5.1",
"title": "Scheduling CS Classes",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a5-01-q.webp"
],
"a": [
"img/ai/ai1-a5-01-a.webp"
],
"text": "Problem 5.1 (Scheduling CS Classes) You are in charge of scheduling for computer science classes that meet Mon- days, Wednesdays and Fridays. There are 5 classes that meet on these days and 3 professors who will be teaching these classes. You are constrained by the fact that each professor can only teach one class at a time. The classes are: • Class 1 - Intro to Programming: meets from 8:00-9:00am • Class 2 - Intro to Artificial Intelligence: meets from 8:30-9:30am • Class 3 - Natural Language Processing: meets from 9:00-10:00am • Class 4 - Computer Vision: meets from 9:00-10:00am • Class 5 - Machine Learning: meets from 9:30-10:30am The professors are: • Professor A, who is available to teach Classes 3 and 4. • Professor B, who is available to teach Classes 2, 3, 4, and 5. • Professor C, who is available to teach Classes 1, 2, 3, 4, 5. 1. Formulate this problem as a constraint network i"
},
{
"id": "ai1-a5-02",
"exam": "ai1-a5",
"num": "5.2",
"title": "CSP as a Search Problem",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a5-02-q.webp"
],
"a": [
"img/ai/ai1-a5-02-a.webp"
],
"text": "Problem 5.2 (CSP as a Search Problem) We consider a constraint network 𝑃∶= ⟨𝑉, 𝐷, 𝐶⟩with • a set 𝑉of variables • a family 𝐷of domains 𝐷𝑣for 𝑣∈𝑉 • a family 𝐶of constraints 𝐶𝑢𝑣⊆𝐷𝑢× 𝐷𝑣for 𝑢, 𝑣∈𝑉, 𝑢≠𝑣where 𝐶𝑢𝑣is the dual of 𝐶𝑣𝑢 Define the search problem ⟨𝒮, 𝒜, 𝒯, ℐ, 𝒢⟩corresponding to 𝑃."
},
{
"id": "ai1-a5-03",
"exam": "ai1-a5",
"num": "5.3",
"title": "Basic Definitions",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a5-03-q.webp"
],
"a": [
"img/ai/ai1-a5-03-a.webp"
],
"text": "Problem 5.3 (Basic Definitions) Consider the following constraint network ⟨𝑉, 𝐷, 𝐶⟩ • 𝑉= {𝑎, 𝑏, 𝑐, 𝑑} • 𝐷𝑎= 𝚋𝚘𝚘𝚕, 𝐷𝑏= 𝐷𝑐= {0, 1, 2, 3}, 𝐷𝑑= {0, 1, 2, 3, 4, 5, 6} • Constraints 𝐶: – if 𝑎, then 𝑏≤2 – if 𝑐< 2, then 𝑎 – 𝑏+ 𝑐< 4 – 𝑏> 𝑑 – 𝑑= 2𝑐 1. Give all solutions. 2. Give an inconsistent total variable assignment. 3. Give all consistent partial assignments 𝛼such that 𝐝𝐨𝐦(𝛼) ⊆{𝑎, 𝑏}. 4. Assume a CSP algorithm starts by assigning 𝑡𝑟𝑢𝑒to 𝑎. How do the domains of 𝑏, 𝑐, 𝑑change after forward checking?"
},
{
"id": "ai1-a5-04",
"exam": "ai1-a5",
"num": "5.4",
"title": "CSP Formalization",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a5-04-q.webp"
],
"a": [
"img/ai/ai1-a5-04-a.webp"
],
"text": "Problem 5.4 (CSP Formalization) Consider the following constraint networkΠ ∶= ⟨𝑉, 𝐷, 𝐶⟩: • Variables 𝑉= {𝑥, 𝑦, 𝑧} • Domains 𝐷: 𝐷𝑥= {0, 1, 2}, 𝐷𝑦= {1, 2}, and 𝐷𝑧= {0, 1} • Constraints 𝐶: 𝑥≠𝑦, 𝑦> 𝑧 1. Give all pairs (𝑣,𝑤) of variables such that 𝑣is arc-consistent relative to 𝑤. 2. Give all solutions that would remain if we added the constraint 𝑥≠𝑧to Π 3. Without using that additional constraint, now assume we assign 𝑦= 1 in Π and apply forward checking. Give the resulting domains 𝐷𝑥, 𝐷𝑦, 𝐷𝑧."
},
{
"id": "ai1-a5-05",
"exam": "ai1-a5",
"num": "5.5",
"title": "Kalah Tournament",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a5-05-q.webp"
],
"a": [],
"text": "Problem 5.5 (Kalah Tournament) This is an extraordinary problem, in which we implement adversarial search as a tournament. You can implement all search methods, e.g., to simulate a move or compute the full game tree etc. Submission parameters: • Team size: 3 people per team • Deadline: 2026-01-07 • Site: The submission site will be opened later. • Format: The details will be published later on the studon forum. But you can use any programming language, and your program might be subject to resource constraints (overall space for the binary, time per move, etc.). • Points: Submissions that are better than a relatively low baseline (e.g., win against a player that makes random moves) will receive 10 points. The team with the best agent receives an additional 10 points, the 2nd team 9 points, the 3rd 8 etc. • The Kalah points are bonus-bonus, i.e., they increase your bonus but are not needed"
},
{
"id": "ai1-a6-01",
"exam": "ai1-a6",
"num": "6.1",
"title": "PL Concepts",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a6-01-q.webp"
],
"a": [
"img/ai/ai1-a6-01-a.webp"
],
"text": "Problem 6.1 (PL Concepts) Which of the following statements are true? In each case, give an informal ar- gument why it is true or a counter-example. 1. Every satisfiable formula is valid. 2. Every valid formula is satisfiable. 3. If 𝐴is satisfiable, then ¬𝐴is unsatisfiable. 4. If 𝐴⊧𝐵, then 𝐴∧𝐶⊧𝐵∧𝐶. 5. Every admissible inference rule is derivable. 6. If ⊢is sound for ⊧and {𝐴, 𝐵} ⊢𝐶, then 𝐶is satisfiable if 𝐴and 𝐵are."
},
{
"id": "ai1-a6-02",
"exam": "ai1-a6",
"num": "6.2",
"title": "Propositional Logic in Prolog",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a6-02-q.webp"
],
"a": [
"img/ai/ai1-a6-02-a.webp"
],
"text": "Problem 6.2 (Propositional Logic in Prolog) We implement propositional logic in Prolog. We use the following Prolog terms to represent Prolog formulas • lists of strings for signatures (each element being the name of a propositional variables) • var(s) for a propositional variable named s, which is a string, • neg(F) for negation, • disj(F,G) for disjunction, • conj(F,G) for conjunction, • impl(F,G) for implication. 1. Implement a Prolog predicate isForm(S,F) that checks if F is well-formed formula relative to signature S. Examples: ?- isForm([\"a\",\"b\"],neg(var(\"a\"))). True ?- isForm([\"a\",\"b\"],neg(var(\"c\"))). False ?- isForm([\"a\",\"b\"],conj(var(\"a\"),impl(var(\"b\")))). False 2. Implement a Prolog predicate simplify(F,G) that replaces all disjunctions and implications with conjunction and negation. Examples: ?- simplify(disj(var(\"a\"),var(\"b\")), X). X = neg(conj(neg(var(\"a\")),neg(var(\"b\")))). "
},
{
"id": "ai1-a6-03",
"exam": "ai1-a6",
"num": "6.3",
"title": "PL Semantics",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a6-03-q.webp"
],
"a": [
"img/ai/ai1-a6-03-a.webp"
],
"text": "Problem 6.3 (PL Semantics) We work with a propositional logic signature declaring variables 𝐴and 𝐵. For each of the fomulae blow we use a fixed but arbitrary assignment 𝜑for the propo- sitional variables. For each of the two formulas 𝐹, apply the definition of the interpretation ℐ𝜑(𝐹) step-by-step to obtain the semantic condition that 𝐹holds under 𝜑. Afterwards determine if 𝐹is valid or not by one of the following: • argue why ℐ𝜑(𝐹) is true, which means 𝐹is valid because it holds for an arbi- trary 𝜑, • give an assignment 𝜑that makes ℐ𝜑(𝐹) false 1. 𝐴⇒(𝐵⇒𝐴) 2. 𝐴∧𝐵⇒𝐴∧𝐶"
},
{
"id": "ai1-a7-01",
"exam": "ai1-a7",
"num": "7.1",
"title": "FOL-Signatures",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a7-01-q.webp"
],
"a": [
"img/ai/ai1-a7-01-a.webp"
],
"text": "Problem 7.1 (FOL-Signatures) 1. Represent the syntax of integers using operations for 0 ,1, 𝑥+𝑦, −𝑥, and 𝑥< 𝑦 as a FOL signature. (FOL and PLNQ signatures are the same.) Now consider the signature given by • Σ𝑓 0 = {𝑎, 𝑏} • Σ𝑓 1 = {𝑓, 𝑔} • Σ𝑓 2 = {ℎ} • Σ𝑝 0 = {𝑝} • Σ𝑝 1 = {𝑞} • Σ𝑝 2 = {𝑟} • all other sets empty 2. Give a term over this signature that uses all function symbols. 3. Give a formula over this signature that uses all function and predicate sym- bols."
},
{
"id": "ai1-a7-02",
"exam": "ai1-a7",
"num": "7.2",
"title": "FOL Models",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a7-02-q.webp"
],
"a": [
"img/ai/ai1-a7-02-a.webp"
],
"text": "Problem 7.2 (FOL Models) 1. Consider the syntax of integers using the symbols 𝚣𝚎𝚛𝚘, 𝚘𝚗𝚎, 𝚙𝚕𝚞𝚜, 𝚖𝚒𝚗𝚞𝚜 (unary), and 𝚕𝚎𝚜𝚜. Give the model that assigns the usual interpretations in the integers. Now consider the signature given by • Σ𝑓 0 = {𝑎} • Σ𝑓 1 = {𝑓} • Σ𝑓 2 = {ℎ} • Σ𝑝 0 = {𝑝} • Σ𝑝 2 = {𝑟} • all other sets empty 2. Give a model for it. 3. Give a formula over this signature that uses all function and predicate sym- bols and is satisfied by your model."
},
{
"id": "ai1-a7-03",
"exam": "ai1-a7",
"num": "7.3",
"title": "Natural Deduction",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a7-03-q.webp"
],
"a": [
"img/ai/ai1-a7-03-a.webp"
],
"text": "Problem 7.3 (Natural Deduction) Prove the following formula using the propositional Natural Deduction calcu- lus. (𝐴∨𝐵) ∧(𝐴⇒𝐶) ∧(𝐵⇒𝐶) ⇒𝐶"
},
{
"id": "ai1-a7-04",
"exam": "ai1-a7",
"num": "7.4",
"title": "Proving in Tableau Calculus",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a7-04-q.webp"
],
"a": [
"img/ai/ai1-a7-04-a.webp"
],
"text": "Problem 7.4 (Proving in Tableau Calculus) We use the propositional variables 𝑃, 𝑄, and 𝑅and define formulae 𝐴, 𝐵, and 𝐶 by 𝐴= 𝑄∧(𝑄⇒𝑅) 𝐵= 𝑃⇒𝐴 𝐶= 𝑃⇒𝑅 Prove the formula 𝐵⇒𝐶using the propositional tableau calculus 𝒯0."
},
{
"id": "ai1-a7-05",
"exam": "ai1-a7",
"num": "7.5",
"title": "Logical Systems",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a7-05-q.webp"
],
"a": [
"img/ai/ai1-a7-05-a.webp"
],
"text": "Problem 7.5 (Logical Systems) Fix a set 𝑉of propositional variables. We define a logical system ⟨𝐿, 𝐾, ⊧⟩. (Note: This logical system is different from the ones in the lecture and only used here as an exercise.) • 𝐿is the powerset of 𝑉, i.e., a formula is a set of propositional variables. • 𝐾is the set of functions 𝑉→{𝐹, 𝑇}. • For 𝐴∈𝐿and 𝑀∈𝐾, 𝑀⊧𝐴holds if 𝑀(𝑝) = 𝑇for all 𝑝∈𝐴. 1. Try to give examples of formulas that are 1. satisfiable 2. falsifiable 3. unsatisfiable 4. valid 2. Give a sound and complete calculus for this logical system. 3. Consider the relation 𝐻⊢𝐴holding if 𝐴= ⋃ ℎ∈𝐻ℎ. Check if ⊢is a deriva- tion relation."
},
{
"id": "ai1-a8-01",
"exam": "ai1-a8",
"num": "8.1",
"title": "Calculi Comparison",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a8-01-q.webp"
],
"a": [
"img/ai/ai1-a8-01-a.webp"
],
"text": "Problem 8.1 (Calculi Comparison) Prove (or disprove) the validity of the following formulae in i) Natural Deduction ii) Tableau and iii) Resolution: 1. 𝑃∧𝑄⇒(𝑃∨𝑄) 2. (𝐴∨𝐵) ∧(𝐴⇒𝐶) ∧(𝐵⇒𝐶) ⇒𝐶 3. ((𝑃⇒𝑄) ⇒𝑃) ⇒𝑃 4. Can you identify any advantages or disadvantage of the calculi, and in which situations?"
},
{
"id": "ai1-a8-02",
"exam": "ai1-a8",
"num": "8.2",
"title": "Equivalence of CSP and 𝐒𝐀𝐓",
"pts": null,
"topic": "csp",
"q": [
"img/ai/ai1-a8-02-q.webp"
],
"a": [
"img/ai/ai1-a8-02-a.webp"
],
"text": "Problem 8.2 (Equivalence of CSP and 𝐒𝐀𝐓) We consider • CSPs ⟨𝑉, 𝐷, 𝐶⟩with finite domains as before • Boolean satisfiability problems ⟨𝑉, 𝐴⟩where 𝑉is a set of propositional vari- ables and 𝐴is a propositional formula over 𝑉. We will show that these problem classes are equivalent by reducing their instances to each other. 1. Given a 𝐒𝐀𝐓instance 𝑃= ⟨𝑉, 𝐴⟩, define a CSP instance 𝑃′ = ⟨𝑉′, 𝐷′, 𝐶′⟩and two bijections: • 𝑓mapping satisfying assignments of 𝑃to solutions of 𝑃′, • and 𝑓′ the inverse of 𝑓. We already know that constraintnetworks are equivalent to higher-order CSPs. Therefore, it is sufficient to give a higher-order CSP. 2. Given a CSP instance ⟨𝑉, 𝐷, 𝐶⟩, define a 𝐒𝐀𝐓instance (𝑉′, 𝐴′) and bijections as above."
},
{
"id": "ai1-a8-03",
"exam": "ai1-a8",
"num": "8.3",
"title": "Satisfiability and Validity",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a8-03-q.webp"
],
"a": [
"img/ai/ai1-a8-03-a.webp"
],
"text": "Problem 8.3 (Satisfiability and Validity) Consider propositional logic with propositional variables {𝑃, 𝑄, 𝑅}. For each of the following statements, give a counter-example that refutes it: 1. The formula (𝑃∧𝑄∨𝑄∧𝑅) ⇒(¬𝑃∨¬𝑅) is satisfied by all assignments. 2. If a formula 𝐹cannot be proved in the natural deduction calculus, then ¬𝐹 is valid. 3. If, for two formulas 𝐹, 𝐺, all assignments satisfy 𝐹⇒𝐺and no assignment satisfies 𝐹, then no assignment satisfies 𝐺."
},
{
"id": "ai1-a8-04",
"exam": "ai1-a8",
"num": "8.4",
"title": "SAT Solver",
"pts": null,
"topic": "prop",
"q": [
"img/ai/ai1-a8-04-q.webp"
],
"a": [],
"text": "Problem 8.4 (SAT Solver) We want to implement a basic SAT solver. To simplify the I/O, we assume the following: • The propositional variables are numbered 𝑃1, 𝑃2, …. • The input formula 𝐴is already in CNF and represented as a list of lists of integers such that: – the main list [𝐶1, … , 𝐶𝑚] represents 𝐴as a list of conjuncts, i.e., 𝐴= 𝐶1 ∧… ∧𝐶𝑚. – each 𝐶𝑖= [𝐿1, … , 𝐿𝑛𝑖] represents one of the disjunctions, i.e., 𝐶𝑖= 𝐿1 ∨ … ∨𝐿𝑛𝑖 – each integer 𝐿represent a literal, with negative numbers representing negations. For example, [[1, 2, −3], [2, −5]] represents the formula (𝑃1 ∨𝑃2 ∨¬𝑃3)∧(𝑃2 ∨¬𝑃5). 1. Implement a naive SAT solver, e.g., by checking all assignments. Run an experiment where you generate large formulas with many variables and test how well your implementation scales. Think about what kind of formulas make your code take the longest and use those, e.g., unsatisfiable formulas take lo"
},
{
"id": "ai1-a9-01",
"exam": "ai1-a9",
"num": "9.1",
"title": "Predicate Logic",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a9-01-q.webp"
],
"a": [
"img/ai/ai1-a9-01-a.webp"
],
"text": "Problem 9.1 (Predicate Logic) Consider the following first-order signature Σ: • binary function constant 𝑓 • unary predicate constant 𝑝 1. Give a closed formula over Σ that uses all its constants. 2. Give a first-order model for Σ 3. Consider the formula 𝐴= 𝑝(𝑥) ∧𝑝(𝑦) and assume a first-order model with universe ℕand ℐ(𝑝) = {0}. Give an assignment 𝛼such that ℐ𝛼(𝐴) = 𝖳. 4. Prove or refute the following statement: A first-ordermodel that satisfies ∀𝑥.𝑝(𝑥), satisfies all formulae."
},
{
"id": "ai1-a9-02",
"exam": "ai1-a9",
"num": "9.2",
"title": "Unification",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a9-02-q.webp"
],
"a": [
"img/ai/ai1-a9-02-a.webp"
],
"text": "Problem 9.2 (Unification) Let 𝑆1 ∈Σ𝑓 2, 𝑆2 ∈Σ𝑓 3, 𝑓∈Σ𝑓 1, 𝑔∈Σ𝑓 2, 𝑐∈Σ𝑓 0 Decide whether (and how or why not) the following pairs of terms are unifiable. 1. 𝑆1(𝑔(𝑓(𝑥), 𝑔(𝑥, 𝑦)), 𝑦) and 𝑆1(𝑔(𝑧, 𝑣), 𝑓(𝑤)) 2. 𝑆2(𝑔(𝑓(𝑥), 𝑔(𝑥, 𝑢)), 𝑓(𝑦), 𝑧) and 𝑆2(𝑔(𝑔(𝑔(𝑢, 𝑣), 𝑓(𝑤)), 𝑓(𝑐)), 𝑓(𝑔(𝑢, 𝑣)), 𝑓(𝑐))"
},
{
"id": "ai1-a9-03",
"exam": "ai1-a9",
"num": "9.3",
"title": "Natural Deduction",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a9-03-q.webp"
],
"a": [
"img/ai/ai1-a9-03-a.webp"
],
"text": "Problem 9.3 (Natural Deduction) Let 𝑅∈Σ𝑝 2, 𝑃∈Σ𝑝 1, 𝑐∈Σ𝑓 0. Prove the following formula in Natural Deduction: (∀𝑋.∀𝑌.𝑅(𝑌, 𝑋) ⇒𝑃(𝑌)) ∧(∃𝑌.𝑅(𝑐, 𝑌)) ⇒𝑃(𝑐)"
},
{
"id": "ai1-a9-04",
"exam": "ai1-a9",
"num": "9.4",
"title": "First-Order Tableaux",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a9-04-q.webp"
],
"a": [
"img/ai/ai1-a9-04-a.webp"
],
"text": "Problem 9.4 (First-Order Tableaux) Prove or refute the following formula using the first-order free variable tableaux calculus. We have 𝑃, 𝑄∈Σ𝑝 1. (∀𝑋.𝑃(𝑋) ⇒𝑄(𝑋)) ⇒(((∀𝑋.𝑃(𝑋)) ⇒(∀𝑋.𝑄(𝑋))))"
},
{
"id": "ai1-a9-05",
"exam": "ai1-a9",
"num": "9.5",
"title": "First-Order Resolution",
"pts": null,
"topic": "fol",
"q": [
"img/ai/ai1-a9-05-q.webp"
],
"a": [
"img/ai/ai1-a9-05-a.webp"
],
"text": "Problem 9.5 (First-Order Resolution) Let 𝑃, 𝑄∈Σ𝑝 1, 𝑅∈Σ𝑝 2, 𝑐, 𝑑∈Σ𝑓 0. Prove the following formula using the first- order resolution calculus ℛ1. ∃𝑋.∀𝑌.∃𝑊.∃𝑍.¬((𝑅(𝑍, 𝑌)∨¬𝑃(𝑍))∧(¬𝑄(𝑑)∨𝑃(𝑐))∧(𝑄(𝑑)∨¬𝑃(𝑐))∧(¬𝑅(𝑍, 𝑌)∨¬𝑃(𝑊)∨¬𝑄(𝑋))∧𝑃(𝑐)) Hint: Note, that the formula is already (close to) a negated CNF, so if you spend any significant amount of time transforming the formula, you are most likely doing something wrong."
},
{
"id": "ai1-a10-01",
"exam": "ai1-a10",
"num": "10.1",
"title": "Modeling in Description Logic",
"pts": null,
"topic": "kr",
"q": [
"img/ai/ai1-a10-01-q.webp"
],
"a": [
"img/ai/ai1-a10-01-a.webp"
],
"text": "Problem 10.1 (Modeling in Description Logic) Consider the following situation: • Some beings are persons, some are animals. • Persons and animals may like other persons or animals. • Alice is a person, and she likes the animal Bubbles. 1. Model this situation as a semantic network. Explain the different kinds of nodes and edges occurring in your network. 2. Model the same situation in first-order logic and compare the results. 3. Explain the difference between inst and is-a edges. 4. Explain the difference between having a relation edge between two concepts vs. asserting a relation between two individuals."
},
{
"id": "ai1-a10-02",
"exam": "ai1-a10",
"num": "10.2",
"title": "ALC",
"pts": null,
"topic": "kr",
"q": [
"img/ai/ai1-a10-02-q.webp"
],
"a": [
"img/ai/ai1-a10-02-a.webp"
],
"text": "Problem 10.2 (ALC) Consider the following description logic signature • concept symbols: 𝑖(for instructor), 𝑠(for student), 𝑐(for course), 𝑝(for pro- gram) • role symbol 𝑚(for is-member-of) used for – instructors giving a course – students taking a course – students being enrolled in a degree program – courses being part of a degree program We use an extension of 𝒜ℒ𝒞, in which there are dual roles: there is a role 𝑚−1 that captures the relation has-as-member, e.g., 𝑀𝐾𝑚𝐴𝐼iff 𝐴𝐼𝑚−1 𝑀𝐾. 1. For the signature above, give a concept axiom that captures that instructors can only be members of courses. 2. Give a concept axiom for the above signature that captures: courses that are taken by a student, must be given by an instructor. 3. Calculate the translation to first-order logic of 𝑠⊑∀𝑚.∃𝑚.𝑝. 4. Given a first-order model ⟨𝒟, ℐ⟩, define an appropriate case of the interpreta- tion mapping for the"
},
{
"id": "ai1-a10-03",
"exam": "ai1-a10",
"num": "10.3",
"title": "ALC Semantics",
"pts": null,
"topic": "kr",
"q": [
"img/ai/ai1-a10-03-q.webp"
],
"a": [
"img/ai/ai1-a10-03-a.webp"
],
"text": "Problem 10.3 (ALC Semantics) Consider the 𝒜ℒ𝒞concepts ∀𝑅.(𝐶⊓𝐷) and ∀𝑅.𝐶⊓∀𝑅.𝐷. 1. By applying the semantics of 𝒜ℒ𝒞, show that the two are equivalent. 2. Translate both formulas to first-order logic and state which FOL formula we would need to prove (e.g., with the ND calculus) to show that the two are equivalent."
},
{
"id": "ai1-a10-04",
"exam": "ai1-a10",
"num": "10.4",
"title": "ALC TBox",
"pts": null,
"topic": "kr",
"q": [
"img/ai/ai1-a10-04-q.webp"
],
"a": [
"img/ai/ai1-a10-04-a.webp"
],
"text": "Problem 10.4 (ALC TBox) Consider 𝒜ℒ𝒞with the following • primitive concepts: 𝗐𝗈𝗆𝖺𝗇, 𝗆𝖺𝗇 • roles: has_child, has_parent, has_sibling, has_spouse Give an 𝒜ℒ𝒞TBox that defines the concepts 𝗉𝖾𝗋𝗌𝗈𝗇, 𝗉𝖺𝗋𝖾𝗇𝗍, 𝗆𝗈𝗍𝗁𝖾𝗋, 𝖿𝖺𝗍𝗁𝖾𝗋, 𝗀𝗋𝖺𝗇𝖽𝗆𝗈𝗍𝗁𝖾𝗋, 𝖺𝗎𝗇𝗍, 𝗎𝗇𝖼𝗅𝖾, 𝗌𝗂𝗌𝗍𝖾𝗋, 𝖻𝗋𝗈𝗍𝗁𝖾𝗋, 𝗈𝗇𝗅𝗒𝖼𝗁𝗂𝗅𝖽, 𝖼𝗈𝗎𝗌𝗂𝗇, 𝗇𝖾𝗉𝗁𝖾𝗐, 𝗇𝗂𝖾𝖼𝖾, 𝖿𝖺𝗍𝗁𝖾𝗋𝗂𝗇𝗅𝖺𝗐, 𝗆𝗈𝗍𝗁𝖾𝗋𝗂𝗇𝗅𝖺𝗐."
},
{
"id": "ai1-a11-01",
"exam": "ai1-a11",
"num": "11.1",
"title": "Admissible Heuristics in Gripper",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-01-q.webp"
],
"a": [
"img/ai/ai1-a11-01-a.webp"
],
"text": "Problem 11.1 (Admissible Heuristics in Gripper) Consider a problem where we have two rooms, A and B, one robot initially lo- cated in room A, and 𝑛balls that are also initially located in room A. The goal de- mands that all balls be located in room B. The robot can move between the rooms, it can pick up balls provided its gripper hand is free (see below), and it can drop a ball it is currently holding. Answer the following questions with yes/no. Justify your answer. 1. Say that the robot has only one gripper, so that it can only hold one ball at a time. Is the number of balls not yet in room B an admissible heuristic? 2. Say that the robot has only one gripper, so that it can only hold one ball at a time. Is the number of balls still in room A, multiplied by 4, an admissible heuristic? 3. Say now the robot has two grippers, and it takes only one action to pick up two balls, and only one "
},
{
"id": "ai1-a11-02",
"exam": "ai1-a11",
"num": "11.2",
"title": "Partial Order Planning",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-02-q.webp"
],
"a": [
"img/ai/ai1-a11-02-a.webp"
],
"text": "Problem 11.2 (Partial Order Planning) Consider the planning task (𝑃, 𝐴, 𝐼, 𝐺) where • facts 𝑃= {𝑝, 𝑞, 𝑟, 𝑠} • actions 𝐴= {𝑋, 𝑌, 𝑍} where the preconditions (above the box) and effects (below the box) of the actions are given by 𝑝 𝑞 𝑝 X Y Z 𝑞 ¬𝑝, 𝑟 ¬𝑝, 𝑠 • initial state 𝐼= {𝑝} • goal 𝐺= {𝑟, 𝑠} Our goal is to build a partially ordered plan. Recall that the steps consist of the actions plus the start and finish step; and that the effect of an action consists of the added facts and the negations of the deleted facts. 1. Give the start step and finish step. 2. Give all causal links between the steps. 3. Give an example where a step clobbers a link. 4. Give the temporal ordering that yields a partially ordered plan that solves the task."
},
{
"id": "ai1-a11-03",
"exam": "ai1-a11",
"num": "11.3",
"title": "STRIPS",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-03-q.webp"
],
"a": [
"img/ai/ai1-a11-03-a.webp"
],
"text": "Problem 11.3 (STRIPS) Consider a set of objects 𝑂𝑏𝑗= {1, 2, 3, 4, 5, 6} that can be at location A or B. Currently all objects are at location 𝐴and unpainted. Eventually all objects are needed in location 𝐴and painted. At location 𝐵, a painting station is available that can paint up to 3 objects at a time. A robot is available (currently at location 𝐴) that can move up to 2 objects at a time from one location to another. Robot Painter O O O 𝐴 𝐵 O 1 2 3 4 5 6 O We formalize this problem as a STRIPS task (𝑃, 𝐴, 𝐼, 𝐺) where the set 𝑃of facts contains • at(𝑙, 𝑜) for 𝑙∈{𝐴, 𝐵} and 𝑜∈(𝑂𝑏𝑗∪{𝑅𝑜𝑏𝑜𝑡}) • painted(𝑜) for 𝑜∈𝑂𝑏𝑗 and the set 𝐴of actions contains • move(𝑙, 𝑚, 𝑂) for 𝑙, 𝑚∈{𝐴, 𝐵}, 𝑂⊆𝑂𝑏𝑗, #(𝑂) ≤2 given by – precondition: at(𝑙, 𝑜) for all 𝑜∈(𝑂∪{𝑅𝑜𝑏𝑜𝑡}) – add list: at(𝑚, 𝑜) for all 𝑜∈(𝑂∪{𝑅𝑜𝑏𝑜𝑡}) – delete list: same as precondition • paint(𝑂) for 𝑂⊆𝑂𝑏𝑗, #(𝑂) ≤3 given by – precondition: at(𝐵, 𝑜) "
},
{
"id": "ai1-a11-04",
"exam": "ai1-a11",
"num": "11.4",
"title": "Planning",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-04-q.webp"
],
"a": [
"img/ai/ai1-a11-04-a.webp"
],
"text": "Problem 11.4 Encode the Tower of Hanoi task below into PDDL. There are five discs and the goal is to move them from left to right according to the rules of Tower of Hanoi. Solve the PDDL encoding using FF. As your solution, submit a print-out of the following 3 files: The PDDL domain file “towersofhanoi-domain.pddl”; the PDDL problem file “towersofhanoi-problem.pddl”, as well as a file “towersofhanoi-output.txt” containing FF’s output."
},
{
"id": "ai1-a11-05",
"exam": "ai1-a11",
"num": "11.5",
"title": "STRIPS Planning",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-05-q.webp"
],
"a": [
"img/ai/ai1-a11-05-a.webp"
],
"text": "Problem 11.5 (STRIPS Planning) Consider the road map of Australia given below. The task here is to visit Darwin, Brisbane and Perth, starting from Sydney. The task is formalized in STRIPS as follows. Facts are 𝑎𝑡(𝑥) and 𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝑥) where 𝑥∈{𝐴𝑑𝑒𝑙𝑎𝑖𝑑𝑒, 𝐵𝑟𝑖𝑠𝑏𝑎𝑛𝑒, 𝐷𝑎𝑟𝑤𝑖𝑛, 𝑃𝑒𝑟𝑡ℎ, 𝑆𝑦𝑑𝑛𝑒𝑦}. The initial state is {𝑎𝑡(𝑆𝑦𝑑𝑛𝑒𝑦), 𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝑆𝑦𝑑𝑛𝑒𝑦)}, the goal is {𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝐵𝑟𝑖𝑠𝑏𝑎𝑛𝑒), 𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝐷𝑎𝑟𝑤𝑖𝑛), 𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝑃𝑒𝑟𝑡ℎ)}. The actions move along the roads, i.e., they are of the form 𝑑𝑟𝑖𝑣𝑒(𝑥, 𝑦) ∶({𝑎𝑡(𝑥)}, {𝑎𝑡(𝑦), 𝑣𝑖𝑠𝑖𝑡𝑒𝑑(𝑦)}, {𝑎𝑡(𝑥)}) where 𝑥and 𝑦have a direct connection according to the road map. Each road can be driven in both directions, except for the road between Adelaide and Perth, which can only be driven from Adelaide to Perth, not in the opposite direction. In your answers to the following questions, use the abbreviations “v” for “visited”, and “Ad”, “Br”, “Da”, “Pe”, “Sy” for the cities. 1. Give an opt"
},
{
"id": "ai1-a11-06",
"exam": "ai1-a11",
"num": "11.6",
"title": "Relaxation",
"pts": null,
"topic": "planning",
"q": [
"img/ai/ai1-a11-06-q.webp"
],
"a": [
"img/ai/ai1-a11-06-a.webp"
],
"text": "Problem 11.6 (Relaxation) We want to solve a STRIPS planning task. 1. Explain (in about 2 sentences) the purpose of relaxed planning. 2. Explain (in about 2 sentences) why it is bad to relax too much or too little. Now consider a concrete task given by a finite set 𝐵of size 𝑛and • Facts: 𝑖𝑛𝐴(𝑏), 𝑖𝑛𝐵(𝑏), ℎ𝑒𝑙𝑑(𝑏) for 𝑏∈𝐵, 𝑅𝑓𝑟𝑒𝑒, 𝑅𝑖𝑛𝐴, 𝑅𝑖𝑛𝐵 • Actions precondition add list delete list action 𝑚𝑜𝑣𝑒𝐴 𝑅𝑖𝑛𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐵 𝑚𝑜𝑣𝑒𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐵 𝑅𝑖𝑛𝐴 𝑅𝑖𝑛𝐴, 𝑅𝑓𝑟𝑒𝑒, 𝑖𝑛𝐴(𝑏) 𝑅𝑓𝑟𝑒𝑒, 𝑖𝑛𝐴(𝑏) 𝑝𝑖𝑐𝑘𝑢𝑝(𝑏) ℎ𝑒𝑙𝑑(𝑏) 𝑅𝑖𝑛𝐵, ℎ𝑒𝑙𝑑(𝑏) 𝑖𝑛𝐵(𝑏), 𝑅𝑓𝑟𝑒𝑒 𝑟𝑒𝑙𝑒𝑎𝑠𝑒(𝑏) ℎ𝑒𝑙𝑑(𝑏) • Initial state ℐ: 𝑖𝑛𝐴(𝑏) for 𝑏∈𝐵, 𝑅𝑓𝑟𝑒𝑒, 𝑅𝑖𝑛𝐴 • Goal state: 𝑖𝑛𝐵(𝑏) for 𝑏∈𝐵 3. Let ℎ+ be the heuristic obtained from the delete relaxation. Give the value of ℎ+(ℐ). 4. Let ℎ+ be the heuristic obtained from the only-adds relaxation. Give the value of ℎ+(𝐼)."
},
{
"id": "ai2-a1-01",
"exam": "ai2-a1",
"num": "1.1",
"title": "Simple Sample Spaces",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a1-01-q.webp"
],
"a": [
"img/ai/ai2-a1-01-a.webp"
],
"text": "Problem 1.1 (Simple Sample Spaces) In many important situations including all problems treated in this course, the sample space, probability measure, domains, and random variables can be given in a simplified form, namely by: • a list of random variable declarations 𝑋1, … , 𝑋𝑛, each consisting of – a name such as 𝑋 – a finite domain such as 𝐷𝑋= {0, 1, 2, 3} • a probability function Ω→[0; 1] where Ω= 𝐷𝑋1 × … × 𝐷𝑋𝑛such that Σ𝑒∈Ω𝑃(𝑒) = 1 Define the corresponding probability space ⟨Ω, 𝑄⟩and show that it satisfies the Kolmogorov axioms. Define the random variables 𝑌1, … , 𝑌𝑛induced by the respective 𝑋𝑖."
},
{
"id": "ai2-a1-02",
"exam": "ai2-a1",
"num": "1.2",
"title": "Calculations",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a1-02-q.webp"
],
"a": [
"img/ai/ai2-a1-02-a.webp"
],
"text": "Problem 1.2 (Calculations) Assume random variables 𝑋, 𝑌both with domain {0, 1, 2}, whose joint probabil- ity distribution 𝑃(𝑋, 𝑌) is given by 𝑃(𝑋= 𝑥, 𝑌= 𝑦) 𝑥 𝑦 0 0 𝑎 0 1 𝑏 0 2 𝑐 1 0 𝑑 1 1 𝑒 1 2 𝑓 2 0 𝑔 2 1 ℎ 2 2 𝑖 1. Give all subsets of the probabilities {𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖} that sum to 1. 2. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋≠0). 3. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 1, 𝑌= 0). 4. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋= 1 ∣𝑌= 0). 5. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋+ 𝑌= 2). 6. In terms of 𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔, ℎ, 𝑖, give 𝑃(𝑋+ 𝑌= 2 ∣𝑋> 𝑌)."
},
{
"id": "ai2-a1-03",
"exam": "ai2-a1",
"num": "1.3",
"title": "Stochastic and Conditional independence",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a1-03-q.webp"
],
"a": [
"img/ai/ai2-a1-03-a.webp"
],
"text": "Problem 1.3 (Stochastic and Conditional independence) Consider the following random variables: • three flips 𝐶1, 𝐶2, and 𝐶3 of the same fair coin, which can be heads or tails • the variable 𝐸which is 1 if both 𝐶1 and 𝐶2 are heads and 0 otherwise • the variable 𝐹which is 1 if both 𝐶2 and 𝐶3 are heads and 0 otherwise Out of the above 5 random variables, 1. Give three random variables 𝑋, 𝑌, 𝑍such that 𝑋and 𝑌are stochastically in- dependent but not conditionally independent given 𝑍, 2. Give three random variables 𝑋, 𝑌, 𝑍such that 𝑋and 𝑌are not stochastically independent but conditionally independent given 𝑍."
},
{
"id": "ai2-a1-04",
"exam": "ai2-a1",
"num": "1.4",
"title": "Basic Probability",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a1-04-q.webp"
],
"a": [
"img/ai/ai2-a1-04-a.webp"
],
"text": "Problem 1.4 (Basic Probability) Let 𝐴, 𝐵, 𝐶be Boolean random variables, and let 𝑎, 𝑏, 𝑐denote the atomic events that 𝐴, 𝐵, 𝐶, respectively, are true. Which of the following equalities are always true? Justify each of your answers in one sentence. 1. 𝑃(𝑏) = 𝑃(𝑎, 𝑏) + 𝑃(¬𝑎, 𝑏) 2. 𝑃(𝑎) = 𝑃(𝑎∣𝑏) + 𝑃(𝑎∣¬𝑏) 3. 𝑃(𝑎, 𝑏) = 𝑃(𝑎) ⋅𝑃(𝑏) 4. 𝑃(𝑎, 𝑏∣𝑐) ⋅𝑃(𝑐) = 𝑃(𝑐, 𝑎∣𝑏) ⋅𝑃(𝑏) 5. 𝑃(𝑎∨𝑏) = 𝑃(𝑎) + 𝑃(𝑏) 6. 𝑃(𝑎, ¬𝑏) = (1 −𝑃(𝑏∣𝑎)) ⋅𝑃(𝑎)"
},
{
"id": "ai2-a1-05",
"exam": "ai2-a1",
"num": "1.5",
"title": "Chained Production Elements",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a1-05-q.webp"
],
"a": [
"img/ai/ai2-a1-05-a.webp"
],
"text": "Problem 1.5 (Chained Production Elements) An apparatus consists of six elements 𝐴, 𝐵, 𝐶, 𝐷, 𝐸, 𝐹. Assume the probabili- ties 𝑃(𝑏𝑋), that element 𝑋breaks down, are all stochastically independent, with 𝑃(𝑏𝐴) = 5%, 𝑃(𝑏𝐵) = 10%, 𝑃(𝑏𝐶) = 15%, 𝑃(𝑏𝐷) = 20%, 𝑃(𝑏𝐸) = 25%, and 𝑃(𝑏𝐹) = 30%. Note: We deliberately differentiate between not being operational and being broken. If an element breaks, it is not operational; if an element is not operational, either it or the linked element broke. 1. Assume the apparatus works if and only if at least 𝐴and 𝐵are operational, 𝐶and 𝐷are operational, or 𝐸and 𝐹are operational. What is the probability the apparatus works? 2. Consider a different scenario, in which the elements 𝐴and 𝐶, 𝐷and 𝐹and 𝐵and 𝐸are pairwise linked; such that if either of them breaks down, then the linked element is not operational either. What is the probability that the apparatus works now?"
},
{
"id": "ai2-a2-01",
"exam": "ai2-a2",
"num": "2.1",
"title": "Probabilities in Python",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a2-01-q.webp"
],
"a": [
"img/ai/ai2-a2-01-a.webp"
],
"text": "Problem 2.1 (Probabilities in Python) Complete the partial implementation of probabilities at https://kwarc.info/ teaching/AI/resources/AI2/probabilities/"
},
{
"id": "ai2-a2-02",
"exam": "ai2-a2",
"num": "2.2",
"title": "Bayesian Rules",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a2-02-q.webp"
],
"a": [
"img/ai/ai2-a2-02-a.webp"
],
"text": "Problem 2.2 (Bayesian Rules) Give the formulas and a one-sentence explanation of the following basic rules in Bayesian inference: 1. Bayes rule 2. Product rule 3. Chain rule 4. Marginalization 5. Normalization"
},
{
"id": "ai2-a2-03",
"exam": "ai2-a2",
"num": "2.3",
"title": "Is your TA in the office?",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a2-03-q.webp"
],
"a": [
"img/ai/ai2-a2-03-a.webp"
],
"text": "Problem 2.3 (Is your TA in the office?) You want to discuss something with your TA. You know that 1. the probability of your TA being in the office, assuming it is morning, is 1 5, 2. if your TA is in the office, there is a 1 3 probability it is morning, 3. the probabilities that it is morning or afternoon are both 1 2 Your tasks: 1. Write down the probabilities mentioned above as formulas 2. Compute the full joint probability distribution 3. What’s the probability you’ll meet your TA, if you come to the office in the afternoon?"
},
{
"id": "ai2-a2-04",
"exam": "ai2-a2",
"num": "2.4",
"title": "AFT Tests",
"pts": null,
"topic": "prob",
"q": [
"img/ai/ai2-a2-04-q.webp"
],
"a": [
"img/ai/ai2-a2-04-a.webp"
],
"text": "Problem 2.4 (AFT Tests) Trisomy 21 (Down syndrome) is a genetic anomaly that can be diagnosed during pregnancy using an amniotic fluid test. The probability of a foetus having Down syndrome is strongly correlated with the age of the pregnant parent. We will only consider the following two age groups. 1. For 25 year olds the probability is one in 1250, 2. for 43 year old parents it increases to one in fifty. However, diagnostic tests are never perfect. We distinguish two kinds of errors: 3. Type I Error (False Positive): The test result is positive even though the child is healthy. 4. Type II Error (False Negative): The test result is negative even though the child has trisomy 21. The probabilities of Type I and Type II Errors are both merely 1% for amniotic fluid tests for Down syndrome. 1. Express the four items above in the form of conditional probabilities. Use the random variable 𝐹wi"
},
{
"id": "ai2-a2-05",
"exam": "ai2-a2",
"num": "2.5",
"title": "Medical Bayesian Network",
"pts": null,
"topic": "bayesnet",
"q": [
"img/ai/ai2-a2-05-q.webp"
],
"a": [
"img/ai/ai2-a2-05-a.webp"
],
"text": "Problem 2.5 (Medical Bayesian Network) Both Malaria and Meningitis can cause a fever, which can be measured by check- ing for a high body temperature. Of course you may also have a high body temper- ature for other reasons. We consider the following random variables for a given patient: • 𝑀𝑎𝑙: The patient has malaria. • 𝑀𝑒𝑛: The patient has meningitis. • 𝐻𝐵𝑇: The patient has a high body temperature. • 𝐹𝑒𝑣: The patient has a fever. Consider the following Bayesian network for this situation: 𝐻𝐵𝑇 𝐹𝑒𝑣 𝑀𝑒𝑛 𝑀𝑎𝑙 1. Explain the purpose of the edges in the network regarding the conditional probability table. 2. What would have happened if we had constructed the network using the vari- able order 𝑀𝑎𝑙, 𝑀𝑒𝑛, 𝐻𝐵𝑇, 𝐹𝑒𝑣? Would that have l better network? 3. How do we compute the probability distribution for the patient having malaria, given that he has high body temperature? State the query variables, "
},
{
"id": "ai2-a3-01",
"exam": "ai2-a3",
"num": "3.1",
"title": "Bayesian Networks in Python",
"pts": null,
"topic": "bayesnet",
"q": [
"img/ai/ai2-a3-01-q.webp"
],
"a": [],
"text": "Problem 3.1 (Bayesian Networks in Python) The goal of this exercise is to implement inference by enumeration in Bayesian networks in Python. You can find the necessary files at https://kwarc.info/ teaching/AI/resources/AI2/bayes/. Your task is to implement the query function in bayes.py. Use test.py for testing your implementation. Important: We will test your code automatically. So please make sure that: • The tests in test.py work on your code (without any modifications to test.py) • You use a recent Python version (≥3.5) • You don’t use any libraries • You only upload a single file bayes.py with your implementation of query Otherwise you risk getting no points. Hint: First implement a function for the full joint probability distribution."
},
{
"id": "ai2-a3-02",
"exam": "ai2-a3",
"num": "3.2",
"title": "Decision Network",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a3-02-q.webp"
],
"a": [
"img/ai/ai2-a3-02-a.webp"
],
"text": "Problem 3.2 (Decision Network) You try to decide on whether to take an umbrella (boolean variable 𝑀) to Uni. Obviously, it is useful (numeric variable 𝑈for the utility) to do so if it rains (boolean variable 𝑊) when you go back home, but it is annoying to carry around if it does not even rain. You decide based on whether the weather forecast predicts rain (boolean variable 𝐹). 1. Draw the decision network for bringing/leaving an umbrella depending on the weather forecast and the actual weather. Explain the four variables 𝑀, 𝑈, 𝑊, and 𝐹and what to store in their probability tables. 2. Explain formally how to compute whether or not to take an umbrella, assum- ing you know the probability that the forecast is correct."
},
{
"id": "ai2-a3-03",
"exam": "ai2-a3",
"num": "3.3",
"title": "Decision Preferences",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a3-03-q.webp"
],
"a": [
"img/ai/ai2-a3-03-a.webp"
],
"text": "Problem 3.3 (Decision Preferences) 1. Name and state three of the axioms for preferences (i.e. ≻). 2. How are preferences related to value functions?"
},
{
"id": "ai2-a3-04",
"exam": "ai2-a3",
"num": "3.4",
"title": "Decision Network",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a3-04-q.webp"
],
"a": [
"img/ai/ai2-a3-04-a.webp"
],
"text": "Problem 3.4 (Decision Network) You need a new car. Your local dealership has two models on offer • 𝐶1 for $1500 with market value $2000 • 𝐶2 for $1150 with market value $1400 Either car can be of good quality or bad quality, and you have no information about that. If 𝐶1 is of bad quality, repairing it will cost $700, if 𝐶2 is of bad quality repairing it will cost $150. You have the choice between two tests: 1. 𝑇𝑒𝑠𝑡1 at cost $50: This will confirm that 𝐶1 is of good quality (if it is) with certainty 85% probability, and that it is of bad quality (if it is) with certainty 65%. 2. 𝑇𝑒𝑠𝑡2 at cost $20: This will confirm that 𝐶2 is of good quality (if it is) with 75% certainty, and that it is of bad quality (if it is) with certainty 70%. The a priori probability (without any tests) that a car is of good quality is 70% for 𝐶1 and 65% for 𝐶2. The utility function is the monetary value, i.e., the "
},
{
"id": "ai2-a4-01",
"exam": "ai2-a4",
"num": "4.1",
"title": "The Value of Information",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a4-01-q.webp"
],
"a": [
"img/ai/ai2-a4-01-a.webp"
],
"text": "Problem 4.1 (The Value of Information) Chef Giordana runs a kitchen that provides food for a large organisation. A salad is sold for e6 and costs e4 to prepare. So a sold salad is profit of e2, and an unsold salad a loss of e4. Actual demand will be 40 (with probability 0.5) or 60 (also with probability 0.5) each day. Each day, Giordana must decide in advance between two options: prepare 40 or 60 salads. 1. In the absence of additional information, compute the expected utility of each decision option, and choose the best option. 2. She is considering a new ordering system, where she knows the demand per- fectly in advance. So she can always choose the better of the two options. State the formula for computing the value of this perfect information, explain the components in Giordana’s case, and compute the value."
},
{
"id": "ai2-a4-02",
"exam": "ai2-a4",
"num": "4.2",
"title": "Expected Utility",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a4-02-q.webp"
],
"a": [
"img/ai/ai2-a4-02-a.webp"
],
"text": "Problem 4.2 (Expected Utility) 1. State the formal definition of expected utility of an action in the current state of an agent? Explain the meaning of every variable in the defining equation. 2. How do we use expected utility to make decisions?"
},
{
"id": "ai2-a4-03",
"exam": "ai2-a4",
"num": "4.3",
"title": "Decision Theory",
"pts": null,
"topic": "decisions",
"q": [
"img/ai/ai2-a4-03-q.webp"
],
"a": [
"img/ai/ai2-a4-03-a.webp"
],
"text": "Problem 4.3 (Decision Theory) You are offered the following game: You pay 𝑥dollars to play. A fair coin is then tossed repeatedly until it comes up heads for the first time. Your payout is 2𝑛, where 𝑛is the number of tosses that occurred. 1. Assume your utility function is exactly the monetary value. How much should you, as a rational agent, be willing to pay to play? Use the formal definition of “expected utility” from the lecture. 2. Assume now, that your utility function for having 𝑘dollars is 𝑈(𝑘) = 𝑚log𝑛𝑘 for some 𝑚, 𝑛∈ℕ+. How does this change the result? 3. What is wrong with the result from the first exercise? Which implicit assump- tion leads to the apparently nonsensical result? How could it be fixed? Hint: The series ∑∞ 𝑘 2𝑘is convergent with limit 2. 𝑘=1"
},
{
"id": "ai2-a4-04",
"exam": "ai2-a4",
"num": "4.4",
"title": "Markov Mood Detection",
"pts": null,
"topic": "hmm",
"q": [
"img/ai/ai2-a4-04-q.webp"
],
"a": [
"img/ai/ai2-a4-04-a.webp"
],
"text": "Problem 4.4 (Markov Mood Detection) On any given day 𝑑, your roommate Moody is either happy or sad, so 𝑀𝑑∈ {ℎ, 𝑠}. Usually when he is sad, he stays sad for a while, and 𝑃(𝑀𝑑+1 = 𝑠∣𝑀𝑑= 𝑠) = 0.7. But aside from that he is a cheery guy, and 𝑃(𝑀𝑑+1 = ℎ∣𝑀𝑑= ℎ) = 0.85. He either listens to jazz or metal music, so 𝐿𝑑∈{𝑗, 𝑚}. On a happy day he usually listens to Jazz, and 𝑃(𝐿𝑑= 𝑗∣𝑀𝑑= ℎ) = 0.7. On a sad day, he slightly prefers metal, and 𝑃(𝐿𝑑= 𝑚∣𝑀𝑑= 𝑠) = 0.6. 1. Model this situation as a Markov process. Explain what the state and ev- idence variables are. What order does the process have? Is the transition model stationary? Is the sensor model stationary? Does the transition model have the Markov property? Does the sensor model have the sensor Markov property? Explain all answers in one short sentence each. 2. State the formula for the full joint probability distribution. You know that he was ha"
},
{
"id": "ai2-a4-05",
"exam": "ai2-a4",
"num": "4.5",
"title": "Moody HMM",
"pts": null,
"topic": "hmm",
"q": [
"img/ai/ai2-a4-05-q.webp"
],
"a": [
"img/ai/ai2-a4-05-a.webp"
],
"text": "Problem 4.5 (Moody HMM) Consider the Markov process from before about the roommate Moody (which in particular gives the concrete probabilities needed below). We have already modeled it as an HMM with state variables 𝑀𝑑and evidence variables 𝐿𝑑. Because the transition model is first-order and stationary, we can collect the conditional probabilities for the state transitions into a matrix 𝑇𝑖𝑗= 𝑃(𝑀𝑑= 𝑥𝑗∣ 𝑀𝑑−1 = 𝑥𝑖) where 𝑥𝑖, 𝑥𝑗are two states (i.e., two possible values of the state variable). We use 𝑘for the number of states, and 𝑇is an 𝑘× 𝑘matrix. Because the sensor model is stationary and has the sensor Markov property, we can collect the conditional probabilities for the observations into a matrix 𝑆𝑖𝑗= 𝑃(𝐿𝑑= 𝑦𝑗∣𝑀𝑑= 𝑥𝑖) where 𝑥𝑖is a state and the 𝑦𝑗are the possible observations. If there are 𝑙possible observations, this is an 𝑘× 𝑙matrix. For a fixed observation 𝑒, the diagonal 𝑘×𝑘matrices "
},
{
"id": "ai2-a4-06",
"exam": "ai2-a4",
"num": "4.6",
"title": "Prediction, Filtering, Smoothing",
"pts": null,
"topic": "hmm",
"q": [
"img/ai/ai2-a4-06-q.webp"
],
"a": [
"img/ai/ai2-a4-06-a.webp"
],
"text": "Problem 4.6 (Prediction, Filtering, Smoothing) Consider an HMM consisting of a stationary Markov process and a stationary sensor model. We restrict attention to HMMs with a single state-variable 𝑋𝑡and a single evidence variable 𝐸𝑡. (The sensor model does not necessarily have the Markov property.) Explain the results of the prediction, filtering, smoothing algorithms. For each one, state the motivation, the expression for the conditional probability that is to be computed, and explain the components of the formula. You do not have to explain how the algorithms work."
},
{
"id": "ai2-a5-01",
"exam": "ai2-a5",
"num": "5.1",
"title": "HMMs in Python",
"pts": null,
"topic": "hmm",
"q": [
"img/ai/ai2-a5-01-q.webp"
],
"a": [
"img/ai/ai2-a5-01-a.webp"
],
"text": "Problem 5.1 (HMMs in Python) Implement filtering, prediction and smoothing for HMMs in Python by complet- ing the implementation of hmm.py at https://kwarc.info/teaching/AI/resources/ AI2/hmm/. This problem uses numpy, which is a Python library for working with ar- Hint: rays/matrices. If you have never worked with numpy before, you can find many high-quality introductions online. Due to its popularity and frequent use for ma- chine learning etc., it is definitely worth getting to know numpy. That being said, you only need very few and basic numpy functions for this assignment, which you should be able to find without problems (e.g. searching for numpy matrix multipli- cation)."
},
{
"id": "ai2-a5-02",
"exam": "ai2-a5",
"num": "5.2",
"title": "Markov Decision Processes",
"pts": null,
"topic": "mdp",
"q": [
"img/ai/ai2-a5-02-q.webp"
],
"a": [
"img/ai/ai2-a5-02-a.webp"
],
"text": "Problem 5.2 (Markov Decision Processes) 1. Give an optimal policy 𝜋∗for the following MDP: • set of states: 𝑆= {0, 1, 2, 3, 4, 5} with initial state 0 • set of actions for 𝑠∈𝑆: 𝐴(𝑠) = {−1, 1} • transition model for 𝑠, 𝑠′ ∈𝑆and 𝑎∈𝐴(𝑠): 𝑃(𝑠′ ∣𝑠, 𝑎) is such that – 𝑠′ = (𝑠+ 𝑎) mod 6 with probability 2∕3, – 𝑠′ = (𝑠+ 3) mod 6 with probability 1∕3. • reward function: 𝑅(5) = 1 and 𝑅(𝑠) = −0.1 for 𝑠∈𝑆⧵{5} 2. State the Bellman equation. 3. Complete the following high-level description of the value iteration algorithm: • The algorithm keeps a table 𝑈(𝑠) for 𝑠∈𝑆, that is initialized with • In each iteration, it uses the in order to • 𝑈(𝑠) will converge to the"
},
{
"id": "ai2-a5-03",
"exam": "ai2-a5",
"num": "5.3",
"title": "Bellman Equation",
"pts": null,
"topic": "mdp",
"q": [
"img/ai/ai2-a5-03-q.webp"
],
"a": [
"img/ai/ai2-a5-03-a.webp"
],
"text": "Problem 5.3 (Bellman Equation) State the Bellman equation and explain every symbol in the equation and what the equation is used for and how."
},
{
"id": "ai2-a5-04",
"exam": "ai2-a5",
"num": "5.4",
"title": "MDP Example",
"pts": null,
"topic": "mdp",
"q": [
"img/ai/ai2-a5-04-q.webp"
],
"a": [
"img/ai/ai2-a5-04-a.webp"
],
"text": "Problem 5.4 (MDP Example) Consider the following world: The world is 101 fields wide (i.e., 203 fields in total). In the 𝑆𝑡𝑎𝑟𝑡state an agent has two possible actions, 𝑈𝑝and 𝐷𝑜𝑤𝑛. It cannot return to 𝑆𝑡𝑎𝑟𝑡though and the cannot pass gray fields, so after the first move the only possible action is 𝑅𝑖𝑔ℎ𝑡. 1. Model this world as a Markov Decision Process, i.e., give the components 𝑆, 𝑠0, 𝐴, 𝑃, and 𝑅. 2. For what discount factors 𝛾should the agent choose 𝑈𝑝and for which 𝐷𝑜𝑤𝑛? Compute the utility of each action (i.e., the utility of the successor state) as a function of 𝛾. 3. What is the optimal policy if the upper path is better?"
},
{
"id": "ai2-a6-01",
"exam": "ai2-a6",
"num": "6.1",
"title": "Value Iteration for Navigation",
"pts": null,
"topic": "mdp",
"q": [
"img/ai/ai2-a6-01-q.webp"
],
"a": [
"img/ai/ai2-a6-01-a.webp"
],
"text": "Problem 6.1 (Value Iteration for Navigation) Implement value iteration for an agent navigating worlds like the 4x3 world from the lecture notes. The agent has four possible actions: right, up, left, down. The probability of actually moving in the intended direction is 𝑝and the probability of moving in one of the orthogonal directions is 1−𝑝 respectively. For example, 2 if 𝑝= 0.8 and the chosen action is up, the agent will actually move up with a probability of 𝑝= 0.8 and will move left and right with a probability of 0.1 each. If the agent ends up moving in a direction that has no free adjacent square, it will remain on its current square instead. For example, if the agent is on square (0, 0) with the action up, it will end up on square (0, 1) with a probability of 𝑝, on square (1, 0) with a probability of 1−𝑝 and on square (0, 0) with a probability of 1−𝑝 2 . 2 Results for 4x3 world wit"
},
{
"id": "ai2-a6-02",
"exam": "ai2-a6",
"num": "6.2",
"title": "Sunbathing",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a6-02-q.webp"
],
"a": [
"img/ai/ai2-a6-02-a.webp"
],
"text": "Problem 6.2 (Sunbathing) Eight people go sunbathing. They are categorized by the attributes Hair and Lotion and the result of whether they got sunburned. Name Hair Lotion Result: Sunburned Sarah Light No Yes Dana Light Yes No Alex Dark Yes No Annie Light No Yes Light No No Julie Pete Dark No No John Dark No No Ruth Light No No 1. Which quantity does the information theoretic decision tree learning algo- rithm use to pick the attribute to split on? 2. Compute that quantity for the attributes Hair and Lotion. (Simplify as much as you can without computing logarithms.) 3. Assuming the logarithms are computed, how does the algorithm pick the at- tribute?"
},
{
"id": "ai2-a6-03",
"exam": "ai2-a6",
"num": "6.3",
"title": "Decision Trees",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a6-03-q.webp"
],
"a": [
"img/ai/ai2-a6-03-a.webp"
],
"text": "Problem 6.3 (Decision Trees) You observe the values below for 6 different football games of your favorite team. You want to construct a decision tree that predicts the result. # Day Weather Location Opponent Result 1 Monday Rainy Home Weak Win 2 Monday Sunny Home Weak Win Friday Rainy Away Strong Loss 3 4 Sunday Sunny Home Weak Win 5 Friday Cloudy Home Strong Draw 6 Sunday Sunny Home Strong Draw 1. Assume you choose attributes in the order 𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡, 𝐿𝑜𝑐𝑎𝑡𝑖𝑜𝑛, 𝑊𝑒𝑎𝑡ℎ𝑒𝑟, 𝐷𝑎𝑦. Give the resulting decision tree. 2. Without using the above observations, give the formula for the information gain of the attribute 𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡. 3. Using the above observations, give the results of • 𝐼(𝑃(𝑅𝑒𝑠𝑢𝑙𝑡)) = • 𝑃(𝑅𝑒𝑠𝑢𝑙𝑡= 𝐿𝑜𝑠𝑠∣𝑂𝑝𝑝𝑜𝑛𝑒𝑛𝑡= 𝑆𝑡𝑟𝑜𝑛𝑔) = You do not have to compute irrational logarithms."
},
{
"id": "ai2-a6-04",
"exam": "ai2-a6",
"num": "6.4",
"title": "Decision Trees",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a6-04-q.webp"
],
"a": [
"img/ai/ai2-a6-04-a.webp"
],
"text": "Problem 6.4 (Decision Trees) Consider a word 𝑊chosen uniformly from {𝑏𝑎𝑑, 𝑏𝑒𝑑, 𝑏𝑒𝑛𝑑, 𝑝𝑒𝑛𝑑, 𝑝𝑎𝑑, 𝑝𝑒𝑑}. You are allowed to ask the following questions about 𝑊: A length of the word B first letter of the word C second letter of the word D last letter of the word 1. Show that there is no decision tree for 𝑊of depth 2. 2. Draw the decision tree for 𝑊that arises from asking the questions in the order A,B,C,D. (Do not ask additional questions if the word can already be identi- fied.) 3. Calculate the information gain for all 4 questions. 4. Which question would the information gain algorithm ask first? We write 𝑄≻𝐴if the set 𝑄of attributes determines the attribute 𝐴, i.e., exam- ples that agree on all attributes in 𝑄also agree on 𝐴. 5. Give all minimal sets 𝑄⊆{𝐴, 𝐵, 𝐶, 𝐷} of questions for which the determina- tion 𝑄≻𝑊holds? 6. Give two words such that removing them from the choices for 𝑊makes t"
},
{
"id": "ai2-a7-01",
"exam": "ai2-a7",
"num": "7.1",
"title": "Decision Tree Learning in Python",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a7-01-q.webp"
],
"a": [
"img/ai/ai2-a7-01-a.webp"
],
"text": "Problem 7.1 (Decision Tree Learning in Python) Implement the Decision Tree Learning algorithm (DTL) in Python using the files at https://kwarc.info/teaching/AI/resources/AI2/dtl."
},
{
"id": "ai2-a7-02",
"exam": "ai2-a7",
"num": "7.2",
"title": "Loss",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a7-02-q.webp"
],
"a": [
"img/ai/ai2-a7-02-a.webp"
],
"text": "Problem 7.2 (Loss) Our goal is to find a linear approximation ℎ(𝑥) = 𝑎𝑥for the series of square numbers 0, 1, 4, 9, 16. 1. Model this situation as an inductive learning problem. 2. Assuming all 5 possible examples are equally probable, compute the gener- alized loss using the squared error loss function. (This is a function of ℎ.) 3. Find ℎ∗. 4. What is the error rate of ℎ∗?"
},
{
"id": "ai2-a7-03",
"exam": "ai2-a7",
"num": "7.3",
"title": "Overfitting",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a7-03-q.webp"
],
"a": [
"img/ai/ai2-a7-03-a.webp"
],
"text": "Problem 7.3 (Overfitting) Explain what overfitting means and why we want to avoid it."
},
{
"id": "ai2-a7-04",
"exam": "ai2-a7",
"num": "7.4",
"title": "Competition (due September 15)",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a7-04-q.webp"
],
"a": [],
"text": "Problem 7.4 (Competition (due September 15)) In this competition, you will implement an agent that explores the FAULum- pus world. You will receive up to 2 percentage points of additional bonus for your agents. All further details will be posted on studon soon."
},
{
"id": "ai2-a8-01",
"exam": "ai2-a8",
"num": "8.1",
"title": "Decision List",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a8-01-q.webp"
],
"a": [
"img/ai/ai2-a8-01-a.webp"
],
"text": "Problem 8.1 (Decision List) Construct a decision list to classify the data below. The tests should be as small as possible (in terms of attributes), breaking ties among tests with the same number of attributes by selecting the one that classifies the greatest number of examples correctly. If multiple tests have the same number of attributes and classify the same number of examples, then break the tie using attributes with lower index numbers (e.g., select 𝐴1 over 𝐴2). 𝐴1 𝐴2 𝐴3 𝐴4 𝑦 Example 𝑥1 1 0 0 0 1 𝑥2 1 0 1 1 1 𝑥3 0 1 0 0 1 𝑥4 0 1 1 0 0"
},
{
"id": "ai2-a8-02",
"exam": "ai2-a8",
"num": "8.2",
"title": "General Properties of Linear Regression",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a8-02-q.webp"
],
"a": [
"img/ai/ai2-a8-02-a.webp"
],
"text": "Problem 8.2 (General Properties of Linear Regression) Consider a list of examples (⃗𝑥𝑖, 𝑦𝑖) ∈ℝ𝑛× ℝfor 𝑖= 1, … , 𝑚. We want to apply linear regression. 1. What is the hypothesis space? 2. What is the point of the trick to set (𝑥𝑖)0 = 1 for all examples? 3. What is the maximum number of examples for which a consistent hypothesis can still exist? 4. How important is it to find a consistent hypothesis here? 5. What kind of loss function should we use here?"
},
{
"id": "ai2-a8-03",
"exam": "ai2-a8",
"num": "8.3",
"title": "Support Vectors",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a8-03-q.webp"
],
"a": [
"img/ai/ai2-a8-03-a.webp"
],
"text": "Problem 8.3 (Support Vectors) Consider the following 2-dimensional dataset support vector classification 𝐱1 = ⟨0, 0⟩ 𝐲1 = −1 𝐱2 = ⟨0, 0.5⟩ 𝐲2 = −1 𝐱3 = ⟨0.5, 0⟩ 𝐲3 = −1 𝐱4 = ⟨1, 1⟩ 𝐲4 = 1 𝐱5 = ⟨2, 2⟩ 𝐲5 = −1 1. Give a linear separator in the form ℎ(𝐱) = 𝐰⋅𝐱+𝑏for the dataset containing only the examples for 𝐱1 to 𝐱4. 2. Explain informally why no linear separator exists for the full dataset of all 5 vectors. 3. Transform the dataset into a 3-dimensional dataset by applying the function 𝐹(⟨𝑢, 𝑣⟩) = ⟨𝑢2, 𝑣2, 𝑢+ 𝑣⟩. 4. Give a linear separator for the transformed full dataset in the form ℎ(𝐱) = 𝐰⋅𝐱+ 𝑏."
},
{
"id": "ai2-a8-04",
"exam": "ai2-a8",
"num": "8.4",
"title": "Weight Updates",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a8-04-q.webp"
],
"a": [
"img/ai/ai2-a8-04-a.webp"
],
"text": "Problem 8.4 (Weight Updates) We’re trying to find a linear separator. Our examples are the set 𝐱1 𝐱2 y Example number 2 0 2 1 3 1 2 2 Our hypothesis space contains the functions ℎ𝐰(𝐱) = 𝐴(𝐰⋅𝐱) for 2+1-dimensional vectors 𝐰, 𝐱(using the trick 𝐱0 = 1 to allow for the constant term 𝐰0) and some fixed function 𝐴. As the initial weights, we use 𝐰0 = 𝐰1 = 𝐰2 = 0. For each of the following cases, iterate the respective weight update rule once for each example (using the examples in the order listed). Use learning rate 𝛼= 1. 1. Using the threshold function 𝐴(𝑧) = 𝒯(𝑧), i.e., 𝐴(𝑧) = 1 if 𝑧> 0 and 𝐴(𝑧) = 0 otherwise. Here we cannot do gradient descent, so we have to use the percep- tron learning rule. 2. Using the logistic function 𝐴(𝑧) = 1∕(1+𝑒−𝑥). Here we use gradient descent."
},
{
"id": "ai2-a9-01",
"exam": "ai2-a9",
"num": "9.1",
"title": "XOR Neural Network",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a9-01-q.webp"
],
"a": [
"img/ai/ai2-a9-01-a.webp"
],
"text": "Problem 9.1 (XOR Neural Network) Consider the following neural network with • inputs 𝑎1 and 𝑎2 • units 3, 4, 5 with activation functions such that 𝑎𝑖←{ 1 if Σ𝑗𝑤𝑗𝑖𝑎𝑗> 𝑏𝑖 0 otherwise • weights 𝑤𝑖𝑗as given by the labels on the edges 1 3 1 −1 1 5 1 1 2 4 −1 1. Assume 𝑏3 = 𝑏4 = 𝑏5 = 0 and inputs 𝑎1 = 𝑎2 = 1. What are the resulting activations 𝑎3, 𝑎4, and 𝑎5? 2. Choose appropriate values for 𝑏3, 𝑏4, and 𝑏5 such that the network imple- ments the XOR function."
},
{
"id": "ai2-a9-02",
"exam": "ai2-a9",
"num": "9.2",
"title": "Neural Networks in Python",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a9-02-q.webp"
],
"a": [
"img/ai/ai2-a9-02-a.webp"
],
"text": "Problem 9.2 (Neural Networks in Python) Implement neural networkss in Python by completing the implementation of network.py at https://kwarc.info/teaching/AI/resources/AI2/network/. Hint: You can test your implementation with test.py. Note that test_train_xor_gate may occasionally fail for a correct solution because it is randomized."
},
{
"id": "ai2-a9-03",
"exam": "ai2-a9",
"num": "9.3",
"title": "Statistical Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a9-03-q.webp"
],
"a": [
"img/ai/ai2-a9-03-a.webp"
],
"text": "Problem 9.3 (Statistical Learning) We use two observations to determine if it has rained on our property: whether the ground is wet, and whether a bucket we left outside is full. 1. Model this situation as a naive Bayesian network with a boolean class and two boolean attributes. 2. Explain why this network requires 5 parameters (2𝑛+ 1 where 𝑛= 2 is the number of attributes). Choose 5 names for the parameters and use them to give the conditional probability table of the network. 3. Now assume we have observed for 50 days with the following results: rain ground wet bucket full number of days yes yes yes 10 yes yes no 5 yes no yes 6 yes no no 4 2 no yes yes no yes no 9 no no yes 3 no no no 11 State the formula for the likelihood of this list of 50 observations in terms of the 5 parameters. 4. Give the Maximum Likelihood approximations for the 5 parameters given these 50 observations. (You j"
},
{
"id": "ai2-a9-04",
"exam": "ai2-a9",
"num": "9.4",
"title": "Statistical Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a9-04-q.webp"
],
"a": [
"img/ai/ai2-a9-04-a.webp"
],
"text": "Problem 9.4 (Statistical Learning) You observe the values below for 20 games of a sports team. You want to predict the result based on weather and opponent. Number of Weather Opponent wins losses Rainy Weak 3 1 Cloudy Weak 0 1 Sunny Weak 4 2 Rainy Strong 0 2 Cloudy Strong 2 3 Sunny Strong 0 2 1. What is the hypothesis space for this situation, seen as an inductive learning problem? 2. Explain whether we can learn the function by building a decision tree. 3. To apply Bayesian learning, we model this situation as a Bayesian network 𝑊→𝑅←𝑂using random variables 𝑊(weather), 𝑂(opponent), and 𝑅 (game result). What are the resulting entries of the conditional probability table for the cases 1. 𝑃(𝑊= 𝑟𝑎𝑖𝑛𝑦) = 2. 𝑃(𝑅= 𝑤𝑖𝑛∣𝑂= 𝑤𝑒𝑎𝑘) ="
},
{
"id": "ai2-a10-01",
"exam": "ai2-a10",
"num": "10.1",
"title": "Passive Reinforcement Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a10-01-q.webp"
],
"a": [
"img/ai/ai2-a10-01-a.webp"
],
"text": "Problem 10.1 (Passive Reinforcement Learning) Consider the example on Passive Learning in 4 × 3 world from the slides. 1. Give the transition model to the extent that it can be learned from these trials. 2. How could we learn the entire model? 3. How would we proceed to learn the utilities of the states?"
},
{
"id": "ai2-a10-02",
"exam": "ai2-a10",
"num": "10.2",
"title": "Active Reinforcement Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a10-02-q.webp"
],
"a": [
"img/ai/ai2-a10-02-a.webp"
],
"text": "Problem 10.2 (Active Reinforcement Learning) Consider reinforcement learning in an unknown non-deterministic environ- ment. 1. Explain the difference between a passive and an active agent. 2. What is the critical trade-off in designing an actively learning agent?"
},
{
"id": "ai2-a10-03",
"exam": "ai2-a10",
"num": "10.3",
"title": "Logical Formulation of Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a10-03-q.webp"
],
"a": [
"img/ai/ai2-a10-03-a.webp"
],
"text": "Problem 10.3 (Logical Formulation of Learning) Some people with different attributes go sunbathing, the result class is whether they get sunburned: # Hair Height Weight Lotion Sunburned 1 Blonde Short Light No Yes 2 Blonde Short Average Yes No 3 Brown Short Average Yes No 4 Blonde Short Average No Yes 5 Blonde Tall Heavy No Yes 6 Brown Tall Heavy No No We want to model these examples in first-order logic. 1. Explain which predicates are needed. For each predicate give the arity and the domain of each argument. Give the formal representation of the descrip- tion and the classification of Example 1. 2. For attributes 𝐴, 𝐵, we write 𝐴1, … , 𝐴𝑛≻𝐵if any two examples that agree on all of the attributes 𝐴𝑖also agree on the attribute 𝐵. Explain whether Height≻Weight and Weight ≻Height hold or do not hold. 3. Give a minimal subset 𝒜⊆{𝐻𝑎𝑖𝑟, 𝐻𝑒𝑖𝑔ℎ𝑡, 𝑊𝑒𝑖𝑔ℎ𝑡, 𝐿𝑜𝑡𝑖𝑜𝑛} such that 𝒜≻ 𝑆𝑢𝑛𝑏𝑢𝑟𝑛𝑒𝑑holds. Usin"
},
{
"id": "ai2-a10-04",
"exam": "ai2-a10",
"num": "10.4",
"title": "Inductive Learning",
"pts": null,
"topic": "learning",
"q": [
"img/ai/ai2-a10-04-q.webp"
],
"a": [
"img/ai/ai2-a10-04-a.webp"
],
"text": "Problem 10.4 (Inductive Learning) Consider the family tree given by the following relations: couple children A, B E, F C, D G, H F, G I, J Assume we already know the predicate 𝚙𝚊𝚛(𝑥, 𝑦) for 𝑥being a parent of 𝑦. Our goal is to learn the predicate 𝚐𝚙(𝑥, 𝑦) for 𝑥being a grandparent of 𝑦. That means to find a formula 𝐷such that ∀𝑥, 𝑦.𝚐𝚙(𝑥, 𝑦) ⇔𝐷(𝑥, 𝑦). We do not know 𝐷, but we have the following examples for 𝚐𝚙: person-pair grandparent A, I yes B, I yes A, J yes A, E no A, F no F, A no A, A no C, J yes D, H no I, A no 1. Give the intended formula 𝐷1, i.e., the correct definition of grandparent. 2. Give a formula 𝐷2 that covers exactly the positive examples. 3. Explain the pros and cons of learning the formula 𝐷as 𝐷1 vs. 𝐷2. 4. We want to learn algorithmically the formula 𝐷(𝑥, 𝑦) = ∃𝑢1, … , 𝑢𝑙.𝐿1∧…∧𝐿𝑘 where each 𝐿𝑖is a literal of the form 𝑃(𝑥, 𝑦, 𝑢1, … , 𝑢𝑙) or ¬𝑃(𝑥, 𝑦, 𝑢1, … , 𝑢𝑙) for some "
},
{
"id": "ai2-a11-01",
"exam": "ai2-a11",
"num": "11.1",
"title": "Ambiguity",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a11-01-q.webp"
],
"a": [
"img/ai/ai2-a11-01-a.webp"
],
"text": "Problem 11.1 (Ambiguity) 1. Explain the concept of ambiguity of natural languages. 2. Give two examples of different kinds of ambiguity and explain the readings."
},
{
"id": "ai2-a11-02",
"exam": "ai2-a11",
"num": "11.2",
"title": "Language Identification",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a11-02-q.webp"
],
"a": [
"img/ai/ai2-a11-02-a.webp"
],
"text": "Problem 11.2 (Language Identification) You are given an English, a German, a Spanish, and a French text corpus of considerable size, and you want to build a language identification algorithm 𝐴for the EU administration. Concretely 𝐴takes a string as input and classifies it into one of the four languages 𝓁∗∈{𝐸𝑛𝑔𝑙𝑖𝑠ℎ, 𝐺𝑒𝑟𝑚𝑎𝑛, 𝑆𝑝𝑎𝑛𝑖𝑠ℎ, 𝐹𝑟𝑒𝑛𝑐ℎ}. The prior probability distribution for the strings being English/German/Spanish/French, is ⟨0.4, 0.2, 0.15, 0.15⟩. How would you proceed to build algorithm 𝐴? Specify the general steps and give/derive the formula for computing 𝓁given a string 𝐜1∶𝑁."
},
{
"id": "ai2-a11-03",
"exam": "ai2-a11",
"num": "11.3",
"title": "Language Models",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a11-03-q.webp"
],
"a": [
"img/ai/ai2-a11-03-a.webp"
],
"text": "Problem 11.3 (Language Models) 1. How can we obtain a trigram model for a natural language? Explain the probability distribution involved. 2. Explain informally how we can use trigram models to identify the language of a document 𝐷. 3. Explain briefly what named entity recognition is."
},
{
"id": "ai2-a11-04",
"exam": "ai2-a11",
"num": "11.4",
"title": "Information Retrieval",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a11-04-q.webp"
],
"a": [
"img/ai/ai2-a11-04-a.webp"
],
"text": "Problem 11.4 (Information Retrieval) Let 𝐷be the set containing the following three texts: • 𝑑1: Decision theory investigates decision problems: how an agent deals with choosing among actions. • 𝑑2: Reinforcement learning is a type of unsupervised learning where an agent learns how to behave in an environment. • 𝑑3: Information retrieval deals with representing information objects. Let 𝑞be the query “agent action”. 1. Give the list of words occurring in any of these texts and the word frequency 𝑡𝑓(𝑡, 𝑑), i.e., the number of occurrences of 𝑡in 𝑑divided by the length of 𝑑 (measured in words), for each text 𝑑. Normalize all words so that inflection (plural, -ing, etc.) is ignored. 2. For every word 𝑡, give the inverse document frequency 𝑖𝑑𝑓(𝑡, 𝐷). 3. For every word 𝑡and every document, give 𝑡𝑓𝑖𝑑𝑓(𝑡, 𝑑, 𝐷). Do the same for the query 𝑞“agent action”. 4. Compute the cosine similarity for 𝑞and "
},
{
"id": "ai2-a12-01",
"exam": "ai2-a12",
"num": "12.1",
"title": "Grammars",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a12-01-q.webp"
],
"a": [
"img/ai/ai2-a12-01-a.webp"
],
"text": "Problem 12.1 (Grammars) Consider the following probabilistic grammar: 𝑆 → 𝑁𝑃𝑉𝑃[1] 𝑁𝑃 → 𝐴𝑟𝑡𝑖𝑐𝑙𝑒𝑁𝑜𝑢𝑛[0.6] | 𝑁𝑎𝑚𝑒[0.4] 𝑉𝑃 → 𝑉𝑒𝑟𝑏[0.5] | 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏𝑁𝑃[0.5] 𝐴𝑟𝑡𝑖𝑐𝑙𝑒 → the[0.7] | a[0.3] 𝑁𝑜𝑢𝑛 → stench[0.2] | breeze[0.3] | wumpus[0.5] 𝑁𝑎𝑚𝑒 → John[0.3] | Mary[0.7] 𝑉𝑒𝑟𝑏 → smells[1] 𝑇𝑟𝑎𝑛𝑠𝑉𝑒𝑟𝑏 → sees[0.6] | shoots[0.4] 1. Using this grammar as an example, explain the difference between structurals rule and lexicon. 2. Give the probability of the sentence John sees the wumpus (You have to give the expression with concrete values plugged in, but you do not have to compute the result.) 3. Now assume we do not know the probabilities of the production, and our cor- pus is John sees the wumpus. The wumpus smells. John shoots the wumpus. Give the probability that we can learn for 𝑁𝑃→𝑁𝑎𝑚𝑒from this corpus."
},
{
"id": "ai2-a12-02",
"exam": "ai2-a12",
"num": "12.2",
"title": "Seq2Seq Translation",
"pts": null,
"topic": "nlp",
"q": [
"img/ai/ai2-a12-02-q.webp"
],
"a": [
"img/ai/ai2-a12-02-a.webp"
],
"text": "Problem 12.2 (Seq2Seq Translation) 1. Explain (in about 2 sentences) the key idea of seq2seq models for machine translation. 2. Explain (in about 2 sentences) the role of beam search in the decoder."
}
],
"resources": [
{
"group": "Notlar ve slaytlar",
"title": "Terimler sözlüğü",
"file": "materials/AI/glossary.en.pdf",
"info": "0.2 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "Kalah projesi slaytları",
"file": "materials/AI/kalah-slides.pdf",
"info": "0.2 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 ders notları (WS 2025/26)",
"file": "materials/AI/notes1.pdf",
"info": "28.3 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 + AI 2 ders notları (2024/25)",
"file": "materials/AI/notes-2425.pdf",
"info": "41.4 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 slaytları: Bölüm I, Prolog ve ajanlar",
"file": "materials/AI/slides-part1.pdf",
"info": "10.3 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 slaytları: Bölüm II, problem çözme",
"file": "materials/AI/slides-part2.pdf",
"info": "11.0 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 slaytları: Bölüm III, bilgi ve çıkarım",
"file": "materials/AI/slides-part3.pdf",
"info": "5.0 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 slaytları: Bölüm IV, planlama",
"file": "materials/AI/slides-part4.pdf",
"info": "7.1 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "AI 1 slaytları: giriş",
"file": "materials/AI/slides-pre1.pdf",
"info": "5.9 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS20/exam-with-solutions.pdf",
"file": "materials/AI/exams/SS20/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.4 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS20/exam.pdf",
"file": "materials/AI/exams/SS20/exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS20/retake-exam-with-solutions.pdf",
"file": "materials/AI/exams/SS20/retake-exam-with-solutions.pdf",
"info": "çözüm içerir, 0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS20/retake-exam.pdf",
"file": "materials/AI/exams/SS20/retake-exam.pdf",
"info": "0.2 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS21/exam-with-solutions.pdf",
"file": "materials/AI/exams/SS21/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS21/exam.pdf",
"file": "materials/AI/exams/SS21/exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS21/retake-with-solutions.pdf",
"file": "materials/AI/exams/SS21/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS21/retake.pdf",
"file": "materials/AI/exams/SS21/retake.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS22/exam-with-solutions.pdf",
"file": "materials/AI/exams/SS22/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS22/exam.pdf",
"file": "materials/AI/exams/SS22/exam.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS22/retake-with-solutions.pdf",
"file": "materials/AI/exams/SS22/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS22/retake.pdf",
"file": "materials/AI/exams/SS22/retake.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS23/exam-with-solutions.en.pdf",
"file": "materials/AI/exams/SS23/exam-with-solutions.en.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS23/exam.en.pdf",
"file": "materials/AI/exams/SS23/exam.en.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS23/retake-with-solutions.pdf",
"file": "materials/AI/exams/SS23/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS23/retake.pdf",
"file": "materials/AI/exams/SS23/retake.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS24/exam-with-solutions.en.pdf",
"file": "materials/AI/exams/SS24/exam-with-solutions.en.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS24/exam.en.pdf",
"file": "materials/AI/exams/SS24/exam.en.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS24/retake-with-solutions.pdf",
"file": "materials/AI/exams/SS24/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS24/retake.pdf",
"file": "materials/AI/exams/SS24/retake.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS25/exam-with-solutions.pdf",
"file": "materials/AI/exams/SS25/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "SS25/exam.pdf",
"file": "materials/AI/exams/SS25/exam.pdf",
"info": "0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS1920/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS1920/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS1920/exam.pdf",
"file": "materials/AI/exams/WS1920/exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS1920/retake-exam-with-solutions.pdf",
"file": "materials/AI/exams/WS1920/retake-exam-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS1920/retake-exam.pdf",
"file": "materials/AI/exams/WS1920/retake-exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2021/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS2021/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2021/exam.pdf",
"file": "materials/AI/exams/WS2021/exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2021/retake-with-solutions.pdf",
"file": "materials/AI/exams/WS2021/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2021/retake.pdf",
"file": "materials/AI/exams/WS2021/retake.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2122/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS2122/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2122/exam.pdf",
"file": "materials/AI/exams/WS2122/exam.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2122/retake-with-solutions.pdf",
"file": "materials/AI/exams/WS2122/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.6 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2122/retake.pdf",
"file": "materials/AI/exams/WS2122/retake.pdf",
"info": "0.3 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2223/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS2223/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.6 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2223/exam.pdf",
"file": "materials/AI/exams/WS2223/exam.pdf",
"info": "0.6 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2223/retake-with-solutions.pdf",
"file": "materials/AI/exams/WS2223/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2223/retake.pdf",
"file": "materials/AI/exams/WS2223/retake.pdf",
"info": "0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2324/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS2324/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.9 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2324/exam.pdf",
"file": "materials/AI/exams/WS2324/exam.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2324/retake-with-solutions.pdf",
"file": "materials/AI/exams/WS2324/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2324/retake.pdf",
"file": "materials/AI/exams/WS2324/retake.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2425/exam-with-solutions.pdf",
"file": "materials/AI/exams/WS2425/exam-with-solutions.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2425/exam.pdf",
"file": "materials/AI/exams/WS2425/exam.pdf",
"info": "0.7 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2425/retake-with-solutions.pdf",
"file": "materials/AI/exams/WS2425/retake-with-solutions.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "WS2425/retake.pdf",
"file": "materials/AI/exams/WS2425/retake.pdf",
"info": "1.0 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a1.pdf",
"file": "materials/AI/assignments/AI1/a1.pdf",
"info": "0.8 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a1_solved.pdf",
"file": "materials/AI/assignments/AI1/a1_solved.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a2.pdf",
"file": "materials/AI/assignments/AI1/a2.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a2_solved.pdf",
"file": "materials/AI/assignments/AI1/a2_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a3.pdf",
"file": "materials/AI/assignments/AI1/a3.pdf",
"info": "0.8 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a3_solved.pdf",
"file": "materials/AI/assignments/AI1/a3_solved.pdf",
"info": "çözüm içerir, 0.9 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a4.pdf",
"file": "materials/AI/assignments/AI1/a4.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a4_solved.pdf",
"file": "materials/AI/assignments/AI1/a4_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a5.pdf",
"file": "materials/AI/assignments/AI1/a5.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a5_solved.pdf",
"file": "materials/AI/assignments/AI1/a5_solved.pdf",
"info": "çözüm içerir, 0.9 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a6.pdf",
"file": "materials/AI/assignments/AI1/a6.pdf",
"info": "0.6 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a6_solved.pdf",
"file": "materials/AI/assignments/AI1/a6_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a7.pdf",
"file": "materials/AI/assignments/AI1/a7.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a7_solved.pdf",
"file": "materials/AI/assignments/AI1/a7_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a8.pdf",
"file": "materials/AI/assignments/AI1/a8.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a8_solved.pdf",
"file": "materials/AI/assignments/AI1/a8_solved.pdf",
"info": "çözüm içerir, 1.0 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a9.pdf",
"file": "materials/AI/assignments/AI1/a9.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a9_solved.pdf",
"file": "materials/AI/assignments/AI1/a9_solved.pdf",
"info": "çözüm içerir, 0.9 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a10.pdf",
"file": "materials/AI/assignments/AI1/a10.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a10_solved.pdf",
"file": "materials/AI/assignments/AI1/a10_solved.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a11.pdf",
"file": "materials/AI/assignments/AI1/a11.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI1/a11_solved.pdf",
"file": "materials/AI/assignments/AI1/a11_solved.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a1.pdf",
"file": "materials/AI/assignments/AI2/a1.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a1_solved.pdf",
"file": "materials/AI/assignments/AI2/a1_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a2.pdf",
"file": "materials/AI/assignments/AI2/a2.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a2_solved.pdf",
"file": "materials/AI/assignments/AI2/a2_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a3.pdf",
"file": "materials/AI/assignments/AI2/a3.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a3_solved.pdf",
"file": "materials/AI/assignments/AI2/a3_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a4.pdf",
"file": "materials/AI/assignments/AI2/a4.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a4_solved.pdf",
"file": "materials/AI/assignments/AI2/a4_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a5.pdf",
"file": "materials/AI/assignments/AI2/a5.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a5_solved.pdf",
"file": "materials/AI/assignments/AI2/a5_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a6.pdf",
"file": "materials/AI/assignments/AI2/a6.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a6_solved.pdf",
"file": "materials/AI/assignments/AI2/a6_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a7.pdf",
"file": "materials/AI/assignments/AI2/a7.pdf",
"info": "0.6 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a7_solved.pdf",
"file": "materials/AI/assignments/AI2/a7_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a8.pdf",
"file": "materials/AI/assignments/AI2/a8.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a8_solved.pdf",
"file": "materials/AI/assignments/AI2/a8_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a9.pdf",
"file": "materials/AI/assignments/AI2/a9.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a9_solved.pdf",
"file": "materials/AI/assignments/AI2/a9_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a10.pdf",
"file": "materials/AI/assignments/AI2/a10.pdf",
"info": "0.6 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a10_solved.pdf",
"file": "materials/AI/assignments/AI2/a10_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a11.pdf",
"file": "materials/AI/assignments/AI2/a11.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a11_solved.pdf",
"file": "materials/AI/assignments/AI2/a11_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a12.pdf",
"file": "materials/AI/assignments/AI2/a12.pdf",
"info": "0.7 MB"
},
{
"group": "Ödev PDF'leri",
"title": "AI2/a12_solved.pdf",
"file": "materials/AI/assignments/AI2/a12_solved.pdf",
"info": "çözüm içerir, 0.7 MB"
}
]
};
