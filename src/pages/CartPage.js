// CartPage.js - Shopping Cart Page Logic
import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { getCart, updateCartItemQuantity, removeFromCart, getCartTotal } from '../utils/cart.js';
import { formatPrice } from '../utils/formatPrice.js';

// Render header and footer
document.getElementById('header').innerHTML = Header();
document.getElementById('footer').innerHTML = Footer();

// Render cart
const renderCart = () => {
    const cart = getCart();
    const cartContent = document.getElementById('cart-content');

    if (cart.length === 0) {
        cartContent.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h2>Giỏ hàng của bạn đang trống</h2>
        <p style="color: var(--gray); margin-bottom: var(--spacing-xl);">Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm</p>
        <a href="/product.html" class="btn btn-primary">Tiếp tục mua sắm</a>
      </div>
    `;
        return;
    }

    const subtotal = getCartTotal();
    const shipping = 30000;
    const total = subtotal + shipping;

    cartContent.innerHTML = `
    <div class="cart-container">
      <div class="cart-items">
        <h2>Sản phẩm trong giỏ</h2>
        ${cart.map(item => `
          <div class="cart-item" data-product-id="${item.id}">
            <img src="${item.image || '/placeholder.jpg'}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
              <h3 class="cart-item-name">${item.name}</h3>
              <p class="cart-item-price">${formatPrice(item.price)}</p>
              <div class="quantity-control">
                <button class="qty-btn" onclick="decreaseQty('${item.id}')">-</button>
                <input type="number" class="qty-input" value="${item.quantity}" min="1" onchange="updateQty('${item.id}', this.value)">
                <button class="qty-btn" onclick="increaseQty('${item.id}')">+</button>
                <button class="btn-remove" onclick="removeItem('${item.id}')">Xóa</button>
              </div>
            </div>
            <div>
              <strong>${formatPrice(item.price * item.quantity)}</strong>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="cart-summary">
        <h3 class="summary-title">Tóm tắt đơn hàng</h3>
        <div class="summary-row">
          <span>Tạm tính:</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Phí vận chuyển:</span>
          <span>${formatPrice(shipping)}</span>
        </div>
        <div class="summary-total">
          <span>Tổng cộng:</span>
          <span class="summary-total-value">${formatPrice(total)}</span>
        </div>
        <a href="/checkout.html" class="btn btn-primary" style="width: 100%; margin-top: var(--spacing-lg); text-align: center;">
          Tiến hành thanh toán
        </a>
        <a href="/product.html" class="btn btn-outline" style="width: 100%; margin-top: var(--spacing-md); text-align: center;">
          Tiếp tục mua sắm
        </a>
      </div>
    </div>
  `;
};

// Global functions for cart actions
window.increaseQty = (productId) => {
    const cart = getCart();
    const item = cart.find(p => p.id === productId);
    if (item) {
        updateCartItemQuantity(productId, item.quantity + 1);
        renderCart();
    }
};

window.decreaseQty = (productId) => {
    const cart = getCart();
    const item = cart.find(p => p.id === productId);
    if (item && item.quantity > 1) {
        updateCartItemQuantity(productId, item.quantity - 1);
        renderCart();
    }
};

window.updateQty = (productId, newQty) => {
    const quantity = parseInt(newQty);
    if (quantity > 0) {
        updateCartItemQuantity(productId, quantity);
        renderCart();
    }
};

window.removeItem = (productId) => {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        removeFromCart(productId);
        renderCart();
    }
};

// Listen for cart updates
window.addEventListener('cartUpdated', renderCart);

// Initialize
renderCart();
