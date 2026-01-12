const searchBtn = document.getElementById("searchBtn");
const foodList = document.getElementById("foodList");

searchBtn.addEventListener("click", async () => {
  const city = document.getElementById("city").value;
  const food = document.getElementById("food").value;

  foodList.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(
      `http://localhost:5000/api/customer/search?city=${city}&food=${food}`
    );

    if (!res.ok) {
      throw new Error("Backend not reachable");
    }

    const data = await res.json();

    if (data.length === 0) {
      foodList.innerHTML = "<p>No food found</p>";
      return;
    }

    foodList.innerHTML = "";

    data.forEach(item => {
      const div = document.createElement("div");
      div.className = "food-card";

      // 👉 CLICK HANDLER (RESTAURANT PAGE)
      div.onclick = () => {
        window.location.href =
          `restaurant.html?restaurantId=${item.restaurantId}`;
      };

      div.innerHTML = `
        <img src="${item.image}" width="200">
        <h3>${item.foodName}</h3>
        <p><strong>${item.restaurantName}</strong></p>
        <p>📍 ${item.address}</p>
        <p>⭐ ${item.rating}</p>
        <p>₹ ${item.price}</p>
      `;

      foodList.appendChild(div);
    });

  } catch (err) {
    foodList.innerHTML =
      "<p style='color:red'>Backend not reachable</p>";
    console.error(err);
  }
});
