// Header Component
import { getCartCount } from '../utils/cart';

export const Header = () => {
    const cartCount = getCartCount();

    return `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a href="/index.html">
              <h1>Poly<span>Shop</span></h1>
            </a>
          </div>
          
          <nav class="nav">
            <ul class="nav-list">
              <li><a href="/index.html" class="nav-link">Trang chủ</a></li>
              <li><a href="/product.html" class="nav-link">Sản phẩm</a></li>
              <li><a href="/cart.html" class="nav-link cart-link">
                <i class="cart-icon">🛒</i>
                Giỏ hàng
                ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}
              </a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  `;
};

export const updateCartBadge = () => {
    const cartBadge = document.querySelector('.cart-badge');
    const cartCount = getCartCount();

    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'inline-block' : 'none';
    } else if (cartCount > 0) {
        const cartLink = document.querySelector('.cart-link');
        if (cartLink) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = cartCount;
            cartLink.appendChild(badge);
        }
    }
};

// Lắng nghe sự kiện cập nhật giỏ hàng
if (typeof window !== 'undefined') {
    window.addEventListener('cartUpdated', updateCartBadge);
}
