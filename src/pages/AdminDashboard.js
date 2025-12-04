// AdminDashboard.js - Dashboard Page
import { getAllProducts } from '../api/productsApi.js';
import { getAllOrders } from '../api/ordersApi.js';
import { getOrderDetailsByOrderId } from '../api/orderDetailsApi.js';
import { formatPrice } from '../utils/formatPrice.js';

export const AdminDashboard = async (container) => {
    container.innerHTML = `
    <div class="admin-header">
      <h1 class="admin-title">Tổng quan</h1>
    </div>
    
    <div id="stats-loading" class="loading">
      <div class="spinner"></div>
    </div>
    
    <div id="stats-content"></div>
  `;

    try {
        // Fetch data
        const [products, orders] = await Promise.all([
            getAllProducts(),
            getAllOrders(),
        ]);

        // Calculate statistics
        let totalRevenue = 0;
        let totalProductsSold = 0;

        // Get order details for revenue calculation
        for (const order of orders) {
            if (order.status === 'Completed') {
                const orderDetails = await getOrderDetailsByOrderId(order.id);
                orderDetails.forEach(detail => {
                    totalRevenue += detail.quantity * detail.unit_price;
                    totalProductsSold += detail.quantity;
                });
            }
        }

        const completedOrders = orders.filter(o => o.status === 'Completed').length;
        const pendingOrders = orders.filter(o => o.status === 'Pending').length;

        document.getElementById('stats-loading').style.display = 'none';
        document.getElementById('stats-content').innerHTML = `
      <div class="stats-grid">
        <div class="stat-card revenue">
          <div class="stat-icon">💰</div>
          <div class="stat-label">Doanh thu</div>
          <div class="stat-value">${formatPrice(totalRevenue)}</div>
        </div>
        
        <div class="stat-card orders">
          <div class="stat-icon">📦</div>
          <div class="stat-label">Đơn hàng</div>
          <div class="stat-value">${orders.length}</div>
          <p style="font-size: 0.875rem; color: var(--gray); margin-top: var(--spacing-sm);">
            ${pendingOrders} đang chờ xử lý
          </p>
        </div>
        
        <div class="stat-card products">
          <div class="stat-icon">🛍️</div>
          <div class="stat-label">Sản phẩm</div>
          <div class="stat-value">${products.length}</div>
        </div>
        
        <div class="stat-card customers">
          <div class="stat-icon">📊</div>
          <div class="stat-label">Sản phẩm đã bán</div>
          <div class="stat-value">${totalProductsSold}</div>
        </div>
      </div>
      
      <div class="data-table-container">
        <div class="table-header">
          <h3 class="table-title">Đơn hàng gần đây</h3>
        </div>
        
        <table class="data-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Ngày đặt</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            ${orders.slice(0, 10).map(order => `
              <tr>
                <td>${order.id.substring(0, 8)}</td>
                <td>${order.customer_name}</td>
                <td>${new Date(order.created_date).toLocaleDateString('vi-VN')}</td>
                <td>
                  <span class="status-badge status-${order.status.toLowerCase()}">
                    ${order.status}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    } catch (error) {
        console.error('Error loading dashboard:', error);
        document.getElementById('stats-loading').style.display = 'none';
        document.getElementById('stats-content').innerHTML = `
      <p style="text-align: center; color: #ef4444;">Đã có lỗi xảy ra khi tải dữ liệu</p>
    `;
    }
};
