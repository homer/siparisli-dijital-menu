// =====================================================
// 🍽️ RESTORAN MENÜ SİTESİ AYARLARI
// =====================================================
// Bu dosyada restoranınızın tüm bilgilerini ve menüsünü düzenleyebilirsiniz.
// Değişiklik yaptıktan sonra kaydetmeyi unutmayın!
//
// ⚠️ ÖNEMLİ NOTLAR:
// - Virgülleri silmeyin veya eklemeyin
// - Tırnak işaretlerini ("...") değiştirmeyin
// - Süslü parantezleri ({...}) bozmayın
// - Kaydettikten sonra sayfayı yenileyin

const CONFIG = {
    
    // =====================================================
    // 📞 İLETİŞİM BİLGİLERİ
    // =====================================================
    
    // 📱 TELEFON NUMARASI (ZORUNLU)
    // Format: "+90 532 451 12 72" (+ işareti ve boşluklarla)
    // Müşteriler bu numarayı arayabilir
    tel: "0532 451 12 72",
    
    // 💬 WHATSAPP NUMARASI (ZORUNLU - Sipariş Sistemi)
    // Format: "905324511272" (+ işareti OLMADAN, sadece rakamlar)
    // Siparişler bu numaraya WhatsApp ile gelir
    whatsapp: "905324511272",
    
    // 📍 ADRES (Opsiyonel)
    // Restoranınızın tam adresi
    // Sayfa başında görünür
    // Boş bırakmak için: null
    adres: "Yeniköy, Köybaşı Caddesi No:1071, 34464 Sarıyer/İstanbul, Türkiye",
    
    // 🗺️ KOORDİNAT (Opsiyonel - Yol Tarifi İçin)
    // Google Maps'ten alabilirsiniz: Haritada sağ tık → "Bu konumun koordinatları"
    // Format: { lat: 40.9876, lng: 29.0262 }
    // Boş bırakmak için: null (yol tarifi butonu gizlenir)
    koordinat: { lat: 41.124916, lng: 29.070091 },
    
    // =====================================================
    // 💰 PARA BİRİMİ
    // =====================================================
    
    // Menüde gösterilecek para birimi sembolü
    // Örnekler: "₺", "€", "$", "£"
    para_birimi: "₺",
    
    // =====================================================
    // 🍽️ MENÜ VERİSİ
    // =====================================================
    // AÇIKLAMA: Menünüz burada tanımlanır
    //
    // Her bölüm için:
    // - sira: Gösterim sırası (1, 2, 3...)
    // - bolum_baslik: Bölüm adı (örn: "Başlangıçlar", "Ana Yemekler")
    // - bolum_icerik: Bu bölümdeki ürünler
    //
    // Her ürün için:
    // - sira: Bölüm içinde sıra
    // - urun_baslik: Ürün adı
    // - urun_aciklama: Ürün açıklaması (opsiyonel)
    // - urun_fiyat: Fiyat (yoksa null)
    // - b_alt_kategori: true ise başlık olarak gösterilir (fiyatsız)
    // - alt_cesitler: Varyasyonlar (opsiyonel, örn: Küçük/Büyük boyutlar)
    //
    // Alt çeşit için:
    // - sira: Sıra
    // - a_cesit_baslik: Çeşit adı (örn: "Küçük", "Orta", "Büyük")
    // - a_cesit_fiyat: Fiyat
    
    menu: [
        {
            "sira": 1,
            "bolum_baslik": "Kebaplar",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Adana Kebap",
                    "urun_aciklama": "Acılı, meşe közünde pişmiş nefis kıyma kebap.",
                    "urun_fiyat": 250
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Urfa Kebap",
                    "urun_aciklama": "Acısız, yumuşak dokulu klasik kebap lezzeti.",
                    "urun_fiyat": 250
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tavuk Şiş",
                    "urun_aciklama": "Özel marinasyonlu, sulu ve hafif bir tat.",
                    "urun_fiyat": 220
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kuzu Şiş",
                    "urun_aciklama": "Yumuşacık kuzu etinin közde yoğun aroması.",
                    "urun_fiyat": 320
                },
                {
                    "sira": 5,
                    "b_alt_kategori": false,
                    "urun_baslik": "Ciğer Şiş",
                    "urun_aciklama": "Taze kuzu ciğeri, hafif yağlı ve aromatik.",
                    "urun_fiyat": 260
                },
                {
                    "sira": 6,
                    "b_alt_kategori": false,
                    "urun_baslik": "Beyti Kebap",
                    "urun_aciklama": "Lavaşa sarılı dövme kebap, yoğurt ve sosla servis.",
                    "urun_fiyat": 300
                },
                {
                    "sira": 7,
                    "b_alt_kategori": false,
                    "urun_baslik": "İskender Kebap",
                    "urun_aciklama": "Tereyağı ve yoğurtla pideli döner.",
                    "urun_fiyat": 320
                }
            ]
        },
        {
            "sira": 2,
            "bolum_baslik": "Döner & Izgaralar",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Et Döner (Porsiyon)",
                    "urun_aciklama": "İnce dilimli, hafif terbiyeli dana döner.",
                    "urun_fiyat": 280
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tavuk Döner (Porsiyon)",
                    "urun_aciklama": "Yumuşak, hafif baharatlı taze döner.",
                    "urun_fiyat": 180
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Köfte Izgara",
                    "urun_aciklama": "Dışı hafif çıtır, içi sulu klasik köfte.",
                    "urun_fiyat": 220
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kasap Köfte",
                    "urun_aciklama": "Daha iri, aroması yoğun kasap usulü köfte.",
                    "urun_fiyat": 250
                }
            ]
        },
        {
            "sira": 3,
            "bolum_baslik": "Sulu Yemekler",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Etli Nohut",
                    "urun_aciklama": "Lokum gibi etli, geleneksel ev yemeği.",
                    "urun_fiyat": 150
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kuru Fasulye",
                    "urun_aciklama": "Tereyağlı, tam kıvamında pişmiş nefis fasulye.",
                    "urun_fiyat": 140
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tas Kebabı",
                    "urun_aciklama": "Yumuşak kuşbaşı etli özel tarif.",
                    "urun_fiyat": 180
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Taze Fasulye",
                    "urun_aciklama": "Zeytinyağlı, hafif ve günlük taze.",
                    "urun_fiyat": 130
                },
                {
                    "sira": 5,
                    "b_alt_kategori": false,
                    "urun_baslik": "Patates Oturtma",
                    "urun_aciklama": "Kıymalı harçla hazırlanan doyurucu yemek.",
                    "urun_fiyat": 150
                },
                {
                    "sira": 6,
                    "b_alt_kategori": false,
                    "urun_baslik": "Karnıyarık",
                    "urun_aciklama": "Közlenmiş patlıcan üzerine kıymalı harç.",
                    "urun_fiyat": 170
                },
                {
                    "sira": 7,
                    "b_alt_kategori": false,
                    "urun_baslik": "Güveçte Et Sote",
                    "urun_aciklama": "Güveçte pişmiş yoğun aromalı et lezzeti.",
                    "urun_fiyat": 190
                }
            ]
        },
        {
            "sira": 4,
            "bolum_baslik": "Kahvaltı",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kahvaltı Tabağı",
                    "urun_aciklama": "Peynir, zeytin, domates-salatalık, yumurta ve ekmek.",
                    "urun_fiyat": 150
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Menemen",
                    "urun_aciklama": "Domatesli, biberli klasik menemen.",
                    "urun_fiyat": 90
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kaşarlı Menemen",
                    "urun_aciklama": "",
                    "urun_fiyat": 110
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Sucuklu Yumurta",
                    "urun_aciklama": "",
                    "urun_fiyat": 120
                },
                {
                    "sira": 5,
                    "b_alt_kategori": false,
                    "urun_baslik": "Sahanda Yumurta",
                    "urun_aciklama": "",
                    "urun_fiyat": 70
                },
                {
                    "sira": 6,
                    "b_alt_kategori": false,
                    "urun_baslik": "Omlet",
                    "urun_aciklama": "",
                    "urun_fiyat": 80
                },
                {
                    "sira": 7,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kaşarlı Omlet",
                    "urun_aciklama": "",
                    "urun_fiyat": 95
                },
                {
                    "sira": 8,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tost (Kaşarlı)",
                    "urun_aciklama": "",
                    "urun_fiyat": 65
                },
                {
                    "sira": 9,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tost (Sucuklu Kaşarlı)",
                    "urun_aciklama": "",
                    "urun_fiyat": 90
                },
                {
                    "sira": 10,
                    "b_alt_kategori": false,
                    "urun_baslik": "Gözleme (Peynirli \/ Patatesli)",
                    "urun_aciklama": "",
                    "urun_fiyat": 90
                }
            ]
        },
        {
            "sira": 5,
            "bolum_baslik": "Çorbalar",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Mercimek Çorbası",
                    "urun_aciklama": "",
                    "urun_fiyat": 90
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Ezogelin Çorbası",
                    "urun_aciklama": "",
                    "urun_fiyat": 90
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Tavuk Suyu Çorbası",
                    "urun_aciklama": "",
                    "urun_fiyat": 100
                }
            ]
        },
        {
            "sira": 6,
            "bolum_baslik": "Yan Lezzetler",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Bulgur Pilavı",
                    "urun_aciklama": "",
                    "urun_fiyat": 50
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Pirinç Pilavı",
                    "urun_aciklama": "",
                    "urun_fiyat": 50
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Cacık",
                    "urun_aciklama": "",
                    "urun_fiyat": 70
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Yoğurt",
                    "urun_aciklama": "",
                    "urun_fiyat": 60
                },
                {
                    "sira": 5,
                    "b_alt_kategori": false,
                    "urun_baslik": "Mevsim Salata",
                    "urun_aciklama": "",
                    "urun_fiyat": 80
                },
                {
                    "sira": 6,
                    "b_alt_kategori": false,
                    "urun_baslik": "Çoban Salata",
                    "urun_aciklama": "",
                    "urun_fiyat": 90
                },
                {
                    "sira": 7,
                    "b_alt_kategori": false,
                    "urun_baslik": "Acılı Ezme",
                    "urun_aciklama": "",
                    "urun_fiyat": 60
                },
                {
                    "sira": 8,
                    "b_alt_kategori": false,
                    "urun_baslik": "Lavaş \/ Pide",
                    "urun_aciklama": "",
                    "urun_fiyat": 20
                }
            ]
        },
        {
            "sira": 7,
            "bolum_baslik": "Tatlılar",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": false,
                    "urun_baslik": "Künefe",
                    "urun_aciklama": "",
                    "urun_fiyat": 150
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Fırın Sütlaç",
                    "urun_aciklama": "",
                    "urun_fiyat": 100
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Baklava (4 Dilim)",
                    "urun_aciklama": "",
                    "urun_fiyat": 150
                }
            ]
        },
        {
            "sira": 8,
            "bolum_baslik": "İçecekler",
            "bolum_icerik": [
                {
                    "sira": 1,
                    "b_alt_kategori": true,
                    "urun_baslik": "Soğuk İçecekler",
                    "urun_aciklama": "",
                    "urun_fiyat": null
                },
                {
                    "sira": 2,
                    "b_alt_kategori": false,
                    "urun_baslik": "Kola",
                    "urun_aciklama": "",
                    "urun_fiyat": 40
                },
                {
                    "sira": 3,
                    "b_alt_kategori": false,
                    "urun_baslik": "Fanta",
                    "urun_aciklama": "",
                    "urun_fiyat": 40
                },
                {
                    "sira": 4,
                    "b_alt_kategori": false,
                    "urun_baslik": "Sprite",
                    "urun_aciklama": "",
                    "urun_fiyat": 40
                },
                {
                    "sira": 5,
                    "b_alt_kategori": false,
                    "urun_baslik": "Ayran",
                    "urun_aciklama": "",
                    "urun_fiyat": 25
                },
                {
                    "sira": 6,
                    "b_alt_kategori": false,
                    "urun_baslik": "Büyük Ayran",
                    "urun_aciklama": "",
                    "urun_fiyat": 35
                },
                {
                    "sira": 7,
                    "b_alt_kategori": false,
                    "urun_baslik": "Soda",
                    "urun_aciklama": "",
                    "urun_fiyat": 25
                },
                {
                    "sira": 8,
                    "b_alt_kategori": false,
                    "urun_baslik": "Aromalı Maden Suyu",
                    "urun_aciklama": "",
                    "urun_fiyat": 30
                },
                {
                    "sira": 9,
                    "b_alt_kategori": false,
                    "urun_baslik": "Ice Tea",
                    "urun_aciklama": "",
                    "urun_fiyat": 40
                },
                {
                    "sira": 10,
                    "b_alt_kategori": false,
                    "urun_baslik": "Su",
                    "urun_aciklama": "",
                    "urun_fiyat": 15
                },
                {
                    "sira": 11,
                    "b_alt_kategori": true,
                    "urun_baslik": "Taze İçecekler",
                    "urun_aciklama": "",
                    "urun_fiyat": null
                },
                {
                    "sira": 12,
                    "b_alt_kategori": false,
                    "urun_baslik": "Taze Sıkma Portakal Suyu",
                    "urun_aciklama": "",
                    "urun_fiyat": 70
                },
                {
                    "sira": 13,
                    "b_alt_kategori": false,
                    "urun_baslik": "Ev Yapımı Limonata",
                    "urun_aciklama": "",
                    "urun_fiyat": 50
                },
                {
                    "sira": 14,
                    "b_alt_kategori": true,
                    "urun_baslik": "Sıcak İçecekler",
                    "urun_aciklama": "",
                    "urun_fiyat": null
                },
                {
                    "sira": 15,
                    "b_alt_kategori": false,
                    "urun_baslik": "Çay (Bardak)",
                    "urun_aciklama": "",
                    "urun_fiyat": 15
                },
                {
                    "sira": 16,
                    "b_alt_kategori": false,
                    "urun_baslik": "Bitki Çayı",
                    "urun_aciklama": "",
                    "urun_fiyat": 30
                },
                {
                    "sira": 17,
                    "b_alt_kategori": false,
                    "urun_baslik": "Türk Kahvesi",
                    "urun_aciklama": "",
                    "urun_fiyat": 45
                },
                {
                    "sira": 18,
                    "b_alt_kategori": false,
                    "urun_baslik": "Nescafe",
                    "urun_aciklama": "",
                    "urun_fiyat": 40
                },
                {
                    "sira": 19,
                    "b_alt_kategori": false,
                    "urun_baslik": "Sıcak Çikolata",
                    "urun_aciklama": "",
                    "urun_fiyat": 45
                }
            ]
        }
]
};