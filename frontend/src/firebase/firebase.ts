// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBC_U8hbV8epuihmATiBO-RgkYjDGs6UUg",
  authDomain: "akhra-b02c6.firebaseapp.com",
  projectId: "akhra-b02c6",
  storageBucket: "akhra-b02c6.firebasestorage.app",
  messagingSenderId: "354512910085",
  appId: "1:354512910085:web:c00cd0e7f3835bcdf5e96c",
  measurementId: "G-DKTD9JMDXW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export {app,analytics,auth,db};