let cart = [];

function addToCart(productName, productPrice) {
  cart.push({ name: productName, price: productPrice });
  console.log(cart); // For debugging

    // Update the cart display
  updateCartDisplay();
}

// Function to handle the "Buy Now" functionality
function buyNow(productName, productPrice) {
    // Directly navigate to checkout with the selected item
  window.location.href = `checkout.html?product=${productName}&price=${productPrice}`;
}

// Function to update the cart display
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

    // Clear current cart items
  cartItemsContainer.innerHTML = "";

    // Add each item to the cart list
    let total = 0;
    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price}`;
      cartItemsContainer.appendChild(li);
      total += item.price;
    });

    // Update the total price
  cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Function to handle checkout (just a simple alert for now)
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        // In a real scenario, you would redirect to a checkout page or process payment here.
        alert("Proceeding to checkout...");
    }
}

async function fetchClothingItems() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';
if (!query) {
  resultsDiv.innerHTML = '<p>Please enter a product name.</p>';
  return;
}

const url = `https://fakestoreapi.com/products/category/men's clothing`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const filteredItems = data.filter(item => 
    item.title.toLowerCase().includes(query)
  );

  if (filteredItems.length > 0) {
    displayResults(filteredItems);
  } else {
  resultsDiv.innerHTML = '<p>No product found.</p>';
  }
  } catch (error) {
    console.error('Error fetching clothing items:', error);
    resultsDiv.innerHTML = '<p>There was an error fetching the clothing items. Please try again later.</p>';
  }
}

function displayResults(items) {
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  items.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('clothing-item');

    itemDiv.innerHTML = `
      <h3>${item.title}</h3>
      <img src="${item.image}" alt="${item.title}">
      <p>Price: $${item.price}</p>
      <button onclick="addToCart">Add to Cart</button>
    `;
    resultsDiv.appendChild(itemDiv);
  });
}


fetch("https://fakestoreapi.com/products")

.then((response) =>{
  console.log("res",response);
  if (!response.ok){
    throw new Error("Network response was not ok");
  }
  return response.json();
})
.then((data) =>{
  console.log(data);
  let storeItemsElement=document.getElementById("store-items");
  storeItemsElement.innerHTML="";
  for (let i=0; i< data.length;i++){
    let itemDiv=document.createElement("div");
    itemDiv.innerHTML= `
              <h2>${data[i].title}</h2>
              <img src="${data[i].image}" alt="${data[i].title}">
              <p>Price:${data[i].price}</p>
              <p>Category:${data[i].category}</p>
              <p><a href="#">Add to chart</a></p>
            `;
    storeItemsElement.appendChild(itemDiv);
  }
})
.catch((error)=>{
  console.error("There was a problem with the fetch operation:",error);
});