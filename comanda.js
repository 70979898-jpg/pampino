// Obtenemos la librería jsPDF
const { jsPDF } = window.jspdf;

// --- Funciones de Control del Modal ---

/**
 * Función para cerrar el modal del PDF.
 */
function cerrarModalPDF(){
    // Buscamos los elementos del DOM aquí para asegurar que existen
    const modalPDF = document.getElementById('modalPDF');
    const visorPDF = document.getElementById('visorPDF');

    if(!modalPDF) return;
    
    // Oculta el modal
    modalPDF.classList.remove('show');
    modalPDF.setAttribute('aria-hidden', 'true');
    
    // Limpia el iframe si existe para liberar memoria
    if (visorPDF) {
        visorPDF.src = '';
    }
}

/**
 * Función para abrir el modal del PDF.
 * @param {string} pdfDataUri - El PDF codificado como Data URI.
 */
function abrirModalPDF(pdfDataUri){
    // Buscamos los elementos del DOM aquí para asegurar que existen
    const modalPDF = document.getElementById('modalPDF');
    const visorPDF = document.getElementById('visorPDF');

    if(!modalPDF || !visorPDF) {
        console.error("Error: Elementos del modal (modalPDF o visorPDF) no encontrados.");
        return;
    }
    
    // Asigna el PDF al iframe
    visorPDF.src = pdfDataUri;

    // Muestra el modal añadiendo la clase 'show'
    modalPDF.classList.add('show'); 
    modalPDF.setAttribute('aria-hidden', 'false');
}


// --- Lógica de Generación de PDF ---

/**
 * Genera el documento PDF del pedido usando jspdf y lo muestra en el modal.
 * Esta función es llamada desde menu.html al hacer clic en 'Confirmar pedido'.
 * @param {object} pedido - El objeto del pedido con cliente, dirección, fecha e items.
 */
function generarYMostrarPDF(pedido) {
    const doc = new jsPDF();
    let y = 10;
    const margin = 10;

    // Título
    doc.setFontSize(18);
    doc.text("Resumen de Pedido - La Ruta del Sabor", margin, y);
    y += 10;
    
    // Datos del cliente
    doc.setFontSize(12);
    doc.text(`Cliente: ${pedido.cliente}`, margin, y);
    y += 7;
    doc.text(`Dirección/Indicaciones: ${pedido.direccion || 'No especificada'}`, margin, y);
    y += 10;

    // Encabezados de la tabla
    doc.setFontSize(10);
    doc.text("CANT.", margin, y);
    doc.text("PLATO", 30, y);
    doc.text("PRECIO UN.", 120, y);
    doc.text("SUBTOTAL", 160, y);
    y += 5;
    doc.line(margin, y, 200, y); // Línea separadora
    y += 5;

    let totalGlobal = 0;

    // Items del pedido
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    pedido.items.forEach(item => {
        const d = item.snapshot;
        const subtotal = item.qty * d.price;
        totalGlobal += subtotal;
        
        doc.text(String(item.qty), margin, y);
        doc.text(d.name, 30, y);
        doc.text(`S/ ${Number(d.price).toFixed(2)}`, 120, y);
        doc.text(`S/ ${subtotal.toFixed(2)}`, 160, y);
        y += 7;

        // Si hay muchos items, añade una nueva página
        if (y > 280) {
            doc.addPage();
            y = 10;
        }
    });

    // Total final
    y += 5;
    doc.line(150, y, 200, y); // Línea sobre el total
    y += 5;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("TOTAL:", 130, y);
    doc.text(`S/ ${totalGlobal.toFixed(2)}`, 160, y);
    
    // Convierte el documento a Data URL (base64)
    const pdfDataUri = doc.output('datauristring');

    // Abre el modal con el PDF
    abrirModalPDF(pdfDataUri); 
}

// Inicializar listener para cerrar el modal:
// Usamos DOMContentLoaded para garantizar que el botón 'cerrarModal' ya exista.
document.addEventListener('DOMContentLoaded', () => {
    const cerrarModalBtn = document.getElementById('cerrarModal');
    if(cerrarModalBtn) {
        cerrarModalBtn.addEventListener('click', cerrarModalPDF);
    }
});