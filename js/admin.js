// ===================================
// QuestionHub - Admin Panel JS
// ===================================

// Check if admin is logged in
function checkAdminAuth() {
    if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = 'admin-login.html';
    }
}

// Logout function
function adminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminUsername');
    window.location.href = 'admin-login.html';
}

// Get admin username
function getAdminUsername() {
    return sessionStorage.getItem('adminUsername') || 'Admin';
}

// Load admin dashboard
function loadAdminDashboard() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    // Calculate stats
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total.total, 0);
    const totalPapers = samplePapers.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // Update stats
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalPapers').textContent = totalPapers;
    document.getElementById('avgOrderValue').textContent = formatCurrency(avgOrderValue);
    
    // Load recent orders
    loadRecentOrders(orders);
    
    // Load popular papers
    loadPopularPapers();
    
    // Load charts
    loadRevenueChart(orders);
}

// Load recent orders
function loadRecentOrders(orders) {
    const container = document.getElementById('recentOrders');
    if (!container) return;
    
    const recent = orders.slice(-5).reverse();
    
    if (recent.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--gray);">No orders yet</td></tr>';
        return;
    }
    
    container.innerHTML = recent.map(order => `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>${order.items.length} item(s)</td>
            <td><strong>${formatCurrency(order.total.total)}</strong></td>
            <td><span class="badge badge-success">Completed</span></td>
        </tr>
    `).join('');
}

// Load popular papers
function loadPopularPapers() {
    const container = document.getElementById('popularPapers');
    if (!container) return;
    
    const popular = samplePapers.filter(p => p.popular).slice(0, 5);
    
    container.innerHTML = popular.map(paper => `
        <tr>
            <td><strong>${paper.code}</strong></td>
            <td>${paper.title}</td>
            <td>${paper.subject}</td>
            <td>${formatCurrency(paper.price)}</td>
        </tr>
    `).join('');
}

// Load revenue chart (simple bar chart simulation)
function loadRevenueChart(orders) {
    // Group orders by month
    const monthlyData = {};
    
    orders.forEach(order => {
        const month = new Date(order.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        monthlyData[month] = (monthlyData[month] || 0) + order.total.total;
    });
    
    // If no data, show placeholder
    if (Object.keys(monthlyData).length === 0) {
        const chartContainer = document.getElementById('revenueChart');
        if (chartContainer) {
            chartContainer.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 2rem;">No revenue data available yet</p>';
        }
    }
}

// Load all papers for management
function loadAdminPapers() {
    const container = document.getElementById('papersTable');
    if (!container) return;
    
    container.innerHTML = samplePapers.map(paper => `
        <tr>
            <td><strong>${paper.code}</strong></td>
            <td>${paper.title}</td>
            <td>${paper.subject}</td>
            <td>${paper.university}</td>
            <td>${paper.year}</td>
            <td>${formatCurrency(paper.price)}</td>
            <td>${paper.pages}</td>
            <td>
                <span class="badge ${paper.popular ? 'badge-success' : 'badge-primary'}">
                    ${paper.popular ? 'Popular' : 'Regular'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editPaper('${paper.id}')" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePaper('${paper.id}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Edit paper
function editPaper(paperId) {
    const paper = samplePapers.find(p => p.id === paperId);
    if (!paper) return;
    
    alert(`Demo: Edit Paper\n\nPaper: ${paper.title}\nCode: ${paper.code}\n\nIn production, this would open an edit form with all paper details.`);
}

// Delete paper
function deletePaper(paperId) {
    const paper = samplePapers.find(p => p.id === paperId);
    if (!paper) return;
    
    if (confirm(`Are you sure you want to delete "${paper.title}"?\n\nThis action cannot be undone.`)) {
        alert('Demo: Paper deletion would be processed in production.');
    }
}

// Show add paper modal
function showAddPaperModal() {
    const modal = document.getElementById('addPaperModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// Close modal
function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.classList.remove('active'));
}

// Handle add paper form
function handleAddPaper(event) {
    event.preventDefault();
    
    alert('Demo: Paper added successfully!\n\nIn production, this would:\n1. Upload the PDF file to cloud storage\n2. Save paper metadata to database\n3. Generate secure download URL\n4. Update the papers list');
    
    closeModal();
    document.getElementById('addPaperForm').reset();
}

// Load all orders for admin
function loadAdminOrders() {
    const container = document.getElementById('allOrdersTable');
    if (!container) return;
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    if (orders.length === 0) {
        container.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray); padding: 2rem;">No orders yet</td></tr>';
        return;
    }
    
    container.innerHTML = orders.reverse().map(order => `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${new Date(order.date).toLocaleString()}</td>
            <td>student@example.com</td>
            <td>${order.items.length} item(s)</td>
            <td><strong>${formatCurrency(order.total.total)}</strong></td>
            <td>
                <span class="badge badge-success">
                    <i class="fas fa-check-circle"></i> Completed
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewOrderDetails('${order.id}')" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// View order details
function viewOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    let details = `Order #${order.id}\n`;
    details += `Date: ${new Date(order.date).toLocaleString()}\n`;
    details += `\nItems:\n`;
    order.items.forEach((item, i) => {
        details += `${i + 1}. ${item.title} - ${formatCurrency(item.price)}\n`;
    });
    details += `\nSubtotal: ${formatCurrency(order.total.subtotal)}\n`;
    details += `Tax (18%): ${formatCurrency(order.total.tax)}\n`;
    details += `Total: ${formatCurrency(order.total.total)}\n`;
    
    alert(details);
}

// Filter papers
function filterPapers() {
    const search = document.getElementById('paperSearch').value.toLowerCase();
    const subject = document.getElementById('subjectFilterAdmin').value;
    
    const rows = document.querySelectorAll('#papersTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const subjectCell = row.cells[2]?.textContent || '';
        
        const matchesSearch = text.includes(search);
        const matchesSubject = !subject || subjectCell === subject;
        
        row.style.display = (matchesSearch && matchesSubject) ? '' : 'none';
    });
}

// Filter orders
function filterOrders() {
    const search = document.getElementById('orderSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#allOrdersTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(search) ? '' : 'none';
    });
}

// Initialize admin pages
document.addEventListener('DOMContentLoaded', () => {
    // Check auth for admin pages
    if (window.location.pathname.includes('admin-') && !window.location.pathname.includes('admin-login')) {
        checkAdminAuth();
    }
    
    // Load admin username
    const usernameEl = document.getElementById('adminUsername');
    if (usernameEl) {
        usernameEl.textContent = getAdminUsername();
    }
    
    // Dashboard
    if (document.getElementById('totalRevenue')) {
        loadAdminDashboard();
    }
    
    // Papers management
    if (document.getElementById('papersTable')) {
        loadAdminPapers();
    }
    
    // Orders management
    if (document.getElementById('allOrdersTable')) {
        loadAdminOrders();
    }
});

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal();
    }
}
