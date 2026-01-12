const params = new URLSearchParams(window.location.search);
const restaurantId = params.get("restaurantId");

const restaurantName = document.getElementById("restaurantName");
const restaurantAddress = document.getElementById("restaurantAddress");
const restaurantRating = document.getElementById("restaurantRating");
const foodList = document.getElementById("foodList");
const reviewList = document.getElementById("reviewList");

// Fetch restaurant details + foods + reviews
fetch(`http://localhost:5000/api/customer/restaurant/${restaurantId}`)
  .then(res => res.json())
  .then(data => {

    // Restaurant info
    restaurantName.innerText = data.restaurant.name;
    restaurantAddress.innerText = "📍 " + data.restaurant.address;
    restaurantRating.innerText = "⭐ Rating: " + data.restaurant.rating + " / 5";

    // Foods
    foodList.innerHTML = "";
    data.foods.forEach(f => {
      foodList.innerHTML += `
        <div class="food-card">
          <img src="${f.image}" alt="${f.name}">
          <div class="info">
            <h3>${f.name}</h3>
            <p>₹${f.price}</p>
          </div>
        </div>
      `;
    });

    // Reviews
    reviewList.innerHTML = "";
    if (data.reviews.length === 0) {
      reviewList.innerHTML = "<p>No reviews yet.</p>";
    }

    data.reviews.forEach(r => {
      reviewList.innerHTML += `
        <p>⭐ ${r.rating} / 5 – ${r.comment}</p>
      `;
    });

  })
  .catch(err => {
    console.error(err);
    alert("Backend not reachable");
  });

// Go to review page
function goToReview() {
  window.location.href = `review.html?restaurantId=${restaurantId}`;
}
