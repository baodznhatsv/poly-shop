// Categories API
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
    orderBy,
} from 'firebase/firestore';

const COLLECTION_NAME = 'categories';

// Lấy tất cả danh mục
export const getAllCategories = async () => {
    try {
        const q = query(collection(db, COLLECTION_NAME), orderBy('name', 'asc'));
        const querySnapshot = await getDocs(q);
        const categories = [];
        querySnapshot.forEach((doc) => {
            categories.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        return categories;
    } catch (error) {
        console.error('Error getting categories:', error);
        throw error;
    }
};

// Lấy danh mục theo ID
export const getCategoryById = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            };
        } else {
            throw new Error('Category not found');
        }
    } catch (error) {
        console.error('Error getting category:', error);
        throw error;
    }
};

// Thêm danh mục mới
export const createCategory = async (categoryData) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...categoryData,
            createdAt: new Date().toISOString(),
        });
        return {
            id: docRef.id,
            ...categoryData,
        };
    } catch (error) {
        console.error('Error creating category:', error);
        throw error;
    }
};

// Cập nhật danh mục
export const updateCategory = async (id, categoryData) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            ...categoryData,
            updatedAt: new Date().toISOString(),
        });
        return {
            id,
            ...categoryData,
        };
    } catch (error) {
        console.error('Error updating category:', error);
        throw error;
    }
};

// Xóa danh mục
export const deleteCategory = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await deleteDoc(docRef);
        return { success: true, id };
    } catch (error) {
        console.error('Error deleting category:', error);
        throw error;
    }
};
