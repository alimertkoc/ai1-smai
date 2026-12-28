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
"html": "<ul>\n<li><b>Alphabet</b> A sonlu küme, A* bütün sonlu diziler (boş dizi ε dahil), <b>formal language</b> L ⊆ A*.</li>\n<li><b>Phrase structure grammar</b> ⟨N, Σ, P, S⟩: nonterminal'ler, terminal'ler, üretim kuralları, başlangıç sembolü. L(G), S'den türetilebilen terminal dizileridir.</li>\n</ul>\n<table><tr><th>Chomsky türü</th><th>Kural biçimi</th><th>Örnek dil</th></tr>\n<tr><td>3 regular</td><td>A → a, A → Ba (sol tarafa doğru)</td><td>a*b*</td></tr><tr><td>2 context-free</td><td>solda tek nonterminal</td><td>aⁿbⁿ</td></tr><tr><td>1 context-sensitive</td><td>kural diziyi kısaltmaz</td><td>aⁿbⁿcⁿ</td></tr><tr><td>0 unrestricted</td><td>kısıt yok</td><td>recursively enumerable</td></tr></table>\n<ul>\n<li><b>Parse tree:</b> kök S, iç düğümler nonterminal, yapraklar soldan sağa cümle. Birden çok parse tree'si olan cümle varsa gramer <i>ambiguous</i>'tur.</li>\n<li><b>Parsing:</b> top-down S'den cümleye, bottom-up cümleden S'ye ilerler.</li>\n<li><b>Concrete grammar</b> karakter dizilerini, <b>abstract / tree grammar</b> ağaçları üretir. Abstract sözdiziminde parantez ve öncelik gerekmez.</li>\n<li><b>XML:</b> iç içe geçmiş etiketli ağaç. <i>Well-formed</i> sözdizimi doğru, <i>valid</i> ayrıca bir şemaya (DTD, XSD, RELAX NG) uyar.</li>\n</ul>",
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
},
{
"id": "ek1",
"title": "Deneme 1",
"kind": "extra",
"part": "",
"minutes": 60
},
{
"id": "ek2",
"title": "Deneme 2",
"kind": "extra",
"part": "",
"minutes": 60
},
{
"id": "ek3",
"title": "Deneme 3",
"kind": "extra",
"part": "",
"minutes": 60
},
{
"id": "ek4",
"title": "Deneme 4",
"kind": "extra",
"part": "",
"minutes": 60
},
{
"id": "ek5",
"title": "Deneme 5",
"kind": "extra",
"part": "",
"minutes": 60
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
},
{
"id": "ek1-01",
"exam": "ek1",
"num": "1.",
"title": "Talking about Sets",
"pts": 9,
"topic": "sets",
"q": [],
"a": [],
"qh": "<div>Given the sets A = {1,2,3,4} and B = {2,4,6}. Define each of the following operations in MathTalk and apply it to the given sets:</div><ol><li>Set difference (general formula), and A \\ B <span class=\"pts\">1.5 pt</span></li><li>Union over the differences: (A \\ B) ∪ (B \\ A). Describe this set in one sentence. <span class=\"pts\">1.5 pt</span></li><li>Power set (general formula), and the number of elements of 𝒫(A) <span class=\"pts\">1.5 pt</span></li><li>Cartesian product (general formula), and (A ∩ B) × {0,1} <span class=\"pts\">2 pt</span></li><li>Prove or refute: For all sets P, Q we have 𝒫(P) ∪ 𝒫(Q) = 𝒫(P ∪ Q). <span class=\"pts\">2.5 pt</span></li></ol>",
"ah": "<div>Given the sets A = {1,2,3,4} and B = {2,4,6}. Define each of the following operations in MathTalk and apply it to the given sets:</div><ol><li>Set difference (general formula), and A \\ B <span class=\"pts\">1.5 pt</span><div class=\"sol\">P \\ Q := {x | x ∈ P ∧ x ∉ Q}; A \\ B = {1,3}</div></li><li>Union over the differences: (A \\ B) ∪ (B \\ A). Describe this set in one sentence. <span class=\"pts\">1.5 pt</span><div class=\"sol\">{1,3,6}: the elements that are in exactly one of the two sets.</div></li><li>Power set (general formula), and the number of elements of 𝒫(A) <span class=\"pts\">1.5 pt</span><div class=\"sol\">𝒫(S) := {T | T ⊆ S}; #(𝒫(A)) = 2⁴ = 16</div></li><li>Cartesian product (general formula), and (A ∩ B) × {0,1} <span class=\"pts\">2 pt</span><div class=\"sol\">P×Q := {(p,q) | p ∈ P ∧ q ∈ Q}; {(2,0),(2,1),(4,0),(4,1)}</div></li><li>Prove or refute: For all sets P, Q we have 𝒫(P) ∪ 𝒫(Q) = 𝒫(P ∪ Q). <span class=\"pts\">2.5 pt</span><div class=\"sol\">False. For P = {1}, Q = {2} we have {1,2} ∈ 𝒫(P ∪ Q), but {1,2} is neither a subset of P nor of Q.</div></li></ol>",
"text": "Given the sets A = {1,2,3,4} and B = {2,4,6}. Define each of the following operations in MathTalk and apply it to the given sets: Set difference (general formula), and A \\ B 1.5 pt Union over the differences: (A \\ B) ∪ (B \\ A). Describe this set in one sentence. 1.5 pt Power set (general formula), and the number of elements of 𝒫(A) 1.5 pt Cartesian product (general formula), and (A ∩ B) × {0,1} 2 pt Prove or refute: For all sets P, Q we have 𝒫(P) ∪ 𝒫(Q) = 𝒫(P ∪ Q). 2.5 pt"
},
{
"id": "ek1-02",
"exam": "ek1",
"num": "2.",
"title": "Truths about Proofs",
"pts": 3,
"topic": "mathtalk",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Which of the following statements are correct?<br>□ If I have a counterexample for ∀x.A, then ∀x.A is false.<br>□ If I have an example for ∀x.A, then ∀x.A is true.<br>□ If I have an example for ∃x.A, then ∃x.A is true.<br>□ If assuming ¬A leads to a contradiction, then A is true.<br>□ If nobody has found a counterexample for A, then A is true.<br>□ If A ⇒ B is true and B is true, then A is true. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div></div><ol><li>Which of the following statements are correct?<br>□ If I have a counterexample for ∀x.A, then ∀x.A is false.<br>□ If I have an example for ∀x.A, then ∀x.A is true.<br>□ If I have an example for ∃x.A, then ∃x.A is true.<br>□ If assuming ¬A leads to a contradiction, then A is true.<br>□ If nobody has found a counterexample for A, then A is true.<br>□ If A ⇒ B is true and B is true, then A is true. <span class=\"pts\">3 pt</span><div class=\"sol\">Correct are the first, the third, and the fourth. An example cannot prove a universal statement, a missing counterexample proves nothing, and the last one is the converse error.</div></li></ol>",
"text": "Which of the following statements are correct? □ If I have a counterexample for ∀x.A, then ∀x.A is false. □ If I have an example for ∀x.A, then ∀x.A is true. □ If I have an example for ∃x.A, then ∃x.A is true. □ If assuming ¬A leads to a contradiction, then A is true. □ If nobody has found a counterexample for A, then A is true. □ If A ⇒ B is true and B is true, then A is true. 3 pt"
},
{
"id": "ek1-03",
"exam": "ek1",
"num": "3.",
"title": "SML Predicate for Symmetric Relations",
"pts": 8,
"topic": "sml",
"q": [],
"a": [],
"qh": "<div>We represent finite relations as lists of pairs. You can use a predicate <code>member : ''a -> ''a list -> bool</code> that checks whether the first argument is an element of the second.</div><ol><li>Write an SML function <code>converse</code> that computes the converse relation of a list of pairs, and give its type. <span class=\"pts\">3 pt</span></li><li>Write an SML predicate <code>subset</code> that takes two lists and returns true iff every element of the first is an element of the second. <span class=\"pts\">3 pt</span></li><li>Use these functions to write a predicate <code>symm</code> that returns true iff a relation is symmetric. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>We represent finite relations as lists of pairs. You can use a predicate <code>member : ''a -> ''a list -> bool</code> that checks whether the first argument is an element of the second.</div><ol><li>Write an SML function <code>converse</code> that computes the converse relation of a list of pairs, and give its type. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun converse nil = nil\n  | converse ((x,y)::R) = (y,x) :: converse R</pre>Type: <code>('a * 'b) list -> ('b * 'a) list</code></div></li><li>Write an SML predicate <code>subset</code> that takes two lists and returns true iff every element of the first is an element of the second. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun subset nil L = true\n  | subset (x::xs) L = member x L andalso subset xs L</pre></div></li><li>Use these functions to write a predicate <code>symm</code> that returns true iff a relation is symmetric. <span class=\"pts\">2 pt</span><div class=\"sol\"><pre>fun symm R = subset (converse R) R</pre></div></li></ol>",
"text": "We represent finite relations as lists of pairs. You can use a predicate member : ''a -> ''a list -> bool that checks whether the first argument is an element of the second. Write an SML function converse that computes the converse relation of a list of pairs, and give its type. 3 pt Write an SML predicate subset that takes two lists and returns true iff every element of the first is an element of the second. 3 pt Use these functions to write a predicate symm that returns true iff a relation is symmetric. 2 pt"
},
{
"id": "ek1-04",
"exam": "ek1",
"num": "4.",
"title": "Expression Trees",
"pts": 8,
"topic": "graphs",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Draw the parse tree of the expression string <code>(X1*(-X2))+(X3*X1)</code> with respect to the usual grammar for arithmetic expressions. <span class=\"pts\">3 pt</span></li><li>Write that tree as a labeled graph in terms of concrete sets and functions. <span class=\"pts\">3 pt</span></li><li>Why would it be wrong to use the labels themselves as the set of nodes? <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div></div><ol><li>Draw the parse tree of the expression string <code>(X1*(-X2))+(X3*X1)</code> with respect to the usual grammar for arithmetic expressions. <span class=\"pts\">3 pt</span><div class=\"sol\"><svg class=\"fig\" viewBox=\"0 0 228 256\" style=\"max-width:228px\" role=\"img\" aria-label=\"Şekil\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"><path d=\"M103.7 34.9L64.3 77.1\"/><path d=\"M124.3 34.9L163.7 77.1\"/><path d=\"M47.6 101.6L30.4 138.4\"/><path d=\"M60.4 101.6L77.6 138.4\"/><path d=\"M84.0 167.0L84.0 201.0\"/><path d=\"M167.6 101.6L150.4 138.4\"/><path d=\"M180.4 101.6L197.6 138.4\"/><circle cx=\"24.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"84.0\" cy=\"216.0\" r=\"15\"/><circle cx=\"84.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"54.0\" cy=\"88.0\" r=\"15\"/><circle cx=\"144.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"204.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"174.0\" cy=\"88.0\" r=\"15\"/><circle cx=\"114.0\" cy=\"24.0\" r=\"15\"/></g><g fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\"><text x=\"24.0\" y=\"157.0\">X1</text><text x=\"84.0\" y=\"221.0\">X2</text><text x=\"84.0\" y=\"157.0\">−</text><text x=\"54.0\" y=\"93.0\">*</text><text x=\"144.0\" y=\"157.0\">X3</text><text x=\"204.0\" y=\"157.0\">X1</text><text x=\"174.0\" y=\"93.0\">*</text><text x=\"114.0\" y=\"29.0\">+</text></g></svg></div></li><li>Write that tree as a labeled graph in terms of concrete sets and functions. <span class=\"pts\">3 pt</span><div class=\"sol\">Nodes {1,…,8} with edges {(1,2),(2,3),(2,4),(4,5),(1,6),(6,7),(6,8)} and the labeling function<br>1 ↦ +, 2 ↦ *, 3 ↦ X1, 4 ↦ −, 5 ↦ X2, 6 ↦ *, 7 ↦ X3, 8 ↦ X1.</div></li><li>Why would it be wrong to use the labels themselves as the set of nodes? <span class=\"pts\">2 pt</span><div class=\"sol\">X1 and * occur twice, but a set contains each element only once. The occurrences would be identified: X1 would have 2 parents (or the graph would lose edges), so the result would not be a tree.</div></li></ol>",
"text": "Draw the parse tree of the expression string (X1*(-X2))+(X3*X1) with respect to the usual grammar for arithmetic expressions. 3 pt Write that tree as a labeled graph in terms of concrete sets and functions. 3 pt Why would it be wrong to use the labels themselves as the set of nodes? 2 pt"
},
{
"id": "ek1-05",
"exam": "ek1",
"num": "5.",
"title": "Zorg Structures",
"pts": 9,
"topic": "structures",
"q": [],
"a": [],
"qh": "<div>A structure ⟨S,d⟩, where S is a set and d: S×S → ℕ is a total function, is called a <b>zorg</b>, iff<ul><li>d(a,b) = 0 iff a = b, for all a,b ∈ S, and</li><li>d(a,b) = d(b,a) for all a,b ∈ S.</li></ul></div><ol><li>Provide a function d such that ⟨{1},d⟩ is a zorg. <span class=\"pts\">1.5 pt</span></li><li>Provide a function d such that ⟨{1,2,3},d⟩ is a zorg. <span class=\"pts\">2 pt</span></li><li>Prove or refute: If ⟨S,d⟩ and ⟨S′,d′⟩ are zorgs, then ⟨S×S′,d″⟩ with d″((a,b),(a′,b′)) = d(a,a′) + d′(b,b′) is a zorg. <span class=\"pts\">4 pt</span></li><li>Does the claim still hold if we use the product d(a,a′)·d′(b,b′) instead? <span class=\"pts\">1.5 pt</span></li></ol>",
"ah": "<div>A structure ⟨S,d⟩, where S is a set and d: S×S → ℕ is a total function, is called a <b>zorg</b>, iff<ul><li>d(a,b) = 0 iff a = b, for all a,b ∈ S, and</li><li>d(a,b) = d(b,a) for all a,b ∈ S.</li></ul></div><ol><li>Provide a function d such that ⟨{1},d⟩ is a zorg. <span class=\"pts\">1.5 pt</span><div class=\"sol\">d(1,1) = 0 (the only possibility)</div></li><li>Provide a function d such that ⟨{1,2,3},d⟩ is a zorg. <span class=\"pts\">2 pt</span><div class=\"sol\">E.g., d(x,y) = 0 if x = y, and 1 otherwise; or d(x,y) = |x−y|.</div></li><li>Prove or refute: If ⟨S,d⟩ and ⟨S′,d′⟩ are zorgs, then ⟨S×S′,d″⟩ with d″((a,b),(a′,b′)) = d(a,a′) + d′(b,b′) is a zorg. <span class=\"pts\">4 pt</span><div class=\"sol\">True. The sum of two natural numbers is 0 iff both are 0. So d″((a,b),(a′,b′)) = 0 iff d(a,a′) = 0 and d′(b,b′) = 0, iff a = a′ and b = b′, iff (a,b) = (a′,b′).<br>Symmetry: d(a,a′)+d′(b,b′) = d(a′,a)+d′(b′,b).</div></li><li>Does the claim still hold if we use the product d(a,a′)·d′(b,b′) instead? <span class=\"pts\">1.5 pt</span><div class=\"sol\">No. For S = S′ = {1,2} we get d″((1,1),(1,2)) = d(1,1)·d′(1,2) = 0 although (1,1) ≠ (1,2).</div></li></ol>",
"text": "A structure ⟨S,d⟩, where S is a set and d: S×S → ℕ is a total function, is called a zorg , iff d(a,b) = 0 iff a = b, for all a,b ∈ S, and d(a,b) = d(b,a) for all a,b ∈ S. Provide a function d such that ⟨{1},d⟩ is a zorg. 1.5 pt Provide a function d such that ⟨{1,2,3},d⟩ is a zorg. 2 pt Prove or refute: If ⟨S,d⟩ and ⟨S′,d′⟩ are zorgs, then ⟨S×S′,d″⟩ with d″((a,b),(a′,b′)) = d(a,a′) + d′(b,b′) is a zorg. 4 pt Does the claim still hold if we use the product d(a,a′)·d′(b,b′) instead? 1.5 pt"
},
{
"id": "ek1-06",
"exam": "ek1",
"num": "6.",
"title": "Time Complexity of an SML Function",
"pts": 8.5,
"topic": "complexity",
"q": [],
"a": [],
"qh": "<div>Consider the SML function<pre>fun dup nil = nil\n  | dup (h::t) = h::(h::(dup t))</pre></div><ol><li>How many times is the second line executed to compute <code>dup [5,6,2,9]</code>? <span class=\"pts\">1.5 pt</span></li><li>What is the time complexity Θ(f) of dup in terms of the length of the input list? Justify. <span class=\"pts\">2 pt</span></li><li>What is the length of <code>dup(dup(…(dup [1])…))</code> with k applications of dup, and what does that mean for the time complexity of this expression in k? <span class=\"pts\">2 pt</span></li><li>Order the Landau sets by specifying proper subsets and equal sets: 𝒪(n³); 𝒪(5); 𝒪(n·log n); 𝒪(3n³+n²); 𝒪(3ⁿ); 𝒪(n) <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Consider the SML function<pre>fun dup nil = nil\n  | dup (h::t) = h::(h::(dup t))</pre></div><ol><li>How many times is the second line executed to compute <code>dup [5,6,2,9]</code>? <span class=\"pts\">1.5 pt</span><div class=\"sol\">4 times, once per list element.</div></li><li>What is the time complexity Θ(f) of dup in terms of the length of the input list? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">Θ(n). There is one recursive call per element on a list that is one element shorter, and each call does constant work.</div></li><li>What is the length of <code>dup(dup(…(dup [1])…))</code> with k applications of dup, and what does that mean for the time complexity of this expression in k? <span class=\"pts\">2 pt</span><div class=\"sol\">2<sup>k</sup>. The i-th application works on a list of length 2<sup>i−1</sup>, so the total is 1+2+…+2<sup>k−1</sup> ∈ Θ(2<sup>k</sup>).</div></li><li>Order the Landau sets by specifying proper subsets and equal sets: 𝒪(n³); 𝒪(5); 𝒪(n·log n); 𝒪(3n³+n²); 𝒪(3ⁿ); 𝒪(n) <span class=\"pts\">3 pt</span><div class=\"sol\">𝒪(5) ⊂ 𝒪(n) ⊂ 𝒪(n·log n) ⊂ 𝒪(n³) ≡ 𝒪(3n³+n²) ⊂ 𝒪(3ⁿ)</div></li></ol>",
"text": "Consider the SML function fun dup nil = nil | dup (h::t) = h::(h::(dup t)) How many times is the second line executed to compute dup [5,6,2,9] ? 1.5 pt What is the time complexity Θ(f) of dup in terms of the length of the input list? Justify. 2 pt What is the length of dup(dup(…(dup [1])…)) with k applications of dup, and what does that mean for the time complexity of this expression in k? 2 pt Order the Landau sets by specifying proper subsets and equal sets: 𝒪(n³); 𝒪(5); 𝒪(n·log n); 𝒪(3n³+n²); 𝒪(3ⁿ); 𝒪(n) 3 pt"
},
{
"id": "ek1-07",
"exam": "ek1",
"num": "7.",
"title": "Grammars",
"pts": 6.5,
"topic": "grammars",
"q": [],
"a": [],
"qh": "<div>Consider the following phrase structure grammar in BNF form with start symbol E:<pre>E ::= V | (E + E) | L\nL ::= [ ] | [ Es ]\nEs ::= E | E , Es\nV ::= x | y | z</pre></div><ol><li>Which of the following strings are derivable from E?<br>□ [x,(y+z)]<br>□ x+y<br>□ [[ ],[x]]<br>□ (x+y+z)<br>□ [x,] <span class=\"pts\">2.5 pt</span></li><li>Give a derivation of [x,y]. <span class=\"pts\">2 pt</span></li><li>Is the grammar context-free? Is it regular? Justify. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Consider the following phrase structure grammar in BNF form with start symbol E:<pre>E ::= V | (E + E) | L\nL ::= [ ] | [ Es ]\nEs ::= E | E , Es\nV ::= x | y | z</pre></div><ol><li>Which of the following strings are derivable from E?<br>□ [x,(y+z)]<br>□ x+y<br>□ [[ ],[x]]<br>□ (x+y+z)<br>□ [x,] <span class=\"pts\">2.5 pt</span><div class=\"sol\">The first and the third. x+y and (x+y+z) violate the bracketing of sums, and in [x,] an expression is missing after the comma.</div></li><li>Give a derivation of [x,y]. <span class=\"pts\">2 pt</span><div class=\"sol\">E → L → [Es] → [E,Es] → [V,Es] → [x,Es] → [x,E] → [x,V] → [x,y]</div></li><li>Is the grammar context-free? Is it regular? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">It is context-free, because the head of every rule is a single nonterminal. It is not regular, because, e.g., the body (E + E) contains two nonterminals.</div></li></ol>",
"text": "Consider the following phrase structure grammar in BNF form with start symbol E: E ::= V | (E + E) | L L ::= [ ] | [ Es ] Es ::= E | E , Es V ::= x | y | z Which of the following strings are derivable from E? □ [x,(y+z)] □ x+y □ [[ ],[x]] □ (x+y+z) □ [x,] 2.5 pt Give a derivation of [x,y]. 2 pt Is the grammar context-free? Is it regular? Justify. 2 pt"
},
{
"id": "ek2-01",
"exam": "ek2",
"num": "1.",
"title": "Properties of Relations",
"pts": 9,
"topic": "sets",
"q": [],
"a": [],
"qh": "<div>Let R and S be relations on some given set A.</div><ol><li>Prove or refute: If R and S are transitive, then R ∩ S is transitive. <span class=\"pts\">3 pt</span></li><li>Prove or refute: If R and S are transitive, then R ∪ S is transitive. <span class=\"pts\">3 pt</span></li><li>Prove or refute: If R is symmetric and transitive, then R is reflexive. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Let R and S be relations on some given set A.</div><ol><li>Prove or refute: If R and S are transitive, then R ∩ S is transitive. <span class=\"pts\">3 pt</span><div class=\"sol\">True. Let (x,y), (y,z) ∈ R ∩ S. Then both pairs are in R and both are in S. Since R and S are transitive, (x,z) ∈ R and (x,z) ∈ S. Hence (x,z) ∈ R ∩ S.</div></li><li>Prove or refute: If R and S are transitive, then R ∪ S is transitive. <span class=\"pts\">3 pt</span><div class=\"sol\">False. Let A = {1,2,3}, R = {(1,2)}, S = {(2,3)}. Both are (trivially) transitive, but R ∪ S contains (1,2) and (2,3) and not (1,3).</div></li><li>Prove or refute: If R is symmetric and transitive, then R is reflexive. <span class=\"pts\">3 pt</span><div class=\"sol\">False. Let A = {1} and R = ∅. Then R is trivially symmetric and transitive, but (1,1) ∉ R. (The usual “proof” silently assumes that every x is related to some y.)</div></li></ol>",
"text": "Let R and S be relations on some given set A. Prove or refute: If R and S are transitive, then R ∩ S is transitive. 3 pt Prove or refute: If R and S are transitive, then R ∪ S is transitive. 3 pt Prove or refute: If R is symmetric and transitive, then R is reflexive. 3 pt"
},
{
"id": "ek2-02",
"exam": "ek2",
"num": "2.",
"title": "MathTalk",
"pts": 4,
"topic": "mathtalk",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Write in MathTalk: “Every natural number that is divisible by 6 is divisible by 2.” Use only arithmetic, no divisibility predicate. <span class=\"pts\">1.5 pt</span></li><li>Write the set of all square numbers below 1000 in MathTalk. <span class=\"pts\">1.5 pt</span></li><li>Transliterate into natural language: ∀S. (∀x. x ∉ S) ⇒ S = ∅ <span class=\"pts\">1 pt</span></li></ol>",
"ah": "<div></div><ol><li>Write in MathTalk: “Every natural number that is divisible by 6 is divisible by 2.” Use only arithmetic, no divisibility predicate. <span class=\"pts\">1.5 pt</span><div class=\"sol\">∀n∈ℕ. (∃k∈ℕ. n = 6·k) ⇒ (∃m∈ℕ. n = 2·m)</div></li><li>Write the set of all square numbers below 1000 in MathTalk. <span class=\"pts\">1.5 pt</span><div class=\"sol\">{n ∈ ℕ | n &lt; 1000 ∧ ∃k∈ℕ. n = k²}</div></li><li>Transliterate into natural language: ∀S. (∀x. x ∉ S) ⇒ S = ∅ <span class=\"pts\">1 pt</span><div class=\"sol\">Every set that has no elements is the empty set.</div></li></ol>",
"text": "Write in MathTalk: “Every natural number that is divisible by 6 is divisible by 2.” Use only arithmetic, no divisibility predicate. 1.5 pt Write the set of all square numbers below 1000 in MathTalk. 1.5 pt Transliterate into natural language: ∀S. (∀x. x ∉ S) ⇒ S = ∅ 1 pt"
},
{
"id": "ek2-03",
"exam": "ek2",
"num": "3.",
"title": "Folding",
"pts": 8,
"topic": "sml",
"q": [],
"a": [],
"qh": "<div>Recall that <code>foldl f s [x1,x2,x3] = f(x3,f(x2,f(x1,s)))</code> and <code>foldr f s [x1,x2,x3] = f(x1,f(x2,f(x3,s)))</code>.</div><ol><li>What do <code>foldl op:: nil [1,2,3]</code> and <code>foldr op:: nil [1,2,3]</code> return? <span class=\"pts\">2 pt</span></li><li>What do <code>foldl op- 0 [1,2,3]</code> and <code>foldr op- 0 [1,2,3]</code> return? <span class=\"pts\">2 pt</span></li><li>Write <code>filter p l</code>, which returns the list of all elements of l satisfying p in their original order, using a fold. <span class=\"pts\">3 pt</span></li><li>Give the most general type of your function <code>filter</code>. <span class=\"pts\">1 pt</span></li></ol>",
"ah": "<div>Recall that <code>foldl f s [x1,x2,x3] = f(x3,f(x2,f(x1,s)))</code> and <code>foldr f s [x1,x2,x3] = f(x1,f(x2,f(x3,s)))</code>.</div><ol><li>What do <code>foldl op:: nil [1,2,3]</code> and <code>foldr op:: nil [1,2,3]</code> return? <span class=\"pts\">2 pt</span><div class=\"sol\">[3,2,1] and [1,2,3]</div></li><li>What do <code>foldl op- 0 [1,2,3]</code> and <code>foldr op- 0 [1,2,3]</code> return? <span class=\"pts\">2 pt</span><div class=\"sol\">foldl: 3−(2−(1−0)) = 2. foldr: 1−(2−(3−0)) = 2. (Both happen to agree here.)</div></li><li>Write <code>filter p l</code>, which returns the list of all elements of l satisfying p in their original order, using a fold. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun filter p l =\n  foldr (fn (x,ys) =&gt; if p x then x::ys else ys) nil l</pre></div></li><li>Give the most general type of your function <code>filter</code>. <span class=\"pts\">1 pt</span><div class=\"sol\"><code>('a -> bool) -> 'a list -> 'a list</code></div></li></ol>",
"text": "Recall that foldl f s [x1,x2,x3] = f(x3,f(x2,f(x1,s))) and foldr f s [x1,x2,x3] = f(x1,f(x2,f(x3,s))) . What do foldl op:: nil [1,2,3] and foldr op:: nil [1,2,3] return? 2 pt What do foldl op- 0 [1,2,3] and foldr op- 0 [1,2,3] return? 2 pt Write filter p l , which returns the list of all elements of l satisfying p in their original order, using a fold. 3 pt Give the most general type of your function filter . 1 pt"
},
{
"id": "ek2-04",
"exam": "ek2",
"num": "4.",
"title": "Directed Graphs",
"pts": 8,
"topic": "graphs",
"q": [],
"a": [],
"qh": "<div>Let G = ⟨V,E⟩ with V = {a,b,c,d,e} and E = {(a,b),(a,c),(b,d),(c,d),(d,e)}.</div><ol><li>Give the indegree and outdegree of d. <span class=\"pts\">1 pt</span></li><li>Is G a DAG? Is G a tree? Justify. <span class=\"pts\">2 pt</span></li><li>Give all paths from a to e and the depth of e. <span class=\"pts\">2 pt</span></li><li>Remove one edge such that G becomes a tree. Then add one edge such that this tree becomes cyclic. <span class=\"pts\">2 pt</span></li><li>How many paths start in a? (A path has length at least 1.) <span class=\"pts\">1 pt</span></li></ol>",
"ah": "<div>Let G = ⟨V,E⟩ with V = {a,b,c,d,e} and E = {(a,b),(a,c),(b,d),(c,d),(d,e)}.</div><ol><li>Give the indegree and outdegree of d. <span class=\"pts\">1 pt</span><div class=\"sol\">indeg(d) = 2, outdeg(d) = 1</div></li><li>Is G a DAG? Is G a tree? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">G is a DAG, because all edges go forward in the order a, b, c, d, e. It is not a tree, because d has indegree 2.</div></li><li>Give all paths from a to e and the depth of e. <span class=\"pts\">2 pt</span><div class=\"sol\">⟨a,b,d,e⟩ and ⟨a,c,d,e⟩, both of length 3. The depth of e is 3.</div></li><li>Remove one edge such that G becomes a tree. Then add one edge such that this tree becomes cyclic. <span class=\"pts\">2 pt</span><div class=\"sol\">Remove (b,d) (or (c,d)). Adding, e.g., (e,a) creates the cycle ⟨a,c,d,e,a⟩.</div></li><li>How many paths start in a? (A path has length at least 1.) <span class=\"pts\">1 pt</span><div class=\"sol\">6: ending in b and c (1 each), in d (2), and in e (2).</div></li></ol>",
"text": "Let G = ⟨V,E⟩ with V = {a,b,c,d,e} and E = {(a,b),(a,c),(b,d),(c,d),(d,e)}. Give the indegree and outdegree of d. 1 pt Is G a DAG? Is G a tree? Justify. 2 pt Give all paths from a to e and the depth of e. 2 pt Remove one edge such that G becomes a tree. Then add one edge such that this tree becomes cyclic. 2 pt How many paths start in a? (A path has length at least 1.) 1 pt"
},
{
"id": "ek2-05",
"exam": "ek2",
"num": "5.",
"title": "Blip Structures",
"pts": 8,
"topic": "structures",
"q": [],
"a": [],
"qh": "<div>A structure ⟨S,∘⟩, where S is a set and ∘: S×S → S is a total function, is called a <b>blip</b>, iff<ul><li>a∘a = a for all a ∈ S and</li><li>a∘b = b∘a for all a,b ∈ S.</li></ul></div><ol><li>Provide an operation ∘ such that ⟨{0,1},∘⟩ is a blip. <span class=\"pts\">2 pt</span></li><li>Is ⟨𝒫(M),∪⟩ a blip for every set M? Justify. <span class=\"pts\">2 pt</span></li><li>Prove or refute: In every blip, ∘ is associative. <span class=\"pts\">4 pt</span></li></ol>",
"ah": "<div>A structure ⟨S,∘⟩, where S is a set and ∘: S×S → S is a total function, is called a <b>blip</b>, iff<ul><li>a∘a = a for all a ∈ S and</li><li>a∘b = b∘a for all a,b ∈ S.</li></ul></div><ol><li>Provide an operation ∘ such that ⟨{0,1},∘⟩ is a blip. <span class=\"pts\">2 pt</span><div class=\"sol\">E.g., a∘b = min(a,b). (Also max.)</div></li><li>Is ⟨𝒫(M),∪⟩ a blip for every set M? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">Yes: X∪X = X and X∪Y = Y∪X, and the union of two subsets of M is a subset of M.</div></li><li>Prove or refute: In every blip, ∘ is associative. <span class=\"pts\">4 pt</span><div class=\"sol\">False. Let S = {r,p,s} with r∘p = p∘r = p, p∘s = s∘p = s, r∘s = s∘r = r, and x∘x = x (rock-paper-scissors). Then (r∘p)∘s = p∘s = s, but r∘(p∘s) = r∘s = r.</div></li></ol>",
"text": "A structure ⟨S,∘⟩, where S is a set and ∘: S×S → S is a total function, is called a blip , iff a∘a = a for all a ∈ S and a∘b = b∘a for all a,b ∈ S. Provide an operation ∘ such that ⟨{0,1},∘⟩ is a blip. 2 pt Is ⟨𝒫(M),∪⟩ a blip for every set M? Justify. 2 pt Prove or refute: In every blip, ∘ is associative. 4 pt"
},
{
"id": "ek2-06",
"exam": "ek2",
"num": "6.",
"title": "Reversing Lists",
"pts": 7.5,
"topic": "complexity",
"q": [],
"a": [],
"qh": "<div>Consider the SML functions<pre>fun rev1 nil = nil\n  | rev1 (h::t) = (rev1 t) @ [h]\n\nfun rev2 l = foldl op:: nil l</pre></div><ol><li>Appending <code>xs @ ys</code> takes as many steps as xs has elements. How many append steps are executed for <code>rev1</code> on a list of length 5? <span class=\"pts\">1.5 pt</span></li><li>Give the time complexity Θ(f) of rev1 and rev2 in the length n of the list. Justify. <span class=\"pts\">3 pt</span></li><li>Order the Landau sets by specifying proper subsets and equal sets: 𝒪(log n); 𝒪(log(n²)); 𝒪(√n); 𝒪(1); 𝒪(n²); 𝒪(n(n−1)/2) <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Consider the SML functions<pre>fun rev1 nil = nil\n  | rev1 (h::t) = (rev1 t) @ [h]\n\nfun rev2 l = foldl op:: nil l</pre></div><ol><li>Appending <code>xs @ ys</code> takes as many steps as xs has elements. How many append steps are executed for <code>rev1</code> on a list of length 5? <span class=\"pts\">1.5 pt</span><div class=\"sol\">4+3+2+1+0 = 10</div></li><li>Give the time complexity Θ(f) of rev1 and rev2 in the length n of the list. Justify. <span class=\"pts\">3 pt</span><div class=\"sol\">rev1: Θ(n²), since 0+1+…+(n−1) = n(n−1)/2 append steps are needed. rev2: Θ(n), since there is one constant-time :: per element.</div></li><li>Order the Landau sets by specifying proper subsets and equal sets: 𝒪(log n); 𝒪(log(n²)); 𝒪(√n); 𝒪(1); 𝒪(n²); 𝒪(n(n−1)/2) <span class=\"pts\">3 pt</span><div class=\"sol\">𝒪(1) ⊂ 𝒪(log n) ≡ 𝒪(log(n²)) ⊂ 𝒪(√n) ⊂ 𝒪(n(n−1)/2) ≡ 𝒪(n²)<br>since log(n²) = 2·log n.</div></li></ol>",
"text": "Consider the SML functions fun rev1 nil = nil | rev1 (h::t) = (rev1 t) @ [h] fun rev2 l = foldl op:: nil l Appending xs @ ys takes as many steps as xs has elements. How many append steps are executed for rev1 on a list of length 5? 1.5 pt Give the time complexity Θ(f) of rev1 and rev2 in the length n of the list. Justify. 3 pt Order the Landau sets by specifying proper subsets and equal sets: 𝒪(log n); 𝒪(log(n²)); 𝒪(√n); 𝒪(1); 𝒪(n²); 𝒪(n(n−1)/2) 3 pt"
},
{
"id": "ek2-07",
"exam": "ek2",
"num": "7.",
"title": "Statements about Grammars",
"pts": 6.5,
"topic": "grammars",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Which of the following statements are true?<br>□ Every context-free language is context-sensitive or contains the empty string.<br>□ The language of a grammar with finitely many production rules is finite.<br>□ If a grammar has no production rule whose head is the start symbol, its language is empty.<br>□ Two grammars that accept the same language are called equivalent.<br>□ Every language has exactly one grammar. <span class=\"pts\">2.5 pt</span></li><li>Give a grammar for the language {aⁿbᵐ | n,m ∈ ℕ, n ≥ 1}. <span class=\"pts\">2 pt</span></li><li>Give a context-free grammar for {aⁿb²ⁿ | n ≥ 1}. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div></div><ol><li>Which of the following statements are true?<br>□ Every context-free language is context-sensitive or contains the empty string.<br>□ The language of a grammar with finitely many production rules is finite.<br>□ If a grammar has no production rule whose head is the start symbol, its language is empty.<br>□ Two grammars that accept the same language are called equivalent.<br>□ Every language has exactly one grammar. <span class=\"pts\">2.5 pt</span><div class=\"sol\">True: the first, the third, and the fourth. S → aS | a has 2 rules and an infinite language, and a language has many grammars. (Start symbols are nonterminals, so without a rule for S no sentence can be derived.)</div></li><li>Give a grammar for the language {aⁿbᵐ | n,m ∈ ℕ, n ≥ 1}. <span class=\"pts\">2 pt</span><div class=\"sol\">S → A B, A → a | A a, B → ε | B b</div></li><li>Give a context-free grammar for {aⁿb²ⁿ | n ≥ 1}. <span class=\"pts\">2 pt</span><div class=\"sol\">S → a b b | a S b b</div></li></ol>",
"text": "Which of the following statements are true? □ Every context-free language is context-sensitive or contains the empty string. □ The language of a grammar with finitely many production rules is finite. □ If a grammar has no production rule whose head is the start symbol, its language is empty. □ Two grammars that accept the same language are called equivalent. □ Every language has exactly one grammar. 2.5 pt Give a grammar for the language {aⁿbᵐ | n,m ∈ ℕ, n ≥ 1}. 2 pt Give a context-free grammar for {aⁿb²ⁿ | n ≥ 1}. 2 pt"
},
{
"id": "ek3-01",
"exam": "ek3",
"num": "1.",
"title": "Properties of Functions",
"pts": 9,
"topic": "sets",
"q": [],
"a": [],
"qh": "<div>Consider the functions f: ℤ → ℤ with f(x) = 2x+1, g: ℤ → ℕ with g(x) = |x|, and h: {0,1,2} → {0,1,2} with h(0)=1, h(1)=2, h(2)=0.</div><ol><li>Determine for each function whether it is injective and whether it is surjective. Give counterexamples where a property fails. <span class=\"pts\">4.5 pt</span></li><li>Give the inverse function where it exists. <span class=\"pts\">1.5 pt</span></li><li>Prove: If u: A → B and v: B → C are injective, then v∘u is injective. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Consider the functions f: ℤ → ℤ with f(x) = 2x+1, g: ℤ → ℕ with g(x) = |x|, and h: {0,1,2} → {0,1,2} with h(0)=1, h(1)=2, h(2)=0.</div><ol><li>Determine for each function whether it is injective and whether it is surjective. Give counterexamples where a property fails. <span class=\"pts\">4.5 pt</span><div class=\"sol\">f: injective, not surjective (0 is not reached, since 2x+1 is odd).<br>g: surjective, not injective (g(1) = g(−1) = 1).<br>h: injective and surjective.</div></li><li>Give the inverse function where it exists. <span class=\"pts\">1.5 pt</span><div class=\"sol\">Only h is bijective: h⁻¹(0)=2, h⁻¹(1)=0, h⁻¹(2)=1.</div></li><li>Prove: If u: A → B and v: B → C are injective, then v∘u is injective. <span class=\"pts\">3 pt</span><div class=\"sol\">Let v(u(x)) = v(u(y)). Since v is injective, u(x) = u(y). Since u is injective, x = y. Hence v∘u is injective.</div></li></ol>",
"text": "Consider the functions f: ℤ → ℤ with f(x) = 2x+1, g: ℤ → ℕ with g(x) = |x|, and h: {0,1,2} → {0,1,2} with h(0)=1, h(1)=2, h(2)=0. Determine for each function whether it is injective and whether it is surjective. Give counterexamples where a property fails. 4.5 pt Give the inverse function where it exists. 1.5 pt Prove: If u: A → B and v: B → C are injective, then v∘u is injective. 3 pt"
},
{
"id": "ek3-02",
"exam": "ek3",
"num": "2.",
"title": "Negation and Quantifiers",
"pts": 5,
"topic": "mathtalk",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Give the negation of ∀x∈ℕ.∃y∈ℕ. x &lt; y ∧ P(y) such that negations only occur directly in front of P or as ≥. <span class=\"pts\">1.5 pt</span></li><li>Explain the difference between ∀x∈ℕ.∃y∈ℕ. x &lt; y and ∃y∈ℕ.∀x∈ℕ. x &lt; y. Which one is true? <span class=\"pts\">2 pt</span></li><li>Write “there is exactly one x with A(x)” using only ∀, ∃, ∧, ⇒, =. <span class=\"pts\">1.5 pt</span></li></ol>",
"ah": "<div></div><ol><li>Give the negation of ∀x∈ℕ.∃y∈ℕ. x &lt; y ∧ P(y) such that negations only occur directly in front of P or as ≥. <span class=\"pts\">1.5 pt</span><div class=\"sol\">∃x∈ℕ.∀y∈ℕ. x ≥ y ∨ ¬P(y)</div></li><li>Explain the difference between ∀x∈ℕ.∃y∈ℕ. x &lt; y and ∃y∈ℕ.∀x∈ℕ. x &lt; y. Which one is true? <span class=\"pts\">2 pt</span><div class=\"sol\">The first says that for every number there is a larger one (which may depend on x); it is true with y = x+1. The second says that a single number is larger than all numbers; it is false, since y &lt; y does not hold.</div></li><li>Write “there is exactly one x with A(x)” using only ∀, ∃, ∧, ⇒, =. <span class=\"pts\">1.5 pt</span><div class=\"sol\">∃x. A(x) ∧ ∀y. A(y) ⇒ y = x</div></li></ol>",
"text": "Give the negation of ∀x∈ℕ.∃y∈ℕ. x < y ∧ P(y) such that negations only occur directly in front of P or as ≥. 1.5 pt Explain the difference between ∀x∈ℕ.∃y∈ℕ. x < y and ∃y∈ℕ.∀x∈ℕ. x < y. Which one is true? 2 pt Write “there is exactly one x with A(x)” using only ∀, ∃, ∧, ⇒, =. 1.5 pt"
},
{
"id": "ek3-03",
"exam": "ek3",
"num": "3.",
"title": "Data Types for Trees",
"pts": 7,
"topic": "sml",
"q": [],
"a": [],
"qh": "<div>Consider the SML data type<pre>datatype 'a tree = leaf | node of 'a tree * 'a * 'a tree</pre></div><ol><li>Give the SML term for the tree with root 5, left child 3, and right child 8, where 3 and 8 have no further children. <span class=\"pts\">1.5 pt</span></li><li>Write a function <code>size</code> that computes the number of <code>node</code>s of a tree, and give its type. <span class=\"pts\">2.5 pt</span></li><li>Write a higher-order function <code>maptree</code> that applies a function to all labels of a tree, and give its type. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Consider the SML data type<pre>datatype 'a tree = leaf | node of 'a tree * 'a * 'a tree</pre></div><ol><li>Give the SML term for the tree with root 5, left child 3, and right child 8, where 3 and 8 have no further children. <span class=\"pts\">1.5 pt</span><div class=\"sol\"><code>node(node(leaf,3,leaf),5,node(leaf,8,leaf))</code></div></li><li>Write a function <code>size</code> that computes the number of <code>node</code>s of a tree, and give its type. <span class=\"pts\">2.5 pt</span><div class=\"sol\"><pre>fun size leaf = 0\n  | size (node(l,_,r)) = size l + 1 + size r</pre>Type: <code>'a tree -> int</code></div></li><li>Write a higher-order function <code>maptree</code> that applies a function to all labels of a tree, and give its type. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun maptree f leaf = leaf\n  | maptree f (node(l,x,r)) = node(maptree f l, f x, maptree f r)</pre>Type: <code>('a -> 'b) -> 'a tree -> 'b tree</code></div></li></ol>",
"text": "Consider the SML data type datatype 'a tree = leaf | node of 'a tree * 'a * 'a tree Give the SML term for the tree with root 5, left child 3, and right child 8, where 3 and 8 have no further children. 1.5 pt Write a function size that computes the number of node s of a tree, and give its type. 2.5 pt Write a higher-order function maptree that applies a function to all labels of a tree, and give its type. 3 pt"
},
{
"id": "ek3-04",
"exam": "ek3",
"num": "4.",
"title": "Graph Isomorphism",
"pts": 7,
"topic": "graphs",
"q": [],
"a": [],
"qh": "<div>Let G = ⟨{1,2,3,4},{(1,2),(2,3),(3,1),(3,4)}⟩ and H = ⟨{a,b,c,d},{(b,d),(d,c),(c,b),(d,a)}⟩.</div><ol><li>Give an isomorphism from G to H. <span class=\"pts\">3 pt</span></li><li>Prove or refute: Two directed graphs with the same number of nodes and the same number of edges are isomorphic. <span class=\"pts\">2 pt</span></li><li>Can a tree with 8 nodes be isomorphic to a graph with 8 nodes and 8 edges? Justify. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Let G = ⟨{1,2,3,4},{(1,2),(2,3),(3,1),(3,4)}⟩ and H = ⟨{a,b,c,d},{(b,d),(d,c),(c,b),(d,a)}⟩.</div><ol><li>Give an isomorphism from G to H. <span class=\"pts\">3 pt</span><div class=\"sol\">Node 3 has outdegree 2 in G and so has d in H, so 3 ↦ d. Then 4 ↦ a (outdegree 0), 1 ↦ c, 2 ↦ b.<br>Check: (1,2)↦(c,b), (2,3)↦(b,d), (3,1)↦(d,c), (3,4)↦(d,a).</div></li><li>Prove or refute: Two directed graphs with the same number of nodes and the same number of edges are isomorphic. <span class=\"pts\">2 pt</span><div class=\"sol\">False. ⟨{1,2,3},{(1,2),(2,3)}⟩ and ⟨{1,2,3},{(1,2),(1,3)}⟩: only the second has a node with outdegree 2.</div></li><li>Can a tree with 8 nodes be isomorphic to a graph with 8 nodes and 8 edges? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">No. Isomorphisms preserve the number of edges, and a tree with 8 nodes has exactly 7 edges, since every node except the root has indegree 1.</div></li></ol>",
"text": "Let G = ⟨{1,2,3,4},{(1,2),(2,3),(3,1),(3,4)}⟩ and H = ⟨{a,b,c,d},{(b,d),(d,c),(c,b),(d,a)}⟩. Give an isomorphism from G to H. 3 pt Prove or refute: Two directed graphs with the same number of nodes and the same number of edges are isomorphic. 2 pt Can a tree with 8 nodes be isomorphic to a graph with 8 nodes and 8 edges? Justify. 2 pt"
},
{
"id": "ek3-05",
"exam": "ek3",
"num": "5.",
"title": "Flip Structures",
"pts": 8,
"topic": "structures",
"q": [],
"a": [],
"qh": "<div>A structure ⟨S,f⟩, where S is a set and f: S → S is a total function, is called a <b>flip</b>, iff f(f(a)) = a for all a ∈ S. An element with f(a) = a is called fixed.</div><ol><li>Provide a function f such that ⟨{1,2,3},f⟩ is a flip with exactly one fixed element. <span class=\"pts\">2 pt</span></li><li>Prove: In every flip, f is bijective. <span class=\"pts\">3 pt</span></li><li>Prove or refute: If ⟨S,f⟩ and ⟨S,g⟩ are flips, then ⟨S,f∘g⟩ is a flip. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>A structure ⟨S,f⟩, where S is a set and f: S → S is a total function, is called a <b>flip</b>, iff f(f(a)) = a for all a ∈ S. An element with f(a) = a is called fixed.</div><ol><li>Provide a function f such that ⟨{1,2,3},f⟩ is a flip with exactly one fixed element. <span class=\"pts\">2 pt</span><div class=\"sol\">f(1) = 2, f(2) = 1, f(3) = 3</div></li><li>Prove: In every flip, f is bijective. <span class=\"pts\">3 pt</span><div class=\"sol\">Injective: if f(a) = f(b), then a = f(f(a)) = f(f(b)) = b. Surjective: every a is the image of f(a), since f(f(a)) = a.</div></li><li>Prove or refute: If ⟨S,f⟩ and ⟨S,g⟩ are flips, then ⟨S,f∘g⟩ is a flip. <span class=\"pts\">3 pt</span><div class=\"sol\">False. On S = {1,2,3} let f exchange 1 and 2, and g exchange 2 and 3 (the remaining element is fixed). For k = f∘g: k(1) = f(1) = 2, and k(2) = f(3) = 3. So k(k(1)) = 3 ≠ 1.</div></li></ol>",
"text": "A structure ⟨S,f⟩, where S is a set and f: S → S is a total function, is called a flip , iff f(f(a)) = a for all a ∈ S. An element with f(a) = a is called fixed. Provide a function f such that ⟨{1,2,3},f⟩ is a flip with exactly one fixed element. 2 pt Prove: In every flip, f is bijective. 3 pt Prove or refute: If ⟨S,f⟩ and ⟨S,g⟩ are flips, then ⟨S,f∘g⟩ is a flip. 3 pt"
},
{
"id": "ek3-06",
"exam": "ek3",
"num": "6.",
"title": "Complexity of Loops",
"pts": 7,
"topic": "complexity",
"q": [],
"a": [],
"qh": "<div>Give the worst-case time complexity Θ(f) of each program fragment as a function of n. Assume that ⟨body⟩ is executed in constant time and does not change i or j.</div><ol><li><pre>i := 0\nwhile i &lt; n\n  j := 0\n  while j &lt; 10\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend</pre> <span class=\"pts\">2 pt</span></li><li><pre>i := 0\nwhile i &lt; n\n  j := i\n  while j &lt; n\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend</pre> <span class=\"pts\">3 pt</span></li><li><pre>i := 1\nwhile i &lt; n\n  ⟨body⟩\n  i := 2*i\nend</pre> <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Give the worst-case time complexity Θ(f) of each program fragment as a function of n. Assume that ⟨body⟩ is executed in constant time and does not change i or j.</div><ol><li><pre>i := 0\nwhile i &lt; n\n  j := 0\n  while j &lt; 10\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend</pre> <span class=\"pts\">2 pt</span><div class=\"sol\">Θ(n): the body is executed 10·n times.</div></li><li><pre>i := 0\nwhile i &lt; n\n  j := i\n  while j &lt; n\n    ⟨body⟩\n    j := j+1\n  end\n  i := i+1\nend</pre> <span class=\"pts\">3 pt</span><div class=\"sol\">Θ(n²): the body is executed n+(n−1)+…+1 = n(n+1)/2 times.</div></li><li><pre>i := 1\nwhile i &lt; n\n  ⟨body⟩\n  i := 2*i\nend</pre> <span class=\"pts\">2 pt</span><div class=\"sol\">Θ(log n): i takes the values 1, 2, 4, …, so there are about log₂ n iterations.</div></li></ol>",
"text": "Give the worst-case time complexity Θ(f) of each program fragment as a function of n. Assume that ⟨body⟩ is executed in constant time and does not change i or j. i := 0 while i < n j := 0 while j < 10 ⟨body⟩ j := j+1 end i := i+1 end 2 pt i := 0 while i < n j := i while j < n ⟨body⟩ j := j+1 end i := i+1 end 3 pt i := 1 while i < n ⟨body⟩ i := 2*i end 2 pt"
},
{
"id": "ek3-07",
"exam": "ek3",
"num": "7.",
"title": "Ambiguity",
"pts": 6,
"topic": "grammars",
"q": [],
"a": [],
"qh": "<div>Consider the grammar with the production rules N ::= 0 | 1 | N − N.</div><ol><li>Show that the grammar is ambiguous. <span class=\"pts\">2.5 pt</span></li><li>Why is this a problem for evaluating expressions? <span class=\"pts\">1 pt</span></li><li>Give an unambiguous grammar for the same language in which − is left-associative. <span class=\"pts\">2.5 pt</span></li></ol>",
"ah": "<div>Consider the grammar with the production rules N ::= 0 | 1 | N − N.</div><ol><li>Show that the grammar is ambiguous. <span class=\"pts\">2.5 pt</span><div class=\"sol\">The string 1−1−1 has two parse trees: one for (1−1)−1, with the first two subtrees grouped, and one for 1−(1−1).</div></li><li>Why is this a problem for evaluating expressions? <span class=\"pts\">1 pt</span><div class=\"sol\">The parse trees have different values: (1−1)−1 = −1 and 1−(1−1) = 1.</div></li><li>Give an unambiguous grammar for the same language in which − is left-associative. <span class=\"pts\">2.5 pt</span><div class=\"sol\">N ::= D | N − D, D ::= 0 | 1</div></li></ol>",
"text": "Consider the grammar with the production rules N ::= 0 | 1 | N − N. Show that the grammar is ambiguous. 2.5 pt Why is this a problem for evaluating expressions? 1 pt Give an unambiguous grammar for the same language in which − is left-associative. 2.5 pt"
},
{
"id": "ek4-01",
"exam": "ek4",
"num": "1.",
"title": "Equivalence Relations and Quotients",
"pts": 8,
"topic": "sets",
"q": [],
"a": [],
"qh": "<div>Consider the relation ~ on ℤ given by x ~ y iff x − y is divisible by 4.</div><ol><li>Prove that ~ is an equivalence relation. <span class=\"pts\">4 pt</span></li><li>Give the equivalence class [3]<sub>~</sub> and the number of elements of the quotient ℤ/~. <span class=\"pts\">2 pt</span></li><li>Now let x ≈ y iff |x − y| ≤ 1. Is ≈ an equivalence relation? Justify. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Consider the relation ~ on ℤ given by x ~ y iff x − y is divisible by 4.</div><ol><li>Prove that ~ is an equivalence relation. <span class=\"pts\">4 pt</span><div class=\"sol\">Reflexive: x − x = 0 = 4·0.<br>Symmetric: if x − y = 4k, then y − x = 4·(−k).<br>Transitive: if x − y = 4k and y − z = 4m, then x − z = 4(k+m).</div></li><li>Give the equivalence class [3]<sub>~</sub> and the number of elements of the quotient ℤ/~. <span class=\"pts\">2 pt</span><div class=\"sol\">[3]<sub>~</sub> = {4k+3 | k ∈ ℤ} = {…,−5,−1,3,7,…}. The quotient has 4 elements: [0], [1], [2], [3].</div></li><li>Now let x ≈ y iff |x − y| ≤ 1. Is ≈ an equivalence relation? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">No. It is reflexive and symmetric, but not transitive: 1 ≈ 2 and 2 ≈ 3, but not 1 ≈ 3.</div></li></ol>",
"text": "Consider the relation ~ on ℤ given by x ~ y iff x − y is divisible by 4. Prove that ~ is an equivalence relation. 4 pt Give the equivalence class [3] ~ and the number of elements of the quotient ℤ/~. 2 pt Now let x ≈ y iff |x − y| ≤ 1. Is ≈ an equivalence relation? Justify. 2 pt"
},
{
"id": "ek4-02",
"exam": "ek4",
"num": "2.",
"title": "Checking a Proof",
"pts": 5,
"topic": "mathtalk",
"q": [],
"a": [],
"qh": "<div>Somebody claims: “For all n ∈ ℕ, n = n + 5. Proof: By induction. Assume n = n + 5 (induction hypothesis). Then n + 1 = (n + 5) + 1 = (n + 1) + 5, so the claim holds for n + 1.”</div><ol><li>What is wrong with this proof? <span class=\"pts\">1.5 pt</span></li><li>Refute the claim. <span class=\"pts\">0.5 pt</span></li><li>Prove by induction: 0 + 1 + … + n = n(n+1)/2 for all n ∈ ℕ. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Somebody claims: “For all n ∈ ℕ, n = n + 5. Proof: By induction. Assume n = n + 5 (induction hypothesis). Then n + 1 = (n + 5) + 1 = (n + 1) + 5, so the claim holds for n + 1.”</div><ol><li>What is wrong with this proof? <span class=\"pts\">1.5 pt</span><div class=\"sol\">The base case is missing, and it is false: 0 ≠ 0 + 5. The step case itself is correct, but shows only that the claim is passed on from n to n+1.</div></li><li>Refute the claim. <span class=\"pts\">0.5 pt</span><div class=\"sol\">Counterexample: n = 0.</div></li><li>Prove by induction: 0 + 1 + … + n = n(n+1)/2 for all n ∈ ℕ. <span class=\"pts\">3 pt</span><div class=\"sol\">Base case n = 0: both sides are 0.<br>Step case: assume 0+…+n = n(n+1)/2. Then 0+…+n+(n+1) = n(n+1)/2 + (n+1) = (n+1)(n+2)/2, which is the claim for n+1.</div></li></ol>",
"text": "Somebody claims: “For all n ∈ ℕ, n = n + 5. Proof: By induction. Assume n = n + 5 (induction hypothesis). Then n + 1 = (n + 5) + 1 = (n + 1) + 5, so the claim holds for n + 1.” What is wrong with this proof? 1.5 pt Refute the claim. 0.5 pt Prove by induction: 0 + 1 + … + n = n(n+1)/2 for all n ∈ ℕ. 3 pt"
},
{
"id": "ek4-03",
"exam": "ek4",
"num": "3.",
"title": "Currying and Types",
"pts": 8,
"topic": "sml",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Give the types of<pre>fun f (x,y) = x + y\nfun g x y = x + y\nfun h k x = k (k x)</pre> <span class=\"pts\">3 pt</span></li><li>Which of f and g is Cartesian and which is cascaded (curried)? What is the value of <code>map (g 1) [1,2,3]</code>? <span class=\"pts\">2 pt</span></li><li>Write a function <code>curry</code> that turns a Cartesian function with two arguments into the corresponding cascaded one, and give its type. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div></div><ol><li>Give the types of<pre>fun f (x,y) = x + y\nfun g x y = x + y\nfun h k x = k (k x)</pre> <span class=\"pts\">3 pt</span><div class=\"sol\">f : <code>int * int -> int</code><br>g : <code>int -> int -> int</code><br>h : <code>('a -> 'a) -> 'a -> 'a</code></div></li><li>Which of f and g is Cartesian and which is cascaded (curried)? What is the value of <code>map (g 1) [1,2,3]</code>? <span class=\"pts\">2 pt</span><div class=\"sol\">f is Cartesian, g is cascaded. The value is [2,3,4].</div></li><li>Write a function <code>curry</code> that turns a Cartesian function with two arguments into the corresponding cascaded one, and give its type. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun curry f x y = f (x,y)</pre>Type: <code>('a * 'b -> 'c) -> 'a -> 'b -> 'c</code></div></li></ol>",
"text": "Give the types of fun f (x,y) = x + y fun g x y = x + y fun h k x = k (k x) 3 pt Which of f and g is Cartesian and which is cascaded (curried)? What is the value of map (g 1) [1,2,3] ? 2 pt Write a function curry that turns a Cartesian function with two arguments into the corresponding cascaded one, and give its type. 3 pt"
},
{
"id": "ek4-04",
"exam": "ek4",
"num": "4.",
"title": "Trees and SML",
"pts": 8,
"topic": "graphs",
"q": [],
"a": [],
"qh": "<div>We represent trees by the SML data type<pre>datatype tree = node of int * tree list</pre></div><ol><li>Give the mathematical representation ⟨V,E⟩ of the tree <code>node(1,[node(2,[]),node(3,[node(4,[]),node(5,[])])])</code>, using the labels as nodes. <span class=\"pts\">2 pt</span></li><li>Which nodes are leaves, and what is the depth of the tree? <span class=\"pts\">1.5 pt</span></li><li>Write an SML function that returns the number of leaves of such a tree. <span class=\"pts\">3 pt</span></li><li>When can the labels be used as nodes, as in the first problem? <span class=\"pts\">1.5 pt</span></li></ol>",
"ah": "<div>We represent trees by the SML data type<pre>datatype tree = node of int * tree list</pre></div><ol><li>Give the mathematical representation ⟨V,E⟩ of the tree <code>node(1,[node(2,[]),node(3,[node(4,[]),node(5,[])])])</code>, using the labels as nodes. <span class=\"pts\">2 pt</span><div class=\"sol\">V = {1,2,3,4,5}, E = {(1,2),(1,3),(3,4),(3,5)}</div></li><li>Which nodes are leaves, and what is the depth of the tree? <span class=\"pts\">1.5 pt</span><div class=\"sol\">Leaves: 2, 4, 5. Depth 2.</div></li><li>Write an SML function that returns the number of leaves of such a tree. <span class=\"pts\">3 pt</span><div class=\"sol\"><pre>fun leaves (node(_,nil)) = 1\n  | leaves (node(_,ts)) = foldl op+ 0 (map leaves ts)</pre></div></li><li>When can the labels be used as nodes, as in the first problem? <span class=\"pts\">1.5 pt</span><div class=\"sol\">Only if all labels in the tree are pairwise distinct.</div></li></ol>",
"text": "We represent trees by the SML data type datatype tree = node of int * tree list Give the mathematical representation ⟨V,E⟩ of the tree node(1,[node(2,[]),node(3,[node(4,[]),node(5,[])])]) , using the labels as nodes. 2 pt Which nodes are leaves, and what is the depth of the tree? 1.5 pt Write an SML function that returns the number of leaves of such a tree. 3 pt When can the labels be used as nodes, as in the first problem? 1.5 pt"
},
{
"id": "ek4-05",
"exam": "ek4",
"num": "5.",
"title": "Leveled Relations",
"pts": 8,
"topic": "structures",
"q": [],
"a": [],
"qh": "<div>A structure ⟨S,R,ρ⟩, where S is a set, R ⊆ S×S is a relation, and ρ: S → ℕ is a total function, is called <b>leveled</b>, iff (a,b) ∈ R implies ρ(a) &lt; ρ(b) for all a,b ∈ S.</div><ol><li>Provide a function ρ such that ⟨{1,2,3},{(1,2),(3,2)},ρ⟩ is leveled. <span class=\"pts\">2 pt</span></li><li>Show that for R = {(1,2),(2,1)} there is no ρ such that ⟨{1,2},R,ρ⟩ is leveled. <span class=\"pts\">2 pt</span></li><li>Prove or refute: If ⟨S,R,ρ⟩ is leveled, then R is transitive. <span class=\"pts\">2 pt</span></li><li>Prove or refute: If ⟨S,R,ρ⟩ is leveled, then ⟨S,R∘R,ρ⟩ is leveled, where R∘R is the composition of R with itself. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>A structure ⟨S,R,ρ⟩, where S is a set, R ⊆ S×S is a relation, and ρ: S → ℕ is a total function, is called <b>leveled</b>, iff (a,b) ∈ R implies ρ(a) &lt; ρ(b) for all a,b ∈ S.</div><ol><li>Provide a function ρ such that ⟨{1,2,3},{(1,2),(3,2)},ρ⟩ is leveled. <span class=\"pts\">2 pt</span><div class=\"sol\">ρ(1) = ρ(3) = 0, ρ(2) = 1</div></li><li>Show that for R = {(1,2),(2,1)} there is no ρ such that ⟨{1,2},R,ρ⟩ is leveled. <span class=\"pts\">2 pt</span><div class=\"sol\">We would need ρ(1) &lt; ρ(2) and ρ(2) &lt; ρ(1), which is impossible.</div></li><li>Prove or refute: If ⟨S,R,ρ⟩ is leveled, then R is transitive. <span class=\"pts\">2 pt</span><div class=\"sol\">False. S = {1,2,3}, R = {(1,2),(2,3)}, ρ(x) = x is leveled, but (1,3) ∉ R.</div></li><li>Prove or refute: If ⟨S,R,ρ⟩ is leveled, then ⟨S,R∘R,ρ⟩ is leveled, where R∘R is the composition of R with itself. <span class=\"pts\">2 pt</span><div class=\"sol\">True. If (a,c) ∈ R∘R, there is a b with (a,b),(b,c) ∈ R. So ρ(a) &lt; ρ(b) &lt; ρ(c).</div></li></ol>",
"text": "A structure ⟨S,R,ρ⟩, where S is a set, R ⊆ S×S is a relation, and ρ: S → ℕ is a total function, is called leveled , iff (a,b) ∈ R implies ρ(a) < ρ(b) for all a,b ∈ S. Provide a function ρ such that ⟨{1,2,3},{(1,2),(3,2)},ρ⟩ is leveled. 2 pt Show that for R = {(1,2),(2,1)} there is no ρ such that ⟨{1,2},R,ρ⟩ is leveled. 2 pt Prove or refute: If ⟨S,R,ρ⟩ is leveled, then R is transitive. 2 pt Prove or refute: If ⟨S,R,ρ⟩ is leveled, then ⟨S,R∘R,ρ⟩ is leveled, where R∘R is the composition of R with itself. 2 pt"
},
{
"id": "ek4-06",
"exam": "ek4",
"num": "6.",
"title": "Recursion on Numbers",
"pts": 8,
"topic": "complexity",
"q": [],
"a": [],
"qh": "<div>Consider the SML function<pre>fun bits 0 = 0\n  | bits n = 1 + bits (n div 2)</pre></div><ol><li>How many times is the second line executed to compute <code>bits 16</code>? What is the result? <span class=\"pts\">1.5 pt</span></li><li>What is the time complexity Θ(f) in terms of the number n? And in terms of the length m of the binary representation of n? <span class=\"pts\">2.5 pt</span></li><li>For each pair, decide whether f ∈ 𝒪(g), f ∈ Ω(g), or both (f ∈ Θ(g)):<br>(1) f = n²+100n, g = n²; (2) f = 2ⁿ, g = 3ⁿ; (3) f = n·log n, g = n; (4) f = 2ⁿ⁺³, g = 2ⁿ <span class=\"pts\">4 pt</span></li></ol>",
"ah": "<div>Consider the SML function<pre>fun bits 0 = 0\n  | bits n = 1 + bits (n div 2)</pre></div><ol><li>How many times is the second line executed to compute <code>bits 16</code>? What is the result? <span class=\"pts\">1.5 pt</span><div class=\"sol\">5 times, for the arguments 16, 8, 4, 2, 1. The result is 5.</div></li><li>What is the time complexity Θ(f) in terms of the number n? And in terms of the length m of the binary representation of n? <span class=\"pts\">2.5 pt</span><div class=\"sol\">Θ(log n), because the argument is halved in each step. Since m is about log₂ n, this is Θ(m).</div></li><li>For each pair, decide whether f ∈ 𝒪(g), f ∈ Ω(g), or both (f ∈ Θ(g)):<br>(1) f = n²+100n, g = n²; (2) f = 2ⁿ, g = 3ⁿ; (3) f = n·log n, g = n; (4) f = 2ⁿ⁺³, g = 2ⁿ <span class=\"pts\">4 pt</span><div class=\"sol\">(1) both, (2) only f ∈ 𝒪(g), since (2/3)ⁿ → 0, (3) only f ∈ Ω(g), since log n is unbounded, (4) both, since 2ⁿ⁺³ = 8·2ⁿ.</div></li></ol>",
"text": "Consider the SML function fun bits 0 = 0 | bits n = 1 + bits (n div 2) How many times is the second line executed to compute bits 16 ? What is the result? 1.5 pt What is the time complexity Θ(f) in terms of the number n? And in terms of the length m of the binary representation of n? 2.5 pt For each pair, decide whether f ∈ 𝒪(g), f ∈ Ω(g), or both (f ∈ Θ(g)): (1) f = n²+100n, g = n²; (2) f = 2ⁿ, g = 3ⁿ; (3) f = n·log n, g = n; (4) f = 2ⁿ⁺³, g = 2ⁿ 4 pt"
},
{
"id": "ek4-07",
"exam": "ek4",
"num": "7.",
"title": "Abstract and Concrete Grammars",
"pts": 7,
"topic": "grammars",
"q": [],
"a": [],
"qh": "<div>Consider the language of propositional formulas built from the variables p, q with ¬ and ∧.</div><ol><li>Give a concrete string grammar for fully bracketed formulas. <span class=\"pts\">2 pt</span></li><li>Give an SML data type that corresponds to the abstract grammar. <span class=\"pts\">2 pt</span></li><li>Give the abstract representation of the string ¬(p ∧ ¬q). <span class=\"pts\">1 pt</span></li><li>Explain in 2–3 sentences why programs usually work on the abstract representation. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Consider the language of propositional formulas built from the variables p, q with ¬ and ∧.</div><ol><li>Give a concrete string grammar for fully bracketed formulas. <span class=\"pts\">2 pt</span><div class=\"sol\">F ::= p | q | ¬F | (F ∧ F)</div></li><li>Give an SML data type that corresponds to the abstract grammar. <span class=\"pts\">2 pt</span><div class=\"sol\"><pre>datatype form = p | q | neg of form | conj of form * form</pre></div></li><li>Give the abstract representation of the string ¬(p ∧ ¬q). <span class=\"pts\">1 pt</span><div class=\"sol\"><code>neg(conj(p,neg q))</code></div></li><li>Explain in 2–3 sentences why programs usually work on the abstract representation. <span class=\"pts\">2 pt</span><div class=\"sol\">An abstract grammar describes trees, so the structure is directly accessible by pattern matching. Brackets, precedences, and spaces only matter in the concrete string syntax. A parser translates strings to trees once, and afterwards these details can be ignored.</div></li></ol>",
"text": "Consider the language of propositional formulas built from the variables p, q with ¬ and ∧. Give a concrete string grammar for fully bracketed formulas. 2 pt Give an SML data type that corresponds to the abstract grammar. 2 pt Give the abstract representation of the string ¬(p ∧ ¬q). 1 pt Explain in 2–3 sentences why programs usually work on the abstract representation. 2 pt"
},
{
"id": "ek5-01",
"exam": "ek5",
"num": "1.",
"title": "Ordering Relations",
"pts": 8,
"topic": "sets",
"q": [],
"a": [],
"qh": "<div>Let M = {1,2,3,6} and let D be the relation on M with (x,y) ∈ D iff x divides y.</div><ol><li>Give D as a set of pairs. <span class=\"pts\">2 pt</span></li><li>Is D a partial order? Is it linear? Justify. <span class=\"pts\">3 pt</span></li><li>Prove or refute: The converse relation of a partial order R is a partial order. <span class=\"pts\">3 pt</span></li></ol>",
"ah": "<div>Let M = {1,2,3,6} and let D be the relation on M with (x,y) ∈ D iff x divides y.</div><ol><li>Give D as a set of pairs. <span class=\"pts\">2 pt</span><div class=\"sol\">{(1,1),(1,2),(1,3),(1,6),(2,2),(2,6),(3,3),(3,6),(6,6)}</div></li><li>Is D a partial order? Is it linear? Justify. <span class=\"pts\">3 pt</span><div class=\"sol\">It is a partial order: reflexive (x divides x), antisymmetric (if x divides y and y divides x for positive numbers, then x = y), and transitive (divisibility composes). It is not linear: neither (2,3) nor (3,2) is in D.</div></li><li>Prove or refute: The converse relation of a partial order R is a partial order. <span class=\"pts\">3 pt</span><div class=\"sol\">True. Reflexive: (x,x) ∈ R gives (x,x) ∈ R⁻¹. Antisymmetric: (x,y),(y,x) ∈ R⁻¹ means (y,x),(x,y) ∈ R, so x = y. Transitive: (x,y),(y,z) ∈ R⁻¹ means (z,y),(y,x) ∈ R, so (z,x) ∈ R and (x,z) ∈ R⁻¹.</div></li></ol>",
"text": "Let M = {1,2,3,6} and let D be the relation on M with (x,y) ∈ D iff x divides y. Give D as a set of pairs. 2 pt Is D a partial order? Is it linear? Justify. 3 pt Prove or refute: The converse relation of a partial order R is a partial order. 3 pt"
},
{
"id": "ek5-02",
"exam": "ek5",
"num": "2.",
"title": "Proof Methods",
"pts": 5,
"topic": "mathtalk",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Prove by contradiction: There is no largest even natural number. <span class=\"pts\">2 pt</span></li><li>Prove: If n² is odd, then n is odd. Name the proof method you use. <span class=\"pts\">2 pt</span></li><li>What does the abbreviation “iff” mean, and what do you have to prove for a statement “A iff B”? <span class=\"pts\">1 pt</span></li></ol>",
"ah": "<div></div><ol><li>Prove by contradiction: There is no largest even natural number. <span class=\"pts\">2 pt</span><div class=\"sol\">Assume m is the largest even natural number, m = 2k. Then m + 2 = 2(k+1) is an even natural number and larger than m, which contradicts the assumption.</div></li><li>Prove: If n² is odd, then n is odd. Name the proof method you use. <span class=\"pts\">2 pt</span><div class=\"sol\">Proof by contraposition: assume n is even, n = 2k. Then n² = 4k² = 2·(2k²) is even. So if n² is odd, n cannot be even.</div></li><li>What does the abbreviation “iff” mean, and what do you have to prove for a statement “A iff B”? <span class=\"pts\">1 pt</span><div class=\"sol\">“If and only if”. One has to prove both A ⇒ B and B ⇒ A.</div></li></ol>",
"text": "Prove by contradiction: There is no largest even natural number. 2 pt Prove: If n² is odd, then n is odd. Name the proof method you use. 2 pt What does the abbreviation “iff” mean, and what do you have to prove for a statement “A iff B”? 1 pt"
},
{
"id": "ek5-03",
"exam": "ek5",
"num": "3.",
"title": "Lists and Exceptions",
"pts": 9,
"topic": "sml",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Write a function <code>zip</code> that turns two lists of equal length into a list of pairs. It should raise the exception <code>Length</code> if the lengths differ. <span class=\"pts\">4 pt</span></li><li>Give the type of <code>zip</code>. <span class=\"pts\">1 pt</span></li><li>Write an expression that returns <code>zip(a,b)</code>, or the empty list if the lengths differ. <span class=\"pts\">1.5 pt</span></li><li>Rewrite the following function in tail-recursive form: <code>fun len nil = 0 | len (_::t) = 1 + len t</code>. Why can this be useful? <span class=\"pts\">2.5 pt</span></li></ol>",
"ah": "<div></div><ol><li>Write a function <code>zip</code> that turns two lists of equal length into a list of pairs. It should raise the exception <code>Length</code> if the lengths differ. <span class=\"pts\">4 pt</span><div class=\"sol\"><pre>exception Length\nfun zip (nil,nil) = nil\n  | zip (x::xs,y::ys) = (x,y) :: zip (xs,ys)\n  | zip _ = raise Length</pre></div></li><li>Give the type of <code>zip</code>. <span class=\"pts\">1 pt</span><div class=\"sol\"><code>'a list * 'b list -> ('a * 'b) list</code></div></li><li>Write an expression that returns <code>zip(a,b)</code>, or the empty list if the lengths differ. <span class=\"pts\">1.5 pt</span><div class=\"sol\"><code>zip(a,b) handle Length => nil</code></div></li><li>Rewrite the following function in tail-recursive form: <code>fun len nil = 0 | len (_::t) = 1 + len t</code>. Why can this be useful? <span class=\"pts\">2.5 pt</span><div class=\"sol\"><pre>fun len l =\n  let fun go nil n = n\n        | go (_::t) n = go t (n+1)\n  in go l 0 end</pre>The recursive call is the last action, so no stack space is needed per list element.</div></li></ol>",
"text": "Write a function zip that turns two lists of equal length into a list of pairs. It should raise the exception Length if the lengths differ. 4 pt Give the type of zip . 1 pt Write an expression that returns zip(a,b) , or the empty list if the lengths differ. 1.5 pt Rewrite the following function in tail-recursive form: fun len nil = 0 | len (_::t) = 1 + len t . Why can this be useful? 2.5 pt"
},
{
"id": "ek5-04",
"exam": "ek5",
"num": "4.",
"title": "Proofs about Graphs",
"pts": 8,
"topic": "graphs",
"q": [],
"a": [],
"qh": "<div></div><ol><li>Prove or refute: In every directed graph with finite V, the sum of all indegrees equals the sum of all outdegrees. <span class=\"pts\">3 pt</span></li><li>Prove or refute: Every directed graph with finite non-empty V in which every node has outdegree at least 1 has a cyclic path. <span class=\"pts\">3 pt</span></li><li>Prove or refute: If a directed graph has exactly one initial node and is acyclic, then it is a tree. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div></div><ol><li>Prove or refute: In every directed graph with finite V, the sum of all indegrees equals the sum of all outdegrees. <span class=\"pts\">3 pt</span><div class=\"sol\">True. Every edge (u,v) contributes exactly 1 to the outdegree of u and exactly 1 to the indegree of v. So both sums equal the number of edges.</div></li><li>Prove or refute: Every directed graph with finite non-empty V in which every node has outdegree at least 1 has a cyclic path. <span class=\"pts\">3 pt</span><div class=\"sol\">True. Start at any node and always follow an outgoing edge. After #(V) steps we have visited #(V)+1 nodes, so some node occurs twice, and the part between the two occurrences is a cyclic path.</div></li><li>Prove or refute: If a directed graph has exactly one initial node and is acyclic, then it is a tree. <span class=\"pts\">2 pt</span><div class=\"sol\">False. V = {1,2,3,4}, E = {(1,2),(1,3),(2,4),(3,4)}: node 1 is the only initial node and there are no cycles, but node 4 has indegree 2.</div></li></ol>",
"text": "Prove or refute: In every directed graph with finite V, the sum of all indegrees equals the sum of all outdegrees. 3 pt Prove or refute: Every directed graph with finite non-empty V in which every node has outdegree at least 1 has a cyclic path. 3 pt Prove or refute: If a directed graph has exactly one initial node and is acyclic, then it is a tree. 2 pt"
},
{
"id": "ek5-05",
"exam": "ek5",
"num": "5.",
"title": "Monoids and Modularity",
"pts": 8,
"topic": "structures",
"q": [],
"a": [],
"qh": "<div>Recall: a semigroup is a structure ⟨S,∘⟩ with an associative operation ∘. A monoid is a structure ⟨S,∘,e⟩ such that ⟨S,∘⟩ is a semigroup and e∘a = a∘e = a for all a ∈ S.</div><ol><li>Which of the following are monoids? Justify briefly: ⟨ℕ,+,0⟩, ⟨A*,conc,ε⟩, ⟨ℤ,−,0⟩. <span class=\"pts\">3 pt</span></li><li>Prove: The unit of a monoid is unique, i.e., if e and e′ both satisfy the unit axiom, then e = e′. <span class=\"pts\">2 pt</span></li><li>Explain the advantage of defining groups as an extension of monoids. <span class=\"pts\">1 pt</span></li><li>Prove or refute: If ⟨S,∘,e⟩ is a monoid and T ⊆ S is closed under ∘, then there is an e′ ∈ T such that ⟨T,∘,e′⟩ is a monoid. <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Recall: a semigroup is a structure ⟨S,∘⟩ with an associative operation ∘. A monoid is a structure ⟨S,∘,e⟩ such that ⟨S,∘⟩ is a semigroup and e∘a = a∘e = a for all a ∈ S.</div><ol><li>Which of the following are monoids? Justify briefly: ⟨ℕ,+,0⟩, ⟨A*,conc,ε⟩, ⟨ℤ,−,0⟩. <span class=\"pts\">3 pt</span><div class=\"sol\">The first two are monoids. ⟨ℤ,−,0⟩ is not: subtraction is not associative, e.g., (1−1)−1 ≠ 1−(1−1), and 0−a ≠ a for a ≠ 0.</div></li><li>Prove: The unit of a monoid is unique, i.e., if e and e′ both satisfy the unit axiom, then e = e′. <span class=\"pts\">2 pt</span><div class=\"sol\">e = e∘e′ since e′ is a unit, and e∘e′ = e′ since e is a unit. So e = e′.</div></li><li>Explain the advantage of defining groups as an extension of monoids. <span class=\"pts\">1 pt</span><div class=\"sol\">Definitions and theorems are inherited: everything proved for monoids holds for all groups without a new proof, and only the new axioms have to be stated.</div></li><li>Prove or refute: If ⟨S,∘,e⟩ is a monoid and T ⊆ S is closed under ∘, then there is an e′ ∈ T such that ⟨T,∘,e′⟩ is a monoid. <span class=\"pts\">2 pt</span><div class=\"sol\">False. ⟨ℕ,+,0⟩ is a monoid and T = {1,2,3,…} is closed under +, but no e′ ∈ T satisfies e′ + 1 = 1.</div></li></ol>",
"text": "Recall: a semigroup is a structure ⟨S,∘⟩ with an associative operation ∘. A monoid is a structure ⟨S,∘,e⟩ such that ⟨S,∘⟩ is a semigroup and e∘a = a∘e = a for all a ∈ S. Which of the following are monoids? Justify briefly: ⟨ℕ,+,0⟩, ⟨A*,conc,ε⟩, ⟨ℤ,−,0⟩. 3 pt Prove: The unit of a monoid is unique, i.e., if e and e′ both satisfy the unit axiom, then e = e′. 2 pt Explain the advantage of defining groups as an extension of monoids. 1 pt Prove or refute: If ⟨S,∘,e⟩ is a monoid and T ⊆ S is closed under ∘, then there is an e′ ∈ T such that ⟨T,∘,e′⟩ is a monoid. 2 pt"
},
{
"id": "ek5-06",
"exam": "ek5",
"num": "6.",
"title": "Time Complexity of an SML Function",
"pts": 8,
"topic": "complexity",
"q": [],
"a": [],
"qh": "<div>Consider the SML function<pre>fun tri nil = 1\n  | tri (_::t) = tri t + tri t + tri t</pre></div><ol><li>How many times is the second line executed to compute <code>tri [7,7,7]</code>? What is the result? <span class=\"pts\">2 pt</span></li><li>What is the time complexity Θ(f) in terms of the length of the list? Justify. <span class=\"pts\">2 pt</span></li><li>Change the function such that it returns the same result in linear time. <span class=\"pts\">2 pt</span></li><li>Prove or refute: 3ⁿ ∈ 𝒪(2ⁿ). <span class=\"pts\">2 pt</span></li></ol>",
"ah": "<div>Consider the SML function<pre>fun tri nil = 1\n  | tri (_::t) = tri t + tri t + tri t</pre></div><ol><li>How many times is the second line executed to compute <code>tri [7,7,7]</code>? What is the result? <span class=\"pts\">2 pt</span><div class=\"sol\">1+3+9 = 13 times. The result is 27.</div></li><li>What is the time complexity Θ(f) in terms of the length of the list? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">Θ(3ⁿ): every call makes 3 recursive calls on a list that is one element shorter, so the number of calls triples with every additional element.</div></li><li>Change the function such that it returns the same result in linear time. <span class=\"pts\">2 pt</span><div class=\"sol\"><pre>fun tri nil = 1\n  | tri (_::t) = let val x = tri t in x + x + x end</pre>Or <code>3 * tri t</code>. There is now only one recursive call.</div></li><li>Prove or refute: 3ⁿ ∈ 𝒪(2ⁿ). <span class=\"pts\">2 pt</span><div class=\"sol\">False. 3ⁿ/2ⁿ = (3/2)ⁿ grows beyond every constant c, so there are no c, n₀ with 3ⁿ ≤ c·2ⁿ for all n ≥ n₀.</div></li></ol>",
"text": "Consider the SML function fun tri nil = 1 | tri (_::t) = tri t + tri t + tri t How many times is the second line executed to compute tri [7,7,7] ? What is the result? 2 pt What is the time complexity Θ(f) in terms of the length of the list? Justify. 2 pt Change the function such that it returns the same result in linear time. 2 pt Prove or refute: 3ⁿ ∈ 𝒪(2ⁿ). 2 pt"
},
{
"id": "ek5-07",
"exam": "ek5",
"num": "7.",
"title": "Parse Trees and Parsing",
"pts": 8,
"topic": "grammars",
"q": [],
"a": [],
"qh": "<div>Consider the grammar with start symbol E and the production rules E ::= V | V · E | V · V and V ::= x | y.</div><ol><li>Draw a parse tree for the string x·y·x whose lowest E-node uses the rule E ::= V · V. <span class=\"pts\">2.5 pt</span></li><li>Which production rule can be removed without changing the language? Justify. <span class=\"pts\">2 pt</span></li><li>Explain the difference between top-down and bottom-up parsing in about 2 sentences. <span class=\"pts\">2 pt</span></li><li>Is the language of this grammar regular? Justify. <span class=\"pts\">1.5 pt</span></li></ol>",
"ah": "<div>Consider the grammar with start symbol E and the production rules E ::= V | V · E | V · V and V ::= x | y.</div><ol><li>Draw a parse tree for the string x·y·x whose lowest E-node uses the rule E ::= V · V. <span class=\"pts\">2.5 pt</span><div class=\"sol\"><svg class=\"fig\" viewBox=\"0 0 256 256\" style=\"max-width:256px\" role=\"img\" aria-label=\"Şekil\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"><path d=\"M90.4 33.5L35.6 78.5\"/><path d=\"M96.4 37.9L81.6 74.1\"/><path d=\"M113.6 33.5L168.4 78.5\"/><path d=\"M24.0 103.0L24.0 137.0\"/><path d=\"M170.5 99.6L137.5 140.4\"/><path d=\"M180.0 103.0L180.0 137.0\"/><path d=\"M189.5 99.6L222.5 140.4\"/><path d=\"M128.0 167.0L128.0 201.0\"/><path d=\"M232.0 167.0L232.0 201.0\"/><circle cx=\"24.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"24.0\" cy=\"88.0\" r=\"15\"/><circle cx=\"76.0\" cy=\"88.0\" r=\"15\"/><circle cx=\"128.0\" cy=\"216.0\" r=\"15\"/><circle cx=\"128.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"180.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"232.0\" cy=\"216.0\" r=\"15\"/><circle cx=\"232.0\" cy=\"152.0\" r=\"15\"/><circle cx=\"180.0\" cy=\"88.0\" r=\"15\"/><circle cx=\"102.0\" cy=\"24.0\" r=\"15\"/></g><g fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\"><text x=\"24.0\" y=\"157.0\">x</text><text x=\"24.0\" y=\"93.0\">V</text><text x=\"76.0\" y=\"93.0\">·</text><text x=\"128.0\" y=\"221.0\">y</text><text x=\"128.0\" y=\"157.0\">V</text><text x=\"180.0\" y=\"157.0\">·</text><text x=\"232.0\" y=\"221.0\">x</text><text x=\"232.0\" y=\"157.0\">V</text><text x=\"180.0\" y=\"93.0\">E</text><text x=\"102.0\" y=\"29.0\">E</text></g></svg></div></li><li>Which production rule can be removed without changing the language? Justify. <span class=\"pts\">2 pt</span><div class=\"sol\">E ::= V · V. Everything it produces can be derived by E → V · E → V · V using the rule E ::= V.</div></li><li>Explain the difference between top-down and bottom-up parsing in about 2 sentences. <span class=\"pts\">2 pt</span><div class=\"sol\">Top-down parsing starts with the start symbol and applies production rules until the input string is reached. Bottom-up parsing starts with the string and replaces bodies of rules by their heads until only the start symbol is left.</div></li><li>Is the language of this grammar regular? Justify. <span class=\"pts\">1.5 pt</span><div class=\"sol\">Yes. It consists of non-empty sequences of x and y separated by ·, for which there is also a regular grammar: E → A x | A y, A → ε | E · (each body is empty or a nonterminal followed by a terminal).</div></li></ol>",
"text": "Consider the grammar with start symbol E and the production rules E ::= V | V · E | V · V and V ::= x | y. Draw a parse tree for the string x·y·x whose lowest E-node uses the rule E ::= V · V. 2.5 pt Which production rule can be removed without changing the language? Justify. 2 pt Explain the difference between top-down and bottom-up parsing in about 2 sentences. 2 pt Is the language of this grammar regular? Justify. 1.5 pt"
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
],
"analysis": {
"extra": "<p>Bu soruları hocanın sınav sorularına benzeterek ben hazırladım; <b>resmi sınav sorusu değiller</b>. Sınav gibi İngilizceler. Çözüm, soruyu açıp “Cevabı göster”e basınca görünür.</p>",
"intro": "<p><b>Dikkat:</b> SMAI için kaynakta tek bir çıkmış sınav var (SS 2025). Bu yüzden aşağıdaki tablo o sınavın dağılımıdır; her sınavda aynı olacağını göstermez. Karşılaştırabilmen için konuların ödevlerde kaç kez geçtiğini de ekledim.</p><p>Doğal sayılar ve tümevarım bu sınavda ayrı soru olmamış, ama ödevlerde var. Matematiksel yapılar ise ödevlerde ayrı soru olarak yokken sınavda 8 puanla çıkmış.</p>",
"topics": {
"sets": "Sınavın en yüksek puanlı konusu. İki soru: küme işlemlerini tanımlayıp verilen kümelere uygulama; bağıntı özelliklerini ispatlama ya da karşı örnekle çürütme.",
"mathtalk": "Küçük bir çoktan seçmeli: örnek, karşı örnek ve ispat ne gösterir? İspat yazma becerisi ayrıca diğer soruların içinde ölçülüyor.",
"sml": "Üç kısa soru: listeler üzerinde özyineli fonksiyon ya da predicate yazma, map ve fold kullanma.",
"graphs": "Tek soruda parse ağacı çizme ve onu düğüm, kenar ve etiketleme fonksiyonu olarak kümelerle yazma.",
"structures": "Uydurma isimli bir yapı tanımlanıyor (sınavda “foobar”): örnek verme, sonra genel bir iddiayı ispatlama ya da çürütme. Ezber değil, tanımı uygulama sorusu.",
"complexity": "Bir SML fonksiyonunun çağrı sayısı ve Θ sınıfı; ardından Landau kümelerini sıralama.",
"grammars": "Üretilebilen diziler, gramerler hakkında doğru/yanlış ve soyut ile somut gramer arasındaki fark."
}
}
};
