// Footer Component

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Poly<span>Shop</span></h3>
            <p>Cửa hàng trực tuyến uy tín, chất lượng cao</p>
            <div class="social-links">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">📷</a>
              <a href="#" class="social-link">🐦</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Liên kết nhanh</h4>
            <ul class="footer-links">
              <li><a href="/index.html">Trang chủ</a></li>
              <li><a href="/product.html">Sản phẩm</a></li>
              <li><a href="/cart.html">Giỏ hàng</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Hỗ trợ khách hàng</h4>
            <ul class="footer-links">
              <li><a href="#">Hướng dẫn mua hàng</a></li>
              <li><a href="#">Chính sách đổi trả</a></li>
              <li><a href="#">Câu hỏi thường gặp</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Liên hệ</h4>
            <ul class="footer-contact">
              <li>📞 Hotline: 1900-xxxx</li>
              <li>✉️ Email: info@polyshop.com</li>
              <li>📍 Địa chỉ: Tòa nhà FPT Polytechnic</li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${currentYear} PolyShop. All rights reserved. Made with ❤️ by FPT Polytechnic Students</p>
        </div>
      </div>
    </footer>
  `;
};
