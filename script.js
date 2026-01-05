// ==========================================
// Shopifya Core Logic
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    checkLoginStatus();
    updateCartCalculations(); // لحساب السعر إذا كنا في صفحة السلة
}

// 1. إدارة تسجيل الدخول (Login/Logout System)
// ------------------------------------------
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginBtn = document.getElementById('login-btn-area');
    const logoutBtn = document.getElementById('logout-btn-area');

    if (isLoggedIn) {
        if(loginBtn) loginBtn.classList.add('hidden');
        if(logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
        if(loginBtn) loginBtn.classList.remove('hidden');
        if(logoutBtn) logoutBtn.classList.add('hidden');
    }
}

function performLogin(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة
    const email = document.getElementById('email-input').value;
    
    if(email) {
        // محاكاة الاتصال بالسيرفر
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        alert(`Welcome back, ${email.split('@')[0]}! Redirecting...`);
        window.location.href = 'index.html';
    }
}

function performLogout() {
    if(confirm("Are you sure you want to log out?")) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        window.location.href = 'login.html';
    }
}

// 2. إدارة السلة (Shopping Cart System)
// ------------------------------------------
let cartCounter = 0;

function addToCart() {
    cartCounter++;
    const badge = document.getElementById('cart-count');
    
    if(badge) {
        badge.innerText = cartCounter;
        
        // Pulse Animation Trigger
        badge.style.animation = 'none';
        badge.offsetHeight; /* trigger reflow */
        badge.style.animation = 'pulseHeart 0.5s';
    }
    
    alert("Success! Item added to your cart. 🛒");
}

function removeCartItem(buttonElement) {
    if(confirm("Remove this product from cart?")) {
        // العثور على العنصر الأب (الكارد) وحذفه
        const itemRow = buttonElement.closest('.cart-item');
        
        // تأثير اختفاء قبل الحذف
        itemRow.style.opacity = '0';
        itemRow.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            itemRow.remove();
            updateCartCalculations(); // إعادة حساب السعر الإجمالي
        }, 300);
    }
}

// ==========================================
// دالة زيادة ونقصان العدد (جديدة)
// ==========================================
function updateQty(btn, change) {
    // 1. الوصول لرقم الكمية الموجود بجانب الزر
    const qtySpan = btn.parentElement.querySelector('span');
    let currentQty = parseInt(qtySpan.innerText);
    
    // 2. حساب الكمية الجديدة
    let newQty = currentQty + change;
    
    // 3. منع الكمية أن تصبح أقل من 1
    if (newQty < 1) return;
    
    // 4. تحديث الرقم في الشاشة
    qtySpan.innerText = newQty;
    
    // 5. تحديث السعر الإجمالي للفاتورة
    updateCartCalculations();
}

// ==========================================
// دالة حساب السعر الإجمالي (تحديث شامل)
// ==========================================
function updateCartCalculations() {
    const totalElement = document.getElementById('final-total');
    const cartItems = document.querySelectorAll('.cart-item');
    
    if(!totalElement) return; // لو مش في صفحة السلة اخرج

    let totalPrice = 0;

    cartItems.forEach(item => {
        // 1. إحضار سعر المنتج الواحد
        const priceText = item.querySelector('.item-price-display').innerText; // "$299.99"
        const price = parseFloat(priceText.replace('$', ''));
        
        // 2. إحضار الكمية الحالية لهذا المنتج
        const qtySpan = item.querySelector('.qty-selector span');
        const quantity = parseInt(qtySpan.innerText);
        
        // 3. السعر = سعر الوحدة * الكمية
        totalPrice += price * quantity;
    });

    // تحديث النص في HTML
    totalElement.innerText = '$' + totalPrice.toFixed(2);
}

// 3. المفضلة (Wishlist System)
// ------------------------------------------
function toggleWishlist(element) {
    element.classList.toggle('active');
    const icon = element.querySelector('i');
    
    if(element.classList.contains('active')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        // alert("Added to Wishlist ❤️"); // اختياري
    } else {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
    }
}

// 4. الدفع (Checkout Logic)
// ------------------------------------------
function submitOrder(event) {
    event.preventDefault();
    alert("🎉 Order Placed Successfully!\nThank you for shopping with Shopifya.");
    
    // تصفير السلة (محاكاة)
    window.location.href = 'index.html';
}

// 5. استعادة كلمة السر
// ------------------------------------------
function handleResetPassword(event) {
    event.preventDefault();
    const email = document.getElementById('reset-email').value;
    alert(`Instructions sent to ${email}. Check your inbox!`);
    window.location.href = 'login.html';
}