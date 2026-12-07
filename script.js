const form = document.getElementById("ramenForm");
const resultArea = document.getElementById("resultArea");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const contactNumber = document.getElementById("contactNumber").value.trim();
  const flavorSelect = document.getElementById("ramenFlavor");
  const ramenFlavor = flavorSelect.value;
  const bowlCount = Number(document.getElementById("bowlCount").value);
  const pickupDate = document.getElementById("pickupDate").value;
  const selectedSpice = document.querySelector('input[name="spiceLevel"]:checked');
  const spiceLevel = selectedSpice ? selectedSpice.value : "Mild";

  if (!customerName || !contactNumber || !ramenFlavor || !pickupDate || !bowlCount) {
    showError("Please fill out your name, contact number, ramen flavor, bowl count, and pickup date.");
    return;
  }

  // Rule: Online pickup requests are limited to 1–10 bowls per order
  if (!Number.isInteger(bowlCount) || bowlCount < 1 || bowlCount > 10) {
    showError("Please enter a whole number of bowls from 1 to 10. Your entered details have been kept.");
    return;
  }

  const unitPrice = Number(flavorSelect.options[flavorSelect.selectedIndex].dataset.price) || 0;
  const totalPrice = unitPrice * bowlCount;
  const orderId = "KKR-" + Math.floor(1000 + Math.random() * 9000);

  showSuccess({
    orderId,
    customerName,
    contactNumber,
    ramenFlavor,
    bowlCount,
    spiceLevel,
    pickupDate,
    totalPrice
  });
});

function showError(message) {
  resultArea.className = "result-box error";
  resultArea.innerHTML = `
    <h3>Check Your Order Entry</h3>
    <p>${message}</p>
  `;
}

function showSuccess(data) {
  resultArea.className = "result-box success";
  resultArea.innerHTML = `
    <h3>Pickup Order Confirmed (${data.orderId})</h3>
    <p>Confirmation for <strong>${data.customerName}</strong>:</p>
    <ul>
      <li><strong>Bowls:</strong> ${data.bowlCount} &times; ${data.ramenFlavor} (${data.spiceLevel})</li>
      <li><strong>Pickup Date:</strong> ${data.pickupDate}</li>
      <li><strong>Contact:</strong> ${data.contactNumber}</li>
      <li><strong>Estimated Total:</strong> ₱${data.totalPrice}.00</li>
    </ul>
  `;
}