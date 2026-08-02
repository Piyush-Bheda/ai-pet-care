// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-b21f6.firebaseapp.com",
  projectId: "cortexai-b21f6",
  storageBucket: "cortexai-b21f6.firebasestorage.app",
  messagingSenderId: "353432011820",
  appId: "1:353432011820:web:8720fb35b3803d49c9fd89"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()