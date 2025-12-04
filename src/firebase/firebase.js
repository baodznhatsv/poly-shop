// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// TODO: Replace với Firebase config của bạn từ Firebase Console
// Vào Firebase Console > Project Settings > Your apps > SDK setup and configuration
const firebaseConfig = {
    apiKey: "AIzaSyDKkAZ_V9C3SurH6DL7vWpyDApE67xPMwY",
    authDomain: "poly-shop-2a766.firebaseapp.com",
    projectId: "poly-shop-2a766",
    storageBucket: "poly-shop-2a766.firebasestorage.app",
    messagingSenderId: "167107712638",
    appId: "1:167107712638:web:613f9d9b596bc08607aa2f",
    measurementId: "G-SP6D4JP300"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo các services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
