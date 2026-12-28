(window.COURSES ||= {}).smai = {
"short": "SMAI",
"title": "Symbolic Methods for AI",
"parts": [],
"topics": [
{
"id": "nat",
"title": "Doğal sayılar ve tümevarım",
"part": "",
"html": "<ul>\n<li><b>Unary sayılar:</b> o sıfırdır, s(n) ardıldır. 3 = s(s(s(o))).</li>\n<li><b>Peano aksiyomları:</b> (P1) o bir doğal sayıdır. (P2) Her n'nin ardılı s(n) doğal sayıdır. (P3) o hiçbir sayının ardılı değildir. (P4) Farklı sayıların ardılları farklıdır. (P5) Tümevarım: o'da geçerli ve n'den s(n)'ye taşınan özellik bütün sayılarda geçerlidir.</li>\n<li><b>Toplama:</b> n ⊕ o = n, m ⊕ s(n) = s(m ⊕ n).</li>\n<li><b>Çarpma:</b> n ⊙ o = o, n ⊙ s(m) = n ⊕ (n ⊙ m).</li>\n<li>İşlem tanımlarında tek bir taban eşitliği ve daha küçük argümana giden tek bir adım eşitliği vardır. Hesaplarken her adımda hangi eşitliği kullandığını göster.</li>\n</ul>\n<p><b>Tümevarım şablonu:</b> 1) hangi değişken üzerinde olduğunu yaz, 2) base case n = o, 3) step case: P(n) varsay (<i>induction hypothesis</i>), P(s(n)) göster ve hipotezi kullandığın yeri belirt.</p>",
"toc": [
{
"kind": "Notlar",
"num": "2",
"title": "Foundations: Mathematical Language in Practice",
"href": "materials/SMAI/notes.en.pdf#page=24",
"top": true
},
{
"kind": "Notlar",
"num": "2.1",
"title": "Mathematical Foundations: Natural Numbers",
"href": "materials/SMAI/notes.en.pdf#page=24",
"top": false
},
{
"kind": "Notlar",
"num": "2.2",
"title": "Reasoning about Natural Numbers",
"href": "materials/SMAI/notes.en.pdf#page=27",
"top": false
},
{
"kind": "Notlar",
"num": "2.3",
"title": "Defining Operations on Natural Numbers",
"href": "materials/SMAI/notes.en.pdf#page=29",
"top": false
},
{
"kind": "Slaytlar",
"num": "2",
"title": "Foundations: Mathematical Language in Practice",
"href": "materials/SMAI/slides.en.pdf#page=53",
"top": true
},
{
"kind": "Slaytlar",
"num": "2.1",
"title": "Mathematical Foundations: Natural Numbers",
"href": "materials/SMAI/slides.en.pdf#page=55",
"top": false
},
{
"kind": "Slaytlar",
"num": "2.2",
"title": "Reasoning about Natural Numbers",
"href": "materials/SMAI/slides.en.pdf#page=60",
"top": false
},
{
"kind": "Slaytlar",
"num": "2.3",
"title": "Defining Operations on Natural Numbers",
"href": "materials/SMAI/slides.en.pdf#page=66",
"top": false
}
]
},
{
"id": "mathtalk",
"title": "Matematik dili ve ispatlar",
"part": "",
"html": "<table><tr><th>Gösterim</th><th>Okunuş</th></tr>\n<tr><td>∀x.A</td><td>her x için A</td></tr><tr><td>∃x.A</td><td>A'yı sağlayan bir x vardır</td></tr><tr><td>∃¹x.A</td><td>tam olarak bir x vardır</td></tr><tr><td>A ∧ B, A ∨ B, ¬A</td><td>ve, ya da (kapsayıcı), değil</td></tr><tr><td>A ⇒ B</td><td>A ise B; A yanlışsa doğrudur</td></tr><tr><td>A ⇔ B (iff)</td><td>ancak ve ancak</td></tr></table>\n<ul>\n<li><b>Olumsuzlama:</b> ¬∀x.A ≡ ∃x.¬A, ¬∃x.A ≡ ∀x.¬A, ¬(A ⇒ B) ≡ A ∧ ¬B.</li>\n<li><b>Niceleyici sırası</b> önemlidir: ∀x.∃y ile ∃y.∀x farklıdır.</li>\n<li><b>Tanım türleri:</b> simple (:=), pattern (f(x) := …), implicit (tek nesneyi betimleme; varlık ve teklik gerekir).</li>\n<li><b>İspat yöntemleri:</b> \"A ise B\" için A'yı varsay; contradiction için ¬A'yı varsayıp çelişki bul; case analysis; tümevarım.</li>\n<li><b>Çürütme:</b> ∀x.A için tek bir counterexample yeter. ∃ için bir örnek yeter. Örnek vermek ∀ iddiasını kanıtlamaz.</li>\n<li>İspat bulamamak, iddianın yanlış olduğunu göstermez.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "3",
"title": "Talking (and Writing) about Mathematics",
"href": "materials/SMAI/notes.en.pdf#page=34",
"top": true
},
{
"kind": "Notlar",
"num": "3.1",
"title": "Talking about Mathematical Objects",
"href": "materials/SMAI/notes.en.pdf#page=35",
"top": false
},
{
"kind": "Notlar",
"num": "3.2",
"title": "Talking about Mathematical Statements",
"href": "materials/SMAI/notes.en.pdf#page=39",
"top": false
},
{
"kind": "Notlar",
"num": "3.3",
"title": "Talking about Mathematical Proofs and Arguments",
"href": "materials/SMAI/notes.en.pdf#page=44",
"top": false
},
{
"kind": "Notlar",
"num": "3.4",
"title": "More Peculiarities & Conclusion",
"href": "materials/SMAI/notes.en.pdf#page=51",
"top": false
},
{
"kind": "Slaytlar",
"num": "3",
"title": "Talking (and Writing) about Mathematics",
"href": "materials/SMAI/slides.en.pdf#page=70",
"top": true
},
{
"kind": "Slaytlar",
"num": "3.1",
"title": "Talking about Mathematical Objects",
"href": "materials/SMAI/slides.en.pdf#page=72",
"top": false
},
{
"kind": "Slaytlar",
"num": "3.2",
"title": "Talking about Mathematical Statements",
"href": "materials/SMAI/slides.en.pdf#page=91",
"top": false
},
{
"kind": "Slaytlar",
"num": "3.3",
"title": "Talking about Mathematical Proofs and Arguments",
"href": "materials/SMAI/slides.en.pdf#page=108",
"top": false
},
{
"kind": "Slaytlar",
"num": "3.4",
"title": "More Peculiarities & Conclusion",
"href": "materials/SMAI/slides.en.pdf#page=141",
"top": false
}
]
},
{
"id": "sets",
"title": "Kümeler, bağıntılar, fonksiyonlar",
"part": "",
"html": "<ul>\n<li>A ∪ B := {x | x∈A ∨ x∈B}, A ∩ B := {x | x∈A ∧ x∈B}, A \\ B := {x | x∈A ∧ x∉B}, A×B := {(a,b) | a∈A ∧ b∈B}, P(A) := {S | S ⊆ A}. #(P(A)) = 2<sup>#(A)</sup>.</li>\n<li>Küme eşitliğini iki yönde göster: A ⊆ B ve B ⊆ A.</li>\n</ul>\n<table><tr><th>Bağıntı R ⊆ A×A</th><th>Koşul</th></tr>\n<tr><td>reflexive</td><td>her a için (a,a) ∈ R</td></tr><tr><td>symmetric</td><td>(a,b) ∈ R ise (b,a) ∈ R</td></tr><tr><td>antisymmetric</td><td>(a,b), (b,a) ∈ R ise a = b</td></tr><tr><td>transitive</td><td>(a,b), (b,c) ∈ R ise (a,c) ∈ R</td></tr></table>\n<ul>\n<li><b>Equivalence relation:</b> reflexive, symmetric, transitive. Kümeyi [x]<sub>R</sub> sınıflarına ayırır; S/R bölüm kümesidir. İki sınıf ya aynıdır ya ayrıktır.</li>\n<li><b>Partial order:</b> reflexive, antisymmetric, transitive. <b>Linear:</b> ayrıca her iki eleman karşılaştırılabilir.</li>\n<li><b>Fonksiyon:</b> her x için en çok bir y (partial), tam olarak bir y (total).</li>\n<li><b>Injective:</b> f(x)=f(y) ise x=y. <b>Surjective:</b> her y'ye ulaşılır. <b>Bijective:</b> ikisi birden; ters fonksiyon vardır.</li>\n<li><b>Cardinality:</b> A sonludur ancak ve ancak bir n için {0,…,n−1} ile bijection varsa. ℕ ile bijection varsa countably infinite.</li>\n<li>Reflexivity hangi küme üzerinde olduğuna bağlıdır. Alt küme alınca bozulabilir.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "4",
"title": "Elementary Discrete Math",
"href": "materials/SMAI/notes.en.pdf#page=54",
"top": true
},
{
"kind": "Notlar",
"num": "4.1",
"title": "Naive Set Theory",
"href": "materials/SMAI/notes.en.pdf#page=54",
"top": false
},
{
"kind": "Notlar",
"num": "4.2",
"title": "Relations",
"href": "materials/SMAI/notes.en.pdf#page=56",
"top": false
},
{
"kind": "Notlar",
"num": "4.3",
"title": "Functions as special Relations",
"href": "materials/SMAI/notes.en.pdf#page=58",
"top": false
},
{
"kind": "Notlar",
"num": "4.4",
"title": "Notations of Functions",
"href": "materials/SMAI/notes.en.pdf#page=61",
"top": false
},
{
"kind": "Notlar",
"num": "4.5",
"title": "Operators as special Functions",
"href": "materials/SMAI/notes.en.pdf#page=64",
"top": false
},
{
"kind": "Notlar",
"num": "4.6",
"title": "Multiple Ways in Rigorous Math",
"href": "materials/SMAI/notes.en.pdf#page=66",
"top": false
},
{
"kind": "Notlar",
"num": "4.7",
"title": "Equivalence Relations and Quotients",
"href": "materials/SMAI/notes.en.pdf#page=68",
"top": false
},
{
"kind": "Slaytlar",
"num": "4",
"title": "Elementary Discrete Math",
"href": "materials/SMAI/slides.en.pdf#page=146",
"top": true
},
{
"kind": "Slaytlar",
"num": "4.1",
"title": "Naive Set Theory",
"href": "materials/SMAI/slides.en.pdf#page=147",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.2",
"title": "Relations",
"href": "materials/SMAI/slides.en.pdf#page=152",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.3",
"title": "Functions as special Relations",
"href": "materials/SMAI/slides.en.pdf#page=156",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.4",
"title": "Notations of Functions",
"href": "materials/SMAI/slides.en.pdf#page=165",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.5",
"title": "Operators as special Functions",
"href": "materials/SMAI/slides.en.pdf#page=173",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.6",
"title": "Multiple Ways in Rigorous Math",
"href": "materials/SMAI/slides.en.pdf#page=178",
"top": false
},
{
"kind": "Slaytlar",
"num": "4.7",
"title": "Equivalence Relations and Quotients",
"href": "materials/SMAI/slides.en.pdf#page=189",
"top": false
}
]
},
{
"id": "sml",
"title": "Standard ML",
"part": "",
"html": "<pre>fun len nil = 0\n  | len (_::t) = 1 + len t;\n\ndatatype btree = leaf | node of int * btree * btree;\nfun sum leaf = 0\n  | sum (node(n,l,r)) = n + sum l + sum r;</pre>\n<ul>\n<li><b>Tipler:</b> <code>int, bool, string, unit</code>, çarpım <code>int * bool</code>, liste <code>'a list</code>, fonksiyon <code>int -&gt; int</code>. <code>''a</code> eşitlik karşılaştırılabilen tiptir.</li>\n<li><b>Listeler:</b> <code>nil</code> ve <code>::</code>. <code>x::xs</code> eleman ekler, <code>xs @ ys</code> iki listeyi birleştirir. Negatif sayı <code>~1</code>.</li>\n<li><b>Curried</b> <code>fun f x y</code> tipi <code>'a -&gt; 'b -&gt; 'c</code>; <b>Cartesian</b> <code>fun f (x,y)</code> tipi <code>'a * 'b -&gt; 'c</code>.</li>\n<li><b>Higher-order:</b> <code>map f l</code>, <code>List.filter p l</code>, <code>foldl f start l</code>, <code>foldr f start l</code>. Fold'a verilen f, <code>(eleman, biriken)</code> çifti alır.</li>\n<li><code>foldl (op ::) nil l</code> listeyi ters çevirir, <code>foldr (op ::) nil l</code> aynen verir.</li>\n<li><b>Exceptions:</b> <code>exception E;</code>, <code>raise E</code>, <code>ifade handle E =&gt; değer</code>.</li>\n<li><b>Tail recursion:</b> özyinelemeli çağrı son işlemse yığın büyümez. Biriktirici argüman kullan.</li>\n</ul>\n<p><b>Sınavda:</b> tipi yaz, küçük bir özyinelemeli fonksiyon yaz, fold ile yazılıp yazılamayacağını göster. Her kalıbı (özellikle <code>nil</code>) kapsa.</p>",
"toc": [
{
"kind": "Notlar",
"num": "5",
"title": "Standard ML",
"href": "materials/SMAI/notes.en.pdf#page=72",
"top": true
},
{
"kind": "Notlar",
"num": "5.1",
"title": "Standard ML: A Functional Programming Language",
"href": "materials/SMAI/notes.en.pdf#page=72",
"top": false
},
{
"kind": "Notlar",
"num": "5.2",
"title": "Inductively Defined Sets and Computation",
"href": "materials/SMAI/notes.en.pdf#page=85",
"top": false
},
{
"kind": "Notlar",
"num": "5.3",
"title": "Inductively Defined Sets in SML",
"href": "materials/SMAI/notes.en.pdf#page=89",
"top": false
},
{
"kind": "Notlar",
"num": "5.4",
"title": "Recursion in the Real World",
"href": "materials/SMAI/notes.en.pdf#page=91",
"top": false
},
{
"kind": "Notlar",
"num": "5.5",
"title": "Programming with Effects: Imperative Features in SML",
"href": "materials/SMAI/notes.en.pdf#page=94",
"top": false
},
{
"kind": "Slaytlar",
"num": "5",
"title": "Standard ML – A pure Functional Programming Language",
"href": "materials/SMAI/slides.en.pdf#page=195",
"top": true
},
{
"kind": "Slaytlar",
"num": "5.1",
"title": "Standard ML: A Functional Programming Language",
"href": "materials/SMAI/slides.en.pdf#page=196",
"top": false
},
{
"kind": "Slaytlar",
"num": "5.2",
"title": "Inductively Defined Sets and Computation",
"href": "materials/SMAI/slides.en.pdf#page=229",
"top": false
},
{
"kind": "Slaytlar",
"num": "5.3",
"title": "Inductively Defined Sets in SML",
"href": "materials/SMAI/slides.en.pdf#page=237",
"top": false
},
{
"kind": "Slaytlar",
"num": "5.4",
"title": "Recursion in the Real World",
"href": "materials/SMAI/slides.en.pdf#page=243",
"top": false
},
{
"kind": "Slaytlar",
"num": "5.5",
"title": "Programming with Effects: Imperative Features in SML",
"href": "materials/SMAI/slides.en.pdf#page=248",
"top": false
}
]
},
{
"id": "graphs",
"title": "Çizgeler ve ağaçlar",
"part": "",
"html": "<ul>\n<li><b>Graph</b> ⟨V, E⟩. Undirected: kenarlar {u,v} kümeleri. Directed: E ⊆ V×V, sıralı çiftler.</li>\n<li><b>indeg(v)</b> gelen, <b>outdeg(v)</b> çıkan kenar sayısı. indeg 0: <i>initial (source)</i>; outdeg 0: <i>terminal (sink)</i>.</li>\n<li><b>Isomorphism:</b> düğümler arasında kenarları iki yönde koruyan bijection. Labeled graph'ta etiketler ayrıca verilir.</li>\n<li><b>Path:</b> ardışık düğümleri kenarla bağlı dizi. Uzunluğu kenar sayısıdır. Başı ve sonu aynıysa cyclic. <b>DAG:</b> döngüsüz yönlü çizge.</li>\n<li><b>Tree:</b> tek bir kökü (indeg 0) olan, diğer her düğümün indegree'si 1 olan DAG.</li>\n<li>Kökten her düğüme tam olarak bir yol vardır. n düğümlü ağaçta n − 1 kenar bulunur.</li>\n<li><b>Parse / expression tree:</b> iç düğümler işlemler, yapraklar sabit ve değişkenler. Ağaç isomorphism altında korunur, bu yüzden döngülü bir çizgeyle isomorphic olamaz.</li>\n</ul>\n<p><b>Sınavda:</b> çizimi ⟨V, E⟩ olarak kümelerle yaz. Aynı etiket birden çok düğümde geçebilir; o yüzden düğümlere ayrı adlar verip etiketleme fonksiyonu tanımla.</p>",
"toc": [
{
"kind": "Notlar",
"num": "6",
"title": "Graphs and Trees",
"href": "materials/SMAI/notes.en.pdf#page=102",
"top": true
},
{
"kind": "Notlar",
"num": "6.1",
"title": "Basic Definitions",
"href": "materials/SMAI/notes.en.pdf#page=102",
"top": false
},
{
"kind": "Notlar",
"num": "6.2",
"title": "Paths and Trees",
"href": "materials/SMAI/notes.en.pdf#page=106",
"top": false
},
{
"kind": "Notlar",
"num": "6.3",
"title": "Brackets and Expression/Document Trees",
"href": "materials/SMAI/notes.en.pdf#page=108",
"top": false
},
{
"kind": "Notlar",
"num": "6.4",
"title": "Computing with Trees/Graphs",
"href": "materials/SMAI/notes.en.pdf#page=111",
"top": false
},
{
"kind": "Slaytlar",
"num": "6",
"title": "Graphs and Trees",
"href": "materials/SMAI/slides.en.pdf#page=263",
"top": true
},
{
"kind": "Slaytlar",
"num": "6.1",
"title": "Basic Definitions",
"href": "materials/SMAI/slides.en.pdf#page=264",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.2",
"title": "Paths and Trees",
"href": "materials/SMAI/slides.en.pdf#page=271",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.3",
"title": "Brackets and Expression/Document Trees",
"href": "materials/SMAI/slides.en.pdf#page=276",
"top": false
},
{
"kind": "Slaytlar",
"num": "6.4",
"title": "Computing with Trees/Graphs",
"href": "materials/SMAI/slides.en.pdf#page=286",
"top": false
}
]
},
{
"id": "grammars",
"title": "Biçimsel diller ve gramerler",
"part": "",
"html": "<ul>\n<li><b>Alphabet</b> A sonlu küme, A* bütün sonlu diziler (boş dizi ε dahil), <b>formal language</b> L ⊆ A*.</li>\n<li><b>Phrase structure grammar</b> ⟨N, Σ, P, S⟩: nonterminal'ler, terminal'ler, üretim kuralları, başlangıç sembolü. L(G), S'den türetilebilen terminal dizileridir.</li>\n</ul>\n<table><tr><th>Chomsky türü</th><th>Kural biçimi</th><th>Örnek dil</th></tr>\n<tr><td>3 regular</td><td>A → a, A → aB</td><td>a*b*</td></tr><tr><td>2 context-free</td><td>solda tek nonterminal</td><td>aⁿbⁿ</td></tr><tr><td>1 context-sensitive</td><td>kural diziyi kısaltmaz</td><td>aⁿbⁿcⁿ</td></tr><tr><td>0 unrestricted</td><td>kısıt yok</td><td>recursively enumerable</td></tr></table>\n<ul>\n<li><b>Parse tree:</b> kök S, iç düğümler nonterminal, yapraklar soldan sağa cümle. Birden çok parse tree'si olan cümle varsa gramer <i>ambiguous</i>'tur.</li>\n<li><b>Parsing:</b> top-down S'den cümleye, bottom-up cümleden S'ye ilerler.</li>\n<li><b>Concrete grammar</b> karakter dizilerini, <b>abstract / tree grammar</b> ağaçları üretir. Abstract sözdiziminde parantez ve öncelik gerekmez.</li>\n<li><b>XML:</b> iç içe geçmiş etiketli ağaç. <i>Well-formed</i> sözdizimi doğru, <i>valid</i> ayrıca bir şemaya (DTD, XSD, RELAX NG) uyar.</li>\n</ul>",
"toc": [
{
"kind": "Notlar",
"num": "7",
"title": "Formal Languages and Grammars",
"href": "materials/SMAI/notes.en.pdf#page=114",
"top": true
},
{
"kind": "Notlar",
"num": "7.1",
"title": "Strings & Formal Languages",
"href": "materials/SMAI/notes.en.pdf#page=114",
"top": false
},
{
"kind": "Notlar",
"num": "7.2",
"title": "Phrase Structure Grammars",
"href": "materials/SMAI/notes.en.pdf#page=115",
"top": false
},
{
"kind": "Notlar",
"num": "7.3",
"title": "Parsing",
"href": "materials/SMAI/notes.en.pdf#page=119",
"top": false
},
{
"kind": "Notlar",
"num": "7.4",
"title": "Programming with Parse Trees",
"href": "materials/SMAI/notes.en.pdf#page=123",
"top": false
},
{
"kind": "Notlar",
"num": "7.5",
"title": "Abstract/Tree Grammars",
"href": "materials/SMAI/notes.en.pdf#page=125",
"top": false
},
{
"kind": "Notlar",
"num": "7.6",
"title": "XML and Tree Grammars",
"href": "materials/SMAI/notes.en.pdf#page=127",
"top": false
},
{
"kind": "Slaytlar",
"num": "7",
"title": "Formal Languages and Grammars",
"href": "materials/SMAI/slides.en.pdf#page=292",
"top": true
},
{
"kind": "Slaytlar",
"num": "7.1",
"title": "Strings & Formal Languages",
"href": "materials/SMAI/slides.en.pdf#page=293",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.2",
"title": "Phrase Structure Grammars",
"href": "materials/SMAI/slides.en.pdf#page=296",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.3",
"title": "Parsing",
"href": "materials/SMAI/slides.en.pdf#page=302",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.4",
"title": "Programming with Parse Trees",
"href": "materials/SMAI/slides.en.pdf#page=319",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.5",
"title": "Abstract/Tree Grammars",
"href": "materials/SMAI/slides.en.pdf#page=326",
"top": false
},
{
"kind": "Slaytlar",
"num": "7.6",
"title": "XML and Tree Grammars",
"href": "materials/SMAI/slides.en.pdf#page=336",
"top": false
}
]
},
{
"id": "structures",
"title": "Matematiksel yapılar",
"part": "",
"html": "<ul>\n<li><b>Mathematical structure:</b> adlandırılmış bileşenlerin (kümeler, işlemler) ve aksiyomların birleşimi, örneğin ⟨G, ∘, e⟩. <b>Signature</b> bileşenleri ve tiplerini listeler.</li>\n<li><b>Cebir zinciri:</b> magma ⟨S, ∘⟩, associative olunca semigroup, birim eleman eklenince monoid, her elemanın tersi olunca group. Commutative ise abelian.</li>\n<li><b>Modular theories:</b> yeni teori eskisinden kalıtım alır. Böylece monoid'de kanıtlanan her şey group'ta da geçerlidir.</li>\n<li><b>Transition system</b> ⟨S, A, T⟩ ve <b>abstract reduction system</b> ⟨A, →⟩: aynı yönlü çizge fikrinin farklı adları. <i>Terminating</i>: sonsuz indirgeme zinciri yok. <i>Confluent</i>: ayrılan yollar yeniden birleşir.</li>\n</ul>\n<p><b>Sınavda</b> sana yeni bir yapı (\"foobar\") tanımlanır. Yöntem: 1) bütün aksiyomları listele, 2) örnek için her birini tek tek denetle, 3) örnek olmadığını göstermek için bozulan tek bir aksiyom ve somut elemanlar ver. Boş ve tek elemanlı kümeyi dene.</p>",
"toc": [
{
"kind": "Notlar",
"num": "8",
"title": "Mathematical Structures and Modularity",
"href": "materials/SMAI/notes.en.pdf#page=134",
"top": true
},
{
"kind": "Notlar",
"num": "8.1",
"title": "Mathematical Structures",
"href": "materials/SMAI/notes.en.pdf#page=134",
"top": false
},
{
"kind": "Notlar",
"num": "8.2",
"title": "Modular Theories in Mathematics",
"href": "materials/SMAI/notes.en.pdf#page=137",
"top": false
},
{
"kind": "Notlar",
"num": "8.3",
"title": "More about Grammars",
"href": "materials/SMAI/notes.en.pdf#page=139",
"top": false
},
{
"kind": "Slaytlar",
"num": "8",
"title": "Mathematical Structures and Modularity",
"href": "materials/SMAI/slides.en.pdf#page=347",
"top": true
},
{
"kind": "Slaytlar",
"num": "8.1",
"title": "Mathematical Structures",
"href": "materials/SMAI/slides.en.pdf#page=348",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.2",
"title": "Modular Theories in Mathematics",
"href": "materials/SMAI/slides.en.pdf#page=362",
"top": false
},
{
"kind": "Slaytlar",
"num": "8.3",
"title": "More about Grammars",
"href": "materials/SMAI/slides.en.pdf#page=369",
"top": false
}
]
},
{
"id": "complexity",
"title": "Karmaşıklık analizi",
"part": "",
"html": "<ul>\n<li><b>Worst-case time complexity:</b> n boyutundaki girdiler üzerinde en büyük adım sayısı.</li>\n<li><b>f ∈ O(g):</b> bir c &gt; 0 ve n₀ için, her n ≥ n₀'da f(n) ≤ c·g(n). <b>Ω(g)</b> alt sınır, <b>Θ(g)</b> = O(g) ∩ Ω(g).</li>\n<li><b>Sıralama:</b> O(1) ⊂ O(log n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(n³) ⊂ O(2ⁿ) ⊂ O(3ⁿ) ⊂ O(n!) ⊂ O(nⁿ).</li>\n<li>Sabit çarpanlar ve küçük terimler atılır. Logaritma tabanı önemsizdir, ama üstel taban önemlidir: 3ⁿ ∉ O(2ⁿ).</li>\n<li><b>Program için:</b> ardışık parçalar toplanır, iç içe döngüler çarpılır, dallanmada büyük olan alınır.</li>\n<li><b>Özyineleme:</b> çağrı sayısı × çağrı başına iş. <code>@</code> sol listenin uzunluğu kadar sürer; o yüzden her adımda <code>rev t @ [h]</code> yapan ters çevirme O(n²)'dir.</li>\n</ul>\n<p>Karşılaştırmada f(n)/g(n) oranına bak: 0'a gidiyorsa f ∈ O(g) ve f ∉ Ω(g); sabite gidiyorsa Θ; sonsuza gidiyorsa f ∈ Ω(g) ve f ∉ O(g).</p>",
"toc": [
{
"kind": "Notlar",
"num": "9",
"title": "Complexity Analysis in AI",
"href": "materials/SMAI/notes.en.pdf#page=142",
"top": true
},
{
"kind": "Slaytlar",
"num": "9",
"title": "Complexity Analysis in AI",
"href": "materials/SMAI/slides.en.pdf#page=381",
"top": true
}
]
}
],
"exams": [
{
"id": "ss25-exam",
"title": "SS 2025 Sınav",
"kind": "exam",
"part": "",
"pdf": "materials/SMAI/exams/exam-SS25.pdf",
"sol": "materials/SMAI/exams/exam-SS25-with-solutions.pdf"
},
{
"id": "hw",
"title": "SS 2025 Ödevler",
"kind": "hw",
"part": "",
"pdf": null,
"sol": "materials/SMAI/assignments.en.pdf"
}
],
"problems": [
{
"id": "ss25-exam-01",
"exam": "ss25-exam",
"num": "1.1",
"title": "Talking about Sets",
"pts": 6.5,
"topic": "sets",
"q": [
"img/smai/ss25-exam-01-q.webp"
],
"a": [
"img/smai/ss25-exam-01-a.webp"
],
"text": "Problem 1.1 (Talking about Sets) Given the following sets 1. 𝐴= {𝑎, 𝑏, 𝑐, 𝑑, 𝑒} 2. 𝐵= {𝑑, 𝑓, ℎ} 3. 𝐶= {𝑑, 𝑓, 𝑔, 𝑖} where the 𝑎, … , ℎ, 𝑖are pairwise distinct. Define each of the following operations on sets in MathTalk and apply it to the given sets: Intersection (general formula in MathTalk) 1. 1 Points 𝐴∩𝐵= 2. 0.5 Points 3. Union (general formula in MathTalk) 1 Points 𝐵∪𝐶= 4. 0.5 Points 5. Set difference (general formula in MathTalk) 1 Points 𝐴⧵𝐵= 6. 0.5 Points 7. Cartesian product (general formula in MathTalk) 1 Points 𝐵× 𝐶= 8. 1 Points"
},
{
"id": "ss25-exam-02",
"exam": "ss25-exam",
"num": "1.2",
"title": "Properties of Relations",
"pts": 9,
"topic": "sets",
"q": [
"img/smai/ss25-exam-02-q.webp"
],
"a": [
"img/smai/ss25-exam-02-a.webp"
],
"text": "Problem 1.2 (Properties of Relations) Let 𝑅and 𝑆be relations on some given set 𝐴. 1. Prove or refute that 3 Points If 𝑅and 𝑆are symmetric then 𝑅∩𝑆is symmetric. 2. Prove or refute that 3 Points If 𝑅is reflexive then all subsets of 𝑅are reflexive. 3. Prove or refute that 3 Points If 𝑅is transitive then the converse relation 𝑅−1 is transitive."
},
{
"id": "ss25-exam-03",
"exam": "ss25-exam",
"num": "1.3",
"title": "Truths about Proofs",
"pts": 2,
"topic": "mathtalk",
"q": [
"img/smai/ss25-exam-03-q.webp"
],
"a": [
"img/smai/ss25-exam-03-a.webp"
],
"text": "2 Points Problem 1.3 (Truths about Proofs) Which of the following statements about the truth of mathematical statements are correct? □If I have a counterexample for 𝐴, then 𝐴is false. □If I have an example for 𝐴, then 𝐴is true. □If I do not have a proof for ¬𝐴, then 𝐴is true. □If I do not have a proof for 𝐴, then 𝐴is false. □If I have a proof for 𝐴, then 𝐴is true. □If I have a proof for ¬𝐴, then 𝐴is false."
},
{
"id": "ss25-exam-04",
"exam": "ss25-exam",
"num": "2.1",
"title": "SML Predicate for Reflexive Relations",
"pts": 4,
"topic": "sml",
"q": [
"img/smai/ss25-exam-04-q.webp"
],
"a": [
"img/smai/ss25-exam-04-a.webp"
],
"text": "4 Points Problem 2.1 (SML Predicate for Reflexive Relations) Write an SML predicate (i.e. a function with result type bool) that given a list 𝑆and a list 𝑅of pairs whose components are in 𝑆, returns true, iff the relation 𝑅is reflexive on the set represented by the list 𝑆. Hint: You can use a predicate member: ‘a -> ‘a list -> bool that checks whether the first ar- gument is element of the second argument (a list) without defining it yourself."
},
{
"id": "ss25-exam-05",
"exam": "ss25-exam",
"num": "2.2",
"title": "Mapping and Appending",
"pts": 4,
"topic": "sml",
"q": [
"img/smai/ss25-exam-05-q.webp"
],
"a": [
"img/smai/ss25-exam-05-a.webp"
],
"text": "Problem 2.2 (Mapping and Appending) mapcan is a higher-order function that maps a list-valued function over a list and concatenates all the result lists into a single list. 1. What is the SML type of the function mapcan (explain in terms of the types of its arguments and 2 Points results). 2. Implement mapcan in SML recursively. 2 Points"
},
{
"id": "ss25-exam-06",
"exam": "ss25-exam",
"num": "2.3",
"title": "Mapping and Appending",
"pts": 3,
"topic": "sml",
"q": [
"img/smai/ss25-exam-06-q.webp"
],
"a": [
"img/smai/ss25-exam-06-a.webp"
],
"text": "3 Points Problem 2.3 (Mapping and Appending) Can the function mapcan from above be written using foldl/foldr? If so give an implementation, if not, argue why not."
},
{
"id": "ss25-exam-07",
"exam": "ss25-exam",
"num": "3.1",
"title": "Graph and Trees",
"pts": 8,
"topic": "graphs",
"q": [
"img/smai/ss25-exam-07-q.webp"
],
"a": [
"img/smai/ss25-exam-07-a.webp"
],
"text": "Problem 3.1 (Graph and Trees) 1. Draw the parse tree of the expression string (-X1+X3)*(-(-X2)) with respect to the grammar 3 Points for arithmetic expressions presented in the SMAI course. Give an example of a different node labeled graph that is isomorphic to the parse tree above 2. 3 Points and write its mathematical representation in terms of concrete sets and functions. 3. Can the graph underlying the parse tree be isomorphic to a cyclic graph? Justify why, or why 2 Points not?"
},
{
"id": "ss25-exam-08",
"exam": "ss25-exam",
"num": "4.1",
"title": "Foobar Structures",
"pts": 8,
"topic": "structures",
"q": [
"img/smai/ss25-exam-08-q.webp"
],
"a": [
"img/smai/ss25-exam-08-a.webp"
],
"text": "Problem 4.1 (Foobar Structures) A structure ⟨𝑆, 𝑣⟩, where 𝑆is a set, and 𝑣∶𝑆× 𝑆→ℕis a total function is called a foobar, iff • 𝑣(𝑎, 𝑎) = 1 for all 𝑎∈𝑆and • for all 𝑎, 𝑏∈𝑆we have 𝑎= 𝑏, if 𝑣(𝑎, 𝑏) = 𝑣(𝑏, 𝑎). 1. Provide a function 𝑣such that ⟨{1}, 𝑣⟩is a foobar 2 Points 2. Provide a function 𝑣such that ⟨{1, 2, 3}, 𝑣⟩is a foobar. 2 Points 3. Prove or refute: 4 Points If ⟨𝑆, 𝑣⟩and ⟨𝑆′, 𝑣′⟩are foobars, then ⟨𝑆× 𝑆′, 𝑣′′⟩is a foobar where 𝑣′′((𝑎, 𝑏), (𝑐, 𝑑)) = 𝑣(𝑎, 𝑐) + 𝑣′(𝑏, 𝑑)."
},
{
"id": "ss25-exam-09",
"exam": "ss25-exam",
"num": "5.1",
"title": "Time complexity of an SML function",
"pts": 4,
"topic": "complexity",
"q": [
"img/smai/ss25-exam-09-q.webp"
],
"a": [
"img/smai/ss25-exam-09-a.webp"
],
"text": "Problem 5.1 (Time complexity of an SML function) Consider the the following SML function: fun twist(nil) = nil 1 | twist([hd1]) = [hd1] 2 | twist(hd1::(hd2::tl)) = twist(hd1::tl)@twist(hd2::tl) 3 1. How many times is line 3 executed to compute twist [5,6,2,9]? 2 Points What is the time complexity of twist (Θ(𝑓)) in terms of the length of the input list. Justify 2. 2 Points your answer!"
},
{
"id": "ss25-exam-10",
"exam": "ss25-exam",
"num": "5.2",
"title": "Landau sets",
"pts": 3,
"topic": "complexity",
"q": [
"img/smai/ss25-exam-10-q.webp"
],
"a": [
"img/smai/ss25-exam-10-a.webp"
],
"text": "3 Points Problem 5.2 (Landau sets) Order the Landau sets below by specifying which ones are proper subsets and which ones are equal (e.g.: 𝒪(𝑎) ⊂𝒪(𝑏) ⊂𝒪(𝑐) ≡𝒪(𝑑) ⊂𝒪(𝑒) … ) 𝒪(𝑛2); 𝒪(𝑛!); 𝒪(| sin 𝑛|); 𝒪(𝑛𝑛); 𝒪(1); 𝒪(2𝑛); 𝒪(2𝑛2 + 272)"
},
{
"id": "ss25-exam-11",
"exam": "ss25-exam",
"num": "6.1",
"title": "Grammars",
"pts": 2,
"topic": "grammars",
"q": [
"img/smai/ss25-exam-11-q.webp"
],
"a": [
"img/smai/ss25-exam-11-a.webp"
],
"text": "2 Points Problem 6.1 (Grammars) Consider the following phrase structure grammar in BNF form: 𝐹 ∶∶= 𝑁(𝑇𝑠) ∣𝐹∧𝐹∣∀𝑁.𝐹 𝑇 ∶∶= 𝑁∣𝑁(𝑇𝑠) 𝑇𝑠 ∶∶= 𝑇∣𝑇, 𝑇𝑠 𝑁 ∶∶= 𝑓∣𝑔∣ℎ∣𝑝∣𝑞∣𝑥∣𝑦∣𝑧 Which of the following strings are derivable from 𝐹: □𝑝(𝑔(𝑥, 𝑔(𝑦))) □𝑓(𝑝(𝑥) ∧𝑞(𝑦)) □𝑝(𝑓(𝑥, 𝑦, 𝑧)) ∧∀𝑥.𝑝(𝑦) □∀𝑥, 𝑦.𝑝(𝑥, 𝑦)"
},
{
"id": "ss25-exam-12",
"exam": "ss25-exam",
"num": "6.2",
"title": "Grammars",
"pts": 2,
"topic": "grammars",
"q": [
"img/smai/ss25-exam-12-q.webp"
],
"a": [
"img/smai/ss25-exam-12-a.webp"
],
"text": "2 Points Problem 6.2 (Grammars) Which of the following are true statements: □Every regular language has a context-free grammar. □If every production rule of a grammar has a nonterminal symbol in its body, the language is empty. □If the heads of all production rules in a grammar have exactly one symbol, the language is finite. □If two grammars produce the same language, they have the same number of nonterminal sym- bols."
},
{
"id": "ss25-exam-13",
"exam": "ss25-exam",
"num": "6.3",
"title": "Abstract and Concrete Grammars",
"pts": 5,
"topic": "grammars",
"q": [
"img/smai/ss25-exam-13-q.webp"
],
"a": [
"img/smai/ss25-exam-13-a.webp"
],
"text": "5 Points Problem 6.3 (Abstract and Concrete Grammars) Let 𝐿be a term language. Describe – in your own words the difference between an abstract grammar and a corresponding concrete grammar for 𝐿. Think about brackets and grammar types/classes and the complexity difference between the Hint: two kinds. This page was intentionally left blank for extra space This page was intentionally left blank for extra space"
},
{
"id": "hw-01",
"exam": "hw",
"num": "1.1",
"title": "Find Aggregations",
"pts": 10,
"topic": "mathtalk",
"q": [
"img/smai/hw-01-q.webp"
],
"a": [],
"text": "Problem 1.1 (Find Aggregations) Objective: understand mathe- matical vernacular Open your favorite math or computer science textbook and find some of the phenomena of mathematical vernacular that we have covered in the lecture. Sub- mit the text, author name and title of the book as well as the page number for the source. Hint: URLs to fragments of online textbooks are perfectly acceptable. 2 pt 1. Aggregation of statements and objects. Objective: apply mathemati- 2 pt 2. An argument sequence to a flexary operator. Objective: apply argument se- 2 pt 3. A theorem, lemma, and corollary Objective: apply theorem 2 pt 4. Occurrences of “iff”, “hence”, and “thus”. 2 pt 5. A sequence of three declarations; specify the scope. Objective: apply declaration"
},
{
"id": "hw-02",
"exam": "hw",
"num": "1.2",
"title": "Adding two numbers",
"pts": 2,
"topic": "nat",
"q": [
"img/smai/hw-02-q.webp"
],
"a": [
"img/smai/hw-02-a.webp"
],
"text": "2 pt Problem 1.2 (Adding two numbers) Remember the two defining equations for addition on unary natural numbers: apply defining Objective: equation • 𝑛⊕𝑜= 𝑛 • 𝑚⊕𝑠(𝑛) = 𝑠(𝑚⊕𝑛) Determine the unary natural number represented by 𝑠(𝑠(𝑜))⊕𝑠(𝑠(𝑠(𝑜))) by repeat- edly applying the given equations. Don’t skip intermediate steps."
},
{
"id": "hw-03",
"exam": "hw",
"num": "1.3",
"title": "Unary Natural Numbers Practice",
"pts": 30,
"topic": "nat",
"q": [
"img/smai/hw-03-q.webp"
],
"a": [
"img/smai/hw-03-a.webp"
],
"text": "30 pt Problem 1.3 (Unary Natural Numbers Practice) Let’s redefine the successor function for unary natural numbers as follows: Objective: understand Peano 𝑠(0) ∶= 1 and 𝑠(𝑛) ∶= 𝑛2 −3𝑛+ 2 for 𝑛> 0 axiom Using this definition, write down the set of unary natural numbers. Do the first four Peano axioms still hold? If not, which one fails and why?"
},
{
"id": "hw-04",
"exam": "hw",
"num": "1.4",
"title": "Greatest Common Divisor",
"pts": null,
"topic": "nat",
"q": [
"img/smai/hw-04-q.webp"
],
"a": [
"img/smai/hw-04-a.webp"
],
"text": "Problem 1.4 (Greatest Common Divisor) apply defining Objective: equation Provide a definition for the function that finds the greatest common divisor of two unary natural numbers, considering the following inductive definitions of ad- dition and multiplication on unary natural numbers. You may also create any other functions you may wish to use. 1. addition: 𝛼(𝑛, 𝑜) = 𝑛and 𝛼(𝑛, 𝑠(𝑜)) = 𝑠(𝛼(𝑛, 𝑚)) 2. multiplication: 𝜇(𝑛, 𝑜) = 𝑜and 𝜇(𝑛, 𝑠(𝑚)) = 𝛼(𝑛, 𝜇(𝑛, 𝑚)) Hint: It is handy to use the Euclidean algorithm here. Recall: • 𝑔𝑐𝑑(𝑛, 0) = 𝑛 • 𝑔𝑐𝑑(𝑛, 𝑚) = 𝑔𝑐𝑑(𝑚, 𝑛𝑚𝑜𝑑𝑚) Create your own auxiliary functions on unary natural numbers and, using them, convert this definition of the greatest common divisor algorithm on natural num- bers into one on the unary natural numbers."
},
{
"id": "hw-05",
"exam": "hw",
"num": "1.5",
"title": "Unary Natural Numbers",
"pts": 0,
"topic": "nat",
"q": [
"img/smai/hw-05-q.webp"
],
"a": [
"img/smai/hw-05-a.webp"
],
"text": "Problem 1.5 (Unary Natural Numbers) Objective: apply mathemati- cal induction Let ⊕be the addition operation and ⊙be the multiplication operation on unary apply defining Objective: natural numbers as defined on the slides. equation 1. Prove or refute that 𝑎⊕𝑏= 𝑏⊕𝑎 0 pt 0 pt 2. Prove or refute that (𝑎⊕𝑏)⊙𝑐= 𝑎⊙𝑐⊕𝑏⊙𝑐 0 pt 3. Prove or refute that 𝑎⊙𝑏= 𝑏⊙𝑎"
},
{
"id": "hw-06",
"exam": "hw",
"num": "1.1",
"title": "Five Djinn Postulates",
"pts": 5,
"topic": "mathtalk",
"q": [
"img/smai/hw-06-q.webp"
],
"a": [
"img/smai/hw-06-a.webp"
],
"text": "5 pt Problem 1.1 (Five Djinn Postulates) Restate in MathTalk the following five Postulates of the Djinns: Objective: apply MathTalk 1. Genie is a djinn. 2. Every djinn has a meta (which is also a djinn). 3. Genie is not the meta of any djinn. 4. Different djinns have different metas. 5. If Genie has 𝑋, and each djinn that has 𝑋gives 𝑋to its meta, then all djinns get 𝑋."
},
{
"id": "hw-07",
"exam": "hw",
"num": "1.2",
"title": "Math Talk",
"pts": 3,
"topic": "mathtalk",
"q": [
"img/smai/hw-07-q.webp"
],
"a": [
"img/smai/hw-07-a.webp"
],
"text": "3 pt Problem 1.2 (Math Talk) Transliterate (turn into natural language) ∀𝑥.∃𝑆.𝑥∈𝑆⇔¬𝑥∉𝑆 Objective: apply MathTalk"
},
{
"id": "hw-08",
"exam": "hw",
"num": "1.3",
"title": "Mathtalk",
"pts": 8,
"topic": "mathtalk",
"q": [
"img/smai/hw-08-q.webp"
],
"a": [
"img/smai/hw-08-a.webp"
],
"text": "Problem 1.3 (Mathtalk) In the following formalization tasks do not use anything else than the elemen- tary set constructors and operattions and natural number arithmetics; i.e. addition, multiplication, and ordering. 2 pt 1. Write down the set of even numbers between 1 and 999 using MathTalk. Objective: apply MathTalk 2 pt 2. Give a definition of the set of prime numbers using MathTalk. Objective: apply MathTalk 3 pt 3. Prove from the definition of ∩or refute by giving a counterexample Objective: apply proof 𝐴∩(𝐵∪𝐶) = (𝐴∪𝐵) ∩𝐶 4. Let 𝐴= {1, 2, 3, 4, 5}. Which elements are in the set {𝑥∈𝐴| 𝑥≤4 ⇒𝑥2 < 1 pt Objective: apply rsetst #(𝐴)}"
},
{
"id": "hw-09",
"exam": "hw",
"num": "1.4",
"title": "Math Talk",
"pts": 5,
"topic": "mathtalk",
"q": [
"img/smai/hw-09-q.webp"
],
"a": [
"img/smai/hw-09-a.webp"
],
"text": "5 pt Problem 1.4 (Math Talk) Write the following statement in MathTalk Objective: apply MathTalk For all mandatory courses, there is a student such that if the student is from the major in which the course is mandatory then the student is not taking that course. Hint: You may want to define short abbreviations for some of the concepts, prop- erties, and relationships in the statement above to make your life easier."
},
{
"id": "hw-10",
"exam": "hw",
"num": "1.5",
"title": "Set operations",
"pts": 6,
"topic": "sets",
"q": [
"img/smai/hw-10-q.webp"
],
"a": [],
"text": "Problem 1.5 (Set operations) Consider the sets 𝐴, 𝐵, 𝐶, and 𝐷. 3 pt 1. Prove or refute that (𝐴∪𝐵) ∩(𝐶∪𝐷) = 𝐴∩𝐵∪𝐶∩𝐷. Objective: apply prove 3 pt 2. Prove or refute that (𝐴∪𝐵)×𝐶= 𝐴×𝐶∪𝐵×𝐶, where 𝑋×𝑌is the Cartesian product of sets 𝑋and 𝑌. Objective: apply prove Objective: apply refute"
},
{
"id": "hw-11",
"exam": "hw",
"num": "2.1",
"title": "Function properties",
"pts": 12,
"topic": "sets",
"q": [
"img/smai/hw-11-q.webp"
],
"a": [
"img/smai/hw-11-a.webp"
],
"text": "Problem 2.1 (Function properties) Prove or refute the following: 4 pt 1. If 𝑓, 𝑔∶ℝ→ℝare injective, then 𝑓◦𝑔is injective. Objective: apply injective 4 pt 2. If 𝑓, 𝑔, ℎ∶ℝ→ℝand 𝑓◦𝑔◦ℎis surjective, then 𝑓, 𝑔, and ℎare surjective. Objective: apply surjective 4 pt 3. If 𝑓, 𝑔∶ℤ→ℤare injective, 𝑓+ 𝑔(function multiplication: 𝑓+ 𝑔(𝑥) = 𝑓(𝑥) + 𝑔(𝑥)) is surjective. Objective: apply injective Objective: apply surjective"
},
{
"id": "hw-12",
"exam": "hw",
"num": "2.2",
"title": "Associativity of Relation Composition",
"pts": 5,
"topic": "sets",
"q": [
"img/smai/hw-12-q.webp"
],
"a": [
"img/smai/hw-12-a.webp"
],
"text": "5 pt Problem 2.2 (Associativity of Relation Composition) Let 𝑅, 𝑆, and 𝑇be relations on a set 𝑀. Prove or refute that the composition understand com- Objective: position operation for relations is associative, i. e. that understand asso- Objective: ciative (𝑇◦𝑆) ◦𝑅= 𝑇◦(𝑆◦𝑅)"
},
{
"id": "hw-13",
"exam": "hw",
"num": "2.3",
"title": "Basic Ordering Relations",
"pts": 6,
"topic": "sets",
"q": [
"img/smai/hw-13-q.webp"
],
"a": [
"img/smai/hw-13-a.webp"
],
"text": "Problem 2.3 (Basic Ordering Relations) Say that 𝑎⪯𝑏if 𝑎is a divisor of 𝑏. 1. Is the relation ⪯a partial order on ℕ+? Justify your answers by a proof or 4 pt counter-example. Objective: remember partial ordering 2 pt 2. Is it a total order on ℕ+? Justify your answers by a proof or counter-example. Objective: apply linear order-"
},
{
"id": "hw-14",
"exam": "hw",
"num": "2.4",
"title": "A Necessary Condition for Bijectivity",
"pts": 5,
"topic": "sets",
"q": [
"img/smai/hw-14-q.webp"
],
"a": [
"img/smai/hw-14-a.webp"
],
"text": "5 pt Problem 2.4 (A Necessary Condition for Bijectivity) Given a finite sets 𝐴and 𝐵and a function 𝑓∶𝐴→𝐵. Prove or refute that if 𝑓 Objective: apply bijective is bijective then #(𝐴) = #(𝐵). Objective: apply cardinality"
},
{
"id": "hw-15",
"exam": "hw",
"num": "2.5",
"title": "Existence of Functions",
"pts": 9,
"topic": "sets",
"q": [
"img/smai/hw-15-q.webp"
],
"a": [
"img/smai/hw-15-a.webp"
],
"text": "Problem 2.5 (Existence of Functions) understand func- Objective: tion For each of the following functions write down the function (represented as a set of pairs (𝑥,𝑦)) or briefly state why such function does not exist. 1 pt 1. 𝑓∶∅→𝒫(∅), 𝑓is an injective function. Objective: understand injec- 2 pt 2. 𝑓∶∅→𝒫(∅), 𝑓is a surjective function. Objective: understand surjec- 2 pt 3. 𝑓∶𝒫(𝒫(∅)) →𝒫(∅), 𝑓is an injective function. Objective: understand power 1 pt 4. 𝑓∶𝒫(∅) →∅, 𝑓is a partial function. Objective: understand partial 1 pt 5. 𝑓∶∅→∅, 𝑓is a bijective function. Objective: understand bijec- 2 pt 6. 𝑓∶𝒫(∅) →𝒫(∅), 𝑓is a bijective function Objective: understand bijec-"
},
{
"id": "hw-16",
"exam": "hw",
"num": "2.6",
"title": "*jectivity",
"pts": 6,
"topic": "sets",
"q": [
"img/smai/hw-16-q.webp"
],
"a": [
"img/smai/hw-16-a.webp"
],
"text": "6 pt Problem 2.6 (*jectivity) For the functions below determine whether they are injective, surjective or bi- Objective: apply injective jective. To prove they are not, give counterexamples. Give the inverse function if Objective: apply surjective possible. Objective: apply bijective Objective: apply inverse func- tion 𝑓∶ℕ→ℕ 𝑥↦2𝑥 ℎ∶{2, 3, 4} →{8, 6, 4} 𝑥↦12 −2𝑥 𝑔∶ℤ→ℕ 𝑥↦|𝑥| where ℤis the set of all integers (positive and negative) and |𝑥| is the absolute value function."
},
{
"id": "hw-17",
"exam": "hw",
"num": "3.1",
"title": "Invariance of Equivalence Relations",
"pts": 4,
"topic": "sets",
"q": [
"img/smai/hw-17-q.webp"
],
"a": [
"img/smai/hw-17-a.webp"
],
"text": "4 pt Problem 3.1 (Invariance of Equivalence Relations) Let 𝐴be a set and 𝑅, 𝑆∈𝐴2 be equivalence relations. Prove or refute that 𝑅∪𝑆 Objective: apply equivalence relation is an equivalence relation too."
},
{
"id": "hw-18",
"exam": "hw",
"num": "3.2",
"title": "Equivalence Classes & Quotients",
"pts": 11,
"topic": "sets",
"q": [
"img/smai/hw-18-q.webp"
],
"a": [
"img/smai/hw-18-a.webp"
],
"text": "Problem 3.2 Check whether the following are equivalence relations on ℕ. Justify your an- swers with a proof or refutation. 3 pt 1. 𝑥∼𝑦iff 𝑥≡𝑦mod 3 for all 𝑥, 𝑦∈ℕ Objective: remember equiva- 2. 𝑥∼𝑦iff 𝑥2 = 𝑦2 for all 𝑥, 𝑦∈ℕ 4 pt Objective: remember equiva- 4 pt 3. 𝑥∼𝑦iff 𝑥|𝑦(𝑥is a divisor of 𝑦). Objective: remember equiva- tive"
},
{
"id": "hw-19",
"exam": "hw",
"num": "3.3",
"title": "Equivalence Classes",
"pts": 4,
"topic": "sets",
"q": [
"img/smai/hw-19-q.webp"
],
"a": [
"img/smai/hw-19-a.webp"
],
"text": "Problem 3.3 (Equivalence Classes) Consider the equivalence relation 𝑅⊆ℝ2 defined by 𝑥𝑅𝑦if 𝑥2 = 𝑦2. 2 pt 1. How many members does an equivalence class [𝑧]𝑅have for 𝑧∈ℝ? Objective: apply equivalence 2 pt 2. How are the members of [𝑧]𝑅arithmetically related to the other one? Objective: apply equivalence"
},
{
"id": "hw-20",
"exam": "hw",
"num": "4.1",
"title": "Square the list",
"pts": 3,
"topic": "sml",
"q": [
"img/smai/hw-20-q.webp"
],
"a": [
"img/smai/hw-20-a.webp"
],
"text": "3 pt Problem 4.1 (Square the list) Write an SML function squareList that takes an int list and returns the list Objective: apply recursion with every element squared. Do not use higher-order functions. Example: - squareList [1, 4, 3, 10]; val it = [1, 16, 9, 100] : int list;"
},
{
"id": "hw-21",
"exam": "hw",
"num": "4.2",
"title": "List functions",
"pts": 8,
"topic": "sml",
"q": [
"img/smai/hw-21-q.webp"
],
"a": [
"img/smai/hw-21-a.webp"
],
"text": "Problem 4.2 (List functions) Objective: understand list Implement the following functions in SML, use some simple examples to test Objective: apply recursion the functionality. 2 pt 1. len(list) of type ’a list -> int, which computes the length of a list 3 pt 2. extract(elem, list) of type ’a * ’a list -> ’a list, which returns a copy of list with all occurrences of elem eliminated. 3 pt 3. frequency(elem, list) of type ’a * ’a list -> int, which counts for how many times elem occurs in list."
},
{
"id": "hw-22",
"exam": "hw",
"num": "4.3",
"title": "SML Basics",
"pts": 10,
"topic": "sml",
"q": [
"img/smai/hw-22-q.webp"
],
"a": [
"img/smai/hw-22-a.webp"
],
"text": "10 pt Problem 4.3 Write functions to zip and unzip lists. zip will take two lists as input and re- Objective: apply recursion turn pairs of elements, one from each list, as follows: zip [1,2,3] [0,2,4] ⇝ [[1,0],[2,2],[3,4]]. unzip is the inverse function, taking one list of pairs as argument and returns two separate lists. unzip [[1,4],[2,5],[3,6]] ⇝[1,2,3] [4,5,6]."
},
{
"id": "hw-23",
"exam": "hw",
"num": "4.4",
"title": "Prime numbers",
"pts": 8,
"topic": "sml",
"q": [
"img/smai/hw-23-q.webp"
],
"a": [
"img/smai/hw-23-a.webp"
],
"text": "Problem 4.4 (Prime numbers) Objective: apply recursion A natural number ≥2 is called a prime number, if it is only divisible by 1 and itself. 3 pt 1. Write a function divisible: int * int list -> bool that tests (using myexists) whether a natural number is divisible by at least one element of a list of natural numbers. 2 pt 2. Write a function nextPrime: int * int list -> int that computes the smallest prime number 𝑝≥𝑥, given a number 𝑥> 1 and a list 𝑝𝑠of prime numbers that contains all prime numbers smaller than 𝑥. 3 pt 3. Write a function primes: int -> int list that computes the list of the first 𝑛prime numbers, given 𝑛∈ℕ."
},
{
"id": "hw-24",
"exam": "hw",
"num": "4.5",
"title": "Higher-Order Functions",
"pts": 9,
"topic": "sml",
"q": [
"img/smai/hw-24-q.webp"
],
"a": [
"img/smai/hw-24-a.webp"
],
"text": "Problem 4.5 (Higher-Order Functions) Write three higher-order functions that take a predicate 𝑝(a function with result type bool) and a list 𝑙. Do not use any higher-order functions in the implementa- tion. Hint: If you are in need of a test predicate, you can work on a list 𝑙of ints and use the “even number” predicate: fun even n = n mod 2 = 0; 3 pt 1. myfilter that returns the list of all members 𝑎of 𝑙where 𝑝(𝑎) evaluates to true. Hint: For the last two, we can make use of the predefined functions orelse and andalso, which are useful abbreviations: 𝑒1 andalso 𝑒2 abbreviates if 𝑒1 then 𝑒2 else false and 𝑒1 orelse 𝑒2 abbreviates if 𝑒1 then true else 𝑒2. 3 pt 2. myexists that returns true if there is at least one element 𝑎in 𝑙, such that 𝑝(𝑎) evaluates to true. 3 pt 3. myforall that returns true if 𝑝(𝑎) evaluates to true on all elements of 𝑙."
},
{
"id": "hw-25",
"exam": "hw",
"num": "4.6",
"title": "Duplicates",
"pts": 6,
"topic": "sml",
"q": [
"img/smai/hw-25-q.webp"
],
"a": [
"img/smai/hw-25-a.webp"
],
"text": "6 pt Problem 4.6 (Duplicates) Write an SML function that removes all duplicate elements from a list. For Objective: apply recursion instance remove_duplicates([true, true, false]) = [true, false]; remove_duplicates([5,3,12,3,3,2]) = [5,3,12,2]; Hint: Write a helper function that removes duplicates, but remembers what it has already found in an argument."
},
{
"id": "hw-26",
"exam": "hw",
"num": "4.7",
"title": "Set Operations",
"pts": 4,
"topic": "sml",
"q": [
"img/smai/hw-26-q.webp"
],
"a": [
"img/smai/hw-26-a.webp"
],
"text": "Problem 4.7 (Set Operations) Objective: apply recursion Consider integer sets in SML as lists of integers without duplicates. Implement Objective: understand list the three functions below. Hint: You might want to consider member function to solve the problem: - member(2,[2,3,4]); val it = true: bool 2 pt 1. A function that returns the union of two sets of integers. It should have the following signature: Objective: apply union Objective: apply element val union = fn : int list * int list -> int list Example: - union([1,2,3],[2,3,4]); val it = [1,2,3,4] : int list 1 pt 2. A function that returns the intersection of two sets. It should have the fol- lowing signature: Objective: apply intersection val intersect = fn : int list * int list -> int list Example: - intersect([2,3,1],[4,1,7,6]); val it = [1] : int list 1 pt 3. A function that returns the set difference between them. It should ha"
},
{
"id": "hw-27",
"exam": "hw",
"num": "4.8",
"title": "Permutations",
"pts": 15,
"topic": "sml",
"q": [
"img/smai/hw-27-q.webp"
],
"a": [
"img/smai/hw-27-a.webp"
],
"text": "15 pt Problem 4.8 (Permutations) For a set 𝐴∶= {1, 2, … , 𝑛}, a permutation 𝜎is a bijective function 𝜎∶𝐴→𝐴. Objective: apply permutation Permutation multiplication can be defined as: Objective: apply power Objective: apply recursion (𝜎⋅𝜋)(𝑖) ∶= 𝜎(𝜋(𝑖)) Intuitively, we can also define the “raise to power” operation for permutations as multiplication applied on itself: 𝜎𝑘∶= 𝜎⋅𝜎⋅… ⋅𝜎 ⏟⎴⏟⎴⏟ 𝑘times We can also define the identity permutation as: 𝑖𝑑(𝑖) ∶= 𝑖. One of its impor- tant properties is that 𝑖𝑑⋅𝜎= 𝜎⋅𝑖𝑑= 𝜎. Your task is to write an SML function findPower that, given a permutation 𝜎, returns the minimum power 𝑘> 0 for which 𝜎𝑘= 𝑖𝑑. The function should have the following signature: val findPower = fn : int list -> int Examples: - findPower [1,2,3]; val it = 1 : int - findPower [3,1,2]; val it = 3 : int - findPower [5,1,9,12,3,4,8,7,2,6,11,10]; val it = 20 : int Hint: You might consider wr"
},
{
"id": "hw-28",
"exam": "hw",
"num": "4.9",
"title": "Checking relation properties",
"pts": 10,
"topic": "sml",
"q": [
"img/smai/hw-28-q.webp"
],
"a": [
"img/smai/hw-28-a.webp"
],
"text": "10 pt Problem 4.9 (Checking relation properties) Given a set 𝐴and a relation 𝑅on this set, implement SML functions to check Objective: apply recursion whether 𝑅is reflexive, symmetric, transitive, an equivalence relation, and a linear Objective: understand reflex- ive ordering. Each function should take two arguments: a list of elements (the set 𝐴) understand sym- Objective: and a list of pairs (the members of 𝑅), and should return a Boolean value. metric Objective: understand transi- Test examples: tive Objective: understand equiv- - reflexive([1,2,3],[(1,1),(3,3),(2,2)]); alence relation val it = true : bool Objective: understand linear ordering - symmetric([1,2,3],[(1,3),(3,1)]); val it = true : bool - transitive([1,2,3],[(1,3),(3,1)]); val it = false : bool - transitive([1,2,3],[(1,2),(2,3),(1,3)]); val it = true : bool - equivalenceRelation([1,2,3],[(1,1),(2,2),(3,3),(1,2),(2,1)]); "
},
{
"id": "hw-29",
"exam": "hw",
"num": "4.10",
"title": "Truth value combinations",
"pts": 10,
"topic": "sml",
"q": [
"img/smai/hw-29-q.webp"
],
"a": [
"img/smai/hw-29-a.webp"
],
"text": "10 pt Problem 4.10 (Truth value combinations) Write an SML function combine of type int -> int list list that takes an integer 𝑛and returns a list of 2𝑛lists of length 𝑛which represent all combinations of ones and zeros in increasing order (as in a truth table). For example - combine 2; val it = [[0,0],[0,1],[1,0],[1,1]] : int list list"
},
{
"id": "hw-30",
"exam": "hw",
"num": "5.1",
"title": "SML Data Types",
"pts": 3,
"topic": "sml",
"q": [
"img/smai/hw-30-q.webp"
],
"a": [
"img/smai/hw-30-a.webp"
],
"text": "3 pt Problem 5.1 Declare an SML datatype pair representing pairs of integers and define SML Objective: apply ADT functions fst and snd where fst returns the first- and snd the second component apply pattern Objective: matching of the pair. Give the type of the constructor of pair as well as of the two functions fst and snd. Use SML syntax for the whole problem."
},
{
"id": "hw-31",
"exam": "hw",
"num": "5.2",
"title": "Member Functions",
"pts": 6,
"topic": "sml",
"q": [
"img/smai/hw-31-q.webp"
],
"a": [
"img/smai/hw-31-a.webp"
],
"text": "Problem 5.2 (Member Functions) Write three variants of the member function in SML, where member(x,xs) re- turns true, iff x is an element in xs. 2 pt 1. The first variant should not use another function. Objective: apply recursion 2 pt 2. The second variant should be non-recursive, using the function myexists (write that as well) that takes a predicate p and a list l as arguments and Objective: understand recur- sion returns true, iff there is an element a in l such that p(a) evaluates to true. 2 pt 3. The third variant should be non-recursive using the foldl function. Objective: apply foldl"
},
{
"id": "hw-32",
"exam": "hw",
"num": "5.3",
"title": "List functions via folding",
"pts": 12,
"topic": "sml",
"q": [
"img/smai/hw-32-q.webp"
],
"a": [
"img/smai/hw-32-a.webp"
],
"text": "Problem 5.3 (List functions via folding) Objective: apply foldl Write the following functions using foldl or foldr. Objective: apply foldr 2 pt 1. length which computes the length of a list 2 pt 2. concat, which gets a list of lists and concatenates them to a list. 2 pt 3. map, which assigns a function over a list. 2 pt 4. myfilter that returns the list of all members 𝑎of 𝑙where 𝑝(𝑎) evaluates to true. 2 pt 5. myexists that returns true if there is at least one element 𝑎in 𝑙, such that 𝑝(𝑎) evaluates to true. 2 pt 6. myforall that returns true if 𝑝(𝑎) evaluates to true on all elements of 𝑙."
},
{
"id": "hw-33",
"exam": "hw",
"num": "5.4",
"title": "SML Data Types",
"pts": 6,
"topic": "sml",
"q": [
"img/smai/hw-33-q.webp"
],
"a": [
"img/smai/hw-33-a.webp"
],
"text": "Problem 5.4 Objective: apply ADT Given the following SML data type for an arithmetic expressions Objective: apply recursion datatype arithexp = aec of int (* 0,1,2,... *) | aeadd of arithexp * arithexp (* addition *) | aemul of arithexp * arithexp (* multiplication *) | aesub of arithexp * arithexp (* subtraction *) | aediv of arithexp * arithexp (* division *) | aemod of arithexp * arithexp (* modulo *) | aev of int (* variable *) 1. Give the representation of the expression (4𝑥+ 5) −3𝑥. 2 pt Objective: apply ADT 4 pt 2. Write a (cascading) function eval : (int -> int) -> arithexp -> int that takes a variable assignment 𝜑and an arithmetic expresson 𝑒and returns Objective: apply recursion Objective: understand evalua- its evaluation as a value. tion A variable assignment is a function that maps variables to (integer) Note: values, here it is represented as function 𝜑of type int -> int th"
},
{
"id": "hw-34",
"exam": "hw",
"num": "5.5",
"title": "Flip Binary Tree",
"pts": 7,
"topic": "graphs",
"q": [
"img/smai/hw-34-q.webp"
],
"a": [
"img/smai/hw-34-a.webp"
],
"text": "Problem 5.5 (Flip Binary Tree) A binary tree is a relation 𝑇on ℕ, such that for every 𝑛∈ℕthere are two or zero 𝑚∈ℕ, such that (𝑛,𝑚) ∈𝑇, and exactly one 𝑟∈ℕ, such that there is no 𝑝∈ℕwith (𝑝,𝑟) ∈𝑇. 2 pt 1. Provide an SML datatype declaration btree. Objective: apply ADT 2 pt 2. Represent the binary trees below as SML expressions of type btree. Objective: apply ADT 5 5 2 4 4 2 3 3 1 1 3 pt 3. Write an SML function that takes an binary tree and returns it flipped around its vertical axis, i.e. the function transforms the left tree into the right one and Objective: apply ADT Objective: apply recursion the other way around."
},
{
"id": "hw-35",
"exam": "hw",
"num": "6.1",
"title": "Graph Examples",
"pts": 4,
"topic": "graphs",
"q": [
"img/smai/hw-35-q.webp"
],
"a": [
"img/smai/hw-35-a.webp"
],
"text": "Problem 6.1 (Graph Examples) Present a mathematical representation of the following graphs. 2 pt 1. A directed graph with 4 nodes and 6 edges. create directed Objective: 2 pt 2. A undirected graph with 7 nodes and 8 edges. Objective: create undirected"
},
{
"id": "hw-36",
"exam": "hw",
"num": "6.2",
"title": "In-degrees in acyclic digraphs",
"pts": 8,
"topic": "graphs",
"q": [
"img/smai/hw-36-q.webp"
],
"a": [
"img/smai/hw-36-a.webp"
],
"text": "8 pt Problem 6.2 (In-degrees in acyclic digraphs) Prove by induction or refute that any acyclic graph with non-empty set of nodes Objective: understand DAG has at least one node with indegree 0. understand inde- Objective: gree"
},
{
"id": "hw-37",
"exam": "hw",
"num": "6.3",
"title": "Graphs and trees",
"pts": 7,
"topic": "graphs",
"q": [
"img/smai/hw-37-q.webp"
],
"a": [
"img/smai/hw-37-a.webp"
],
"text": "Problem 6.3 (Graphs and trees) Given the following directed graph 𝐺: 𝐺= ⟨{𝑎, 𝑏, 𝑐, 𝑑, 𝑒, 𝑓, 𝑔}, {(𝑏,𝑎), (𝑎,𝑑), (𝑏,𝑐), (𝑐,𝑑), (𝑑,𝑒), (𝑒,𝑑), (𝑑,𝑔), (𝑐,𝑓), (𝑒,𝑓)}⟩ 3 pt 1. Find a tree 𝑇that contains all the vertices of 𝐺as nodes and its set of edges is contained in the set of edges of 𝐺. Objective: apply tree 2 pt 2. Explain your choice of the root. Objective: understand root 2 pt 3. Name two difference between graphs and trees. Objective: understand graph"
},
{
"id": "hw-38",
"exam": "hw",
"num": "6.4",
"title": "Tree representations",
"pts": 5,
"topic": "graphs",
"q": [
"img/smai/hw-38-q.webp"
],
"a": [],
"text": "5 pt Problem 6.4 (Tree representations) A tree can be represented in many different ways. One method is to specify the Objective: apply parent parent for each node. For example in a table: 0 1 2 3 4 5 6 7 -1 0 3 0 1 1 3 3 Here having a parent −1 represents a root. Another representation would be the following SML datatype: datatype tree = node of int * tree list; Write an SML function convert that takes a tree, represented as an (int * int) list and converts it to the datatype representation. Signature and example: val convert = fn : int list -> tree - convert([1,~1,1,2]); val it = node (1,[node (0,[]),node (2,[node (3,[])])]) : tree"
},
{
"id": "hw-39",
"exam": "hw",
"num": "6.5",
"title": "Number of Paths",
"pts": 8,
"topic": "graphs",
"q": [
"img/smai/hw-39-q.webp"
],
"a": [
"img/smai/hw-39-a.webp"
],
"text": "Problem 6.5 (Number of Paths) Consider the follosing two directed graphs: 𝐺1 𝐺2 A A B B C C D E D E 4 pt 1. Represent them as mathematical structures 𝐺1 = ⟨𝑉1, 𝐸1⟩and 𝐺2 = ⟨𝑉2, 𝐸2⟩. apply directed Objective: 2. Give set Π(𝐺1) of all paths in 𝐺2. graph 2 pt 3. How many paths does 𝐺2 have? Justify your answer. Objective: apply pathset"
},
{
"id": "hw-40",
"exam": "hw",
"num": "6.6",
"title": "Graphs and SML",
"pts": 0,
"topic": "graphs",
"q": [
"img/smai/hw-40-q.webp"
],
"a": [
"img/smai/hw-40-a.webp"
],
"text": "Problem 6.6 (Graphs and SML) A common way to describe directed graphs is to list the direct neighbors of each node in a structure called “adjacency list”. In this problem, we will use a list of pairs (𝑣,𝑙), where 𝑙is the adjacency list of vertex 𝑣. For example, if we had node 1 connected to node 2 and 3, and 2 connected to 3 and 1, the list would look like: var adjList = [(1, [2, 3]), (2, [3, 1])]; In this example, 3 is not connected to any other vertex, so it does not appear in the adjacency list as a first component. 0 pt 1. Write an SML function getNeighbors which, given an graph represented with an adjacency list and a vertex 𝑣, returns the list of direct neighbors 𝑙 Objective: understand edge corresponding to the vertex, or nil if the vertex has no neighbors. Function signatures and example: val getNeighbors = fn : (int * int list) list * int -> int list; - val adjList = [ (1, [2,3]"
},
{
"id": "hw-41",
"exam": "hw",
"num": "6.7",
"title": "(Modified) Königsberg Bridge Problem",
"pts": 4,
"topic": "graphs",
"q": [
"img/smai/hw-41-q.webp"
],
"a": [
"img/smai/hw-41-a.webp"
],
"text": "4 pt Problem 6.7 ((Modified) Königsberg Bridge Problem) Consider a river fork with three banks (A,B,C) and one island (I) connected with Objective: understand cycle bridges as shown in the diagram below. Objective: apply degree Is it possible to walk accross each of the bridges exactly once in an uninterrupted tour and return to the starting point? To justify your answer first translate the question into a graph problem where the banks and the island are modeled as nodes and the bridges as undirected edges. Hint: Consider the degree of each node (i.e.the number for edges connected to it). Relate the degrees of the nodes to the constraint of an uninterrupted tour."
},
{
"id": "hw-42",
"exam": "hw",
"num": "6.8",
"title": "Node Connectivity Relation is an Equivalence Relation",
"pts": 4,
"topic": "graphs",
"q": [
"img/smai/hw-42-q.webp"
],
"a": [
"img/smai/hw-42-a.webp"
],
"text": "4 pt Problem 6.8 (Node Connectivity Relation is an Equivalence Relation) Let 𝐺= ⟨𝑉, 𝐸⟩be a directed graph and the relation 𝐶be defined as Objective: understand path Objective: apply equivalence 𝐶∶= {(𝑢,𝑣) | there is a path from 𝑢to 𝑣} relation Prove or refute that 𝐶is an equivalence relation. Hint: Recall the properties of an equivalence relation!"
},
{
"id": "hw-43",
"exam": "hw",
"num": "6.9",
"title": "Operations on Binary Trees",
"pts": 7,
"topic": "graphs",
"q": [
"img/smai/hw-43-q.webp"
],
"a": [
"img/smai/hw-43-a.webp"
],
"text": "7 pt Problem 6.9 (Operations on Binary Trees) Given the SML datatype btree for binary trees and position for a position Objective: apply subtree pointer into a binary tree: Objective: understand binary tree datatype btree = leaf | parent of btree * btree; datatype position = stop | right of position | left of position; The interpretation of a position right(left(stop)) is like a reversed path: start from root follow the right branch then the left and then stop. Write two SML functions: 1. getSubtree that takes a binary tree and a position and returns the subtree of the that binary at the corresponding position. 2. cutSubtree that takes a binary tree and a position and returns the binary tree where the subtree at the corresponding position is cut off; i.e replaced by a leaf. pos := left(right(stop)) getSubtree(B,pos) cutSubtree(B,pos) binary tree B a a a b c b c In both cases an exception"
},
{
"id": "hw-44",
"exam": "hw",
"num": "6.10",
"title": "In-degrees in acyclic digraphs",
"pts": 8,
"topic": "graphs",
"q": [
"img/smai/hw-44-q.webp"
],
"a": [
"img/smai/hw-44-a.webp"
],
"text": "8 pt Problem 6.10 (In-degrees in acyclic digraphs) Prove by induction or refute that any acyclic graph with non-empty set of nodes Objective: understand DAG has at least one node with indegree 0. understand inde- Objective: gree"
},
{
"id": "hw-45",
"exam": "hw",
"num": "6.11",
"title": "Tree representations",
"pts": 5,
"topic": "graphs",
"q": [
"img/smai/hw-45-q.webp"
],
"a": [],
"text": "5 pt Problem 6.11 (Tree representations) A tree can be represented in many different ways. One method is to specify the Objective: apply parent parent for each node. For example in a table: 0 1 2 3 4 5 6 7 -1 0 3 0 1 1 3 3 Here having a parent −1 represents a root. Another representation would be the following SML datatype: datatype tree = node of int * tree list; Write an SML function convert that takes a tree, represented as an (int * int) list and converts it to the datatype representation. Signature and example: val convert = fn : int list -> tree - convert([1,~1,1,2]); val it = node (1,[node (0,[]),node (2,[node (3,[])])]) : tree"
},
{
"id": "hw-46",
"exam": "hw",
"num": "6.12",
"title": "Graph basics",
"pts": 15,
"topic": "graphs",
"q": [
"img/smai/hw-46-q.webp"
],
"a": [
"img/smai/hw-46-a.webp"
],
"text": "Problem 6.12 (Graph basics) Objective: apply tree For each of the five directed graphs below do the following: Objective: apply graph depth Objective: remember path • State whether the graph is also a tree and explain why. Objective: apply length • Determine the depth of the graph. • Write out in math notation a path from 𝐴to 𝐸if one exists and determine its length. 3 pt 1. 𝐺1 ∶= ⟨{𝐴, 𝐵, 𝐶, 𝐷, 𝐸}, {(𝐴,𝐵), (𝐴,𝐶), (𝐴,𝐷), (𝐷,𝐸)}⟩ 3 pt 2. 𝐺2 ∶= ⟨{𝐴, 𝐵, 𝐶, 𝐷, 𝐸}, {(𝐴,𝐵), (𝐵,𝐶), (𝐶,𝐴), (𝐶,𝐷), (𝐶,𝐸)}⟩ 3 pt 3. 𝐺3 ∶= ⟨{𝐴, 𝐵, 𝐶, 𝐷, 𝐸}, {(𝐴,𝐵), (𝐵,𝐶), (𝐵,𝐷), (𝐶,𝐸)}⟩ 3 pt 4. 𝐺4 ∶= ⟨{𝐴, 𝐵, 𝐶, 𝐷, 𝐸}, {(𝐴,𝐵), (𝐴,𝐶), (𝐵,𝐷), (𝐷,𝐶), (𝐶,𝐵), (𝐴,𝐷)}⟩ 3 pt 5. 𝐺5 ∶= ⟨{𝐴, 𝐵, 𝐶, 𝐷, 𝐸}, {(𝐷,𝐴), (𝐷,𝐵), (𝐷,𝐸), (𝐷,𝐶)}⟩"
},
{
"id": "hw-47",
"exam": "hw",
"num": "7.1",
"title": "Complexity of loops",
"pts": 6,
"topic": "complexity",
"q": [
"img/smai/hw-47-q.webp"
],
"a": [
"img/smai/hw-47-a.webp"
],
"text": "Problem 7.1 (Complexity of loops) For each of the following program fragments compute the worst-case time com- plexity (as a function of 𝑛). You can assume that ⟨⟨body⟩⟩is executed in constant time. Write nested summations to express the number of times each of the loop Hint: bodies is executed. 3 pt 1. 𝑖, 𝑗:= 0 understand time Objective: while 𝑖≤𝑛−1 complexity 𝑖:= 𝑖+ 1 while 𝑗≤10 𝑗:= 𝑗+ 1 ⟨⟨body⟩⟩ end end 3 pt 2. 𝑖:= 0 apply time com- Objective: while 𝑖≤𝑛−1 plexity 𝑖:= 𝑖+ 1 ⟨⟨body⟩⟩ end 𝑖:= 0 while 𝑖≤𝑛−1 𝑖:= 𝑖+ 1 𝑗:= 𝑖 while 𝑗≤𝑛−1 𝑗:= 𝑗+ 1 ⟨⟨body⟩⟩ end end"
},
{
"id": "hw-48",
"exam": "hw",
"num": "7.2",
"title": "Algorithm complexities",
"pts": 11,
"topic": "complexity",
"q": [
"img/smai/hw-48-q.webp"
],
"a": [
"img/smai/hw-48-a.webp"
],
"text": "Problem 7.2 (Algorithm complexities) Express the time complexity of the following operations in big-O notation in terms of the length 𝑁of the unary natural number 𝑛, and the length 𝑀of 𝑚(as- suming 𝑛is the longer one). 2 pt 1. Addition 𝜋of two unary natural numbers, where 𝜋is defined by the equa- tions 𝜋(𝑛, 𝑜) = 𝑜and 𝜋(𝑛, 𝑠(𝑚)) = 𝑠(𝜋(𝑛, 𝑚)). Objective: apply batmost 2 pt 2. Multiplication 𝜇of two unary natural numbers, where 𝜇is defined by the equations 𝜇(𝑛, 𝑜) = 𝑜and 𝜇(𝑛, 𝑠(𝑚)) = 𝜋(𝑛, 𝜇(𝑛, 𝑚)). Objective: apply batmost 2 pt 3. Exponentiation 𝜖of unary natural numbers, where 𝜖(𝑛, 𝑜) = 𝑠(𝑜) and 𝜖(𝑛, 𝑠(𝑚)) = 𝜇(𝑛, 𝜖(𝑛, 𝑚)). Objective: apply batmost 5 pt 4. The follwing SML function (Take one evaluation step to be a creation of a Objective: apply batmost head in function unwork and disregard other operations.) fun gigatwist lst = let fun unwork nil = nil | unwork(hd::tl) = hd::unwork(tl) fun"
},
{
"id": "hw-49",
"exam": "hw",
"num": "7.3",
"title": "Relations among polynomials",
"pts": 5,
"topic": "complexity",
"q": [
"img/smai/hw-49-q.webp"
],
"a": [],
"text": "5 pt Problem 7.3 (Relations among polynomials) understand bat- Objective: most Prove or refute that 𝒪(𝑛𝑖) ⊆𝒪(𝑛𝑗) for 0 ≤𝑖< 𝑗, 𝑛(𝑖, 𝑗, 𝑛∈ℕ)."
},
{
"id": "hw-50",
"exam": "hw",
"num": "7.4",
"title": "Landau sets",
"pts": 3,
"topic": "complexity",
"q": [
"img/smai/hw-50-q.webp"
],
"a": [
"img/smai/hw-50-a.webp"
],
"text": "3 pt Problem 7.4 (Landau sets) Order the Landau sets below by specifying which ones are proper subsets and understand Lan- Objective: dau set which ones are equal (e.g.: 𝒪(𝑎) ⊂𝒪(𝑏) ⊂𝒪(𝑐) ≡𝒪(𝑑) ⊂𝒪(𝑒) … ) 𝒪(𝑛2); 𝒪(𝑛!); 𝒪(sin 𝑛+ 2); 𝒪(𝑛𝑛); 𝒪(1); 𝒪(2𝑛); 𝒪(2𝑛2 + 272)"
},
{
"id": "hw-51",
"exam": "hw",
"num": "7.5",
"title": "Sorting Landau Sets",
"pts": 7,
"topic": "complexity",
"q": [
"img/smai/hw-51-q.webp"
],
"a": [
"img/smai/hw-51-a.webp"
],
"text": "7 pt Problem 7.5 (Sorting Landau Sets) For two functions 𝑓and 𝑔let us define 𝑓∼𝑔iff 𝑓∈Θ(𝑔) and 𝑓≺𝑔iff 𝑓∈𝒪(𝑔). Objective: apply Landau set Write down in terms of these two ordering relations how the following functions are related to each other. Hint: Since these relations induce a total ordering, it is not necessary to write down explicitly every relation for each pair of functions. Instead you can determine the whole ordering in one line; e.g. in the form of … ≺𝑓∼𝑔≺ℎ≺…. 1. 𝑓1(𝑛) ∶= 2𝑛+3 2. 𝑓2(𝑛) ∶= 𝑙𝑜𝑔(𝑛2) 3. 𝑓3(𝑛) ∶= 𝑛4 4. 𝑓4(𝑛) ∶= 2𝑛 5. 𝑓5(𝑛) ∶= 𝑙𝑜𝑔(𝑛∕2) 6. 𝑓6(𝑛) ∶= 3𝑛 7. 𝑓7(𝑛) ∶= 𝑛+ 24"
},
{
"id": "hw-52",
"exam": "hw",
"num": "7.6",
"title": "Time complexity of an SML function",
"pts": 4,
"topic": "complexity",
"q": [
"img/smai/hw-52-q.webp"
],
"a": [
"img/smai/hw-52-a.webp"
],
"text": "Problem 7.6 (Time complexity of an SML function) Consider the the following SML function: fun twist(nil) = nil 1 | twist([hd1]) = [hd1] 2 | twist(hd1::(hd2::tl)) = twist(hd1::tl)@twist(hd2::tl) 3 1. How many times is line 3 executed to compute twist [5,6,2,9]? 2 pt Objective: apply evaluation 2 pt 2. What is the time complexity of twist (Θ(𝑓)) in terms of the length of the input list. Justify your answer! apply time com- Objective: plexity"
},
{
"id": "hw-53",
"exam": "hw",
"num": "7.7",
"title": "Induction for Landau sets",
"pts": 8,
"topic": "complexity",
"q": [
"img/smai/hw-53-q.webp"
],
"a": [
"img/smai/hw-53-a.webp"
],
"text": "8 pt Problem 7.7 (Induction for Landau sets) Recall the definition of the Landau set 𝒪(𝑓). Prove the following statement by Objective: apply Landau set induction on 𝑎: ∀𝑛, 𝑎∈ℕ.𝑛𝑎∈𝒪(2𝑛) Please note that any other method of proving the statement will earn you ONLY partial credit. Hint: Do NOT use limits. When using the definition of the Landau sets try to prove that the formula holds for all even 𝑛and then prove it for the odd numbers as well."
},
{
"id": "hw-54",
"exam": "hw",
"num": "7.8",
"title": "Structures",
"pts": 6,
"topic": "complexity",
"q": [
"img/smai/hw-54-q.webp"
],
"a": [
"img/smai/hw-54-a.webp"
],
"text": "6 pt Problem 7.8 Determine for the following functions 𝑓and 𝑔whether 𝑓∈𝒪(𝑔), or 𝑓∈Ω(𝑔), Objective: apply Landau set or 𝑓∈Θ(𝑔), explain your answers. Objective: apply batmost Objective: apply batleast 𝑓 𝑔 𝑓 𝑔 Objective: apply bsameas 𝑛+ 72 𝑛2 45 7284 3𝑛5 −7𝑛+ 4 log10(𝑛2) 𝑛3 log10(𝑛) 12𝑛+ 1 + 𝑛2 −87 16𝑛 2𝑛 2𝑛"
},
{
"id": "hw-55",
"exam": "hw",
"num": "7.9",
"title": "Upper and lower bounds",
"pts": 9,
"topic": "complexity",
"q": [
"img/smai/hw-55-q.webp"
],
"a": [
"img/smai/hw-55-a.webp"
],
"text": "Problem 7.9 (Upper and lower bounds) Objective: apply batmost For each of the functions below determine whether 𝑓∈𝒪(𝑔), 𝑓∈Ω(𝑔) or Objective: apply batleast Objective: apply bsameas 𝑓∈Θ(𝑔). Briefly explain your answers. 1 pt 1. 𝑓(𝑛) = 235, 𝑔(𝑛) = 12 1 pt 2. 𝑓(𝑛) = 𝑛, 𝑔(𝑛) = 16𝑛 1 pt 3. 𝑓(𝑛) = log10(𝑛), 𝑔(𝑛) = 7𝑛+ 2 4. 𝑓(𝑛) = 7𝑛3 + 4𝑛−2, 𝑔(𝑛) = 3𝑛4 + 1 1 pt log2(𝑛) 𝑛 1 pt 5. 𝑓(𝑛) = , 𝑔(𝑛) = 𝑛 log2(𝑛) 1 pt 6. 𝑓(𝑛) = 8𝑛, 𝑔(𝑛) = 2𝑛 1 pt 7. 𝑓(𝑛) = 𝑛log𝑛(5), 𝑔(𝑛) = 2𝑛 1 pt 8. 𝑓(𝑛) = 𝑛𝑛, 𝑔(𝑛) = (log𝑛(3))𝑛! 9. 𝑓(𝑛) = (𝑛 ), 𝑔(𝑛) = (𝑛 ) 1 pt 2 4"
},
{
"id": "hw-56",
"exam": "hw",
"num": "7.10",
"title": "Landau Sets",
"pts": 4,
"topic": "complexity",
"q": [
"img/smai/hw-56-q.webp"
],
"a": [
"img/smai/hw-56-a.webp"
],
"text": "4 pt Problem 7.10 (Landau Sets) Determine for the following functions 𝑓and 𝑔whether 𝑓∈𝒪(𝑔), or 𝑓∈Ω(𝑔), Objective: apply batmost or 𝑓∈Θ(𝑔), explain your answers. Objective: apply batleast Objective: apply bsameas 𝑓 𝑔 log(𝑛4) 4𝑛 log(𝑛4) log(𝑛) (𝑛+ 1)2(𝑛2 −6) 𝑛4 𝑛log𝑛(5) log2(5𝑛)"
},
{
"id": "hw-57",
"exam": "hw",
"num": "8.1",
"title": "Graph and Trees",
"pts": 8,
"topic": "graphs",
"q": [
"img/smai/hw-57-q.webp"
],
"a": [
"img/smai/hw-57-a.webp"
],
"text": "Problem 8.1 (Graph and Trees) 3 pt 1. Draw the parse tree of the expression string (-X1+X3)*(-(-X2)) with re- spect to the grammar for arithmetic expressions presented in the SMAI course. Objective: apply parse tree 3 pt 2. Give an example of a different node labeled graph that is isomorphic to the parse tree above and write its mathematical representation in terms of con- Objective: apply isomorphism Objective: remember graph crete sets and functions. 2 pt 3. Can the graph underlying the parse tree be isomorphic to a cyclic graph? Jus- tify why, or why not? understand iso- Objective: morphism Objective: understand cycle"
},
{
"id": "hw-58",
"exam": "hw",
"num": "8.2",
"title": "Parse Tree",
"pts": null,
"topic": "grammars",
"q": [
"img/smai/hw-58-q.webp"
],
"a": [
"img/smai/hw-58-a.webp"
],
"text": "Problem 8.2 (Parse Tree) Draw the parse tree of the expression 𝑥1+𝑥2∗𝑥3 and provide a mathematical representation of it."
},
{
"id": "hw-59",
"exam": "hw",
"num": "8.3",
"title": "Parse Tree",
"pts": 3,
"topic": "grammars",
"q": [
"img/smai/hw-59-q.webp"
],
"a": [],
"text": "3 pt Problem 8.3 (Parse Tree) Draw the parse tree of the expression (((𝑥1 ∗𝑥2) + 𝑥3) ∗𝑥1 + 𝑥4)."
},
{
"id": "hw-60",
"exam": "hw",
"num": "8.4",
"title": "Parse Tree",
"pts": 3,
"topic": "grammars",
"q": [
"img/smai/hw-60-q.webp"
],
"a": [],
"text": "3 pt Problem 8.4 (Parse Tree) Draw the parse tree of the expression ((𝑥1 ∗𝑥2) + (𝑥2 ∗(𝑥1 + 𝑥4))) and present a mathematical representation of it."
}
],
"resources": [
{
"group": "Notlar ve slaytlar",
"title": "Tüm ödevler (çözümlü)",
"file": "materials/SMAI/assignments.en.pdf",
"info": "çözüm içerir, 1.1 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "SMAI ders notları (SS 2025)",
"file": "materials/SMAI/notes.en.pdf",
"info": "13.8 MB"
},
{
"group": "Notlar ve slaytlar",
"title": "SMAI slaytları",
"file": "materials/SMAI/slides.en.pdf",
"info": "14.2 MB"
},
{
"group": "Sınav PDF'leri",
"title": "exam-SS25-with-solutions.pdf",
"file": "materials/SMAI/exams/exam-SS25-with-solutions.pdf",
"info": "çözüm içerir, 0.8 MB"
},
{
"group": "Sınav PDF'leri",
"title": "exam-SS25.pdf",
"file": "materials/SMAI/exams/exam-SS25.pdf",
"info": "0.8 MB"
}
]
};
