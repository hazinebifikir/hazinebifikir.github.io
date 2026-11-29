// Firebase konsolu > Proje ayarları > Uygulamalarınız > Web uygulaması > "SDK kurulumu ve yapılandırması"
// bölümündeki firebaseConfig değerlerini aşağıya yapıştırın. Bu değerler gizli değildir; erişimi firestore.rules korur.
// Boş (null) bırakılırsa site çalışır ama veriler yalnızca ziyaretçinin kendi tarayıcısında kalır.
window.HAZINE_FIREBASE = null;
/* Örnek:
window.HAZINE_FIREBASE = {
  apiKey: "AIza...",
  authDomain: "hazine-bifikir.firebaseapp.com",
  projectId: "hazine-bifikir",
  appId: "1:1234567890:web:abc123"
};
*/
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAY4Ge1Hbu-LQtyhAq0yOQuUcL5MamMR8o",
  authDomain: "hazine-bifikir.firebaseapp.com",
  projectId: "hazine-bifikir",
  storageBucket: "hazine-bifikir.firebasestorage.app",
  messagingSenderId: "918232005539",
  appId: "1:918232005539:web:cf51a9a140a746cf77b816"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
