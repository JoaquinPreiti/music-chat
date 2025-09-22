import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
    apiKey: "AIzaSyDbM_oR2HDs_Tp09NfVC2QNXqyU2ZuxdGg",
    authDomain: "music-chat-563f4.firebaseapp.com",
    projectId: "music-chat-563f4",
    storageBucket: "music-chat-563f4.firebasestorage.app",
    messagingSenderId: "301974966509",
    appId: "1:301974966509:web:180b330c6ee81968967ce4"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);


export { db, auth, storage };

