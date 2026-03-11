// ===================================
// QuestionHub - Main JavaScript
// ===================================

// Sample Question Papers Data
const samplePapers = [
    {
        id: 'QP001',
        title: 'Advanced Mathematics Final Exam',
        code: 'MATH301',
        subject: 'Mathematics',
        year: 2024,
        university: 'MIT',
        price: 299,
        pages: 15,
        description: 'Comprehensive final exam covering calculus, linear algebra, and differential equations.',
        popular: true
    },
    {
        id: 'QP002',
        title: 'Quantum Physics Midterm',
        code: 'PHYS401',
        subject: 'Physics',
        year: 2023,
        university: 'Stanford',
        price: 349,
        pages: 12,
        description: 'Midterm examination on quantum mechanics and wave theory.',
        popular: true
    },
    {
        id: 'QP003',
        title: 'Organic Chemistry Lab Practical',
        code: 'CHEM201',
        subject: 'Chemistry',
        year: 2024,
        university: 'Harvard',
        price: 199,
        pages: 10,
        description: 'Laboratory practical questions covering organic reactions and synthesis.',
        popular: false
    },
    {
        id: 'QP004',
        title: 'Data Structures & Algorithms',
        code: 'CS201',
        subject: 'Computer Science',
        year: 2024,
        university: 'MIT',
        price: 399,
        pages: 18,
        description: 'Comprehensive exam on DSA including trees, graphs, sorting, and dynamic programming.',
        popular: true
    },
    {
        id: 'QP005',
        title: 'Database Management Systems',
        code: 'CS301',
        subject: 'Computer Science',
        year: 2023,
        university: 'Stanford',
        price: 299,
        pages: 14,
        description: 'Questions on SQL, normalization, transactions, and database design.',
        popular: true
    },
    {
        id: 'QP006',
        title: 'Cell Biology and Genetics',
        code: 'BIO301',
        subject: 'Biology',
        year: 2024,
        university: 'Harvard',
        price: 249,
        pages: 11,
        description: 'Comprehensive exam covering cellular processes and genetic mechanisms.',
        popular: false
    },
    {
        id: 'QP007',
        title: 'English Literature - Shakespeare',
        code: 'ENG201',
        subject: 'English',
        year: 2023,
        university: 'Oxford',
        price: 199,
        pages: 8,
        description: 'Analysis questions on Shakespearean plays and sonnets.',
        popular: false
    },
    {
        id: 'QP008',
        title: 'Modern World History',
        code: 'HIST301',
        subject: 'History',
        year: 2024,
        university: 'Cambridge',
        price: 229,
        pages: 12,
        description: 'Essay questions on 20th century global events and movements.',
        popular: false
    },
    {
        id: 'QP009',
        title: 'Microeconomics Theory',
        code: 'ECON201',
        subject: 'Economics',
        year: 2024,
        university: 'MIT',
        price: 279,
        pages: 13,
        description: 'Questions on market structures, game theory, and consumer behavior.',
        popular: true
    },
    {
        id: 'QP010',
        title: 'Macroeconomics Policy',
        code: 'ECON301',
        subject: 'Economics',
        year: 2023,
        university: 'Stanford',
        price: 299,
        pages: 15,
        description: 'Analysis of fiscal and monetary policy, GDP, and inflation.',
        popular: false
    },
    {
        id: 'QP011',
        title: 'Classical Mechanics',
        code: 'PHYS201',
        subject: 'Physics',
        year: 2024,
        university: 'MIT',
        price: 319,
        pages: 16,
        description: 'Problems on Newtonian mechanics, energy, and momentum.',
        popular: true
    },
    {
        id: 'QP012',
        title: 'Thermodynamics',
        code: 'PHYS301',
        subject: 'Physics',
        year: 2023,
        university: 'Harvard',
        price: 289,
        pages: 14,
        description: 'Questions on heat, entropy, and thermodynamic cycles.',
        popular: false
    },
    {
        id: 'QP013',
        title: 'Inorganic Chemistry',
        code: 'CHEM301',
        subject: 'Chemistry',
        year: 2024,
        university: 'Oxford',
        price: 259,
        pages: 11,
        description: 'Coordination chemistry, periodic trends, and inorganic reactions.',
        popular: false
    },
    {
        id: 'QP014',
        title: 'Operating Systems',
        code: 'CS401',
        subject: 'Computer Science',
        year: 2024,
        university: 'Stanford',
        price: 379,
        pages: 17,
        description: 'Process management, memory management, and file systems.',
        popular: true
    },
    {
        id: 'QP015',
        title: 'Computer Networks',
        code: 'CS402',
        subject: 'Computer Science',
        year: 2023,
        university: 'MIT',
        price: 359,
        pages: 16,
        description: 'OSI model, TCP/IP, routing protocols, and network security.',
        popular: true
    },
    {
        id: 'QP016',
        title: 'Linear Algebra',
        code: 'MATH201',
        subject: 'Mathematics',
        year: 2024,
        university: 'Stanford',
        price: 279,
        pages: 13,
        description: 'Vectors, matrices, eigenvalues, and linear transformations.',
        popular: false
    },
    {
        id: 'QP017',
        title: 'Probability & Statistics',
        code: 'MATH401',
        subject: 'Mathematics',
        year: 2023,
        university: 'Harvard',
        price: 309,
        pages: 14,
        description: 'Probability distributions, hypothesis testing, and regression.',
        popular: true
    },
    {
        id: 'QP018',
        title: 'Molecular Biology',
        code: 'BIO401',
        subject: 'Biology',
        year: 2024,
        university: 'Cambridge',
        price: 269,
        pages: 12,
        description: 'DNA, RNA, protein synthesis, and molecular techniques.',
        popular: false
    },
    {
        id: 'QP019',
        title: 'Romantic Poetry',
        code: 'ENG301',
        subject: 'English',
        year: 2024,
        university: 'Oxford',
        price: 219,
        pages: 9,
        description: 'Analysis of Wordsworth, Coleridge, and Byron.',
        popular: false
    },
    {
        id: 'QP020',
        title: 'Ancient Civilizations',
        code: 'HIST201',
        subject: 'History',
        year: 2023,
        university: 'Cambridge',
        price: 239,
        pages: 11,
        description: 'Egypt, Mesopotamia, Greece, and Rome.',
        popular: false
    },
    {
        id: 'QP021',
        title: 'Machine Learning Fundamentals',
        code: 'CS501',
        subject: 'Computer Science',
        year: 2024,
        university: 'MIT',
        price: 449,
        pages: 20,
        description: 'Supervised learning, neural networks, and model evaluation.',
        popular: true
    },
    {
        id: 'QP022',
        title: 'Differential Equations',
        code: 'MATH302',
        subject: 'Mathematics',
        year: 2024,
        university: 'Stanford',
        price: 329,
        pages: 15,
        description: 'ODEs, PDEs, and applications in physics and engineering.',
        popular: true
    },
    {
        id: 'QP023',
        title: 'Electromagnetism',
        code: 'PHYS302',
        subject: 'Physics',
        year: 2024,
        university: 'Harvard',
        price: 339,
        pages: 16,
        description: 'Electric fields, magnetic fields, and Maxwell\'s equations.',
        popular: false
    },
    {
        id: 'QP024',
        title: 'Physical Chemistry',
        code: 'CHEM401',
        subject: 'Chemistry',
        year: 2023,
        university: 'Oxford',
        price: 299,
        pages: 13,
        description: 'Chemical kinetics, thermodynamics, and quantum chemistry.',
        popular: false
    }
];

// Cart Management Functions
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(paperId) {
    const cart = getCart();
    const paper = samplePapers.find(p => p.id === paperId);
    
    if (!paper) {
        alert('Paper not found!');
        return;
    }
    
    // Check if already in cart
    if (cart.find(item => item.id === paperId)) {
        alert('This paper is already in your cart!');
        return;
    }
    
    cart.push(paper);
    saveCart(cart);
    alert('Paper added to cart successfully!');
}

function removeFromCart(paperId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== paperId);
    saveCart(cart);
    
    // Reload cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
}

function updateCartCount() {
    const cart = getCart();
    const countElements = document.querySelectorAll('#cartCount');
    countElements.forEach(el => {
        el.textContent = cart.length;
    });
}

function calculateTotal(cart) {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + tax;
    
    return {
        subtotal: subtotal,
        tax: tax,
        total: total
    };
}

// Format currency
function formatCurrency(amount) {
    return '₹' + amount.toFixed(2);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});
