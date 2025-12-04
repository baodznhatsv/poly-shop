// Product Item Component
import { formatPrice } from '../utils/formatPrice';
import { addToCart } from '../utils/cart';

export const ProductItem = (product) => {
    return `
    <div class="product-item" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image || '/placeholder.jpg'}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">
          <button class="btn-quick-view" onclick="viewProduct('${product.id}')">
            Xem nhanh
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <button class="btn-add-cart" onclick="handleAddToCart('${product.id}', '${product.name}', ${product.price}, '${product.image || ''}')">
          <span class="btn-icon">🛒</span>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  `;
};

// Hàm xử lý thêm vào giỏ hàng (global)
window.handleAddToCart = (id, name, price, image) => {
    const product = { id, name, price, image };
    addToCart(product, 1);

    // Hiển thị thông báo
    showNotification('Đã thêm sản phẩm vào giỏ hàng!', 'success');
};

// Hàm xem chi tiết sản phẩm (global)
window.viewProduct = (productId) => {
    window.location.href = `/product-detail.html?id=${productId}`;
};

// Hàm hiển thị thông báo
const showNotification = (message, type = 'info') => {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Thêm vào body
    document.body.appendChild(notification);

    // Hiển thị
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Ẩn và xóa sau 3 giây
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
};
