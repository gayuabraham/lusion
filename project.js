
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js"; import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCqtOC89oR6KZRs__glIOCsk_ybZCjBk8k",
    authDomain: "lusionmyweb.firebaseapp.com",
    projectId: "lusionmyweb",
    storageBucket: "lusionmyweb.firebasestorage.app",
    messagingSenderId: "200800486034",
    appId: "1:200800486034:web:478adeaca8cc8c0d5b9c4b"
  };

  // Initialize Firebase
 
const app = initializeApp(firebaseConfig); 
const auth = getAuth(app);

const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  document.getElementById("toSignup").addEventListener("click", () => {
    loginForm.classList.remove("active");
    signupForm.classList.add("active");
  });

  document.getElementById("toLogin").addEventListener("click", () => {
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
  });

  
  document.getElementById("signupBtn").addEventListener("click", () => {
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
         const user = userCredential.user;
        
        alert("Signup Successful!");
        signupForm.classList.remove("active");
        loginForm.classList.add("active");
      })
      .catch((error) => {
          const errorCode = error.code;
    const errorMessage = error.message
      });
  });


  document.getElementById("loginBtn").addEventListener("click", () => {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    signInWithEmailAndPassword(auth, email, password)
       .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
        alert("Login Successful!");
        document.querySelector(".auth-container").style.display = "none";
      })
        .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
  });


let cart = [];

const cartButtons = document.querySelectorAll(".fa-cart-arrow-down");
const cartBox = document.getElementById("cartBox");
const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const closeCartBtn = document.getElementById("closeCart");



function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function loadCart() {
  let stored = localStorage.getItem("cart");
  if (stored) {
    cart = JSON.parse(stored);
    updateCart();
  }
}

loadCart();  

function openCart() {
  cartBox.style.right = "0";
}

closeCartBtn.addEventListener("click", () => {
  cartBox.style.right = "-360px";
});


function updateCart() {
  saveCart(); 

  cartItemsDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    let row = document.createElement("div");
    row.classList.add("cart-item");

    row.innerHTML = `
      <div style="display:flex; gap:10px; align-items:center;">
        <img src="${item.image}" style="width:50px;height:50px;border-radius:6px;object-fit:cover;">
        <div>
          <h4>${item.name}</h4>
          <p>$${item.price}</p>
        </div>
      </div>

      <div style="display:flex;gap:6px;align-items:center;">
        <button class="minus" data-id="${index}">-</button>
        <span>${item.quantity}</span>
        <button class="plus" data-id="${index}">+</button>

        <button class="remove-btn" data-id="${index}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    cartItemsDiv.appendChild(row);
  });

  totalPriceEl.textContent = total;

  document.querySelectorAll(".plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart[btn.dataset.id].quantity++;
      updateCart();
    });
  });


  document.querySelectorAll(".minus").forEach((btn) => {
    btn.addEventListener("click", () => {
      let id = btn.dataset.id;
      if (cart[id].quantity > 1) {
        cart[id].quantity--;
      }
      updateCart();
    });
  });

  
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.splice(btn.dataset.id, 1);
      updateCart();
      alert("item is revomed from your cart")
    });
  });
}



cartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    openCart();

    let dress = e.target.closest(".dress");
    let name = dress.querySelector("h3").innerText;
    let priceText = dress.querySelector("p").innerText.replace("$", "");
    let price = parseFloat(priceText);
    let image = dress.querySelector(".main-img").src;

    let existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1, image });
    }

    saveCart();  
    updateCart();
  });
});
