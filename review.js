const params = new URLSearchParams(window.location.search);
const restaurantId = params.get("restaurantId");
let rating = 0;

function setRating(value) {
  rating = value;
  alert(`Rating selected: ${rating}`);
}

async function submitReview() {
  const comment = document.getElementById("comment").value;

  const res = await fetch("http://localhost:5000/api/review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      restaurantId,
      rating,
      comment
    })
  });

  const data = await res.json();
  alert("Review submitted successfully!");
}
