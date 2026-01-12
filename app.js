// app.js
console.log("App loaded");

// корзина
const cart = [];
const cartItemsEl = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("cart-total-price");
const cartEmptyEl = document.querySelector(".cart-empty");

// обновление корзины
function updateCart() {
  if (!cartItemsEl || !totalPriceEl) return;

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.textContent = `${item.name} — ${item.price} ₽`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = () => {
      cart.splice(index, 1);
      updateCart();
    };

    li.appendChild(removeBtn);
    cartItemsEl.appendChild(li);
  });

  totalPriceEl.textContent = `${total} ₽`;
  if (cartEmptyEl) cartEmptyEl.style.display = cart.length === 0 ? "block" : "none";
}

// привязка кнопок "Добавить в корзину"
document.querySelectorAll(".product").forEach(product => {
  const btn = product.querySelector(".add-to-cart");
  if (!btn) return;

  const name = product.querySelector("h4").textContent;
  const price = Number(product.querySelector(".price").textContent) || 0;

  btn.addEventListener("click", () => {
    cart.push({ name, price });
    updateCart();
  });
});

// очистка корзины
const clearBtn = document.getElementById("cart-clear");
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCart();
  });
}

// Модальное окно
const modal = document.getElementById("orderModal");
const closeBtn = document.querySelector(".close");
const orderItemsBlock = document.getElementById("order-items");
const confirmBtn = document.getElementById("confirm-order");
const statusBlock = document.getElementById("order-status");

// открыть модалку по кнопке "Оформить заказ"
const orderBtn = document.getElementById("cart-order");
if (orderBtn && modal) {
  orderBtn.addEventListener("click", () => {
    // если корзина пустая — не открываем
    if (cart.length === 0) {
      alert("Корзина пуста");
      return;
    }
    renderOrderList();
    modal.style.display = "flex";
  });
}

// закрыть модалку
if (closeBtn && modal) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    if (statusBlock) statusBlock.textContent = "";
  });
  // закрыть при клике вне контента
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      if (statusBlock) statusBlock.textContent = "";
    }
  });
}

// отрисовать список заказа
function renderOrderList() {
  if (!orderItemsBlock) return;
  orderItemsBlock.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.textContent = `${item.name} — ${item.price} ₽`;
    orderItemsBlock.appendChild(div);
  });
}

// подтверждение заказа — имитация статусов
confirmBtn.addEventListener("click", () => {
  const deliveryMethod = document.querySelector("input[name='delivery']:checked").value;
  let deliveryText = "";

  if (deliveryMethod === "pickup") {
    deliveryText = "Способ получения: самовывоз";
  } else {
    const address = addressInput.value.trim();

    if (address === "") {
      statusBlock.textContent = "Введите адрес для доставки!";
      return;
    }

    deliveryText = `Доставка по адресу: ${address}`;
  }

  statusBlock.textContent = deliveryText + "\nТовар собирается…";

  setTimeout(() => {
    statusBlock.textContent = deliveryText + "\nТовар собран";
  }, 4000);

  setTimeout(() => {
    statusBlock.textContent = deliveryText + "\nМожно забирать 👍";
  }, 8000);
});



// initial render
updateCart();

// элементы доставки
const deliveryRadios = document.querySelectorAll("input[name='delivery']");
const addressBlock = document.getElementById("delivery-address-block");
const addressInput = document.getElementById("delivery-address");

// Показываем поле адреса если выбрана доставка
deliveryRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    if (radio.value === "delivery") {
      addressBlock.style.display = "block";
    } else {
      addressBlock.style.display = "none";
      addressInput.value = "";
    }
  });
});


