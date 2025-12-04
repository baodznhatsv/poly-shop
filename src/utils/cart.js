// Shopping Cart Utility using LocalStorage

// Lấy giỏ hàng từ localStorage
export const getCart = () => {
    try {
        const cart = localStorage.getItem('poly_shop_cart');
        return cart ? JSON.parse(cart) : [];
    } catch (error) {
        console.error('Error getting cart:', error);
        return [];
    }
};

// Lưu giỏ hàng vào localStorage
export const saveCart = (cart) => {
    try {
        localStorage.setItem('poly_shop_cart', JSON.stringify(cart));
        // Dispatch custom event để các component khác có thể lắng nghe
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
        return true;
    } catch (error) {
        console.error('Error saving cart:', error);
        return false;
    }
};

// Thêm sản phẩm vào giỏ hàng
export const addToCart = (product, quantity = 1) => {
    const cart = getCart();
    const existingItemIndex = cart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
        // Sản phẩm đã có trong giỏ, tăng số lượng
        cart[existingItemIndex].quantity += quantity;
    } else {
        // Sản phẩm chưa có trong giỏ, thêm mới
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
        });
    }

    saveCart(cart);
    return cart;
};

// Cập nhật số lượng sản phẩm trong giỏ
export const updateCartItemQuantity = (productId, quantity) => {
    const cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        if (quantity <= 0) {
            // Xóa sản phẩm nếu số lượng <= 0
            cart.splice(itemIndex, 1);
        } else {
            cart[itemIndex].quantity = quantity;
        }
        saveCart(cart);
    }

    return cart;
};

// Xóa sản phẩm khỏi giỏ hàng
export const removeFromCart = (productId) => {
    const cart = getCart();
    const newCart = cart.filter(item => item.id !== productId);
    saveCart(newCart);
    return newCart;
};

// Xóa toàn bộ giỏ hàng
export const clearCart = () => {
    localStorage.removeItem('poly_shop_cart');
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: [] }));
    return [];
};

// Tính tổng số lượng sản phẩm trong giỏ
export const getCartCount = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
};

// Tính tổng tiền trong giỏ
export const getCartTotal = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Kiểm tra sản phẩm có trong giỏ không
export const isInCart = (productId) => {
    const cart = getCart();
    return cart.some(item => item.id === productId);
};

// Lấy số lượng của một sản phẩm trong giỏ
export const getItemQuantity = (productId) => {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
};
