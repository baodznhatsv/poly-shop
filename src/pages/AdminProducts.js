// AdminProducts.js - Products Management
import {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../api/productsApi.js';
import { getAllCategories } from '../api/categoriesApi.js';
import { formatPrice } from '../utils/formatPrice.js';

let products = [];
let categories = [];

export const AdminProducts = async (container) => {
    container.innerHTML = `
    <div class="admin-header">
      <h1 class="admin-title">Quản lý sản phẩm</h1>
      <button class="btn btn-primary" onclick="openProductModal()">
        ➕ Thêm sản phẩm
      </button>
    </div>
    
    <div id="loading" class="loading">
      <div class="spinner"></div>
    </div>
    
    <div id="products-content"></div>
    
    <!-- Modal -->
    <div id="product-modal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title" id="modal-title">Thêm sản phẩm</h3>
        </div>
        <div class="modal-body">
          <form id="product-form">
            <input type="hidden" id="product-id">
            
            <div class="form-group">
              <label class="form-label" for="product-name">Tên sản phẩm *</label>
              <input type="text" id="product-name" class="form-input" required>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="product-category">Danh mục *</label>
              <select id="product-category" class="form-select" required>
                <option value="">Chọn danh mục</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="product-price">Giá sản phẩm *</label>
              <input type="number" id="product-price" class="form-input" required min="0" step="1000">
            </div>
            
            <div class="form-group">
              <label class="form-label" for="product-image">URL hình ảnh</label>
              <input type="url" id="product-image" class="form-input" placeholder="https://example.com/image.jpg">
            </div>
            
            <div class="form-group">
              <label class="form-label" for="product-detail">Mô tả sản phẩm</label>
              <textarea id="product-detail" class="form-textarea"></textarea>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="closeProductModal()">Hủy</button>
          <button type="submit" form="product-form" class="btn btn-primary" id="save-btn">Lưu</button>
        </div>
      </div>
    </div>
  `;

    await loadData();
    setupEventListeners();
};

const loadData = async () => {
    const loading = document.getElementById('loading');
    const content = document.getElementById('products-content');

    try {
        [products, categories] = await Promise.all([
            getAllProducts(),
            getAllCategories(),
        ]);

        // Populate category select
        const categorySelect = document.getElementById('product-category');
        categorySelect.innerHTML = '<option value="">Chọn danh mục</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            categorySelect.appendChild(option);
        });

        loading.style.display = 'none';
        content.innerHTML = `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            ${products.map(prod => {
            const category = categories.find(c => c.id === prod.cate_id);
            return `
                <tr>
                  <td>
                    <img src="${prod.image || '/placeholder.jpg'}" class="product-img" alt="${prod.name}">
                  </td>
                  <td>${prod.name}</td>
                  <td>${category ? category.name : 'N/A'}</td>
                  <td>${formatPrice(prod.price)}</td>
                  <td>
                    <div class="action-btns">
                      <button class="btn-sm btn-edit" onclick="editProduct('${prod.id}')">✏️ Sửa</button>
                      <button class="btn-sm btn-delete" onclick="deleteProduct_('${prod.id}')">🗑️ Xóa</button>
                    </div>
                  </td>
                </tr>
              `;
        }).join('')}
          </tbody>
        </table>
      </div>
    `;
    } catch (error) {
        console.error('Error loading products:', error);
        loading.style.display = 'none';
        content.innerHTML = '<p style="color: #ef4444;">Đã có lỗi xảy ra</p>';
    }
};

const setupEventListeners = () => {
    const form = document.getElementById('product-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            cate_id: document.getElementById('product-category').value,
            price: parseFloat(document.getElementById('product-price').value),
            image: document.getElementById('product-image').value,
            detail: document.getElementById('product-detail').value,
        };

        const saveBtn = document.getElementById('save-btn');
        saveBtn.disabled = true;
        saveBtn.textContent = 'Đang lưu...';

        try {
            if (id) {
                await updateProduct(id, productData);
            } else {
                await createProduct(productData);
            }

            closeProductModal();
            await loadData();
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Đã có lỗi xảy ra!');
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Lưu';
        }
    });
};

// Global functions
window.openProductModal = () => {
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
    document.getElementById('modal-title').textContent = 'Thêm sản phẩm';
    document.getElementById('product-modal').classList.add('active');
};

window.closeProductModal = () => {
    document.getElementById('product-modal').classList.remove('active');
};

window.editProduct = (id) => {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.cate_id;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-image').value = product.image || '';
        document.getElementById('product-detail').value = product.detail || '';
        document.getElementById('modal-title').textContent = 'Sửa sản phẩm';
        document.getElementById('product-modal').classList.add('active');
    }
};

window.deleteProduct_ = async (id) => {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        try {
            await deleteProduct(id);
            await loadData();
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Đã có lỗi xảy ra!');
        }
    }
};
