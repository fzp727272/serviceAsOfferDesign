(() => {
  function render(container, value, { size = "extralLarge", color = "default", fixed = 2, unit = "¥" } = {}) {
    if (typeof value !== "number") {
      container.textContent = value;
      return;
    }
    if (!Number.isFinite(value) || Math.abs(value) >= 1e21) {
      throw new RangeError("Price must be finite and have magnitude below 1e21");
    }
    const price = document.createElement("vitamin-price");
    price.setAttribute("price", String(value));
    price.setAttribute("size", size);
    price.setAttribute("color", color);
    price.setAttribute("fixed", String(fixed));
    price.setAttribute("unit", unit);
    container.replaceChildren(price);
  }

  window.PrototypePrice = { render };
})();
