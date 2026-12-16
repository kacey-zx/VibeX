const products = [
  {
    id: 1,
    name: "VIBEX Pulse M1",
    category: "WIRELESS GAMING MOUSE",
    description:
      "A lightweight wireless gaming mouse built for fast, precise movement and comfortable extended sessions.",
    price: 2499,
    image: "images/mse.png",
  },
  {
    id: 2,
    name: "VIBEX Forge K1",
    category: "WIRELESS MECHANICAL KEYBOARD",
    description:
      "A responsive wireless mechanical keyboard designed for smooth typing, gaming, and reliable everyday performance.",
    price: 3299,
    image: "images/kybrd.png",
  },
  {
    id: 3,
    name: "VIBEX Auralink H7",
    category: "WIRELESS GAMING HEADSET",
    description:
      "Immersive wireless audio with a comfortable design built for gaming, communication, music, and entertainment.",
    price: 3999,
    image: "images/hdph.png",
  },
  {
    id: 4,
    name: "VIBEX Sonic S1",
    category: "WIRELESS SPEAKER",
    description:
      "A compact wireless speaker delivering clear, powerful sound for entertainment at home or on the move.",
    price: 2999,
    image: "images/spkr.png",
  },
  {
    id: 5,
    name: "VIBEX Core C1",
    category: "WIRELESS GAME CONTROLLER",
    description:
      "A responsive wireless controller built for precision gaming with ergonomic controls and reliable connectivity.",
    price: 3499,
    image: "images/crtlr.png",
  },
  {
    id: 6,
    name: "VIBEX Vision VR1",
    category: "WIRELESS VR HEADSET",
    description:
      "Step into immersive virtual environments with a wireless VR experience designed for gaming and digital exploration.",
    price: 18999,
    image: "images/vr.png",
  },
];

let cart = [];

const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");

const peso = (amount) =>
  "₱" +
  amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// DISPLAY PRODUCTS
function displayProducts(list = products) {
  productContainer.innerHTML = "";

  document.getElementById("noResults").style.display = list.length
    ? "none"
    : "block";

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
            <img src="${product.image}" alt="${product.name}"
            onerror="this.alt='IMAGE NOT FOUND: ' + this.src">

            <p class="product-category">${product.category}</p>
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">${peso(product.price)}</p>

            <div class="product-buttons">
                <button class="details-btn" data-details="${product.id}">
                    Details
                </button>
                <button class="add-btn" data-add="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;

    productContainer.appendChild(card);
  });
}

// PRODUCT BUTTONS
productContainer.addEventListener("click", (event) => {
  const detailsId = event.target.dataset.details;
  const addId = event.target.dataset.add;

  if (detailsId) showDetails(Number(detailsId));
  if (addId) addToCart(Number(addId));
});

// PRODUCT DETAILS
function showDetails(id) {
  const product = products.find((item) => item.id === id);

  document.getElementById("detailsContent").innerHTML = `
        <img src="${product.image}" alt="${product.name}"
             style="width:180px;height:180px;object-fit:contain;display:block;margin:auto">
        <p class="section-label">${product.category}</p>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3 style="margin-top:20px">${peso(product.price)}</h3>
        <button class="primary-btn full-btn"
                onclick="addToCart(${product.id});closeModal('detailsModal')">
            Add to Cart
        </button>
    `;

  openModal("detailsModal");
}

// ADD TO CART
function addToCart(id) {
  const product = products.find((item) => item.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  alert(product.name + " added to your cart!");
}

// UPDATE CART
function updateCart() {
  cartCount.textContent = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartItems = document.getElementById("cartItems");

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${peso(item.price)} each</p>
                    <p>
                        <button onclick="changeQuantity(${item.id},-1)">−</button>
                        ${item.quantity}
                        <button onclick="changeQuantity(${item.id},1)">+</button>
                    </p>
                </div>
                <div>
                    <strong>${peso(item.price * item.quantity)}</strong>
                    <br>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartTotal").textContent = peso(total);
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter((product) => product.id !== id);
  }

  updateCart();
}

// REMOVE ITEM
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

// MODAL FUNCTIONS
function openModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

// OPEN CART
document.getElementById("cartButton").addEventListener("click", () => {
  updateCart();
  openModal("cartModal");
});

// PROCEED TO CHECKOUT
document.getElementById("proceedCheckout").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty. Please add a product first.");
    return;
  }

  closeModal("cartModal");
  openModal("checkoutModal");
});

// COMPLETE CHECKOUT
document.getElementById("checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!cart.length) return;

  const name = document.getElementById("customerName").value;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("orderMessage").textContent =
    "Thank you, " + name + "! Your order total is " + peso(total) + ".";

  cart = [];
  updateCart();

  closeModal("checkoutModal");
  openModal("successModal");

  event.target.reset();
});

// FINISH ORDER
document.getElementById("finishOrder").addEventListener("click", () => {
  closeModal("successModal");
  document.getElementById("collection").scrollIntoView();
});

// SEARCH PRODUCTS
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchArea").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  const query = event.target.value.toLowerCase();

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query),
  );

  displayProducts(filtered);
});

document.getElementById("clearSearch").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  displayProducts();
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// INITIALIZE WEBSITE
displayProducts();
updateCart();
