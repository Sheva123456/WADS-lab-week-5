// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import {getAuth } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain:  process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOM!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJ_ID!,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_BUCKET!,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGE_SENDER_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGE_APP_ID! 
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app)