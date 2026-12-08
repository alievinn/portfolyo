# BMG Dersi – Kişisel Portfolyo Web Sitesi

Saf HTML5, CSS3 ve JavaScript ile (Bootstrap vb. hazır şablon kullanılmadan) hazırlanmış 4 sayfalı kişisel portfolyo sitesi.

## Klasör Yapısı

```
portfolyo/
├── index.html        → Ana Sayfa
├── about.html        → Hakkımda (özgeçmiş, eğitim, yetenekler, ilgi alanları)
├── projects.html     → Projelerim (4 proje kartı, hover efektleri, filtreleme)
├── contact.html      → İletişim (JavaScript doğrulamalı form)
├── css/
│   └── style.css     → Tüm stiller (sayfa içi style="" kullanılmadı)
├── js/
│   └── script.js     → Tüm dinamik özellikler
├── images/           → Profil ve proje görselleri (SVG)
├── .prettierrc       → Prettier ayarları
└── README.md
```

## Özellikler

- **Ortak Navbar:** Tüm sayfalarda aynı menü; bulunulan sayfa otomatik işaretlenir, mobilde hamburger menüye dönüşür.
- **Hover efektleri (projects.html):** Kart yukarı kalkar ve gölgelenir, görsel büyür/döner, üzerine "İncele →" katmanı gelir.
- **JavaScript özellikleri:** yazı yazma efekti, açık/koyu tema (tercih hatırlanır), sayaç animasyonu, kaydırınca beliren kartlar, animasyonlu yetenek çubukları, proje filtreleme, proje detaylarını aç/kapat, yukarı çık butonu.
- **Form doğrulama (contact.html):** boş alan kontrolü, e-posta format kontrolü (regex), minimum uzunluk kontrolleri; hatada alan altında uyarı + `alert`, başarılı gönderimde mesaj gösterilir ve form sıfırlanır.
- **Duyarlı tasarım:** masaüstü, tablet ve mobil uyumlu.

## Çalıştırma

1. Klasörü Visual Studio Code ile açın.
2. `Live Server` eklentisini kurun, `index.html` üzerinde sağ tık → **Open with Live Server**.
3. Kodları biçimlendirmek için `Prettier - Code formatter` eklentisi ile `Shift + Alt + F` kullanabilirsiniz.

> Not: İsim, okul ve proje bilgileri örnektir; kendi bilgilerinizle değiştiriniz.
