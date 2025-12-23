import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAiQoDebpWhXH9cxJ8-bFbcDIk4Goar734",
    authDomain: "servicedesk-cdef1.firebaseapp.com",
    projectId: "servicedesk-cdef1",
    storageBucket: "servicedesk-cdef1.firebasestorage.app",
    messagingSenderId: "831539693722",
    appId: "1:831539693722:web:4b520bc5498588774cf723",
    measurementId: "G-F9BYKLC4RP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };