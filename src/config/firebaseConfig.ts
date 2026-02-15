import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAnalytics, isSupported } from "firebase/analytics";
import { Platform } from 'react-native';

const firebaseConfig = {
    apiKey: "AIzaSyB7-Xdzi-sLR2m2S1zv6Hs7yh108syZNdg",
    authDomain: "antorcha-driver-app-v1.firebaseapp.com",
    projectId: "antorcha-driver-app-v1",
    storageBucket: "antorcha-driver-app-v1.firebasestorage.app",
    messagingSenderId: "855877104498",
    appId: "1:855877104498:web:3ed80c8703422828f023eb",
    measurementId: "G-PS642CX80Q"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Analytics initialization (Web only for the JS SDK)
let analytics: any = null;
if (Platform.OS === 'web') {
    isSupported().then(supported => {
        if (supported) analytics = getAnalytics(app);
    });
}

export { app, analytics };
