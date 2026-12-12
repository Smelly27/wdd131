
const drinks = [
    { name: "Geyser Berry", price: 4.50 },
    { name: "Orchard Fizz", price: 4.25 },
    { name: "Golden Coast Cream", price: 4.25 },
    { name: "Cherry Coast Cola", price: 4.50 },
    { name: "Northwoods Blackberry", price: 4.25 },
    { name: "Maple Mile", price: 4.75 },
    { name: "Cape Cranberry Spark", price: 4.25 },
    { name: "Sonoran Sunset", price: 4.75 },
    { name: "Desert Heat Fizz", price: 4.50 },
    { name: "Rainier Raspberry", price: 4.50 },
    { name: "Alpine Apple Fizz", price: 4.25 },
    { name: "Bayou Vanilla Cola", price: 4.75 },
    { name: "Marionberry Mile", price: 4.50 },
    { name: "Island Guava Pop", price: 4.75 },
    { name: "Salt Lake Lime", price: 4.25 },
    { name: "Hill Country Spice", price: 4.50 },
    { name: "Key Lime Pie Fizz", price: 4.75 },
    { name: "Muscadine Mist", price: 4.50 },
    { name: "Custard Stand Cream", price: 4.75 },
    { name: "Brooklyn Chocolate Fizz", price: 4.75 }
];

const drinkList = document.querySelector("#drink-list");
const orderItems = document.querySelector("#order-items");
const totalDisplay = document.querySelector("#total");
const form = document.querySelector("#checkout-form");
const status = document.querySelector("#order-status");
const button = document.querySelector("#place-order");

drinks.forEach((drink, index) => {
    drinkList.innerHTML += `
        <div class="drink-option">
            <label for="drink-${index}">
                ${drink.name} - $${drink.price.toFixed(2)}
            </label>
            <input type="number" id="drink-${index}" min="0" value="0" required>
        </div>
    `;
});

function updateOrder() {
    let total = 0;
    orderItems.innerHTML = "";
    status.textContent = "";

    drinks.forEach((drink, index) => {
        const quantity = Number(document.querySelector(`#drink-${index}`).value);

        if (Number.isInteger(quantity) && quantity > 0) {
            total += drink.price * quantity;
            orderItems.innerHTML += `<p>${quantity} × ${drink.name}</p>`;
        }
    });

    if (total === 0) {
        orderItems.textContent = "Your order is empty.";
    }

    totalDisplay.textContent = `$${total.toFixed(2)}`;
    button.disabled = total === 0;
}

form.addEventListener("input", updateOrder);

form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "Demo order confirmed! No order was sent.";
});

updateOrder();
