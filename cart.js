import { loadCart, saveCart } from "./utils/storage.js";

export let cart = loadCart();

export function addToCart(dish) {
    const existing = cart.find(item => item.id === dish.id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            qty: 1
        });
    }

    saveCart(cart);
    renderCart();
}

export function updateQty(id, qty) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty = qty <= 0 ? 1 : qty;
    saveCart(cart);
    renderCart();
}

export function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCart();
}

export function clearCart() {
    cart = [];
    saveCart(cart);
    renderCart();
}

export function renderCart() {
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("cart-item");

        const subtotal = item.qty * item.price;
        total += subtotal;

        div.innerHTML = `
            <span class="name">${item.name}</span>
            <span class="cantidad">${item.qty}</span>
            <span class="precio">S/ ${item.price.toFixed(2)}</span>
            <span class="subtotal">S/ ${subtotal.toFixed(2)}</span>
            <button class="remove" data-id="${item.id}">✖</button>
        `;

        container.appendChild(div);
    });

    if (totalEl) totalEl.innerText = total.toFixed(2);

    document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", () => {
            removeFromCart(btn.dataset.id);
        });
    });
}
