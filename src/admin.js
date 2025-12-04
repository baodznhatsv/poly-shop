// Admin.js - Admin Dashboard Main Logic
import { AdminDashboard } from './pages/AdminDashboard.js';
import { AdminProducts } from './pages/AdminProducts.js';
import { AdminOrders } from './pages/AdminOrders.js';
import { AdminCategories } from './pages/AdminCategories.js';

// Get admin content container
const adminContent = document.getElementById('admin-content');

// Page router
const pages = {
    dashboard: AdminDashboard,
    categories: AdminCategories,
    products: AdminProducts,
    orders: AdminOrders,
};

// Load page function
const loadPage = (pageName) => {
    const PageComponent = pages[pageName];

    if (PageComponent) {
        adminContent.innerHTML = '';
        PageComponent(adminContent);

        // Update active menu item
        document.querySelectorAll('.menu-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });
    }
};

// Handle menu clicks
document.querySelectorAll('.menu-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        window.location.hash = page;
        loadPage(page);
    });
});

// Handle initial load and hash changes
const handleHashChange = () => {
    const hash = window.location.hash.slice(1) || 'dashboard';
    loadPage(hash);
};

window.addEventListener('hashchange', handleHashChange);

// Initialize
handleHashChange();
