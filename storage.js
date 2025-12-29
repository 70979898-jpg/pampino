export function loadCart() {
    return JSON.parse(localStorage.getItem("ruta_sabor_cart_v1") || "[]");
}

export function saveCart(cart) {
    localStorage.setItem("ruta_sabor_cart_v1", JSON.stringify(cart));
}
