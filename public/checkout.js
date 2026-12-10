"use strict";

(() => {
  const product = {
    name: "White Unit-01 tee",
    price: 2800,
    sizes: ["S", "M", "L", "XL"],
  };
  const variant =
    new URLSearchParams(window.location.search).get("v") === "b" ? "B" : "A";
  const get = (id) => document.getElementById(id);
  const flow = get("product-flow");
  const checklist = get("gift-checklist");
  const context = get("product-context");
  const visual = flow.querySelector(".product-visual");
  if (variant === "B") flow.append(context, checklist, visual);
  else flow.append(checklist);

  const form = get("checkout-form");
  const size = get("size");
  const quantity = get("quantity");
  const email = get("email");
  const shippingFields = get("recipient").closest("fieldset");
  const shippingInputs = [...shippingFields.querySelectorAll("input")];
  const sampleButton = get("sample-shipping");
  const keychain = get("free-keychain");
  const error = get("checkout-error");
  const receipt = get("receipt");
  const history = get("history-list");
  const historyStatus = get("history-status");
  const key = "ita-tees.checkout.v1";
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const money = (cents) => currency.format(cents / 100);
  const validQuantity = (value) =>
    Number.isInteger(value) && value >= 1 && value <= 5;
  const itemLabel = (order) =>
    `${product.name} · Size ${order.size} · Quantity ${order.quantity}`;
  const receiptLabel = (order) =>
    `${order.reference} · ${itemLabel(order)} · ${money(order.total)}${order.keychain ? " · Free Ita-Tees keychain" : ""}`;

  product.sizes.forEach((label) => {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    size.append(option);
  });
  get("unit-price").textContent = money(product.price);

  function readOrders() {
    const orders = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(orders)) throw new Error("Invalid history");
    return orders;
  }

  function renderHistory() {
    try {
      const rows = readOrders().map((order) => {
        const row = document.createElement("li");
        row.textContent = `Build ${order.variant} · ${receiptLabel(order)}`;
        return row;
      });
      history.replaceChildren(...rows);
      historyStatus.textContent = rows.length ? "" : "No demo orders yet.";
    } catch {
      historyStatus.textContent =
        "Order history is unavailable in this browser.";
    }
  }

  function renderReview() {
    const count = quantity.valueAsNumber;
    const eligible = validQuantity(count);
    get("keychain-line").hidden = !keychain.checked;
    get("order-items").textContent =
      `${product.name} · Size ${size.value || "—"} · Quantity ${eligible ? count : "—"}`;
    get("order-total").textContent = eligible
      ? money(count * product.price)
      : "—";
  }

  function report(field, message) {
    error.textContent = message;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
  }

  form.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    error.textContent = "";
    renderReview();
  });

  sampleButton.addEventListener("click", () => {
    for (const field of shippingInputs) {
      field.value = field.dataset.sample ?? "";
      field.removeAttribute("aria-invalid");
    }
    error.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    receipt.textContent = "";
    const count = quantity.valueAsNumber;
    if (!product.sizes.includes(size.value)) {
      report(size, "Choose a size from S, M, L, or XL.");
      return;
    }
    if (!validQuantity(count)) {
      report(quantity, "Enter a whole-number quantity from 1 to 5.");
      return;
    }
    if (!email.validity.valid || !email.value.toLowerCase().endsWith(".test")) {
      report(
        email,
        "Enter an email ending in .test, such as demo@example.test.",
      );
      return;
    }

    const missing = shippingInputs.find(
      (field) => field.required && !field.value.trim(),
    );
    if (missing) {
      report(
        missing,
        `Enter a sample value for ${missing.labels[0].textContent.toLowerCase()}.`,
      );
      return;
    }

    const order = {
      reference: `ITA-${window.crypto.randomUUID().slice(0, 13).toUpperCase()}`,
      variant,
      size: size.value,
      quantity: count,
      total: count * product.price,
      keychain: keychain.checked,
    };
    try {
      const orders = readOrders();
      window.localStorage.setItem(key, JSON.stringify([order, ...orders]));
    } catch {
      report(
        null,
        "The order could not be saved. Check browser storage and try again.",
      );
      return;
    }

    receipt.textContent = `Demo order saved · ${receiptLabel(order)}`;
    form.reset();
    error.textContent = "";
    renderReview();
    renderHistory();
  });

  sampleButton.disabled = false;
  get("place-order").disabled = false;
  renderReview();
  renderHistory();
})();
