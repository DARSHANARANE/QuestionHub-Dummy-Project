// ===================================
// QuestionHub - Student Portal JS
// ===================================

// Load featured papers on homepage
function loadFeaturedPapers() {
    const container = document.getElementById('featuredPapers');
    if (!container) return;
    
    const featured = samplePapers.filter(p => p.popular).slice(0, 6);
    
    container.innerHTML = featured.map(paper => `
        <div class="paper-card">
            <div class="paper-card-image">
                <i class="fas fa-file-alt"></i>
            </div>
            <div class="paper-card-content">
                <h3 class="paper-card-title">${paper.title}</h3>
                <div class="paper-card-meta">
                    <span><i class="fas fa-book"></i> ${paper.subject}</span>
                    <span><i class="fas fa-calendar"></i> ${paper.year}</span>
                </div>
                <div class="paper-card-meta">
                    <span><i class="fas fa-university"></i> ${paper.university}</span>
                    <span><i class="fas fa-file-pdf"></i> ${paper.pages} pages</span>
                </div>
                <p style="color: var(--gray); font-size: 0.875rem; margin: 0.5rem 0;">
                    ${paper.description.substring(0, 80)}...
                </p>
                <div class="card-footer" style="margin-top: 1rem; padding-top: 1rem;">
                    <div class="paper-card-price">${formatCurrency(paper.price)}</div>
                    <button class="btn btn-primary btn-sm" onclick="addToCart('${paper.id}')">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load all papers with filters
function loadPapers() {
    const container = document.getElementById('papersGrid');
    if (!container) return;
    
    // Get filter values
    const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const subject = document.getElementById('subjectFilter')?.value || '';
    const year = document.getElementById('yearFilter')?.value || '';
    const university = document.getElementById('universityFilter')?.value || '';
    const sort = document.getElementById('sortFilter')?.value || 'recent';
    
    // Filter papers
    let filtered = samplePapers.filter(paper => {
        const matchesSearch = !search || 
            paper.title.toLowerCase().includes(search) || 
            paper.code.toLowerCase().includes(search) ||
            paper.description.toLowerCase().includes(search);
        const matchesSubject = !subject || paper.subject === subject;
        const matchesYear = !year || paper.year.toString() === year;
        const matchesUniversity = !university || paper.university === university;
        
        return matchesSearch && matchesSubject && matchesYear && matchesUniversity;
    });
    
    // Sort papers
    if (sort === 'popular') {
        filtered.sort((a, b) => b.popular - a.popular);
    } else if (sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => b.year - a.year);
    }
    
    // Update results count
    const countEl = document.getElementById('resultsCount');
    if (countEl) {
        countEl.textContent = filtered.length;
    }
    
    // Render papers
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <div style="font-size: 4rem; color: var(--gray-light); margin-bottom: 1rem;">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No papers found</h3>
                <p style="color: var(--gray);">Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(paper => `
        <div class="paper-card">
            <div class="paper-card-image">
                <i class="fas fa-file-alt"></i>
            </div>
            <div class="paper-card-content">
                ${paper.popular ? '<span class="badge badge-success" style="margin-bottom: 0.5rem;">Popular</span>' : ''}
                <h3 class="paper-card-title">${paper.title}</h3>
                <div class="paper-card-meta">
                    <span><i class="fas fa-bookmark"></i> ${paper.code}</span>
                    <span><i class="fas fa-calendar"></i> ${paper.year}</span>
                </div>
                <div class="paper-card-meta">
                    <span><i class="fas fa-book"></i> ${paper.subject}</span>
                    <span><i class="fas fa-file-pdf"></i> ${paper.pages}p</span>
                </div>
                <div class="paper-card-meta">
                    <span><i class="fas fa-university"></i> ${paper.university}</span>
                </div>
                <p style="color: var(--gray); font-size: 0.875rem; margin: 0.5rem 0;">
                    ${paper.description.substring(0, 100)}...
                </p>
                <div class="card-footer" style="margin-top: 1rem; padding-top: 1rem;">
                    <div class="paper-card-price">${formatCurrency(paper.price)}</div>
                    <button class="btn btn-primary btn-sm" onclick="addToCart('${paper.id}')">
                        <i class="fas fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load cart items
function loadCart() {
    const cart = getCart();
    const itemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!itemsContainer) return;
    
    if (cart.length === 0) {
        itemsContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        document.getElementById('checkoutBtn').disabled = true;
        return;
    }
    
    itemsContainer.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    
    itemsContainer.innerHTML = cart.map(paper => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas fa-file-alt"></i>
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-title">${paper.title}</h4>
                <div class="cart-item-meta">
                    <span><i class="fas fa-bookmark"></i> ${paper.code}</span> • 
                    <span><i class="fas fa-book"></i> ${paper.subject}</span> • 
                    <span><i class="fas fa-university"></i> ${paper.university}</span>
                </div>
            </div>
            <div style="text-align: right;">
                <div class="cart-item-price">${formatCurrency(paper.price)}</div>
                <button class="btn btn-sm btn-danger mt-2" onclick="removeFromCart('${paper.id}')">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');
    
    // Update summary
    const totals = calculateTotal(cart);
    document.getElementById('itemCount').textContent = cart.length;
    document.getElementById('subtotal').textContent = formatCurrency(totals.subtotal);
    document.getElementById('tax').textContent = formatCurrency(totals.tax);
    document.getElementById('total').textContent = formatCurrency(totals.total);
}

// Load checkout page
function loadCheckout() {
    const cart = getCart();
    const orderItemsContainer = document.getElementById('orderItems');
    
    if (!orderItemsContainer) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    orderItemsContainer.innerHTML = cart.map(paper => `
        <div style="padding: 0.75rem; border-bottom: 1px solid var(--gray-light);">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                <strong style="font-size: 0.875rem;">${paper.title}</strong>
                <strong>${formatCurrency(paper.price)}</strong>
            </div>
            <div style="font-size: 0.75rem; color: var(--gray);">
                ${paper.code} • ${paper.subject}
            </div>
        </div>
    `).join('');
    
    // Update totals
    const totals = calculateTotal(cart);
    document.getElementById('subtotal').textContent = formatCurrency(totals.subtotal);
    document.getElementById('tax').textContent = formatCurrency(totals.tax);
    document.getElementById('total').textContent = formatCurrency(totals.total);
}

// Load orders page
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const container = document.getElementById('ordersContainer');
    
    if (!container) return;
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; background: white; border-radius: var(--border-radius); box-shadow: var(--box-shadow);">
                <div style="font-size: 5rem; color: var(--gray-light); margin-bottom: 1rem;">
                    <i class="fas fa-receipt"></i>
                </div>
                <h3>No orders yet</h3>
                <p style="color: var(--gray); margin-bottom: 2rem;">Start shopping for question papers</p>
                <a href="browse.html" class="btn btn-primary">
                    <i class="fas fa-search"></i> Browse Papers
                </a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.reverse().map(order => `
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                <div>
                    <h3>Order #${order.id}</h3>
                    <p style="color: var(--gray); font-size: 0.875rem;">
                        <i class="fas fa-calendar"></i> ${new Date(order.date).toLocaleString()}
                    </p>
                </div>
                <span class="badge badge-success">
                    <i class="fas fa-check-circle"></i> Completed
                </span>
            </div>
            
            <div style="background: var(--gray-lighter); padding: 1rem; border-radius: var(--border-radius); margin-bottom: 1rem;">
                ${order.items.map(item => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>${item.title}</span>
                        <strong>${formatCurrency(item.price)}</strong>
                    </div>
                `).join('')}
                <div style="border-top: 2px solid white; padding-top: 0.5rem; margin-top: 0.5rem; display: flex; justify-content: space-between;">
                    <strong>Total (incl. tax)</strong>
                    <strong style="color: var(--primary-color);">${formatCurrency(order.total.total)}</strong>
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem;">
                <a href="download.html?order=${order.id}" class="btn btn-primary">
                    <i class="fas fa-download"></i> Download Papers
                </a>
                <button class="btn btn-outline" onclick="alert('Demo: Invoice would be downloaded')">
                    <i class="fas fa-file-invoice"></i> Download Invoice
                </button>
            </div>
        </div>
    `).join('');
}

// Load download page
function loadDownloadPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('order');
    
    if (!orderId) {
        window.location.href = 'orders.html';
        return;
    }
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        window.location.href = 'orders.html';
        return;
    }
    
    document.getElementById('orderId').textContent = order.id;
    document.getElementById('orderDate').textContent = new Date(order.date).toLocaleString();
    document.getElementById('orderTotal').textContent = formatCurrency(order.total.total);
    
    const container = document.getElementById('downloadItems');
    if (container) {
        container.innerHTML = order.items.map(item => `
            <div class="card">
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <div style="width: 80px; height: 80px; background: linear-gradient(135deg, var(--primary-light) 0%, var(--secondary-color) 100%); border-radius: var(--border-radius); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; flex-shrink: 0;">
                        <i class="fas fa-file-pdf"></i>
                    </div>
                    <div style="flex: 1;">
                        <h4 style="margin-bottom: 0.5rem;">${item.title}</h4>
                        <p style="color: var(--gray); font-size: 0.875rem; margin-bottom: 0.5rem;">
                            <i class="fas fa-bookmark"></i> ${item.code} • 
                            <i class="fas fa-book"></i> ${item.subject} • 
                            <i class="fas fa-file-pdf"></i> ${item.pages} pages
                        </p>
                        <span class="badge badge-primary">PDF Format</span>
                    </div>
                    <button class="btn btn-success" onclick="downloadPaper('${item.id}', '${item.title}')">
                        <i class="fas fa-download"></i> Download
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Download paper (demo)
function downloadPaper(paperId, title) {
    const btn = event.target;
    const originalHtml = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
        }, 2000);
        
        alert(`Demo Mode: In production, "${title}" would be downloaded as a PDF file.\n\nThe file would be securely served from cloud storage with temporary access.`);
    }, 1500);
}

// Initialize functions based on page
document.addEventListener('DOMContentLoaded', () => {
    // Homepage
    if (document.getElementById('featuredPapers')) {
        loadFeaturedPapers();
    }
    
    // Browse page
    if (document.getElementById('papersGrid')) {
        loadPapers();
    }
    
    // Cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
    
    // Orders page
    if (document.getElementById('ordersContainer')) {
        loadOrders();
    }
    
    // Download page
    if (window.location.pathname.includes('download.html')) {
        loadDownloadPage();
    }
});
