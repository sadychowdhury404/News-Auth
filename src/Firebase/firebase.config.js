import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: "AIzaSyCtAO66MreTG8sRNlGfZXxPK8-TsvC2hOA",
  authDomain: "news-auth-ae028.firebaseapp.com",
  projectId: "news-auth-ae028",
  storageBucket: "news-auth-ae028.firebasestorage.app",
  messagingSenderId: "925186440113",
  appId: "1:925186440113:web:66a79ad498d397b4bb9b90",
  measurementId: "G-V25GPZKDBG"
};

const app = initializeApp(firebaseConfig);
export default app