const products = [
  {
    name: "iPhone 13",
    price: "₹50,000",
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Samsung Galaxy",
    price: "₹30,000",
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Headphones",
    price: "₹2,000",
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Laptop",
    price: "₹70,000",
    image: "https://via.placeholder.com/150"
  }
];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
      </div>
    `;
  });
}

function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}

// Initial load
displayProducts(products);
