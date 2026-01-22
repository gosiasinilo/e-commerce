
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIRESTORE_API,
  authDomain: "shopgosi.firebaseapp.com",
  projectId: "shopgosi",
  storageBucket: "shopgosi.firebasestorage.app",
  messagingSenderId: "790064799309",
  appId: "1:790064799309:web:743f85fee2aea84deec604"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
