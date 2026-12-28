# AI ve SMAI çalışma sitesi

FAU / KWARC derslerinin ([kaynak](https://kwarc.info/teaching/)) çıkmış sınavları, ödevleri ve ders notlarıyla çalışmak için yerel bir site. Framework, kurulum ve internet gerekmez.

**Açmak için:** `index.html` dosyasına çift tıkla.

- Üstten AI ya da SMAI seç. AI içinde AI 1 / AI 2 ayrımı var.
- **Konular:** kısa özet, ders notu ve slaytların ilgili sayfaları, o konudan çıkmış sorular.
- **Sınavlar ve ödevler:** sınavı baştan sona, istersen süre tutarak çöz.
- **Tüm sorular:** konuya ve duruma göre süz, karışık sırada çalış.
- **Sınav analizi:** AI 1 ve SMAI sınavlarında hangi konu hangi soruda çıkmış, puan dağılımı ve her konudan 5 ekstra soru (5 deneme sınavı olarak da çözülür).
- Cevap yalnızca "Cevabı göster"e (ya da `C` tuşuna) basınca görünür.
- Notların ve ilerlemen tarayıcıda (localStorage) saklanır; başka tarayıcıya taşınmaz.

## Yapı

| Yol | İçerik |
|---|---|
| `index.html`, `style.css`, `app.js` | Site |
| `data/`, `img/` | PDF'lerden üretilen soru listesi ve görüntüler |
| `materials/` | İndirilen özgün PDF'ler |
| `tools/` | Verileri yeniden üretmek için: `pip install pymupdf pillow && python3 tools/build.py` |

Konu özetleri (`tools/notes.html`), analiz metinleri (`tools/analysis.py`) ve ekstra sorular (`tools/practice_ai.py`, `tools/practice_smai.py`) bu site için yazıldı, resmi ders materyali değildir. Diğer materyalin hakları sahiplerine aittir.
