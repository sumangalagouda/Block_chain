// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA4pP3OSFI0r9SrASz4CbRjlYnqZ8xDwlg",
  authDomain: "block-chain-c5ea2.firebaseapp.com",
  projectId: "block-chain-c5ea2",
  storageBucket: "block-chain-c5ea2.firebasestorage.app",
  messagingSenderId: "1016443258870",
  appId: "1:1016443258870:web:e874ed93157928897369d7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
export { firebaseConfig };
export default storage;
