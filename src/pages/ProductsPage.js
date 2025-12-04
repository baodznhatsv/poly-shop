// ProductsPage.js - Products Page Logic
import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { ProductItem } from '../components/ProductItem.js';
import { getAllProducts } from '../api/productsApi.js';
import { getAllCategories } from '../api/categoriesApi.js';

// Render header and footer
document.getElementById('header').innerHTML = Header();
document.getElementById('footer').innerHTML = Footer();

let allProducts = [];
let filteredProducts = [];

// Load categories for filter
const loadCategories = async () => {
    try {
        const categories = await getAllCategories();
        const categoryFilter = document.getElementById('category-filter');

        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categoryFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
};

// Load all products
const loadProducts = async () => {
    const loading = document.getElementById('loading');
    const productsGrid = document.getElementById('products-grid');

    try {
        allProducts = await getAllProducts();
        filteredProducts = [...allProducts];

        loading.style.display = 'none';
        renderProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        loading.style.display = 'none';
        productsGrid.innerHTML = '<p style="text-align: center; color: #ef4444; grid-column: 1/-1;">Đã có lỗi xảy ra khi tải sản phẩm</p>';
    }
};

// Render products
const renderProducts = () => {
    const productsGrid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');

    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noProducts.style.display = 'block';
        return;
    }

    productsGrid.style.display = 'grid';
    noProducts.style.display = 'none';
    productsGrid.innerHTML = filteredProducts.map(product => ProductItem(product)).join('');
};

// Filter products
const filterProducts = () => {
    const categoryId = document.getElementById('category-filter').value;
    const sortBy = document.getElementById('sort-filter').value;

    // Filter by category
    if (categoryId) {
        filteredProducts = allProducts.filter(p => p.cate_id === categoryId);
    } else {
        filteredProducts = [...allProducts];
    }

    // Sort products
    switch (sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            filteredProducts.sort((a, b) => {
                const dateA = new Date(a.createdAt || 0);
                const dateB = new Date(b.createdAt || 0);
                return dateB - dateA;
            });
            break;
    }

    renderProducts();
};

// Event listeners
document.getElementById('category-filter').addEventListener('change', filterProducts);
document.getElementById('sort-filter').addEventListener('change', filterProducts);

// Initialize
loadCategories();
loadProducts();
