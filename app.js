import { renderMenu } from "./menu.js";
import { renderCart } from "./cart.js";
import { generarComandaPDF } from "./utils/pdf.js";

renderMenu();
renderCart();

document.getElementById("confirmar").addEventListener("click", generarComandaPDF);
