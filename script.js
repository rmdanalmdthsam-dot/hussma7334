const allProducts = [
    // --- أرقام مميزة ---
    { id: 1, name: "رقم ملكي 0111111XXXX فودافون", price: 15000, originalPrice: 20000, type: "رقم هاتف", image: "https://img.freepik.com/free-vector/sim-card-concept-illustration_114360-1558.jpg", rating: 5, reviews: 12 },
    { id: 2, name: "رقم ذهبي 010000XXXX اتصالات", price: 8500, originalPrice: 10000, type: "رقم هاتف", image: "https://img.freepik.com/free-vector/sim-card-concept-illustration_114360-1558.jpg", rating: 5, reviews: 8 },
    { id: 3, name: "رقم فضي 012222XXXX أورانج", price: 3500, originalPrice: 5000, type: "رقم هاتف", image: "https://img.freepik.com/free-vector/sim-card-concept-illustration_114360-1558.jpg", rating: 4, reviews: 25 },
    { id: 4, name: "رقم سهل الحفظ 015555XXXX وي", price: 1200, originalPrice: 2000, type: "رقم هاتف", image: "https://img.freepik.com/free-vector/sim-card-concept-illustration_114360-1558.jpg", rating: 4, reviews: 14 },
    
    // --- حسابات انستجرام ---
    { id: 5, name: "حساب انستا 100K متابع (مليونير)", price: 4500, originalPrice: 6000, type: "حساب انستا", image: "https://img.freepik.com/free-vector/instagram-icon_1057-2227.jpg", rating: 5, reviews: 120 },
    { id: 6, name: "حساب انستا 50K متابع متفاعل", price: 2200, originalPrice: 3000, type: "حساب انستا", image: "https://img.freepik.com/free-vector/instagram-icon_1057-2227.jpg", rating: 5, reviews: 85 },
    { id: 7, name: "حساب انستا 10K متابع حقيقي", price: 650, originalPrice: 900, type: "حساب انستا", image: "https://img.freepik.com/free-vector/instagram-icon_1057-2227.jpg", rating: 4, reviews: 40 },
    { id: 8, name: "حساب انستا موثق بالعلامة الزرقاء", price: 25000, originalPrice: 35000, type: "حساب انستا", image: "https://img.freepik.com/free-vector/instagram-icon_1057-2227.jpg", rating: 5, reviews: 5 },

    // --- حسابات تيك توك ---
    { id: 9, name: "حساب تيك توك 1M متابع (مشاهير)", price: 12000, originalPrice: 15000, type: "حساب تيك توك", image: "https://img.freepik.com/free-vector/tik-tok-logo-social-media-concept_23-2148501678.jpg", rating: 5, reviews: 10 },
    { id: 10, name: "حساب تيك توك 500K متابع", price: 6000, originalPrice: 8000, type: "حساب تيك توك", image: "https://img.freepik.com/free-vector/tik-tok-logo-social-media-concept_23-2148501678.jpg", rating: 5, reviews: 22 },
    { id: 11, name: "حساب تيك توك 100K (مفعل هدايا)", price: 2500, originalPrice: 3500, type: "حساب تيك توك", image: "https://img.freepik.com/free-vector/tik-tok-logo-social-media-concept_23-2148501678.jpg", rating: 4, reviews: 56 },

    // --- حسابات فيسبوك ويوتيوب ---
    { id: 12, name: "قناة يوتيوب 100K مشترك (درع فضي)", price: 18000, originalPrice: 25000, type: "يوتيوب", image: "https://img.freepik.com/free-vector/youtube-social-media-icon_197792-155.jpg", rating: 5, reviews: 3 },
    { id: 13, name: "صفحة فيسبوك 1M لايك (تفاعل ناري)", price: 9000, originalPrice: 12000, type: "فيسبوك", image: "https://img.freepik.com/free-vector/facebook-icon_1057-2226.jpg", rating: 5, reviews: 18 },
    { id: 14, name: "جروب فيسبوك 500K عضو نشط", price: 5000, originalPrice: 7000, type: "فيسبوك", image: "https://img.freepik.com/free-vector/facebook-icon_1057-2226.jpg", rating: 4, reviews: 32 },

    // --- خدمات رقمية ---
    { id: 15, name: "تزويد 10K متابع انستا (ضمان)", price: 150, originalPrice: 250, type: "خدمات", image: "https://img.freepik.com/free-vector/social-media-marketing-concept_23-2148523530.jpg", rating: 4, reviews: 210 },
    { id: 16, name: "تزويد 50K لايك انستا", price: 200, originalPrice: 400, type: "خدمات", image: "https://img.freepik.com/free-vector/social-media-marketing-concept_23-2148523530.jpg", rating: 5, reviews: 150 },
    { id: 17, name: "باقة 1000 ساعة مشاهدة يوتيوب", price: 600, originalPrice: 1000, type: "خدمات", image: "https://img.freepik.com/free-vector/social-media-marketing-concept_23-2148523530.jpg", rating: 4, reviews: 45 },
    { id: 18, name: "توثيق حسابات (استشارة وتجهيز)", price: 1500, originalPrice: 3000, type: "خدمات", image: "https://img.freepik.com/free-vector/social-media-marketing-concept_23-2148523530.jpg", rating: 5, reviews: 12 }
];

let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    renderProducts(allProducts);

    // Search Logic
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");

    const performSearch = () => {
        const query = searchInput.value.toLowerCase();
        const filtered = allProducts.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.type.toLowerCase().includes(query)
        );
        renderProducts(filtered);
    };

    if (searchBtn) searchBtn.addEventListener("click", performSearch);
    if (searchInput) searchInput.addEventListener("keypress", (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Order Form Logic
    const orderForm = document.getElementById("orderForm");
    if (orderForm) {
        orderForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const customerPhone = document.getElementById("customerPhone").value;
            const productName = document.getElementById("productName").value;
            const productPrice = document.getElementById("productPrice").value;

            const order = {
                id: Date.now(),
                product: productName,
                price: productPrice,
                phone: customerPhone,
                date: new Date().toLocaleString(),
                status: "قيد الانتظار"
            };

            let orders = JSON.parse(localStorage.getItem("orders") || "[]");
            orders.push(order);
            localStorage.setItem("orders", JSON.stringify(orders));

            alert("تم إرسال طلبك بنجاح! سيتم التواصل معك عبر الواتساب لتأكيد الدفع.");
            bootstrap.Modal.getInstance(document.getElementById('orderModal')).hide();
            
            // Increment cart visual count
            cart.push(order);
            document.getElementById("cartCount").innerText = cart.length;
        });
    }
});

function renderProducts(products) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    if (products.length === 0) {
        productList.innerHTML = "<div class='col-12 text-center py-5'><h3>لم يتم العثور على نتائج</h3></div>";
        return;
    }

    products.forEach(product => {
        const stars = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        
        const card = `
            <div class="col-xl-3 col-lg-4 col-md-6 mb-4">
                <div class="card shadow-sm border-0 h-100">
                    <div class="product-img-container">
                        <img src="${product.image}" class="product-img" alt="${product.name}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <div class="mb-2 text-warning small">
                            ${stars} <span class="text-muted">(${product.reviews})</span>
                        </div>
                        <div class="mb-1">
                            <span class="badge-amazon">خصم ${discount}%</span>
                        </div>
                        <div class="price-container mb-3">
                            <span class="price-text">${product.price} EGP</span>
                            <span class="text-muted text-decoration-line-through small ms-2">${product.originalPrice} EGP</span>
                        </div>
                        <button class="btn btn-warning w-100 mt-auto fw-bold" onclick="openOrderModal(${product.id})">
                            شراء الآن
                        </button>
                    </div>
                </div>
            </div>
        `;
        productList.innerHTML += card;
    });
}

function filterProducts(type) {
    if (type === 'الكل') {
        renderProducts(allProducts);
    } else {
        const filtered = allProducts.filter(p => p.type === type);
        renderProducts(filtered);
    }
}

function openOrderModal(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;

    document.getElementById("productName").value = product.name;
    document.getElementById("productPrice").value = product.price + " EGP";
    
    document.getElementById("modalProductName").innerText = product.name;
    document.getElementById("modalProductPrice").innerText = product.price + " EGP";
    document.getElementById("modalProductImg").src = product.image;

    const modal = new bootstrap.Modal(document.getElementById('orderModal'));
    modal.show();
}
