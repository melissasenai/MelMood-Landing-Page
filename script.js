
const URL_APPS_SCRIPT = "https://script.google.com/macros/s/AKfycbz6qsIgVmbcOsXJEJrCMdqNhreBaEz2usk5R14J2ucnrJ-3UG4x3B5jI9EsdxIpHO8z/exec";

// Elementos do formulário
const form = document.getElementById("form-lead");
const errorBox = document.getElementById("erro");
const button = document.getElementById("btn");
const whatsapp = document.getElementById("whatsapp");

// Captcha
const numberA = Math.floor(Math.random() * 8) + 2;
const numberB = Math.floor(Math.random() * 8) + 2;

document.getElementById("pergunta").textContent =
  `${numberA} + ${numberB}`;

// Máscara do WhatsApp
whatsapp.addEventListener("input", () => {
  let value = whatsapp.value.replace(/\D/g, "").slice(0, 11);

  if (value.length > 7) {
    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
  } else if (value.length > 2) {
    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
  } else if (value.length) {
    value = `(${value}`;
  }

  whatsapp.value = value;
});

// Mensagem de erro
function showError(message) {
  errorBox.textContent = message;
}

// Mensagem de sucesso
function showSuccess() {
  form.hidden = true;

  const successBox = document.getElementById("sucesso");
  successBox.hidden = false;

  successBox.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// Envio do formulário
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showError("");

  const name = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = whatsapp.value.trim();

  const honeypot = document.getElementById("site").value;
  const answer = Number(document.getElementById("captcha").value);
  const accepted = document.getElementById("aceite").checked;

  // Proteção contra bots
  if (honeypot) {
    showSuccess();
    return;
  }

  // Validações
  if (!name) return showError("Informe seu nome.");

  if (!email && !phone) {
    return showError("Informe seu e-mail ou WhatsApp.");
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return showError("Confira o endereço de e-mail.");
  }

  if (phone && phone.replace(/\D/g, "").length < 10) {
    return showError("Confira o número do WhatsApp.");
  }

  if (answer !== numberA + numberB) {
    return showError("A resposta da verificação está incorreta.");
  }

  if (!accepted) {
    return showError("É necessário concordar com o uso dos dados.");
  }

  // Dados para o Google Sheets
  const data = {
    nome: name,
    email: email,
    whatsapp: phone
  };

  button.disabled = true;
  button.textContent = "Enviando...";

  try {
    await fetch(URL_APPS_SCRIPT, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    showSuccess();

  } catch (error) {
    console.error("Erro ao enviar:", error);

    showError(
      "Não foi possível enviar seus dados. Tente novamente."
    );

    button.disabled = false;
    button.textContent = "Quero meu e-book";
  }
});
