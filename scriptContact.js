// Text rotation for booking heading
const messages = [
  "Book a Ride Now",
  "Bike Rental Booking",
  "Easy and Fast Rentals"
];
let index = 0;
const element = document.getElementById("element");

function updateHeading() {
  element.textContent = messages[index];
  index = (index + 1) % messages.length;
}

updateHeading(); // Initial call
setInterval(updateHeading, 3000); // Rotate every 3 seconds

// Home link functionality
document.getElementById("HomeLink").addEventListener("click", function (e) {
  e.preventDefault();
  location.href = "index.html";
});
