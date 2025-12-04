// ProductDetailPage.js - Product Detail Logic
import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { getProductById } from '../api/productsApi.js';
import { addToCart } from '../utils/cart.js';
import { formatPrice } from '../utils/formatPrice.js';

// Render header and footer
document.getElementById('header').innerHTML = Header();
document.getElementById('footer').innerHTML = Footer();

const detailContainer = document.getElementById('product-detail');
const loadingElement = document.getElementById('detail-loading');

const getProductIdFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
};

const renderProductDetail = (product) => {
  const createdDate = product.createdAt ? new Date(product.createdAt) : null;

  detailContainer.innerHTML = `
    <div class="product-detail-card">
      <div class="product-detail-image-wrapper">
        <img src="${product.image || '/placeholder.jpg'}" alt="${product.name}">
      </div>
      <div class="product-detail-info">
        <h1>${product.name}</h1>
        <p class="product-detail-price">${formatPrice(product.price)}</p>

        <div class="product-detail-meta">
          ${product.cate_id ? `<p><strong>Danh mục:</strong> ${product.cate_id}</p>` : ''}
          ${
            createdDate
              ? `<p><strong>Ngày tạo:</strong> ${createdDate.toLocaleDateString('vi-VN')}</p>`
              : ''
          }
        </div>

        <div class="product-detail-actions">
          <button id="btn-add-to-cart-detail" class="btn btn-primary">
            <span class="btn-icon">🛒</span>
            Thêm vào giỏ hàng
          </button>
          <a href="/product.html" class="btn btn-outline">← Quay lại danh sách</a>
        </div>

        <div class="product-detail-description">
          <h3>Mô tả sản phẩm</h3>
          <p>${product.detail || 'Chưa có mô tả cho sản phẩm này.'}</p>
        </div>
      </div>
    </div>
  `;

  // Gắn event cho nút thêm vào giỏ
  const addToCartBtn = document.getElementById('btn-add-to-cart-detail');
  addToCartBtn.addEventListener('click', () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      1
    );

    // Sử dụng notification giống ProductItem
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('productAddedToCart');
      window.dispatchEvent(event);
    }
  });
};

const showError = (message) => {
  detailContainer.innerHTML = `
    <div style="text-align: center; padding: var(--spacing-2xl);">
      <p style="font-size: 1.25rem; color: #ef4444;">${message}</p>
      <a href="/product.html" class="btn btn-outline" style="margin-top: 1rem;">← Quay lại danh sách</a>
    </div>
  `;
};

const init = async () => {
  const productId = getProductIdFromUrl();

  if (!productId) {
    loadingElement.style.display = 'none';
    detailContainer.style.display = 'block';
    showError('Không tìm thấy sản phẩm. Thiếu tham số ID trên đường dẫn.');
    return;
  }

  try {
    const product = await getProductById(productId);
    loadingElement.style.display = 'none';
    detailContainer.style.display = 'block';
    renderProductDetail(product);
  } catch (error) {
    console.error('Error loading product detail:', error);
    loadingElement.style.display = 'none';
    detailContainer.style.display = 'block';
    showError('Đã có lỗi xảy ra khi tải chi tiết sản phẩm.');
  }
};

init();


