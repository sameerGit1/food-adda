function loadOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orderList.innerHTML = "";

    orders.forEach(o => {
        orderList.innerHTML += `
        <div class="food-card">
            <img src="${o.image}">
            <div class="info">
                <h3>${o.name}</h3>
                <p>₹${o.price}</p>
            </div>
        </div>`;
    });
}

window.onload = loadOrders;
