import { auth } from './firebase.js';
import { signInWithPopup, GoogleAuthProvider, signOut as firebaseSignOut, onAuthStateChanged as firebaseOnAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getDatabase, ref, set, get } from './firebase.js';

const provider = new GoogleAuthProvider();

export async function signInWithGoogle() {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        // Save user data to database
        const db = getDatabase();
        const userRef = ref(db, `users/${user.uid}`);
        const snapshot = await get(userRef);
        
        if (!snapshot.exists()) {
            await set(userRef, {
                email: user.email,
                name: user.displayName || user.email,
                lastExport: 0
            });
        }
        
        return user;
    } catch (error) {
        throw new Error(error.message);
    }
}

export async function signOut() {
    try {
        await firebaseSignOut(auth);
    } catch (error) {
        throw new Error(error.message);
    }
}

export function onAuthStateChanged(callback) {
    return firebaseOnAuthStateChanged(auth, callback);
}

export function getCurrentUser() {
    return auth.currentUser;
}

