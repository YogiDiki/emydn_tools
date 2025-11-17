// Firebase Configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getDatabase, ref, set, get, update } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js';

const firebaseConfig = {
    apiKey: "AIzaSyBMrS-LWt1yFkFqv4SumL-ZoEzvG8U81p4",
    authDomain: "emydntools.firebaseapp.com",
    databaseURL: "https://emydntools-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "emydntools",
    storageBucket: "emydntools.firebasestorage.app",
    messagingSenderId: "953301573756",
    appId: "1:953301573756:web:4d5fcb4aab0deab85629f9",
    measurementId: "G-8DVXZ380Z5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
export const storage = getStorage(app);

// Export Firebase functions
export { getDatabase, ref, set, get, update };

