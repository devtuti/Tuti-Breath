# TutiBreath — sayt (backend-siz, GitHub Pages)

Sayt statikdir: yalnız HTML + CSS + JS. Server lazım deyil.

## Qovluq strukturu
```
index.html              ana səhifə
pages/                  perfume · jewelry · favorites · delivery · contact
css/style.css           bütün dizayn (rənglər faylın əvvəlindəki :root-dadır)
data/config.js          telefon, promokod, aksiya mətnləri  ← ən çox bunu dəyişəcəksiniz
data/products.js        məhsullar (əvvəlki kimi)
data/meta.js            "Hit" / "Yenilik" nişanları və ətrin xarakteri
data/reviews.js         müştəri rəyləri (skrinşotlar)
js/                     core · cart · cards · catalog · quiz · layout · app
tools/optimize_images.py   şəkilləri WebP-yə çevirir
tools/clients.html         müştərilərə endirim mesajı hazırlayır (xidməti səhifə)
```

## Tez-tez lazım olanlar

**Yeni ətir əlavə etmək**
1. Şəkli `images/perfumes/` qovluğuna atın (JPG olar).
2. Terminalda: `pip install pillow` (bir dəfə), sonra `python tools/optimize_images.py --delete`
   – şəkil WebP olacaq, adı təmizlənəcək, `data/products.js`-dəki köhnə yollar avtomatik yenilənəcək.
3. `data/products.js`-ə yeni blok əlavə edin (köhnələrdən kopya edib dəyişin), `image:` yoluna yeni `.webp` adını yazın.

**Məhsula endirim**: blokda `sale:true, salePercent:15` yazın. Qiymət özü hesablanır, köhnə qiymət üstündən xətt çəkilir, kartda qırmızı "−15%" nişanı çıxır, ana səhifədə "Сейчас со скидкой" bölməsi özü görünür.

**Hit / Yenilik nişanı**: `data/meta.js`-də `p46: { badges:["hit"] }` kimi yazın. Eyni yerdə `family:` ilə ətrin xarakteri (çiçəkli, şirin, şərq, ağac, təravətli, müşk) təyin olunur, filtr və test buna görə işləyir.

**Promokod, telefon, MAX linki**: yalnız `data/config.js`. `maxUrl` boşdursa MAX düyməsi gizlidir.

**"Аромат дня"**: hər gün özü dəyişir. Sabitləmək üçün `config.js`-də `scentOfDay:"p46"`.

**Rəylər**: skrinşotu `images/reviews/`-ə atın, `data/reviews.js`-ə sətir əlavə edin. Siyahı boşdursa blok gizlidir.

**Qiyməti olmayan məhsul** (`price:0`) "Цена по запросу" kimi görünür.

## Rəng və şrift
Rənglər loqodan götürülüb: akvarel mavisi `--blue`, kəhrəba parıltısı `--amber`, mirvari `--bg`, bənövşəyi `--violet`. Tünd rejim `:root[data-theme="dark"]` blokundadır.
