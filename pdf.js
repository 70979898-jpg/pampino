export function generarComandaPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Encabezado
    doc.setFontSize(18);
    doc.text("Comanda de Pedido", 10, 15);

    doc.setFontSize(12);
    doc.text("Restaurante: Sabor Pampino", 10, 25);
    doc.text("Fecha: " + new Date().toLocaleString(), 10, 32);

    // Obtener ítems del carrito
    const items = document.querySelectorAll(".cart-item");

    if (items.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    let y = 45;
    let total = 0;

    doc.setFontSize(14);
    doc.text("Detalle del Pedido:", 10, y);
    y += 8;

    doc.setFontSize(12);

    items.forEach(item => {
        const nombre = item.querySelector(".name").innerText;
        const cantidad = item.querySelector(".cantidad").innerText;
        const precio = item.querySelector(".precio").innerText.replace("S/ ", "");

        const subtotal = parseFloat(precio) * parseInt(cantidad);
        total += subtotal;

        doc.text(
            `${nombre} — Cant: ${cantidad} — Subtotal: S/ ${subtotal.toFixed(2)}`,
            10,
            y
        );
        y += 8;
    });

    y += 5;
    doc.setFontSize(14);
    doc.text(`Total: S/ ${total.toFixed(2)}`, 10, y);

    doc.save("comanda.pdf");
}
