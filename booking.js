// Get bike name from URL and set the value
const urlParams = new URLSearchParams(window.location.search);
const bikeName = urlParams.get('bike');
document.getElementById('bikeName').value = bikeName || '';

document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const bike = document.getElementById('bikeName').value;

  alert(`✅ Booking Confirmed!\n\nName: ${name}\nBike: ${bike}\n\nThank you for choosing Bike-Rent!`);

  // Optionally reset form:
  this.reset();
  document.getElementById('bikeName').value = bike;
});
