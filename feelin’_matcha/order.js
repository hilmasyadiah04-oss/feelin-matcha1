let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    cartItems.innerHTML += `
      <div>
        ${item.name} - Rp ${item.price}
        <button onclick="removeItem(${index})">Hapus</button>
      </div>
    `;
  });

  document.getElementById("total-price").innerText = total;
}

function checkoutWA() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  let message = "Halo Feelin'Matcha, saya mau order:%0A%0A";

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - Rp ${item.price}%0A`;
  });

  message += `%0A*Total: Rp ${total}*`;

  // GANTI NOMOR WA TOKO DI SINI
  let phoneNumber = "6281234567890";

  let waURL = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(waURL, "_blank");
}
