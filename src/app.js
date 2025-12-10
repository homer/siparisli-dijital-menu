// Menüyü render et
function renderMenu(menuData) {
    const container = document.getElementById('menu-content');
    container.innerHTML = '';

    // Sadece görünür kategorileri filtrele ve sırala
    const visibleCategories = menuData
        .sort((a, b) => a.sira - b.sira);

    visibleCategories.forEach(category => {
        // Kategori adını al
        const categoryName = category.bolum_baslik;
        
        // Eğer kategori adı yoksa ve items boşsa, atla
        if (!categoryName && (!category.bolum_icerik || category.bolum_icerik.length === 0)) {
            return;
        }

        // Kategori elementi oluştur
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category';

        // Kategori başlığı
        if (categoryName) {
            categoryDiv.innerHTML = `
                <div class="category-header">
                    <h2 class="category-title">${categoryName}</h2>
                </div>
            `;
        }

        // Items varsa render et
        if (category.bolum_icerik && category.bolum_icerik.length > 0) {
            const itemsList = document.createElement('div');
            itemsList.className = 'items-list';

            // Items'ları sırala
            const sortedItems = [...category.bolum_icerik].sort((a, b) => a.sira - b.sira);

            sortedItems.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'menu-item';
                
                // Header itemları için özel class
                if (item.b_alt_kategori) {
                    itemDiv.classList.add('is-header');
                }

                let itemHTML = '';

                // Ürün adı ve fiyat
                const itemName = item.urun_baslik || '';
                const itemDesc = item.urun_aciklama || '';

                itemHTML += '<div class="item-header">';
                itemHTML += `<div class="item-name">${itemName}</div>`;
                
                // Fiyat ve sepet butonu container
                if (!item.b_alt_kategori) {
                    itemHTML += '<div class="item-price-container">';
                    
                    if (item.urun_fiyat) {
                        itemHTML += `<div class="item-price">${formatPrice(item.urun_fiyat)}</div>`;
                        
                        // WhatsApp varsa ve fiyat varsa + butonu ekle
                        if (item.urun_fiyat) {
                            const itemId = `item-${Date.now()}-${Math.random()}`;
                            itemHTML += `<button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(item).replace(/'/g, "\\'")})'><span>+</span></button>`;
                        }
                    }
                    
                    itemHTML += '</div>';
                }
                
                itemHTML += '</div>';

                // Ürün açıklaması
                if (itemDesc) {
                    itemHTML += `<div class="item-description">${itemDesc}</div>`;
                }

                // Varyasyonlar (header itemlarda gösterme)
                if (item.alt_cesitler && item.alt_cesitler.length > 0 && !item.b_alt_kategori) {
                    itemHTML += '<div class="variations">';
                    item.alt_cesitler.forEach(variation => {
                        const varName = variation.a_cesit_baslik || '';
                        itemHTML += '<div class="variation-item">';
                        itemHTML += `<span class="variation-name">${varName}</span>`;
                        
                        itemHTML += '<div class="item-price-container">';
                        if (variation.a_cesit_fiyat) {
                            itemHTML += `<span class="variation-price">${formatPrice(variation.a_cesit_fiyat)}</span>`;
                            
                            // Varyasyon için sepete ekle butonu
                            itemHTML += `<button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(item).replace(/'/g, "\\'")}, "${varName}", ${variation.a_cesit_fiyat})'><span>+</span></button>`;
                        }
                        itemHTML += '</div>';
                        
                        itemHTML += '</div>';
                    });
                    itemHTML += '</div>';
                }

                itemDiv.innerHTML = itemHTML;
                itemsList.appendChild(itemDiv);
            });

            categoryDiv.appendChild(itemsList);
        } else {
            categoryDiv.innerHTML += '<div class="empty-category">Bu kategoride henüz ürün bulunmamaktadır.</div>';
        }

        container.appendChild(categoryDiv);
    });
}

// Fiyat formatlama
function formatPrice(price) {
    if (!price) return '';
    return `${price.toLocaleString('tr-TR')} ${CONFIG.para_birimi}`;
}

// Sepet Yönetimi
let cart = [];

// LocalStorage'dan sepeti yükle
function loadCart() {
    const savedCart = localStorage.getItem('menuCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Sepeti kaydet
function saveCart() {
    localStorage.setItem('menuCart', JSON.stringify(cart));
    updateCartUI();
}

// Sepete ürün ekle
function addToCart(item, variationName = null, variationPrice = null) {
    const cartItem = {
        id: Date.now() + Math.random(),
        name: item.urun_baslik,
        price: variationPrice || item.urun_fiyat,
        variation: variationName,
        quantity: 1
    };

    // Aynı ürün varsa miktarı artır
    const existingItem = cart.find(i => 
        i.name === cartItem.name && 
        i.variation === cartItem.variation &&
        i.price === cartItem.price
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(cartItem);
    }

    saveCart();
    showCartNotification();
}

// Sepet bildirim animasyonu
function showCartNotification() {
    const cartBtn = document.getElementById('cart-button');
    cartBtn.classList.add('cart-bounce');
    setTimeout(() => cartBtn.classList.remove('cart-bounce'), 300);
}

// Sepet UI güncelle
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    const cartButton = document.getElementById('cart-button');
    if (cartButton) {
        cartButton.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Sepetten ürün sil
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    renderCartModal();
}

// Ürün miktarını değiştir
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
            renderCartModal();
        }
    }
}

// Sepet modalını render et
function renderCartModal() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Sepetiniz boş</div>';
        totalPriceEl.textContent = formatPrice(0);
        return;
    }

    let html = '<div class="cart-list">';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    ${item.variation ? `<div class="cart-item-variation">${item.variation}</div>` : ''}
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
                </div>
            </div>
        `;
    });

    html += '</div>';
    cartItemsContainer.innerHTML = html;
    totalPriceEl.textContent = formatPrice(total);
}

// WhatsApp siparişi gönder
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        alert('Sepetiniz boş!');
        return;
    }

    // Form validasyonu
    const customerName = document.getElementById('customer-name').value.trim();
    const orderType = document.querySelector('input[name="order-type"]:checked').value;
    const customerAddress = document.getElementById('customer-address').value.trim();

    if (!customerName) {
        alert('Lütfen adınızı soyadınızı giriniz.');
        document.getElementById('customer-name').focus();
        return;
    }

    if (orderType === 'delivery' && !customerAddress) {
        alert('Lütfen teslimat adresinizi giriniz.');
        document.getElementById('customer-address').focus();
        return;
    }

    // Mesaj oluştur
    let message = '*Yeni Sipariş*\n\n';
    message += `*Müşteri:* ${customerName}\n`;
    message += `*Sipariş Türü:* ${orderType === 'delivery' ? 'Adrese Teslimat' : 'Gel-Al'}\n`;
    
    if (orderType === 'delivery') {
        message += `*Adres:* ${customerAddress}\n`;
    }
    
    message += '\n*Sipariş Detayları:*\n';
    
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        message += `${item.quantity}x ${item.name}`;
        if (item.variation) {
            message += ` (${item.variation})`;
        }
        message += ` - ${formatPrice(itemTotal)}\n`;
    });

    message += `\n*Toplam: ${formatPrice(total)}*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodedMessage}`;
    
    // WhatsApp'ı aç
    window.open(whatsappUrl, '_blank');
    
    // Sepeti temizle
    cart = [];
    saveCart();
    
    // Formu temizle
    document.getElementById('customer-name').value = '';
    document.getElementById('customer-address').value = '';
    document.querySelector('input[name="order-type"][value="delivery"]').checked = true;
    toggleAddressField();
    
    // Modal'ı kapat
    closeCartModal();
}

// Modal işlemleri
function openCartModal() {
    renderCartModal();
    document.getElementById('cart-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    document.getElementById('cart-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Adres alanını göster/gizle
function toggleAddressField() {
    const deliveryOption = document.getElementById('delivery-option');
    const addressGroup = document.getElementById('address-group');
    
    if (deliveryOption && addressGroup) {
        addressGroup.style.display = deliveryOption.checked ? 'block' : 'none';
    }
}

// Native paylaşım
async function shareMenu() {
    // Restoran adını header'dan al
    const restaurantName = document.querySelector('.header h1')?.textContent || 'Menü';
    
    const shareData = {
        title: restaurantName,
        text: 'Menümüze göz atın!',
        url: window.location.href
    };
    
    // Web Share API destekleniyor mu kontrol et
    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            // Kullanıcı paylaşımı iptal etti veya hata oluştu
            if (err.name !== 'AbortError') {
                fallbackShare();
            }
        }
    } else {
        // Web Share API desteklenmiyor, fallback kullan
        fallbackShare();
    }
}

// Fallback paylaşım (link kopyalama)
function fallbackShare() {
    const url = window.location.href;
    
    // Clipboard API varsa kullan
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            alert('Link kopyalandı!');
        }).catch(() => {
            // Eski yöntem
            copyToClipboardLegacy(url);
        });
    } else {
        copyToClipboardLegacy(url);
    }
}

// Eski tarayıcılar için kopyalama
function copyToClipboardLegacy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        alert('Link kopyalandı!');
    } catch (err) {
        alert('Link kopyalanamadı. Lütfen manuel olarak kopyalayın: ' + text);
    }
    document.body.removeChild(textarea);
}

// Navigasyon modal işlemleri
function openNavigationModal() {
    if (!CONFIG.koordinat) return;
    
    const { lat, lng } = CONFIG.koordinat;
    
    // Cihaz tespiti
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);
    
    // Google Maps - Native URL scheme kullan
    if (isAndroid) {
        // Android için Google Maps native app
        document.getElementById('google-maps-link').href = 
            `google.navigation:q=${lat},${lng}`;
    } else {
        // Web fallback
        document.getElementById('google-maps-link').href = 
            `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    }
    
    // Apple Maps - iOS native URL scheme
    if (isIOS) {
        document.getElementById('apple-maps-link').href = 
            `maps://maps.apple.com/?daddr=${lat},${lng}`;
    } else {
        // Web fallback
        document.getElementById('apple-maps-link').href = 
            `http://maps.apple.com/?daddr=${lat},${lng}`;
    }
    
    // Yandex Maps - Native URL scheme
    document.getElementById('yandex-maps-link').href = 
        `yandexmaps://build_route_on_map?lat_to=${lat}&lon_to=${lng}`;
    
    // Yandex fallback için data attribute ekle
    document.getElementById('yandex-maps-link').setAttribute('data-fallback',
        `https://yandex.com.tr/maps/?rtext=~${lat},${lng}&rtt=auto`);
    
    document.getElementById('navigation-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeNavigationModal() {
    document.getElementById('navigation-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Smooth scroll to menu with navbar offset
function scrollToMenu() {
    const firstCategory = document.querySelector('.category');
    if (!firstCategory) return;
    
    // Navbar yüksekliğini hesapla (49px)
    const navbarHeight = 49;
    const offset = 20; // Ekstra boşluk
    
    const elementPosition = firstCategory.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight - offset;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Sayfa yüklendiğinde menüyü render et
document.addEventListener('DOMContentLoaded', function() {
    // Adres bilgisini göster
    if (CONFIG.adres) {
        const addressSection = document.getElementById('address-section');
        addressSection.innerHTML = `
            <div class="address-text">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                ${CONFIG.adres}
            </div>
        `;
    }
    
    // Link section butonlarını oluştur
    const linkSection = document.getElementById('link-section');
    let linkHTML = '';
    
    // 1. Menümüz butonu (her zaman göster)
    linkHTML += `
        <button onclick="scrollToMenu()" class="header-action-btn" aria-label="Menüye git">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
                <path d="M7 2v20"></path>
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
            </svg>
            Menümüz
        </button>
    `;
    
    // 2. Telefon butonu (varsa)
    if (CONFIG.tel) {
        linkHTML += `
            <a href="tel:${CONFIG.tel.replace(/\s/g, '')}" class="header-action-btn" aria-label="Restoranı ara: ${CONFIG.tel}">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Ara ${CONFIG.tel}
            </a>
        `;
        
        // Navbar'daki telefon
        const navbarPhone = document.getElementById('navbar-phone');
        navbarPhone.innerHTML = `
            <a href="tel:${CONFIG.tel.replace(/\s/g, '')}" aria-label="Restoranı ara: ${CONFIG.tel}">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                ${CONFIG.tel}
            </a>
        `;
    }
    
    // 3. Yol Tarifi butonu (koordinat varsa)
    if (CONFIG.koordinat) {
        linkHTML += `
            <button onclick="openNavigationModal()" class="header-action-btn" aria-label="Yol tarifi al">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="10" r="3"></circle>
                    <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"></path>
                </svg>
                Yol Tarifi
            </button>
        `;
        
        // Navbar'daki navigasyon
        const navbarNavigation = document.getElementById('navbar-navigation');
        navbarNavigation.innerHTML = `
            <button type="button" onclick="openNavigationModal()" aria-label="Yol tarifi al" class="navbar-icon-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="10" r="3"></circle>
                    <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"></path>
                </svg>
            </button>
        `;
    }
    
    // 4. Paylaş butonu (her zaman göster)
    linkHTML += `
        <button onclick="shareMenu()" class="header-action-btn" aria-label="Menüyü paylaş">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            Paylaş
        </button>
    `;
    
    linkSection.innerHTML = linkHTML;

    // Footer yılını güncelle
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Sticky navbar scroll kontrolü
    const stickyNavbar = document.getElementById('sticky-navbar');
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const headerBottom = header.offsetTop + header.offsetHeight;

        if (scrollTop > headerBottom) {
            stickyNavbar.classList.add('visible');
            // Category headerların top pozisyonunu güncelle
            document.querySelectorAll('.category-header').forEach(header => {
                header.classList.add('navbar-visible');
            });
        } else {
            stickyNavbar.classList.remove('visible');
            document.querySelectorAll('.category-header').forEach(header => {
                header.classList.remove('navbar-visible');
            });
        }

        lastScrollTop = scrollTop;
    });

    // İlk yükleme
    toggleAddressField();

    // Modal event listeners
    document.querySelector('.modal-close')?.addEventListener('click', closeCartModal);
    document.getElementById('cart-button')?.addEventListener('click', openCartModal);
    document.getElementById('send-order-btn')?.addEventListener('click', sendWhatsAppOrder);

    // Modal dışına tıklayınca kapat
    document.getElementById('cart-modal')?.addEventListener('click', function(e) {
        if (e.target.id === 'cart-modal') {
            closeCartModal();
        }
    });
    
    document.getElementById('navigation-modal')?.addEventListener('click', function(e) {
        if (e.target.id === 'navigation-modal') {
            closeNavigationModal();
        }
    });
    
    // Yandex Maps fallback mekanizması
    document.getElementById('yandex-maps-link')?.addEventListener('click', function(e) {
        const link = e.currentTarget;
        const fallbackUrl = link.getAttribute('data-fallback');
        
        // Native app açılmazsa fallback URL'e git
        setTimeout(() => {
            if (document.hidden) return; // App açıldı
            window.location.href = fallbackUrl;
        }, 1000);
    });

    // Menüyü render et
    if (typeof CONFIG !== 'undefined' && CONFIG.menu) {
        renderMenu(CONFIG.menu);
    } else {
        document.getElementById('menu-content').innerHTML = `
            <div class="empty-category">
                Menü datası yüklenemedi. data.js dosyasının yüklendiğinden emin olun.
                <br><br>
                Tarayıcı konsolunu (F12) açarak hatayı görebilirsiniz.
            </div>
        `;
    }
});
