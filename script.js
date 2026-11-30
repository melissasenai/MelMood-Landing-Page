// MelMood | formulário de liberação do e-book
// Nesta versão, a liberação do PDF acontece no próprio navegador.
// Para captar contatos, conecte um endpoint confiável antes de publicar.
const form = document.getElementById("form-lead");
const errorBox = document.getElementById("erro");
const button = document.getElementById("btn");
const whatsapp = document.getElementById("whatsapp");

const numberA = Math.floor(Math.random() * 8) + 2;
const numberB = Math.floor(Math.random() * 8) + 2;
document.getElementById("pergunta").textContent = `${numberA} + ${numberB}`;

whatsapp.addEventListener("input", () => {
  let value = whatsapp.value.replace(/\D/g, "").slice(0, 11);
  if (value.length > 7) value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
  else if (value.length > 2) value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
  else if (value.length) value = `(${value}`;
  whatsapp.value = value;
});

function showError(message) {
  errorBox.textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showError("");

  const name = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = whatsapp.value.trim();
  const honeypot = document.getElementById("site").value;
  const answer = Number(document.getElementById("captcha").value);
  const accepted = document.getElementById("aceite").checked;

  // Campo-armadilha para reduzir envios automatizados.
  if (honeypot) return;

  if (!name) return showError("Informe seu nome.");
  if (!email && !phone) return showError("Informe seu e-mail ou WhatsApp.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError("Confira o endereço de e-mail.");
  if (phone && phone.replace(/\D/g, "").length < 10) return showError("Confira o número do WhatsApp.");
  if (answer !== numberA + numberB) return showError("A resposta da verificação está incorreta.");
  if (!accepted) return showError("É necessário concordar com o uso dos dados para solicitar o e-book.");

  // Não há integração de captação configurada nos arquivos recebidos.
  // Por isso, os dados não são transmitidos nem armazenados: o PDF é liberado localmente.
  form.hidden = true;
  document.getElementById("sucesso").hidden = false;
  document.getElementById("sucesso").scrollIntoView({ behavior: "smooth", block: "center" });
});
