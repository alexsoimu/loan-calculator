const amountRange = document.getElementById("amount-range");
const periodRange = document.getElementById("period-range");

const amountValue = document.getElementById("amount-value");
const periodValue = document.getElementById("period-value");
const wholeAmountValue = document.getElementById("whole-amount-value");
const percentValue = document.getElementById("percent-value");

function getInterestRate(months) {
  let rate = 10;

  if (months >= 24) {
    rate -= 1.5;
  } else if (months > 12) {
    rate -= 1;
  } else if (months > 6) {
    rate -= 0.5;
  }

  return rate;
}

function updateOffer() {
  const amount = Number(amountRange.value);
  const months = Number(periodRange.value);
  const rate = getInterestRate(months);

  const totalAmount = amount + amount * (rate / 100);

  amountValue.textContent = `${amount} $`;
  periodValue.textContent = `${months} months`;
  percentValue.textContent = `${rate} %`;
  wholeAmountValue.textContent = `${totalAmount.toFixed(2)} $`;
}

amountRange.addEventListener("input", updateOffer);
periodRange.addEventListener("input", updateOffer);

// Rulează o dată la încărcare pentru a sincroniza valorile inițiale
updateOffer();
