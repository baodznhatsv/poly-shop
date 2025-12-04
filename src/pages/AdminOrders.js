// AdminOrders.js - Orders Management
import { getAllOrders, updateOrderStatus } from '../api/ordersApi.js';
import { getOrderDetailsByOrderId } from '../api/orderDetailsApi.js';
import { getProductById } from '../api/productsApi.js';
import { formatPrice } from '../utils/formatPrice.js';

let orders = [];

export const AdminOrders = async (container) => {
    container.innerHTML = `
    <div class="admin-header">
      <h1 class="admin-title">Quản lý đơn hàng</h1>
    </div>
    
    <div id="loading" class="loading">
      <div class="spinner"></div>
    </div>
    
    <div id="orders-content"></div>
    
    <!-- Order Details Modal -->
    <div id="order-modal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">Chi tiết đơn hàng</h3>
        </div>
        <div class="modal-body" id="order-details">
          <!-- Order details will be loaded here -->
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="closeOrderModal()">Đóng</button>
        </div>
      </div>
    </div>
  `;

    await loadOrders();
};

const loadOrders = async () => {
    const loading = document.getElementById('loading');
    const content = document.getElementById('orders-content');

    try {
        orders = await getAllOrders();

        loading.style.display = 'none';
        content.innerHTML = `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Ngày đặt</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map(order => `
              <tr>
                <td>${order.id.substring(0, 8)}</td>
                <td>${order.customer_name}</td>
                <td>${order.customer_email}</td>
                <td>${order.customer_phone_number}</td>
                <td>${new Date(order.created_date).toLocaleDateString('vi-VN')}</td>
                <td>
                  <select class="form-select" style="padding: var(--spacing-sm); font-size: 0.875rem;" 
                          onchange="updateStatus('${order.id}', this.value)">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
                    <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                  </select>
                </td>
                <td>
                  <button class="btn-sm btn-edit" onclick="viewOrderDetails('${order.id}')">👁️ Xem</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    } catch (error) {
        console.error('Error loading orders:', error);
        loading.style.display = 'none';
        content.innerHTML = '<p style="color: #ef4444;">Đã có lỗi xảy ra</p>';
    }
};

// Global functions
window.updateStatus = async (orderId, newStatus) => {
    try {
        await updateOrderStatus(orderId, newStatus);
        await loadOrders();
    } catch (error) {
        console.error('Error updating order status:', error);
        alert('Đã có lỗi xảy ra!');
    }
};

window.viewOrderDetails = async (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    try {
        const orderDetails = await getOrderDetailsByOrderId(orderId);

        // Fetch product details
        const detailsWithProducts = await Promise.all(
            orderDetails.map(async (detail) => {
                try {
                    const product = await getProductById(detail.product_id);
                    return { ...detail, product };
                } catch (error) {
                    console.error('Error fetching product:', error);
                    return { ...detail, product: { name: 'Unknown', image: '' } };
                }
            })
        );

        const total = detailsWithProducts.reduce(
            (sum, detail) => sum + detail.quantity * detail.unit_price,
            0
        );

        document.getElementById('order-details').innerHTML = `
      <div style="margin-bottom: var(--spacing-lg);">
        <h4>Thông tin khách hàng</h4>
        <p><strong>Tên:</strong> ${order.customer_name}</p>
        <p><strong>Email:</strong> ${order.customer_email}</p>
        <p><strong>Số điện thoại:</strong> ${order.customer_phone_number}</p>
        <p><strong>Địa chỉ:</strong> ${order.customer_address}</p>
        <p><strong>Ngày đặt:</strong> ${new Date(order.created_date).toLocaleString('vi-VN')}</p>
        <p><strong>Trạng thái:</strong> <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></p>
      </div>
      
      <div>
        <h4>Sản phẩm đã đặt</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Hình ảnh</th>
              <th>Sản phẩm</th>
              <th>Số lượng</th>
              <th>Đơn giá</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            ${detailsWithProducts.map(detail => `
              <tr>
                <td>
                  <img src="${detail.product.image || '/placeholder.jpg'}" 
                       class="product-img" alt="${detail.product.name}">
                </td>
                <td>${detail.product.name}</td>
                <td>${detail.quantity}</td>
                <td>${formatPrice(detail.unit_price)}</td>
                <td><strong>${formatPrice(detail.quantity * detail.unit_price)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="4" style="text-align: right;"><strong>Tổng cộng:</strong></td>
              <td><strong style="font-size: 1.25rem; color: var(--secondary);">${formatPrice(total)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;

        document.getElementById('order-modal').classList.add('active');
    } catch (error) {
        console.error('Error loading order details:', error);
        alert('Đã có lỗi xảy ra!');
    }
};

window.closeOrderModal = () => {
    document.getElementById('order-modal').classList.remove('active');
};
