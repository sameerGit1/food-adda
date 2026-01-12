let cart = [];

window.onload = function () {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    renderCart();
};

function renderCart() {
    const list = document.getElementById("cartList");
    list.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += Number(item.price);

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${item.image}">
            <div class="info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        list.appendChild(card);
    });

    document.getElementById("totalAmount").innerText =
        "Total Amount: ₹" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function checkout() {
    window.location.href = "payment.html";
}

function goBack() {
    window.location.href = "customer.html";
}
