// Products API
import { db } from '../firebase/firebase';
import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    orderBy,
    limit,
} from 'firebase/firestore';

const COLLECTION_NAME = 'products';

// Lấy tất cả sản phẩm
export const getAllProducts = async () => {
    try {
        const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return products;
    } catch (error) {
        console.error('Error getting products:', error);
        throw error;
    }
};

// Lấy sản phẩm theo danh mục
export const getProductsByCategory = async (categoryId) => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            where('cate_id', '==', categoryId),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return products;
    } catch (error) {
        console.error('Error getting products by category:', error);
        throw error;
    }
};

// Lấy sản phẩm theo ID
export const getProductById = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            };
        } else {
            throw new Error('Product not found');
        }
    } catch (error) {
        console.error('Error getting product:', error);
        throw error;
    }
};

// Lấy sản phẩm mới nhất
export const getLatestProducts = async (limitCount = 8) => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            orderBy('createdAt', 'desc'),
            limit(limitCount)
        );
        const querySnapshot = await getDocs(q);
        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return products;
    } catch (error) {
        console.error('Error getting latest products:', error);
        throw error;
    }
};

// Thêm sản phẩm mới
export const createProduct = async (productData) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...productData,
            createdAt: new Date().toISOString(),
        });
        return {
            id: docRef.id,
            ...productData,
        };
    } catch (error) {
        console.error('Error creating product:', error);
        throw error;
    }
};

// Cập nhật sản phẩm
export const updateProduct = async (id, productData) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            ...productData,
            updatedAt: new Date().toISOString(),
        });
        return {
            id,
            ...productData,
        };
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Xóa sản phẩm
export const deleteProduct = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await deleteDoc(docRef);
        return { success: true, id };
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};
