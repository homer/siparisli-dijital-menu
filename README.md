# 🍽️ Restoran Dijital Menü - Açık Kaynak

**Komisyonsuz online sipariş almanın en kolay yolu!**

[![Lighthouse Performance](https://img.shields.io/badge/Performance-100-brightgreen)](https://murads-demo.com)
[![Lighthouse Accessibility](https://img.shields.io/badge/Accessibility-95-brightgreen)](https://murads-demo.com)
[![Lighthouse Best Practices](https://img.shields.io/badge/Best%20Practices-100-brightgreen)](https://murads-demo.com)
[![Lighthouse SEO](https://img.shields.io/badge/SEO-100-brightgreen)](https://murads-demo.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Restoranlar için modern, hızlı ve tamamen ücretsiz dijital menü sistemi. WhatsApp üzerinden **%0 komisyon** ile sipariş alın.

🌐 **Demo:** [murads-demo.com](https://murads-demo.com)

![Lighthouse Skorları](lighthouse-scores.png)

---

## ✨ Özellikler

### 📱 Müşteri Deneyimi
- **Tek Tuşla Arama** - Mobilde direkt arama başlatır
- **Canlı Navigasyon** - Google Maps, Apple Maps, Yandex Maps entegrasyonu
- **Kolay Paylaşım** - Native share API ile tek tuşla paylaşım
- **Sepet Sistemi** - Kayıt gerektirmez, anında sipariş
- **WhatsApp Sipariş** - %0 komisyon, direkt restoran iletişimi

### ⚡ Teknik Üstünlükler
- **Lighthouse 100/100** - Performance, Best Practices, SEO
- **WCAG AA Uyumlu** - Erişilebilirlik standartlarına uygun
- **Mobil Öncelikli** - Responsive tasarım
- **Hızlı Yükleme** - Optimize edilmiş CSS/JS (~25KB toplam)
- **SEO Hazır** - Open Graph, Twitter Cards, Geo Tags
- **Önbellek Yönetimi** - Versiyonlu dosyalar ile cache busting

### 🎨 Özelleştirme
- CSS değişkenleri ile kolay renk değişimi
- Türkçe arayüz
- Dinamik menü yapısı (kategoriler, varyasyonlar)

---

## 🚀 Hızlı Başlangıç

### Seçenek 1: Platform ile (Önerilen) ⭐

En kolay yol - teknik bilgi gerektirmez:

1. [dijital.menu/kayit](https://dijital.menu/kayit) adresinden ücretsiz kayıt olun
2. Backoffice'te işletmenizi oluşturun
3. Görsel arayüzde menünüzü hazırlayın
4. "Web Paketi" olarak indirin
5. FTP'ye yükleyin - **5 dakikada hazır!**

### Seçenek 2: Manuel Kurulum

```bash
# Repoyu klonlayın
git clone https://github.com/anthropics/restaurant-menu.git

# Klasöre girin
cd restaurant-menu
```

#### Dosya Yapısı
```
├── index.html          # Ana sayfa
├── style.css           # Stiller (veya style-min.css)
├── app.js              # Uygulama (veya app-min.js)
├── data.js             # Menü ve ayarlar ⬅️ Bunu düzenleyin
└── NASIL-KULLANILIR.txt
```

#### data.js Yapılandırması

```javascript
const CONFIG = {
    // İletişim
    tel: "+90 532 451 12 72",           // Telefon (görüntülenecek format)
    whatsapp: "905324511272",            // WhatsApp (sadece rakamlar)
    
    // Konum
    adres: "Yeniköy, Köybaşı Arkası Sk. No:9, 34464 Sarıyer/İstanbul",
    koordinat: { lat: 41.1234, lng: 29.0567 },
    
    // Para birimi
    para_birimi: "₺",
    
    // Menü
    menu: [
        {
            sira: 1,
            bolum_baslik: "Kebaplar",
            bolum_icerik: [
                {
                    sira: 1,
                    urun_baslik: "Adana Kebap",
                    urun_aciklama: "Acılı, meşe közünde pişmiş nefis kıyma kebap.",
                    urun_fiyat: 250,
                    alt_cesitler: []
                },
                {
                    sira: 2,
                    urun_baslik: "Karışık Izgara",
                    urun_aciklama: "Her şeyden biraz",
                    urun_fiyat: null,  // Varyasyonlu ürün
                    alt_cesitler: [
                        { sira: 1, a_cesit_baslik: "1 Kişilik", a_cesit_fiyat: 350 },
                        { sira: 2, a_cesit_baslik: "2 Kişilik", a_cesit_fiyat: 650 }
                    ]
                }
            ]
        }
    ]
};
```

---

## 📊 Lighthouse Sonuçları

| Metrik | Skor | Detay |
|--------|------|-------|
| **Performance** | 100 | FCP: 1.4s, LCP: 1.4s, TBT: 0ms, CLS: 0 |
| **Accessibility** | 95 | WCAG AA uyumlu, ekran okuyucu desteği |
| **Best Practices** | 100 | Modern standartlar, güvenli bağlantılar |
| **SEO** | 100 | Meta tags, Open Graph, yapılandırılmış veri |

---

## 🎯 SEO Özellikleri

### Meta Tags
```html
<!-- Temel SEO -->
<title>Restoran Adı - Menü | Online Sipariş</title>
<meta name="description" content="...">

<!-- Open Graph (Facebook, WhatsApp) (og-image boyutu: 1200 x 630) -->
<meta property="og:title" content="...">
<meta property="og:image" content="og-image.jpg">

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image">

<!-- Geo Tags (Yerel SEO) -->
<meta name="geo.position" content="41.1234;29.0567">
```

### WhatsApp Önizleme
Paylaşıldığında zengin önizleme görünür:
- Restoran adı
- Açıklama
- Görsel (og-image.jpg)

---

## ♿ Erişilebilirlik

- ✅ **Ekran Okuyucu Uyumlu** - NVDA, VoiceOver test edildi
- ✅ **Klavye Navigasyonu** - Tab ile tüm öğelere erişim
- ✅ **Yüksek Kontrast** - WCAG AA (4.5:1+) renk oranları
- ✅ **Semantic HTML** - `<header>`, `<main>`, `<nav>`, `<footer>`
- ✅ **ARIA Labels** - Tüm interaktif öğelerde

### Renk Paleti (Erişilebilir)
```css
:root {
    --primary-color: #a86832;    /* Kontrast: 5.1:1 ✓ */
    --text-primary: #2d2520;     /* Kontrast: 12.5:1 ✓ */
    --text-secondary: #5c504a;   /* Kontrast: 6.5:1 ✓ */
    --text-muted: #706560;       /* Kontrast: 5.0:1 ✓ */
}
```

---

## 🔧 Özelleştirme

### Renkleri Değiştirme

`index.html` içindeki `<style>` bölümünde:

```css
:root {
    --primary-color: #2e7d32;    /* Yeşil tema */
    --primary-dark: #1b5e20;
}
```

### Minified Dosyalar

Production için optimize edilmiş dosyalar:
- `style-min.css` (~12KB)
- `app-min.js` (~14KB)

---

## 📱 Sipariş Akışı

```
1. Müşteri menüyü görüntüler
         ↓
2. Ürünleri sepete ekler (+)
         ↓
3. Sepet butonuna tıklar
         ↓
4. Ad/Soyad ve adres girer
         ↓
5. "WhatsApp ile Sipariş" tıklar
         ↓
6. WhatsApp açılır, sipariş hazır
         ↓
7. Restoran siparişi alır (%0 komisyon!)
```

---

## 🆚 Neden Bu Proje?

| Özellik | Online Platformlar | Bu Proje |
|---------|--------------------|----------|
| Komisyon | %25-35 | **%0** |
| Kurulum | Platform bağımlı | Kendi hosting'iniz |
| Özelleştirme | Sınırlı | Tam kontrol |
| Veri sahipliği | Platform | **Sizin** |
| Aylık ücret | Var | **Yok** |

---

## 📁 Dosya Açıklamaları

| Dosya | Boyut | Açıklama |
|-------|-------|----------|
| `index.html` | ~8KB | Ana HTML, SEO meta tags |
| `style.css` | ~15KB | Tüm stiller (veya `style-min.css` ~12KB) |
| `app.js` | ~18KB | Uygulama mantığı (veya `app-min.js` ~14KB) |
| `data.js` | Değişken | Menü ve yapılandırma |
| `NASIL-KULLANILIR.txt` | ~4KB | Türkçe kullanım kılavuzu |

---

## 🛠️ Geliştirme

### Gereksinimler
- Herhangi bir web sunucusu (Apache, Nginx, vs.)
- Veya sadece bir tarayıcı (yerel test için)

### Yerel Test
```bash
# Python ile basit sunucu
python -m http.server 8000

# Node.js ile
npx serve
```

### Minify (Opsiyonel)
```bash
# CSS
npx clean-css-cli style.css -o style-min.css

# JS
npx terser app.js -o app-min.js -c -m
```

---

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit edin (`git commit -m 'feat: amazing feature'`)
4. Push edin (`git push origin feature/amazing`)
5. Pull Request açın

### Katkı Alanları
- 🌍 Çoklu dil desteği
- 🎨 Yeni tema seçenekleri
- 📊 Analitik entegrasyonu
- 🖨️ Yazdırılabilir menü

---

## 📄 Lisans

MIT License - Ticari kullanım dahil serbestçe kullanabilirsiniz.

---

## 🔗 Bağlantılar

- 🌐 **Demo:** [murads-demo.com](https://murads-demo.com)
- 🏠 **Platform:** [dijital.menu](https://dijital.menu)
- 📝 **Ücretsiz Kayıt:** [dijital.menu/kayit](https://dijital.menu/kayit)

---

## 💬 Destek

- 📧 Email: destek@dijital.menu
- 🐛 Bug Report: [GitHub Issues](../../issues)
- 💡 Feature Request: [GitHub Discussions](../../discussions)

---

<p align="center">
  <strong>Restoranların komisyonsuz sipariş alabilmesi için.</strong>
  <br>
  <a href="https://dijital.menu">Dijital Menü Platformu</a> tarafından ❤️ ile geliştirildi.
</p>
