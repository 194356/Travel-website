const menuData = {
  espresso: [
    { name: "Espresso Shot", desc: "Rich and bold, served straight" },
    { name: "Americano", desc: "Espresso with hot water" },
    { name: "Latte", desc: "Espresso with steamed milk" },
    { name: "Cappuccino", desc: "Espresso, steamed milk & foam" },
    { name: "Flat White", desc: "Smooth blend of espresso & foam" },
    { name: "Mocha", desc: "Espresso with chocolate and milk" },
  ],
  cold: [
    { name: "Iced Americano", desc: "Cool and refreshing espresso" },
    { name: "Iced Latte", desc: "Chilled milk with espresso" },
    { name: "Cold Brew", desc: "Slow-steeped for a smooth taste" },
    { name: "Frappuccino", desc: "Blended iced coffee with flavors" },
    { name: "Vietnamese Coffee", desc: "Strong brew with condensed milk" },
  ],
  special: [
    { name: "Caramel Latte", desc: "Latte with sweet caramel flavor" },
    { name: "Hazelnut Mocha", desc: "Nutty & chocolaty espresso" },
    { name: "Pumpkin Spice Latte", desc: "Seasonal delight" },
    { name: "Spanish Latte", desc: "Espresso with condensed milk" },
    { name: "Vanilla Cold Foam Brew", desc: "Cold brew with vanilla foam" },
  ],
  noncoffee: [
    { name: "Hot Chocolate", desc: "Rich cocoa drink" },
    { name: "Chai Latte", desc: "Spiced tea with milk" },
    { name: "Matcha Latte", desc: "Japanese green tea & milk" },
    { name: "Herbal Tea", desc: "Chamomile, Mint and more" },
    { name: "Iced Tea", desc: "Peach, Lemon or Berry flavors" },
  ]
};

const menuItems = document.getElementById("menuItems");
const tabButtons = document.querySelectorAll(".tab-btn");

function loadMenu(category) {
  menuItems.innerHTML = "";
  menuData[category].forEach(item => {
    menuItems.innerHTML += `
      <div class="menu-card">
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>
      </div>
    `;
  });
}

// Default load
loadMenu("espresso");

// Tab click functionality
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".tab-btn.active").classList.remove("active");
    btn.classList.add("active");
    loadMenu(btn.dataset.category);
  });
});