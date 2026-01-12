// 🔐 Get logged-in vendor
const vendor = JSON.parse(localStorage.getItem("vendor"));

if (!vendor) {
  alert("Please login first");
  window.location.href = "vendor-login.html";
}

// 🏪 Elements
const nameInput = document.getElementById("restaurantName");
const addressInput = document.getElementById("restaurantAddress");
const cityInput = document.getElementById("restaurantCity");
const saveBtn = document.getElementById("saveRestaurant");
const qrBox = document.getElementById("qrBox");

// 💾 SAVE RESTAURANT
saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const address = addressInput.value.trim();
  const city = cityInput.value.trim();

  if (!name || !address || !city) {
    alert("All fields are required");
    return;
  }

  fetch("http://localhost:5000/api/vendor/restaurant", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      vendorId: vendor._id,
      name,
      address,
      city
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {

        // 🔥 MOST IMPORTANT LINE (DO NOT REMOVE)
        localStorage.setItem(
          "restaurant",
          JSON.stringify(data.restaurant)
        );

        alert("Restaurant saved successfully ✅");

      } else {
        alert(data.message || "Error saving restaurant");
      }
    })
    .catch(err => {
      console.error(err);
      alert("Backend not reachable");
    });
});

// 📱 GENERATE QR CODE
function generateQR() {
  const restaurant = JSON.parse(localStorage.getItem("restaurant"));

  if (!restaurant) {
    alert("Restaurant not found. Please save restaurant first.");
    return;
  }

  const baseURL = window.location.origin;
  const reviewURL =
    `${baseURL}/review.html?restaurantId=${restaurant._id}`;

  qrBox.innerHTML = `
    <h3>📸 Scan to Give Review</h3>
    <img
      src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
        reviewURL
      )}"
      alt="QR Code"
    />
    <p>Place this QR in your restaurant</p>
  `;
}

// 🚪 LOGOUT
function logoutVendor() {
  localStorage.clear();
  window.location.href = "vendor-login.html";
}
