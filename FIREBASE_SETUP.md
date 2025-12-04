# 🔥 Hướng dẫn cấu hình Firebase cho PolyShop

## Bước 1: Tạo Firebase Project

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** / **"Thêm dự án"**
3. Nhập tên project: `poly-shop` (hoặc tên bạn muốn)
4. Disable Google Analytics (không bắt buộc)
5. Click **"Create project"**

## Bước 2: Tạo Web App

1. Trong Firebase Console, click vào icon **Web** (`</>`)
2. Nhập App nickname: `poly-shop-web`
3. **KHÔNG** check vào "Also set up Firebase Hosting"
4. Click **"Register app"**
5. **Copy** đoạn `firebaseConfig` hiển thị

## Bước 3: Cấu hình trong code

1. Mở file `src/firebase/firebase.js`
2. Thay thế các giá trị `YOUR_...` bằng config của bạn:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDKkAZ_V9C3SurH6DL7vWpyDApE67xPMwY",
  authDomain: "poly-shop-2a766.firebaseapp.com",
  projectId: "poly-shop-2a766",
  storageBucket: "poly-shop-2a766.firebasestorage.app",
  messagingSenderId: "167107712638",
  appId: "1:167107712638:web:613f9d9b596bc08607aa2f",
  measurementId: "G-SP6D4JP300"
};
```

## Bước 4: Tạo Firestore Database

1. Trong Firebase Console, vào **"Firestore Database"**
2. Click **"Create database"**
3. Chọn **"Start in test mode"** (để dễ dàng test)
4. Chọn location: `asia-southeast1` hoặc gần nhất
5. Click **"Enable"**

## Bước 5: Tạo Collections

### Collection: `categories`

Click **"Start collection"**:
- Collection ID: `categories`
- Document ID: Auto-ID:xlNaHs72pp58WFiaNVdi
- Field: `name` (string) = "Điện thoại"

Thêm thêm categories:
- "Laptop"
- "Máy tính bảng"
- "Phụ kiện"

### Collection: `products`

Click **"Start collection"**:
- Collection ID: `products`
- Document ID: Auto-ID

Thêm sản phẩm mẫu:
```
name (string): "iPhone 15 Pro Max"
cate_id (string): [ID của category Điện thoại]
price (number): 29990000
detail (string): "Flagship mới nhất của Apple"
image (string): "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg"
createdAt (string): "2024-01-15T00:00:00.000Z"
```

### Collection: `orders`

Click **"Start collection"**:
- Collection ID: `orders`
- Document ID: Auto-ID

Collections này sẽ tự động được tạo khi có đơn hàng từ website.

### Collection: `order_details`

Collection này cũng sẽ tự động được tạo khi có đơn hàng.

## Bước 6: Cấu hình Security Rules (Optional)

Vào **"Firestore Database" > "Rules"**

Cho phép read/write tất cả (CHỈ dùng cho development):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: true;
    }
  }
}
```

**⚠️ LưU ý**: Đây chỉ cho development. Production nên có rules bảo mật chặt chẽ hơn.

## Bước 7: Test kết nối

1. Chạy dev server:
```bash
npm run dev
```

2. Mở browser tại `http://localhost:3000`
3. Kiểm tra Console (F12) xem có lỗi Firebase không
4. Vào trang Products - nếu hiển thị sản phẩm từ Firestore = thành công! ✅

## Bước 8: Thêm dữ liệu mẫu

Để test đầy đủ, thêm thêm sản phẩm vào Firestore hoặc dùng Admin Panel:

1. Truy cập `http://localhost:3000/admin.html`
2. Vào **"Danh mục"** - thêm categories
3. Vào **"Sản phẩm"** - thêm products với hình ảnh từ internet

## 🎯 URLs hình ảnh mẫu

Bạn có thể dùng các URL này cho hình ảnh sản phẩm:

**Điện thoại:**
- `https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg`
- `https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg`

**Laptop:**
- `https://cdn.tgdd.vn/Products/Images/44/309016/macbook-air-13-inch-m3-2024-thumb-600x600.jpg`
- `https://cdn.tgdd.vn/Products/Images/44/329140/dell-inspiron-15-3530-i5-71020714-thumb-600x600.jpg`

## ✅ Checklist

- [ ] Tạo Firebase project
- [ ] Tạo Web app và copy config
- [ ] Update `src/firebase/firebase.js`
- [ ] Tạo Firestore Database
- [ ] Tạo collection `categories`
- [ ] Tạo collection `products`
- [ ] Thêm ít nhất 2-3 categories
- [ ] Thêm ít nhất 4-5 products
- [ ] Chạy `npm run dev` và test

## 🆘 Troubleshooting

**Lỗi: "Firebase: Error (auth/api-key-not-valid)"**
→ Kiểm tra lại `apiKey` trong firebase.js

**Không hiển thị sản phẩm**
→ Kiểm tra Console (F12), xem có lỗi gì
→ Đảm bảo đã thêm sản phẩm vào Firestore

**Lỗi CORS**
→ Chạy qua Vite dev server (`npm run dev`), không mở file HTML trực tiếp

---

**🎉 Chúc bạn setup thành công!**
