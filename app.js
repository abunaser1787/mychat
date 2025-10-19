import { db, storage } from './firebase-config.js';
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";

/* ---------------- واجهة الزبون ---------------- */
let cart = [];
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

async function loadProducts() {
  productList.innerHTML = "";
  const snapshot = await getDocs(collection(db, "products"));
  snapshot.forEach(doc => {
    const p = doc.data();
    productList.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} د.ع</p>
        <button onclick="addToCart('${doc.id}')" class="btn-add">أضف للسلة</button>
      </div>
    `;
  });
}
loadProducts();

window.addToCart = async function(id) {
  const snapshot = await getDocs(collection(db, "products"));
  snapshot.forEach(doc => { if(doc.id === id) cart.push(doc.data()); });
  cartCount.innerText = cart.length;
}

window.toggleCart = function() {
  document.getElementById("cart-modal").classList.toggle("hidden");
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = cart.map(p => `<p>${p.name} - ${p.price} د.ع</p>`).join("");
  const total = cart.reduce((sum,p)=>sum + Number(p.price),0);
  totalPriceEl.innerText = total;
}

document.getElementById("order-form").addEventListener("submit", async (e)=>{
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  await addDoc(collection(db,"orders"),{
    customer:name, phone, address,
    items: cart,
    total: cart.reduce((sum,p)=>sum + Number(p.price),0),
    status:"مستلم"
  });

  alert("✅ تم إرسال الطلب بنجاح!");
  cart=[]; toggleCart();
});

/* ---------------- لوحة التحكم ---------------- */
const addForm = document.getElementById("add-product-form");
const productListAdmin = document.getElementById("product-list-admin");

async function displayAdminProducts() {
  productListAdmin.innerHTML="";
  const snapshot = await getDocs(collection(db,"products"));
  snapshot.forEach(doc=>{
    const p = doc.data();
    productListAdmin.innerHTML+=`
      <div class="product-card-admin">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} د.ع</p>
      </div>
    `;
  });
}
displayAdminProducts();

addForm.addEventListener("submit", async (e)=>{
  e.preventDefault();
  const name=document.getElementById("product-name").value;
  const price=document.getElementById("product-price").value;
  const file=document.getElementById("product-image").files[0];

  const storageRef = ref(storage, `products/${file.name}`);
  await uploadBytes(storageRef,file);
  const imageUrl = await getDownloadURL(storageRef);

  await addDoc(collection(db,"products"), {name, price, image:imageUrl});
  displayAdminProducts();
  addForm.reset();
});
