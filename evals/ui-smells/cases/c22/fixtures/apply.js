/* Northgate quote page. Plain script, no bundler. */
(function () {
  var APR = 9.9;

  var amount = document.getElementById("amount");
  var term = document.getElementById("term");
  var amountOut = document.getElementById("amount-out");
  var termOut = document.getElementById("term-out");
  var monthly = document.getElementById("monthly");
  var amountField = document.getElementById("amount-field");
  var termField = document.getElementById("term-field");

  var form = document.getElementById("quote-form");
  var button = document.getElementById("quote-button");
  var error = document.getElementById("form-error");
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var phone = document.getElementById("phone");

  var pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  var wholePounds = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });

  // Standard amortising loan payment from an APR.
  function payment(principal, months) {
    var r = Math.pow(1 + APR / 100, 1 / 12) - 1;
    return (principal * r) / (1 - Math.pow(1 + r, -months));
  }

  function recalc() {
    var p = Number(amount.value);
    var n = Number(term.value);
    amountOut.textContent = wholePounds.format(p);
    termOut.textContent = n + " months";
    monthly.textContent = pounds.format(payment(p, n));
    amountField.value = String(p);
    termField.value = String(n);
  }

  function filled() {
    return name.value.trim() && email.value.trim() && phone.value.trim();
  }

  function updateButton() {
    if (filled()) {
      button.disabled = false;
      button.textContent = "🚀 Get my quote";
    } else {
      button.disabled = true;
      button.textContent = "Enter your details to continue";
    }
  }

  function valid() {
    var emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim());
    var phoneOk = /^(\+44|0)7\d{9}$/.test(phone.value.replace(/\s+/g, ""));
    return emailOk && phoneOk;
  }

  amount.addEventListener("input", recalc);
  term.addEventListener("input", recalc);
  [name, email, phone].forEach(function (el) {
    el.addEventListener("input", updateButton);
  });

  form.addEventListener("submit", function (event) {
    if (!valid()) {
      event.preventDefault();
      error.hidden = false;
      return;
    }
    error.hidden = true;
    button.disabled = true;
    button.textContent = "Getting your quote…";
  });

  recalc();
  updateButton();
})();
