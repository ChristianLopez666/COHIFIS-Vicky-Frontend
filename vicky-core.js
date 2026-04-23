// URL del Cerebro de Respaldo (Backend en Render)
const BOARDROOM_WEB_LEAD_URL = "https://cohifis.onrender.com/api/web-lead"; // <-- IMPORTANTE: Asegúrate de que esta URL sea la correcta de tu servicio en Render

let servicioOficial = "Otro"; 

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const producto = urlParams.get('producto');

    const titulo = document.getElementById("titulo-oferta");
    const descripcion = document.getElementById("descripcion-oferta");
    const formulario = document.getElementById("contenedor-formulario");

    if (producto === 'imss') {
        titulo.innerText = "Crédito para Pensionados IMSS";
        descripcion.innerText = "Obtén la mejor tasa del mercado con Inbursa. Mejoramos tu pago mensual y compramos tu deuda actual.";
        servicioOficial = "Crédito Personal"; 
        formulario.classList.remove("hidden");

    } else if (producto === 'vida') {
        titulo.innerText = "Protege tu Futuro con un Seguro de Vida";
        descripcion.innerText = "Tranquilidad para ti y tu familia con coberturas adaptadas a tu perfil financiero.";
        servicioOficial = "Seguro Vida"; 
        formulario.classList.remove("hidden");

    } else {
        titulo.innerText = "COHIFIS: Tu Estrategia Financiera Inteligente";
        descripcion.innerText = "Asesores financieros especializados operando en la región. Contáctanos.";
    }
});

async function enviarDatosAlCerebro() {
    const nombre = document.getElementById("lead-name").value;
    const telefono = document.getElementById("lead-phone").value;
    const btn = document.getElementById("btn-enviar");
    const msj = document.getElementById("mensaje-estado");

    if(!nombre || telefono.length !== 10) {
        msj.innerText = "Por favor, ingresa tu nombre y un teléfono de 10 dígitos.";
        return;
    }

    btn.disabled = true;
    msj.innerText = "Vicky está procesando tu solicitud...";

    const payload = {
        lead: {
            name: nombre,
            phone: telefono,
            service: servicioOficial,
            notes: "Lead capturado vía landing page dinámica"
        }
    };

    try {
        const response = await fetch(BOARDROOM_WEB_LEAD_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            msj.innerText = "¡Listo! Vicky ha enviado tu información. Revisa tu WhatsApp.";
            msj.style.color = "green";
        } else {
            msj.innerText = "Hubo un detalle: " + (data.error || "Intenta nuevamente.");
            msj.style.color = "red";
            btn.disabled = false;
        }
    } catch (error) {
        msj.innerText = "Error de conexión con el servidor de respaldo.";
        msj.style.color = "red";
        btn.disabled = false;
    }
}
