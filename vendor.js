function addFood() {
    const hotel = hotelName.value.trim();
    const name = foodName.value.trim();
    const price = foodPrice.value.trim();
    const imageFile = foodImage.files[0];

    if (!hotel || !name || !price || !imageFile) {
        alert("All fields required");
        return;
    }

    const reader = new FileReader();
    reader.onload = function () {
        const food = {
            hotel,
            name,
            price,
            image: reader.result
        };

        const foods = JSON.parse(localStorage.getItem("foods")) || [];
        foods.push(food);
        localStorage.setItem("foods", JSON.stringify(foods));
        showFoods();
    };

    reader.readAsDataURL(imageFile);
}

function showFoods() {
    foodList.innerHTML = "";
    const foods = JSON.parse(localStorage.getItem("foods")) || [];

    foods.forEach((f, i) => {
        foodList.innerHTML += `
        <div class="food-card">
            <img src="${f.image}">
            <div class="info">
                <h3>${f.name}</h3>
                <p>₹${f.price}</p>
                <p><b>${f.hotel}</b></p>
                <button onclick="deleteFood(${i})">Delete</button>
            </div>
        </div>`;
    });
}

function deleteFood(i) {
    const foods = JSON.parse(localStorage.getItem("foods"));
    foods.splice(i, 1);
    localStorage.setItem("foods", JSON.stringify(foods));
    showFoods();
}

function logout() {
    window.location.href = "index.html";
}

window.onload = showFoods;
