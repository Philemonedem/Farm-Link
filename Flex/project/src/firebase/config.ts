import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
   apiKey: "AIzaSyAuGXbZ4a20tpnhmxmaimcFsO5ESPokRP0",
  authDomain: "mrr-flex.firebaseapp.com",
  projectId: "mrr-flex",
  storageBucket: "mrr-flex.firebasestorage.app",
  messagingSenderId: "205302231199",
  appId: "1:205302231199:web:531ff27e870c970bd7f2aa",
  measurementId: "G-Q27BY1SZ4R"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;