import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuración del proyecto web en Firebase
const firebaseConfig = {
  apiKey: 'AIzaSyByCdxAR0m8FPilbH1jcYiifZ02sLsWQKg',
  authDomain: 'bienestaru-92bce.firebaseapp.com',
  projectId: 'bienestaru-92bce',
  storageBucket: 'bienestaru-92bce.firebasestorage.app',
  messagingSenderId: '122359660479',
  appId: '1:122359660479:web:6fe7d9c1c87bde1f5fab0a',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;
