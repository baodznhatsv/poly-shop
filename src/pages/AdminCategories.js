// AdminCategories.js - Categories Management
import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from '../api/categoriesApi.js';

let categories = [];

export const AdminCategories = async (container) => {
    container.innerHTML = `
    <div class="admin-header">
      <h1 class="admin-title">Quản lý danh mục</h1>
      <button class="btn btn-primary" onclick="openCategoryModal()">
        ➕ Thêm danh mục
      </button>
    </div>
    
    <div id="loading" class="loading">
      <div class="spinner"></div>
    </div>
    
    <div id="categories-content"></div>
    
    <!-- Modal -->
    <div id="category-modal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title" id="modal-title">Thêm danh mục</h3>
        </div>
        <div class="modal-body">
          <form id="category-form">
            <input type="hidden" id="category-id">
            <div class="form-group">
              <label class="form-label" for="category-name">Tên danh mục *</label>
              <input type="text" id="category-name" class="form-input" required>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="closeCategoryModal()">Hủy</button>
          <button type="submit" form="category-form" class="btn btn-primary" id="save-btn">Lưu</button>
        </div>
      </div>
    </div>
  `;

    await loadCategories();
    setupEventListeners();
};

const loadCategories = async () => {
    const loading = document.getElementById('loading');
    const content = document.getElementById('categories-content');

    try {
        categories = await getAllCategories();

        loading.style.display = 'none';
        content.innerHTML = `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên danh mục</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            ${categories.map(cat => `
              <tr>
                <td>${cat.id.substring(0, 8)}</td>
                <td>${cat.name}</td>
                <td>
                  <div class="action-btns">
                    <button class="btn-sm btn-edit" onclick="editCategory('${cat.id}')">✏️ Sửa</button>
                    <button class="btn-sm btn-delete" onclick="deleteCategory_('${cat.id}')">🗑️ Xóa</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    } catch (error) {
        console.error('Error loading categories:', error);
        loading.style.display = 'none';
        content.innerHTML = '<p style="color: #ef4444;">Đã có lỗi xảy ra</p>';
    }
};

const setupEventListeners = () => {
    const form = document.getElementById('category-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('category-id').value;
        const name = document.getElementById('category-name').value;
        const saveBtn = document.getElementById('save-btn');

        saveBtn.disabled = true;
        saveBtn.textContent = 'Đang lưu...';

        try {
            if (id) {
                await updateCategory(id, { name });
            } else {
                await createCategory({ name });
            }

            closeCategoryModal();
            await loadCategories();
        } catch (error) {
            console.error('Error saving category:', error);
            alert('Đã có lỗi xảy ra!');
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Lưu';
        }
    });
};

// Global functions
window.openCategoryModal = () => {
    document.getElementById('category-id').value = '';
    document.getElementById('category-name').value = '';
    document.getElementById('modal-title').textContent = 'Thêm danh mục';
    document.getElementById('category-modal').classList.add('active');
};

window.closeCategoryModal = () => {
    document.getElementById('category-modal').classList.remove('active');
};

window.editCategory = (id) => {
    const category = categories.find(c => c.id === id);
    if (category) {
        document.getElementById('category-id').value = category.id;
        document.getElementById('category-name').value = category.name;
        document.getElementById('modal-title').textContent = 'Sửa danh mục';
        document.getElementById('category-modal').classList.add('active');
    }
};

window.deleteCategory_ = async (id) => {
    if (confirm('Bạn có chắc muốn xóa danh mục này?')) {
        try {
            await deleteCategory(id);
            await loadCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            alert('Đã có lỗi xảy ra!');
        }
    }
};
