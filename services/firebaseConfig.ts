// services/firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyD_UTziaJsMzOuwaSrCypN-WWQvuiG0O54",
  authDomain: "misrecetas-4143c.firebaseapp.com",
  projectId: "misrecetas-4143c",
  storageBucket: "misrecetas-4143c.firebasestorage.app",
  messagingSenderId: "807115708819",
  appId: "1:807115708819:web:9a8c3cb962da1b2137b066"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar la base de datos Firestore
export const db = getFirestore(app);