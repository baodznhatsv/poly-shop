// Orders API
import { db } from '../firebase/firebase';
import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    doc,
    query,
    orderBy,
    where,
} from 'firebase/firestore';

const COLLECTION_NAME = 'orders';

// Lấy tất cả đơn hàng
export const getAllOrders = async () => {
    try {
        const q = query(collection(db, COLLECTION_NAME), orderBy('created_date', 'desc'));
        const querySnapshot = await getDocs(q);
        const orders = [];
        querySnapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return orders;
    } catch (error) {
        console.error('Error getting orders:', error);
        throw error;
    }
};

// Lấy đơn hàng theo ID
export const getOrderById = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            };
        } else {
            throw new Error('Order not found');
        }
    } catch (error) {
        console.error('Error getting order:', error);
        throw error;
    }
};

// Lấy đơn hàng theo status
export const getOrdersByStatus = async (status) => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            where('status', '==', status),
            orderBy('created_date', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const orders = [];
        querySnapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return orders;
    } catch (error) {
        console.error('Error getting orders by status:', error);
        throw error;
    }
};

// Tạo đơn hàng mới
export const createOrder = async (orderData) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...orderData,
            created_date: new Date().toISOString(),
            status: orderData.status || 'Pending',
        });
        return {
            id: docRef.id,
            ...orderData,
        };
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Cập nhật trạng thái đơn hàng
export const updateOrderStatus = async (id, status) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            status,
            updatedAt: new Date().toISOString(),
        });
        return {
            id,
            status,
        };
    } catch (error) {
        console.error('Error updating order status:', error);
        throw error;
    }
};

// Cập nhật đơn hàng
export const updateOrder = async (id, orderData) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            ...orderData,
            updatedAt: new Date().toISOString(),
        });
        return {
            id,
            ...orderData,
        };
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
};
