"""Sınav analizi sayfasının yazılı kısmı. Sayılar sayfada veriden hesaplanır."""
EXTRA = "<p>Bu soruları hocanın sınav sorularına benzeterek ben hazırladım; <b>resmi sınav sorusu değiller</b>. Sınav gibi İngilizceler. Çözüm, soruyu açıp “Cevabı göster”e basınca görünür.</p>"
ANALYSIS = {
"ai": dict(extra=EXTRA, intro="<p>Sınavın iskeleti 12 sınavda da neredeyse aynı: Prolog → arama → oyunlar → CSP → önermeler mantığı → birinci derece mantık → ALC → planlama. WS 2021/22'den beri bu sekiz konu her sınavda, bu sırayla çıkmış. Farklılıklar daha çok WS 2019/20 ve WS 2020/21'de: önermeler mantığı 2019/20'de ayrı soru değildi, oyunlar 2020/21'de arama bölümünün içindeydi.</p><p>Dersin ilk konusu olan ajanlar ve rasyonellik, bu sınavlarda hiç ayrı soru olmamış.</p>", topics=dict(
 prolog="Hep ilk soru. Verilen programı okuyup sonucunu söyleme, ne hesapladığını bir cümleyle açıklama, eksik bir predicate yazma. Son yıllarda Prolog'u birinci derece mantıkla ilişkilendiren sorular da var.",
 search="İlk alt soru neredeyse garanti: bir çizgede DFS, BFS, uniform-cost, greedy ve A* için sıradaki düğümler. Ardından çoğunlukla küçük bir arama problemi üzerinde kavram soruları gelir: çözüm, optimal çözüm, admissible sezgisel.",
 games="Bir minimax ağacı: eksik değerleri doldurma, oyuncunun hamlesini belirleyen etiketi bulma, αβ-pruning ile budanan düğümler. 2023/24 bütünlemesinde ek olarak minimax'ın uygulanabilirliği sorulmuş.",
 csp="Çoğu sınavda iki alt soru: bir durumu CSP olarak modelleme ve verilen bir CSP'yi çözme ya da arc-consistency uygulama. 2023/24'ün iki sınavında da CSP ile SAT ilişkisi var.",
 prop="Tek soru, 5–8 puan. Sağlayan atamalar, satisfiable/valid ayrımı, CNF/DNF, DPLL ve kısa ispat ya da karşı örnekler.",
 fol="En yüksek paylı konulardan. Genellikle iki soru: biri signature, model ve formülleştirme; diğeri bir kalkülde ispat. Kalkül sınavdan sınava değişiyor: natural deduction, tableau, 2023/24 bütünlemesinde resolution. Üçüne de hazır ol.",
 kr="Hep ALC. ABox/TBox yazma, kavram ifade etme, birinci derece mantığa çevirme ve verilen modelde yorumlama. Eski sınavlarda ALC tableau kalkülü sorulmuş.",
 planning="Hep son bölüm. STRIPS görevi (durumlar, eylemler, optimal plan, h⁺); çoğu yıl yanında partial order planning, relaxation ya da planlama türleri.")),
"smai": dict(extra=EXTRA, intro="<p><b>Dikkat:</b> SMAI için kaynakta tek bir çıkmış sınav var (SS 2025). Bu yüzden aşağıdaki tablo o sınavın dağılımıdır; her sınavda aynı olacağını göstermez. Karşılaştırabilmen için konuların ödevlerde kaç kez geçtiğini de ekledim.</p><p>Doğal sayılar ve tümevarım bu sınavda ayrı soru olmamış, ama ödevlerde var. Matematiksel yapılar ise ödevlerde ayrı soru olarak yokken sınavda 8 puanla çıkmış.</p>", topics=dict(
 sets="Sınavın en yüksek puanlı konusu. İki soru: küme işlemlerini tanımlayıp verilen kümelere uygulama; bağıntı özelliklerini ispatlama ya da karşı örnekle çürütme.",
 mathtalk="Küçük bir çoktan seçmeli: örnek, karşı örnek ve ispat ne gösterir? İspat yazma becerisi ayrıca diğer soruların içinde ölçülüyor.",
 sml="Üç kısa soru: listeler üzerinde özyineli fonksiyon ya da predicate yazma, map ve fold kullanma.",
 graphs="Tek soruda parse ağacı çizme ve onu düğüm, kenar ve etiketleme fonksiyonu olarak kümelerle yazma.",
 structures="Uydurma isimli bir yapı tanımlanıyor (sınavda “foobar”): örnek verme, sonra genel bir iddiayı ispatlama ya da çürütme. Ezber değil, tanımı uygulama sorusu.",
 complexity="Bir SML fonksiyonunun çağrı sayısı ve Θ sınıfı; ardından Landau kümelerini sıralama.",
 grammars="Üretilebilen diziler, gramerler hakkında doğru/yanlış ve soyut ile somut gramer arasındaki fark.")),
}
