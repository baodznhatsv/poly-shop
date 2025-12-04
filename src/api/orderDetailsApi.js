// Order Details API
import { db } from '../firebase/firebase';
import {
    collection,
    getDocs,
    addDoc,
    query,
    where,
} from 'firebase/firestore';

const COLLECTION_NAME = 'order_details';

// Lấy chi tiết đơn hàng theo order_id
export const getOrderDetailsByOrderId = async (orderId) => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            where('order_id', '==', orderId)
        );
        const querySnapshot = await getDocs(q);
        const orderDetails = [];
        querySnapshot.forEach((doc) => {
            orderDetails.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return orderDetails;
    } catch (error) {
        console.error('Error getting order details:', error);
        throw error;
    }
};

// Thêm chi tiết đơn hàng
export const createOrderDetail = async (orderDetailData) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...orderDetailData,
            createdAt: new Date().toISOString(),
        });
        return {
            id: docRef.id,
            ...orderDetailData,
        };
    } catch (error) {
        console.error('Error creating order detail:', error);
        throw error;
    }
};

// Thêm nhiều chi tiết đơn hàng cùng lúc
export const createMultipleOrderDetails = async (orderId, items) => {
    try {
        const promises = items.map((item) =>
            addDoc(collection(db, COLLECTION_NAME), {
                order_id: orderId,
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: item.unit_price,
                createdAt: new Date().toISOString(),
            })
        );

        const results = await Promise.all(promises);
        return results.map((docRef, index) => ({
            id: docRef.id,
            ...items[index],
        }));
    } catch (error) {
        console.error('Error creating multiple order details:', error);
        throw error;
    }
};
