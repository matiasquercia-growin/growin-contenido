const form = document.querySelector("#inscripcion");
const nameInput = document.querySelector("#nombre");
const phoneInput = document.querySelector("#whatsapp");
const fields = form.querySelector("fieldset");
const buttonText = form.querySelector("button span");
const initialText = buttonText.textContent;
const statusMessage = document.querySelector("#estado");

function showError(input, message) {
  const error = document.getElementById(input.getAttribute("aria-describedby"));
  error.textContent = message;
  error.hidden = !message;
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

function setPending(pending) {
  fields.disabled = pending;
  buttonText.textContent = pending ? "Reservando…" : initialText;
  form.setAttribute("aria-busy", String(pending));
}

form.addEventListener("input", (event) => {
  if (event.target.hasAttribute("aria-invalid")) showError(event.target, "");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (fields.disabled) return;

  statusMessage.hidden = true;
  const name = nameInput.value.trim().replace(/\s+/g, " ");
  const phone = phoneInput.value.trim();
  const validPhone = /^\+?[\d .()-]+$/.test(phone) && /^\d{8,15}$/.test(phone.replace(/\D/g, ""));
  showError(nameInput, /^[\p{L}\p{M}][\p{L}\p{M} .’'–-]*$/u.test(name) ? "" : "Ingresá tu nombre, sin números ni símbolos.");
  showError(phoneInput, validPhone ? "" : "Ingresá tu WhatsApp con código de área, entre 8 y 15 dígitos.");
  const firstError = form.querySelector('[aria-invalid="true"]');
  if (firstError) {
    firstError.focus();
    return;
  }

  setPending(true);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch("/api/clase-2027", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, website: form.querySelector("#web").value }),
      signal: controller.signal,
    });
    if (!response.ok || (await response.json()).registered !== true) throw new Error();
    window.location.replace("/clase-2027/gracias");
  } catch {
    setPending(false);
    statusMessage.textContent = "No pudimos confirmar la reserva. Revisá tu conexión y volvé a intentarlo.";
    statusMessage.hidden = false;
    statusMessage.focus();
  } finally {
    clearTimeout(timeout);
  }
});

form.noValidate = true;
setPending(false);
document.querySelector("#aviso").hidden = true;
