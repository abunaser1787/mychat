// إعداد الاتصال بمشروع Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQDSPc1it2sLdb6yw0hQ8deIJYvNzrhDo",
  authDomain: "market-delivery-f2066.firebaseapp.com",
  projectId: "market-delivery-f2066",
  storageBucket: "market-delivery-f2066.appspot.com",
  messagingSenderId: "416484613599",
  appId: "1:416484613599:web:81e29dddf471b4bec9386a"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
