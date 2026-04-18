let itemCarts = JSON.parse(localStorage.getItem("cart Storage")) || [];

const screen = document.getElementById("display-area");

screen.innerHTML = "";

function updateScreen() {
  screen.innerHTML = "";
  let total = 0;
  itemCarts.forEach((u) => {
    total += u.cost;
    screen.innerHTML += `
  <div class="item-row">
    <div class="item-details">
        <b>${u.name}</b>
        <span>Added: ${u.time} • $${u.cost}</span>
    </div>
    <button class="delete-icon" onclick="deleteItem(${u.id})">Delete</button>
  </div>`;
  });
  document.getElementById("total-cost").innerHTML = `Total: $${total}`;
}
function addItem() {
  const inputOne = document.getElementById("item-name");
  const inputTwo = document.getElementById("item-cost");

  const itemName = inputOne.value;
  const itemCost = Number(inputTwo.value);
  if (itemName === "" || !isNaN(itemName) || isNaN(itemCost) || itemCost < 1) {
    alert("Invalid input! Ensure the name is text and cost is at least $1.");
    return;
  }
 const cartObject = {
  id: Date.now(),
  name: itemName,
  cost: itemCost,
  time: new Date().toLocaleTimeString(), 
};

  itemCarts.push(cartObject);
  localStorage.setItem("cart Storage", JSON.stringify(itemCarts));
  updateScreen();
  inputOne.value = "";
  inputTwo.value = "";
}
updateScreen();
function deleteItem(para) {
  itemCarts = itemCarts.filter((item) => item.id !== para);
  localStorage.setItem("cart Storage", JSON.stringify(itemCarts));
  updateScreen();
}

function searchItems() {
  let term = document.getElementById("search-bar").value.toLowerCase();

  let filtered = itemCarts.filter((u) => {
    return u.name.toLowerCase().includes(term);
  });

  screen.innerHTML = "";
  let total = 0;

  filtered.forEach((u) => {
    total += u.cost;
    screen.innerHTML += `
      <div style="border-bottom: 1px solid #ddd; padding: 10px;">
        <strong>Item:</strong> ${u.name} <br>
        <small>Cost: $${u.cost}</small> <br> 
        <button onclick="deleteItem(${u.id})">Remove</button>
      </div>`;
  });

  document.getElementById("total-cost").innerHTML = `Total: $${total}`;
}
