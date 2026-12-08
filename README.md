# BMG Dersi – Kişisel Portfolyo Web Sitesi | Ali Evin

Canlı site: https://portfolyo-alievinn.vercel.app

Saf HTML5, CSS3 ve JavaScript ile, Bootstrap vb. hiçbir hazır şablon ya da kütüphane kullanılmadan hazırlanmış 4 sayfalı kişisel portfolyo sitesi.

## Klasör Yapısı

```
portfolyo/
├── index.html        → Ana Sayfa (tanıtım, sistem mimarisi, çalışma süreci, istatistikler)
├── about.html        → Hakkımda (özgeçmiş, eğitim, yetenekler, ilgi alanları)
├── projects.html     → Projelerim (6 proje kartı, görsel + açıklama, hover efektleri, filtreleme)
├── contact.html      → İletişim (JavaScript ile doğrulanan form)
├── css/
│   └── style.css     → Tüm stiller (sayfa içi style="" kullanılmadı)
├── js/
│   └── script.js     → Tüm dinamik özellikler
├── images/           → Profil, proje, mimari ve kod editörü görselleri (SVG)
├── .vscode/          → Live Server ve Prettier ayarları / önerilen eklentiler
├── .prettierrc       → Prettier biçimlendirme kuralları
└── README.md
```

## Ödev Gereksinimleri Kontrol Listesi

| Gereksinim                        | Karşılandığı yer                                                                                                     |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| En az 4 HTML sayfası              | `index.html`, `about.html`, `projects.html`, `contact.html`                                                          |
| Ortak gezinme çubuğu (Navbar)     | Tüm sayfalarda aynı menü; aktif sayfa işaretlenir, mobilde hamburger menü                                            |
| Hazır şablon yok, harici CSS      | Tüm tasarım `css/style.css` içinde; hiçbir sayfada `style=""` yok                                                    |
| Özgeçmiş, eğitim, ilgi alanları   | `about.html`                                                                                                         |
| En az 3 proje (görsel + açıklama) | `projects.html` – 6 proje                                                                                            |
| Hover efektleri                   | Proje kartı yükselir ve gölgelenir, görsel büyür, "İncele →" katmanı belirir                                         |
| Harici `script.js`                | `js/script.js` – yazı efekti, tema, sayaç, kaydırma animasyonu, yetenek çubukları, filtre, detay aç/kapa, yukarı çık |
| Boş alan kontrolü                 | İletişim formunda tüm alanlar denetlenir                                                                             |
| E-posta geçerlilik kontrolü       | Regex ile kontrol (`ad@alan.com`)                                                                                    |
| Uyarı ve form sıfırlama           | Hatalı durumda alan altı uyarı + `alert`; başarılı gönderimde mesaj ve `form.reset()`                                |
| VS Code, Live Server, Prettier    | `.vscode/` ayarları ve `.prettierrc`; kodlar Prettier ile biçimlendirildi                                            |
| Klasör hiyerarşisi                | `css/`, `js/`, `images/`                                                                                             |
| Teslim                            | GitHub deposu: https://github.com/alievinn/portfolyo                                                                 |

## Projeler

1. **Gosht Burger Web Sitesi** – menü, şubeler, franchise başvurusu, sepet
2. **Gosht QR Menü** – QR kod ile açılan dijital menü
3. **Gosht Muhasebe** – 10 modüllü bulut tabanlı muhasebe sistemi
4. **Gosht Şube Yönetimi** – genel müdür paneli ve şube bazlı yetki
5. **Gosht Restoran POS Sistemi** – masa, paket ve ödeme yönetimi
6. **Gosht Kurye Takip Modülü** – sipariş atama ve teslimat takibi

## Çalıştırma

1. Klasörü Visual Studio Code ile açın (önerilen eklentiler otomatik önerilir).
2. `index.html` üzerinde sağ tık → **Open with Live Server**.
3. Kaydettiğinizde Prettier kodu otomatik biçimlendirir.
