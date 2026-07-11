const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const themeBtn = document.getElementById("themeBtn");
const menuCards = document.getElementById("menuCards");
const tabButtons = document.querySelectorAll(".tab-btn");
const contactForm = document.getElementById("contactForm");

const products = [
  {
    name: "Espresso",
    desc: "Strong, rich and bold classic coffee shot.",
    price: "$3.50",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Double Espresso",
    desc: "Extra strong double shot for real coffee lovers.",
    price: "$4.20",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Americano",
    desc: "Smooth espresso mixed with hot water.",
    price: "$4.00",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cappuccino",
    desc: "Perfect balance of espresso, milk and foam.",
    price: "$4.80",
    category: "coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Iced Latte",
    desc: "Cold espresso with creamy milk and ice.",
    price: "$5.20",
    category: "cold",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cold Brew",
    desc: "Slow brewed coffee with a smooth finish.",
    price: "$5.00",
    category: "cold",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Caramel Frappe",
    desc: "Sweet, cold and creamy caramel coffee.",
    price: "$5.90",
    category: "cold",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tropical Iced Coffee",
    desc: "Refreshing cold coffee with tropical notes.",
    price: "$5.70",
    category: "cold",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cheesecake",
    desc: "Creamy cheesecake with a soft biscuit base.",
    price: "$4.80",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Chocolate Cake",
    desc: "Rich chocolate cake for sweet moments.",
    price: "$5.40",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Croissant",
    desc: "Buttery, golden and freshly baked.",
    price: "$3.70",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tiramisu",
    desc: "Coffee-flavored classic Italian dessert.",
    price: "$5.60",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
  },
];

function renderProducts(category = "coffee") {
  const filteredProducts = products.filter(product => product.category === category);

  menuCards.innerHTML = filteredProducts.map(product => `
    <div class="card">
      <img src="${product.image}" alt="${product.name}">
      <div class="card-content">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <div class="card-bottom">
          <span class="price">${product.price}</span>
          <button class="add-btn">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "🌙" : "☀️";
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  contactForm.reset();
});

renderProducts();