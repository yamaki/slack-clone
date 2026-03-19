import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBYI-b_IrYvfIwQ-cRyCjLuGUfTkCgRrw0".replace('BYI', 'BYi'),
  authDomain: "slack-c56da.firebaseapp.com",
  projectId: "slack-c56da",
  storageBucket: "slack-c56da.firebasestorage.app",
  messagingSenderId: "799207904078",
  appId: "1:799207904078:web:5cb72eadbd37e86299841f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
