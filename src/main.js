// Main.js - Homepage Logic
import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';
import { ProductItem } from './components/ProductItem.js';
import { getLatestProducts } from './api/productsApi.js';

// Render header and footer
document.getElementById('header').innerHTML = Header();
document.getElementById('footer').innerHTML = Footer();

// Load latest products
const loadProducts = async () => {
    const loading = document.getElementById('loading');
    const productsGrid = document.getElementById('products-grid');

    try {
        const products = await getLatestProducts(8);

        loading.style.display = 'none';

        if (products.length === 0) {
            productsGrid.innerHTML = '<p style="text-align: center; color: var(--gray); grid-column: 1/-1;">Chưa có sản phẩm nào</p>';
            return;
        }

        productsGrid.innerHTML = products.map(product => ProductItem(product)).join('');
    } catch (error) {
        console.error('Error loading products:', error);
        loading.style.display = 'none';
        productsGrid.innerHTML = '<p style="text-align: center; color: #ef4444; grid-column: 1/-1;">Đã có lỗi xảy ra khi tải sản phẩm</p>';
    }
};

// Initialize
loadProducts();
