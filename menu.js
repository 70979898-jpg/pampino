import { DISHES } from "./data/dishes.js";
import { addToCart } from "./cart.js";

export function renderMenu() {
    const container = document.getElementById("menu-container");

    DISHES.forEach(dish => {
        const card = document.createElement("div");
        card.classList.add("dish-card");

        card.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}">
            <h3>${dish.name}</h3>
            <p>S/ ${dish.price.toFixed(2)}</p>
            <button class="add-btn" data-id="${dish.id}">Agregar</button>
        `;

        container.appendChild(card);
    });

    // Listeners
    document.querySelectorAll(".add-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const dish = DISHES.find(d => d.id === btn.dataset.id);
            addToCart(dish);
        });
    });
}
