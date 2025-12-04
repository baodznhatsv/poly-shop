# 🛍️ PolyShop - E-commerce Website

Dự án website thương mại điện tử được xây dựng với **Vite**, **Firebase Firestore**, và **Vanilla JavaScript**.

## ✨ Tính năng

### Phần khách hàng (User)
- 🏠 Trang chủ với sản phẩm mới nhất
- 📦 Danh sách sản phẩm với bộ lọc theo danh mục và sắp xếp
- 🛒 Giỏ hàng với LocalStorage
- 💳 Trang thanh toán với form thông tin khách hàng
- ✅ Xác nhận đơn hàng thành công

### Phần quản trị (Admin)
- 📊 Dashboard với thống kê tổng quan (doanh thu, đơn hàng, sản phẩm)
- 📁 Quản lý danh mục sản phẩm (CRUD)
- 📦 Quản lý sản phẩm (CRUD)
- 🛒 Quản lý đơn hàng và cập nhật trạng thái
- 📈 Thống kê sản phẩm đã bán và doanh thu

## 🚀 Cài đặt

### Bước 1: Clone project
```bash
cd poly-shop
```

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Cấu hình Firebase

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Tạo project mới
3. Tạo Firestore Database
4. Tạo các collections sau:
   - `categories` (id, name)
   - `products` (id, name, cate_id, price, detail, image, createdAt)
   - `orders` (id, customer_name, customer_email, customer_phone_number, customer_address, created_date, status)
   - `order_details` (order_id, product_id, quantity, unit_price)

5. Copy cấu hình Firebase vào file `src/firebase/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Bước 4: Chạy project

```bash
npm run dev
```

Project sẽ chạy tại: `http://localhost:3000`

## 🗂️ Cấu trúc dự án

```
poly-shop/
├── index.html              # Trang chủ
├── product.html            # Trang sản phẩm
├── cart.html               # Giỏ hàng
├── checkout.html           # Thanh toán
├── admin.html              # Trang quản trị
├── package.json
├── vite.config.js
│
└── src/
    ├── main.js             # JS trang chủ
    ├── admin.js            # JS quản trị
    │
    ├── api/                # API Services
    │   ├── axiosClient.js
    │   ├── categoriesApi.js
    │   ├── productsApi.js
    │   ├── ordersApi.js
    │   └── orderDetailsApi.js
    │
    ├── firebase/
    │   └── firebase.js     # Cấu hình Firebase
    │
    ├── components/         # Components
    │   ├── Header.js
    │   ├── Footer.js
    │   └── ProductItem.js
    │
    ├── pages/              # Pages
    │   ├── ProductsPage.js
    │   ├── CartPage.js
    │   ├── CheckoutPage.js
    │   ├── AdminDashboard.js
    │   ├── AdminCategories.js
    │   ├── AdminProducts.js
    │   └── AdminOrders.js
    │
    ├── utils/              # Utilities
    │   ├── formatPrice.js
    │   └── cart.js
    │
    └── styles/             # CSS
        ├── main.css
        └── admin.css
```

## 💻 Công nghệ sử dụng

- **Vite** - Build tool & Dev server
- **Firebase Firestore** - NoSQL Database
- **Vanilla JavaScript** - ES6+ modules
- **CSS3** - Modern styling với CSS variables, gradients, animations
- **Google Fonts** - Inter & Outfit

## 🎨 Design Features

- ✅ Modern gradient-based color palette
- ✅ Smooth animations và transitions
- ✅ Responsive design
- ✅ Glassmorphism effects
- ✅ Interactive hover states
- ✅ Beautiful notifications

## 📝 Hướng dẫn sử dụng

### Thêm dữ liệu mẫu vào Firebase

1. Vào Firebase Console > Firestore Database
2. Thêm categories:
   ```json
   {
     "id": "cat1",
     "name": "Điện thoại"
   }
   ```

3. Thêm products:
   ```json
   {
     "id": "prod1",
     "name": "iPhone 15 Pro Max",
     "cate_id": "cat1",
     "price": 29990000,
     "detail": "Sản phẩm mới nhất từ Apple",
     "image": "https://example.com/iphone.jpg",
     "createdAt": "2024-01-15T00:00:00.000Z"
   }
   ```

### Truy cập Admin Panel

1. Mở `http://localhost:3000/admin.html`
2. Sử dụng menu bên trái để điều hướng
3. Quản lý categories, products, orders

## 🛠️ Scripts

```bash
npm run dev      # Chạy dev server
npm run build    # Build production
npm run preview  # Preview production build
```

## 📌 Lưu ý quan trọng

1. **Firebase Security Rules**: Nhớ cấu hình security rules cho Firestore trong môi trường production
2. **Image URLs**: Sử dụng Firebase Storage hoặc CDN cho hình ảnh sản phẩm
3. **Authentication**: Có thể thêm Firebase Authentication cho admin panel
4. **Payment Gateway**: Tích hợp cổng thanh toán thực tế nếu cần

## 👨‍💻 Tác giả

Dự án assignment môn WEB501 - FPT Polytechnic

## 📄 License

MIT License - Free to use for educational purposes

---

Made with ❤️ by FPT Polytechnic Students
