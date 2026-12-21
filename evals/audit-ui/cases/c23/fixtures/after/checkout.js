// Checkout for collection orders. The card field is mounted by the payment
// provider's script (loaded by the server template, not shown here).
const form = document.getElementById("checkout-form");
const payButton = document.getElementById("pay-button");
const cardError = document.getElementById("card-error");
const lowStock = document.getElementById("low-stock");

const LOW_STOCK_AT = 5;

// Stock is stamped on each line by the server when the page is rendered.
function showLowStock() {
  const line = document.querySelector('#lines li[data-sku="sourdough"]');
  const left = Number(line.dataset.stock);
  if (left < LOW_STOCK_AT) {
    lowStock.textContent = `Only ${left} sourdough loaves left for Saturday. We'll hold yours for 10 minutes.`;
    lowStock.hidden = false;
  }
}

function showCardError(message) {
  cardError.textContent = message;
  cardError.hidden = false;
}

async function pay(event) {
  event.preventDefault();
  cardError.hidden = true;
  payButton.disabled = true;
  payButton.classList.add("is-paying");
  try {
    const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
    const result = await res.json();
    if (result.status === "paid") {
      window.location.assign(`/orders/${result.order}/thanks`);
      return;
    }
    showCardError(
      result.status === "declined"
        ? "Your card was declined. Try another card."
        : "We couldn't take payment. You haven't been charged. Try again."
    );
  } catch {
    showCardError("We couldn't reach the card processor. You haven't been charged. Try again.");
  }
  payButton.disabled = false;
  payButton.classList.remove("is-paying");
}

for (const button of document.querySelectorAll(".remove")) {
  button.addEventListener("click", () => {
    const sku = button.closest("li").dataset.sku;
    window.location.assign(`/basket/remove/${sku}`);
  });
}

form.addEventListener("submit", pay);
showLowStock();
