// SuperMarket OS Logic

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupNavigation();
    updateDate();
    console.log("SuperMarket OS Initialized");
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-tab]');
    const views = document.querySelectorAll('.view-container');
    const pageHeader = document.getElementById('page-header');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');

            // Hide all views
            views.forEach(view => {
                view.style.display = 'none';
                view.classList.remove('active');
            });

            // Show target view
            const tabId = item.getAttribute('data-tab');
            const targetView = document.getElementById(`view-${tabId}`);
            if (targetView) {
                targetView.style.display = 'block';
                // Trigger reflow for animation
                void targetView.offsetWidth;
                targetView.classList.add('active');

                // Update Header
                const title = item.querySelector('span').innerText;
                pageHeader.innerText = title === 'Dashboard' ? 'Dashboard Overview' : title;

                // Auto-focus Barcode Input if POS
                if (tabId === 'pos') {
                    setTimeout(() => {
                        const input = document.getElementById('pos-barcode-input');
                        if (input) input.focus();
                    }, 100);
                }
            }
        });
    });
}

function updateDate() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    dateElement.innerText = now.toLocaleDateString('en-US', options);
}

// --- Translation System ---
const translations = {
    en: {
        dashboard: "Dashboard",
        pos: "Point of Sale",
        inventory: "Inventory",
        transactions: "Transactions",
        logout: "Logout",
        dashboard_overview: "Dashboard Overview",
        search_placeholder: "Search system...",
        total_sales: "Total Sales",
        orders: "Orders",
        customers: "Customers",
        recent_activity: "Recent Activity",
        view_all: "View All",
        inventory_management: "Inventory Management",
        add_product: "Add Product",
        current_order: "Current Order",
        pay_now: "Pay Now",
        subtotal: "Subtotal",
        total: "Total",
        clear_cart: "Clear Cart",
        items: "Items",
        // Form
        add_new_product: "Add New Product",
        edit_product: "Edit Product",
        barcode: "Barcode",
        product_name: "Product Name",
        category: "Category",
        price: "Price (DZD)",
        stock: "Stock Qty",
        unit: "Unit",
        expiry_date: "Expiry Date",
        save_product: "Save Product",
        cancel: "Cancel",
        // Categories & Units
        cat_drinks: "Drinks",
        cat_snacks: "Snacks",
        cat_fresh: "Fresh",
        cat_household: "Household",
        cat_electronics: "Electronics",
        unit_pcs: "Piece",
        unit_box: "Box",
        unit_kg: "Kg",
        // Alerts
        confirm_delete: "Are you sure you want to delete this product?",
        out_of_stock: "Out of Stock!",
        max_stock: "Max stock reached",
        cart_empty: "Cart is empty",
        payment_success: "Payment Successful!",
        product_not_found: "Product not found",
        low_stock: "Low Stock",
        expired: "Expired",
        expiring_soon: "Expiring Soon"
    },
    fr: {
        dashboard: "Tableau de bord",
        pos: "Point de Vente",
        inventory: "Inventaire",
        transactions: "Transactions",
        logout: "Déconnexion",
        dashboard_overview: "Vue d'ensemble",
        search_placeholder: "Rechercher...",
        total_sales: "Ventes Totales",
        orders: "Commandes",
        customers: "Clients",
        recent_activity: "Activité Récente",
        view_all: "Voir tout",
        inventory_management: "Gestion des Stocks",
        add_product: "Ajouter Produit",
        current_order: "Commande Actuelle",
        pay_now: "Payer Maintenant",
        subtotal: "Sous-total",
        total: "Total",
        clear_cart: "Vider",
        items: "Articles",
        // Form
        add_new_product: "Nouveau Produit",
        edit_product: "Modifier Produit",
        barcode: "Code-barres",
        product_name: "Nom du Produit",
        category: "Catégorie",
        price: "Prix (DZD)",
        stock: "Quantité",
        unit: "Unité",
        expiry_date: "Date d'expiration",
        save_product: "Enregistrer",
        cancel: "Annuler",
        // Categories & Units
        cat_drinks: "Boissons",
        cat_snacks: "Snacks",
        cat_fresh: "Frais",
        cat_household: "Maison",
        cat_electronics: "Électronique",
        unit_pcs: "Pièce",
        unit_box: "Boîte",
        unit_kg: "Kg",
        // Alerts
        confirm_delete: "Voulez-vous vraiment supprimer ce produit ?",
        out_of_stock: "Rupture de stock !",
        max_stock: "Stock maximum atteint",
        cart_empty: "Le panier est vide",
        payment_success: "Paiement Réussi !",
        product_not_found: "Produit non trouvé",
        low_stock: "Stock Faible",
        expired: "Expiré",
        expiring_soon: "Expire Bientôt"
    },
    ar: {
        dashboard: "لوحة التحكم",
        pos: "نقطة البيع",
        inventory: "المخزون",
        transactions: "المعاملات",
        logout: "خروج",
        dashboard_overview: "نظرة عامة",
        search_placeholder: "بحث في النظام...",
        total_sales: "إجمالي المبيعات",
        orders: "الطلبات",
        customers: "الزبائن",
        recent_activity: "النشاط الأخير",
        view_all: "عرض الكل",
        inventory_management: "إدارة المخزون",
        add_product: "إضافة منتج",
        current_order: "الطلب الحالي",
        pay_now: "دفع الآن",
        subtotal: "المجموع الفرعي",
        total: "الإجمالي",
        clear_cart: "مسح السلة",
        items: "عناصر",
        // Form
        add_new_product: "إضافة منتج جديد",
        edit_product: "تعديل المنتج",
        barcode: "الباركود",
        product_name: "اسم المنتج",
        category: "الفئة",
        price: "السعر (DZD)",
        stock: "الكمية",
        unit: "الوحدة",
        expiry_date: "تاريخ الانتهاء",
        save_product: "حفظ المنتج",
        cancel: "إلغاء",
        // Categories & Units
        cat_drinks: "مشروبات",
        cat_snacks: "وجبات خفيفة",
        cat_fresh: "طازج",
        cat_household: "منزلي",
        cat_electronics: "إلكترونيات",
        unit_pcs: "قطعة",
        unit_box: "علبة",
        unit_kg: "كيلوغرام",
        // Alerts
        confirm_delete: "هل أنت متأكد من حذف هذا المنتج؟",
        out_of_stock: "نفذت الكمية!",
        max_stock: "تم الوصول للحد الأقصى",
        cart_empty: "السلة فارغة",
        payment_success: "تم الدفع بنجاح!",
        product_not_found: "المنتج غير موجود",
        low_stock: "مخزون منخفض",
        expired: "منتهي الصلاحية",
        expiring_soon: "ينتهي قريباً"
    }
};

let currentLang = 'en';

function changeLanguage(lang) {
    currentLang = lang;
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Refresh Dynamic Views to apply translations
    renderProductsTable();
    renderPosProducts();
    renderCart();
    updateDashboard(); // Labels in dashboard might need update
}

// --- Product Management System ---

// Initial Data / State
// Initial Data / State
let products = JSON.parse(localStorage.getItem('products')) || [
    { id: 101, barcode: '123456', name: 'Cola Can 330ml', category: 'Drinks', price: 75.00, stock: 120, unit: 'pcs', expiry: '' },
    { id: 102, barcode: '654321', name: 'Orange Juice 1L', category: 'Drinks', price: 250.00, stock: 45, unit: 'pcs', expiry: '2026-06-01' },
    { id: 103, barcode: '112233', name: 'Potato Chips', category: 'Snacks', price: 120.00, stock: 3, unit: 'pcs', expiry: '' }, // Low Stock Test
    { id: 104, barcode: '445566', name: 'Chocolate Bar', category: 'Snacks', price: 90.00, stock: 85, unit: 'box', expiry: '2025-05-15' },
    { id: 105, barcode: '778899', name: 'Fresh Apple (kg)', category: 'Fresh', price: 300.00, stock: 30, unit: 'kg', expiry: '2026-02-05' } // Expiring Soon Test
];

function formatCurrency(amount) {
    return `${parseFloat(amount).toFixed(2)} DZD`;
}

function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
    renderProductsTable();
    renderPosProducts();
}

function renderProductsTable() {
    const container = document.querySelector('#view-products .table-container');

    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <p>No products found.</p>
            </div>`;
        return;
    }

    let html = `
    <table class="modern-table">
        <thead>
            <tr>
                <th data-i18n="barcode">ID/Barcode</th>
                <th data-i18n="product_name">Product Name</th>
                <th data-i18n="category">Category</th>
                <th data-i18n="price">Price</th>
                <th data-i18n="stock">Stock</th>
                <th data-i18n="expiry_date">Expiry</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>`;

    products.forEach(p => {
        // Expiry Logic
        let expiryStatus = '';
        if (p.expiry) {
            const daysUntil = Math.ceil((new Date(p.expiry) - new Date()) / (1000 * 60 * 60 * 24));
            if (daysUntil < 0) {
                expiryStatus = `<span class="badge-expiry expired">${translations[currentLang].expired}</span>`;
            } else if (daysUntil <= 7) {
                expiryStatus = `<span class="badge-expiry warning">${translations[currentLang].expiring_soon}</span>`;
            } else {
                expiryStatus = `<small>${p.expiry}</small>`;
            }
        } else {
            expiryStatus = '-';
        }

        // Stock Logic
        let stockStyle = '';
        let stockLabel = p.stock;
        if (p.stock < 5) {
            stockStyle = 'color: var(--danger); font-weight: bold;';
            stockLabel += ` <i class="fa-solid fa-triangle-exclamation" title="${translations[currentLang].low_stock}"></i>`;
        }

        // Unit Label matching translation
        const unitKey = `unit_${p.unit || 'pcs'}`;
        const unitLabel = translations[currentLang][unitKey] || p.unit;

        html += `
            <tr>
                <td>#${p.id} <br><small class="text-muted">${p.barcode || '-'}</small></td>
                <td>
                    <div style="font-weight: 500;">${p.name}</div>
                </td>
                <td><span class="status-badge warning" style="color:var(--text-muted); background:#f1f5f9;">
                    ${translations[currentLang][`cat_${p.category.toLowerCase()}`] || p.category}
                </span></td>
                <td style="font-weight:600;">${formatCurrency(p.price)} / ${unitLabel}</td>
                <td style="${stockStyle}">${stockLabel}</td>
                <td>${expiryStatus}</td>
                <td>
                    <button class="icon-btn" onclick="editProduct(${p.id})"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-btn" onclick="deleteProduct(${p.id})" style="color:var(--danger);"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

// Modal Functions
const productModal = document.getElementById('product-modal');
const productForm = document.getElementById('product-form');

function openProductModal(isEdit = false) {
    productModal.classList.add('show');
    if (!isEdit) {
        document.getElementById('modal-title').innerText = 'Add New Product';
        productForm.reset();
        document.getElementById('product-id').value = '';
        document.getElementById('product-barcode').focus();
    }
}

function closeProductModal() {
    productModal.classList.remove('show');
}

window.onclick = function (event) {
    if (event.target == productModal) {
        closeProductModal();
    }
}

// Form Submission
productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('product-id').value;
    const barcode = document.getElementById('product-barcode').value;
    const name = document.getElementById('product-name').value;
    const category = document.getElementById('product-category').value;
    const unit = document.getElementById('product-unit').value; // New
    const expiry = document.getElementById('product-expiry').value; // New
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);

    if (id) {
        // Edit existing
        const index = products.findIndex(p => p.id == id);
        if (index > -1) {
            products[index] = { ...products[index], barcode, name, category, price, stock, unit, expiry };
        }
    } else {
        // Add new
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 101;
        products.push({ id: newId, barcode, name, category, price, stock, unit, expiry });
    }

    saveProducts();
    closeProductModal();
});

function editProduct(id) {
    const p = products.find(p => p.id === id);
    if (!p) return;

    document.getElementById('modal-title').innerText = translations[currentLang].edit_product;
    document.getElementById('product-id').value = p.id;
    document.getElementById('product-barcode').value = p.barcode || '';
    document.getElementById('product-name').value = p.name;
    document.getElementById('product-category').value = p.category;
    document.getElementById('product-unit').value = p.unit || 'pcs'; // New
    document.getElementById('product-expiry').value = p.expiry || ''; // New
    document.getElementById('product-price').value = p.price;
    document.getElementById('product-stock').value = p.stock;

    openProductModal(true);
}

function deleteProduct(id) {
    if (confirm(translations[currentLang].confirm_delete)) {
        products = products.filter(p => p.id !== id);
        saveProducts();
    }
}

// POS Functions (Placeholder for now)
function renderPosProducts() {
    const grid = document.querySelector('.products-grid');
    if (!grid) return;

    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="addToCart(${p.id})">
            <div class="product-img"><i class="fa-solid fa-basket-shopping" style="color:#cbd5e1;"></i></div>
            <h4>${p.name}</h4>
            <div class="price">${formatCurrency(p.price)}</div>
        </div>
    `).join('');
}

// Update initApp to call render functions
const originalInitApp = window.initApp;
window.initApp = function () {
    setupNavigation();
    updateDate();
    renderProductsTable();
    renderPosProducts();
    console.log("SuperMarket OS Initialized with Products");
}




// --- POS System ---

let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (product.stock <= 0) {
        alert("Out of Stock!");
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.qty < product.stock) {
            existingItem.qty++;
        } else {
            alert("Max stock reached for this item");
        }
    } else {
        cart.push({ ...product, qty: 1 });
    }

    renderCart();
}

function renderCart() {
    const cartContainer = document.querySelector('.cart-items');
    const totalEl = document.querySelector('.total-amount');
    const subtotalEl = document.querySelector('.total-row span:last-child'); // First total-row is subtotal

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align:center; padding: 2rem; color: var(--text-muted);">
                <i class="fa-solid fa-cart-shopping" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                <p>Cart is Empty</p>
            </div>
        `;
        totalEl.innerText = "0.00 DZD";
        if (subtotalEl) subtotalEl.innerText = "0.00 DZD";
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div style="flex:1;">
                    <h5 style="margin-bottom:0.2rem;">${item.name}</h5>
                    <small style="color:var(--text-muted);">${formatCurrency(item.price)}</small>
                </div>
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <button class="btn-icon" style="width:24px; height:24px;" onclick="updateQty(${item.id}, -1)">-</button>
                    <span style="font-weight:600; font-size:0.9rem;">${item.qty}</span>
                    <button class="btn-icon" style="width:24px; height:24px;" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
                <div style="width:80px; text-align:right; font-weight:600;">
                    ${formatCurrency(itemTotal)}
                </div>
            </div>
        `;
    });

    cartContainer.innerHTML = html;
    const formattedTotal = formatCurrency(total);
    totalEl.innerText = formattedTotal;
    if (subtotalEl) subtotalEl.innerText = formattedTotal;
}

function updateQty(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        const item = cart[itemIndex];
        const product = products.find(p => p.id === id);

        // Determine step based on unit
        let step = 1;
        if (product && product.unit === 'kg') {
            step = 0.5; // Change by 0.5kg for weight items
        }

        const newQty = item.qty + (change * step);

        if (newQty <= 0) {
            cart.splice(itemIndex, 1);
        } else {
            // Check stock
            if (product && newQty > product.stock) {
                alert(translations[currentLang].max_stock);
                return;
            }
            cart[itemIndex].qty = parseFloat(newQty.toFixed(2)); // Avoid float errors
        }
        renderCart();
    }
}

// Clear Cart Button
document.querySelector('.cart-header .btn-icon.danger').addEventListener('click', () => {
    if (confirm('Clear Cart?')) {
        cart = [];
        renderCart();
    }
});

// Category Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.innerText;
        filterPosProducts(category);
    });
});

function filterPosProducts(category) {
    const grid = document.querySelector('.products-grid');
    let filtered = products;

    if (category !== 'All') {
        filtered = products.filter(p => p.category === category);
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="addToCart(${p.id})">
            <div class="product-img"><i class="fa-solid fa-basket-shopping" style="color:#cbd5e1;"></i></div>
            <h4>${p.name}</h4>
            <div class="price">${formatCurrency(p.price)} <small>/${translations[currentLang][`unit_${p.unit || 'pcs'}`] || p.unit || 'pcs'}</small></div>
            <div style="font-size:0.75rem; color:${p.stock < 5 ? 'var(--danger)' : 'var(--text-muted)'}; margin-top:0.5rem; font-weight: ${p.stock < 5 ? 'bold' : 'normal'};">
                ${p.stock < 5 ? `<i class="fa-solid fa-exclamation-circle"></i> ` : ''} 
                ${translations[currentLang].stock}: ${p.stock}
            </div>
        </div>
    `).join('');
}

// POS Barcode Scanner Listener
const posBarcodeInput = document.getElementById('pos-barcode-input');
if (posBarcodeInput) {
    posBarcodeInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const barcode = this.value.trim();
            if (barcode) {
                const product = products.find(p => p.barcode === barcode);
                if (product) {
                    addToCart(product.id);
                    this.value = ''; // Clear after adding

                    // Optional: Visual feedback
                    this.style.borderColor = 'var(--success)';
                    setTimeout(() => this.style.borderColor = 'var(--primary-color)', 500);
                } else {
                    alert('Product not found with barcode: ' + barcode);
                    this.value = '';
                }
            }
        }
    });
}

// Checkout & Transactions
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

document.querySelector('.btn-checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    // Process Sale
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const newTransaction = {
        id: 'TRX-' + (1000 + transactions.length + 1),
        customer: 'Walk-in Customer', // Default for now
        amount: totalAmount,
        status: 'Completed',
        date: new Date().toISOString(),
        items: [...cart]
    };

    // Update Stock
    cart.forEach(item => {
        const productIndex = products.findIndex(p => p.id === item.id);
        if (productIndex > -1) {
            products[productIndex].stock -= item.qty;
        }
    });

    // Save Data
    transactions.unshift(newTransaction);
    // Keep only last 50 transactions
    if (transactions.length > 50) transactions.pop();

    localStorage.setItem('transactions', JSON.stringify(transactions));
    saveProducts(); // This saves products with updated stock

    // Reset UI
    cart = [];
    renderCart();
    alert(`Payment Successful! Total: ${formatCurrency(totalAmount)}`);
    updateDashboard(); // Refresh stats
});

// --- Dashboard Logic ---

function updateDashboard() {
    // Calculate Stats
    const totalSales = transactions.reduce((sum, t) => sum + t.amount, 0);
    const transactionCount = transactions.length; // Or filter by "today" if strictly needed
    const totalCustomers = transactionCount; // Simplification

    // Update Cards
    document.querySelector('.stat-card.primary .value').innerText = formatCurrency(totalSales);
    document.querySelector('.stat-card.secondary .value').innerText = transactionCount;
    document.querySelector('.stat-card.accent .value').innerText = totalCustomers;

    // Update Recent Transactions Table
    const tbody = document.querySelector('.content-section tbody');
    if (!tbody) return;

    const recent = transactions.slice(0, 5);
    tbody.innerHTML = recent.map(t => {
        const date = new Date(t.date);
        const timeAgo = Math.floor((new Date() - date) / 60000); // minutes
        let timeStr = timeAgo < 1 ? 'Just now' : timeAgo < 60 ? `${timeAgo} mins ago` : 'Today';

        return `
            <tr>
                <td>#${t.id}</td>
                <td>${t.customer}</td>
                <td>${formatCurrency(t.amount)}</td>
                <td><span class="status-badge success">${t.status}</span></td>
                <td>${timeStr}</td>
            </tr>
        `;
    }).join('');
}

// Override Init again to include dashboard update
window.initApp = function () {
    setupNavigation();
    updateDate();
    renderProductsTable();
    renderPosProducts();
    updateDashboard();
    console.log("SuperMarket OS Fully Loaded");
}
