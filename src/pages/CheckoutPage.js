// CheckoutPage.js - Checkout Page Logic
import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { getCart, getCartTotal, clearCart } from '../utils/cart.js';
import { formatPrice } from '../utils/formatPrice.js';
import { createOrder } from '../api/ordersApi.js';
import { createMultipleOrderDetails } from '../api/orderDetailsApi.js';

// Render header and footer
document.getElementById('header').innerHTML = Header();
document.getElementById('footer').innerHTML = Footer();

const cart = getCart();
const urlParams = new URLSearchParams(window.location.search);
const isSuccess = urlParams.get('success') === 'true';

// If this is success page, don't run normal checkout guard logic
if (!isSuccess && cart.length === 0) {
    window.location.href = '/cart.html';
}

// Render order items
const renderOrderItems = () => {
    const orderItemsContainer = document.getElementById('order-items');
    const subtotal = getCartTotal();
    const shipping = 30000;
    const total = subtotal + shipping;

    orderItemsContainer.innerHTML = cart.map(item => `
    <div class="order-item">
      <img src="${item.image || '/placeholder.jpg'}" alt="${item.name}" class="order-item-image">
      <div class="order-item-info">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-qty">Số lượng: ${item.quantity}</div>
      </div>
      <div class="order-item-price">${formatPrice(item.price * item.quantity)}</div>
    </div>
  `).join('');

    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('total').textContent = formatPrice(total);
};

// Handle form submission
const checkoutForm = document.getElementById('checkout-form');
checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(checkoutForm);
    const orderData = {
        customer_name: formData.get('customer_name'),
        customer_email: formData.get('customer_email'),
        customer_phone_number: formData.get('customer_phone'),
        customer_address: formData.get('customer_address'),
        note: formData.get('note') || '',
        status: 'Pending',
    };

    const submitBtn = checkoutForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang xử lý...';

    try {
        // Create order
        const order = await createOrder(orderData);

        // Create order details
        const orderItems = cart.map(item => ({
            product_id: item.id,
            quantity: item.quantity,
            unit_price: item.price,
        }));

        await createMultipleOrderDetails(order.id, orderItems);

        // Clear cart
        clearCart();

        // Redirect to thank you page
        window.location.href = `/checkout.html?success=true&order_id=${order.id}`;
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Đã có lỗi xảy ra khi đặt hàng. Vui lòng thử lại!');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Đặt hàng';
    }
});

// Initialize order items display only when not on success view
if (!isSuccess) {
    renderOrderItems();
}
