// Get DOM elements
const cardNameInput = document.getElementById("cardholder-name");
const cardNumberInput = document.getElementById("card-number");
const expMonthInput = document.getElementById("exp-month");
const expYearInput = document.getElementById("exp-year");
const cvcInput = document.getElementById("cvc");

const cardNameDisplay = document.querySelector(".card-name");
const cardNumberDisplay = document.querySelector(".card-number");
const cardExpiryDisplay = document.querySelector(".card-expiry");
const cardCvcDisplay = document.querySelector(".card-cvc");

// Helper to format card number
function formatCardNumber(value) {
  return value.replace(/\D/g, "") // Remove non-digits
              .replace(/(.{4})/g, "$1 ") // Add space every 4 digits
              .trim();
}

// Update name
cardNameInput.addEventListener("input", () => {
  cardNameDisplay.textContent = cardNameInput.value || "JANE APPLESEED";
});

// Update card number with formatting
cardNumberInput.addEventListener("input", () => {
  const formatted = formatCardNumber(cardNumberInput.value);
  cardNumberInput.value = formatted;
  cardNumberDisplay.textContent = formatted || "0000 0000 0000 0000";
});

// Update expiry
expMonthInput.addEventListener("input", updateExpiry);
expYearInput.addEventListener("input", updateExpiry);

function updateExpiry() {
  const month = expMonthInput.value.padStart(2, "0");
  const year = expYearInput.value.padStart(2, "0");
  cardExpiryDisplay.textContent = `${month}/${year}` || "00/00";
}

// Update CVC
cvcInput.addEventListener("input", () => {
  cardCvcDisplay.textContent = cvcInput.value || "000";
});

// Optional: prevent form from submitting for now
document.getElementById("card-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form submitted!");
});