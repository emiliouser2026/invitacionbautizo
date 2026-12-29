// Reemplaza este número por el número de WhatsApp con código de país, solo dígitos.
// Ejemplo Bolivia: 591XXXXXXXXX
const WHATSAPP_NUMBER = "59169856309";

const openEnvelope = document.getElementById("openEnvelope");
if (openEnvelope) {
  openEnvelope.addEventListener("click", () => {
    if (openEnvelope.classList.contains("opening")) return;
    openEnvelope.classList.add("opening");
    window.setTimeout(() => {
      openEnvelope.classList.add("show-preview");
    }, 3000);
    window.setTimeout(() => {
      window.location.href = "invitacion.html";
    }, 6000);
  });
}

function whatsappLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
if (yesButton && noButton) {
  yesButton.href = whatsappLink("¡Hola! Confirmo con mucha alegría que asistiré a la celebración. 💗");
  noButton.href = whatsappLink("¡Hola! Muchas gracias por la invitación. Lamentablemente esta vez no podré acompañarlos.");
}
