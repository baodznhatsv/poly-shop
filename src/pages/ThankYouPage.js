// ThankYouPage.js - Thank You Page Logic
import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';

// Read order_id and success flag from URL
const urlParams = new URLSearchParams(window.location.search);
const isSuccess = urlParams.get('success') === 'true';

// Only render thank you content when success flag is present
if (!isSuccess) {
  // If not success page, do nothing (so this file có thể được include chung trong checkout.html)
  // và không ảnh hưởng đến trang checkout bình thường.
} else {
  // Render header and footer
  document.getElementById('header').innerHTML = Header();
  document.getElementById('footer').innerHTML = Footer();

  const orderId = urlParams.get('order_id');
  const container = document.querySelector('.checkout-section') ||
    document.querySelector('.thankyou-section') ||
    document.querySelector('main') ||
    document.body;

  container.innerHTML = `
  <div class="container" style="text-align: center; padding: var(--spacing-2xl, 4rem) 0;">
    <div style="font-size: 5rem; margin-bottom: var(--spacing-lg, 1.5rem);">✅</div>
    <h1 style="font-size: 2.5rem; margin-bottom: var(--spacing-lg, 1.5rem); color: var(--dark, #111827);">
      Đặt hàng thành công!
    </h1>
    <p style="font-size: 1.25rem; color: var(--gray, #6b7280); margin-bottom: var(--spacing-sm, 0.75rem);">
      Cảm ơn bạn đã đặt hàng tại PolyShop
    </p>
    ${orderId
        ? `<p style="color: var(--gray, #6b7280); margin-bottom: var(--spacing-xl, 2rem);">
             Mã đơn hàng: <strong>${orderId}</strong>
           </p>`
        : `<p style="color: var(--gray, #6b7280); margin-bottom: var(--spacing-xl, 2rem);">
             Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ với bạn sớm nhất để xác nhận.
           </p>`
    }
    <div style="display: flex; flex-wrap: wrap; gap: var(--spacing-md, 1rem); justify-content: center;">
      <a href="/index.html" class="btn btn-primary">Về trang chủ</a>
      <a href="/product.html" class="btn btn-outline">Tiếp tục mua sắm</a>
    </div>
  </div>
`;
}
