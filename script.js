// Acesso ao objeto Telegram WebApp
const tg = window.Telegram.WebApp;

// Expande para ocupar a tela inteira
tg.expand();

// Mostra o nome do usuário logado no Telegram
document.getElementById("user").innerText = `Bem-vindo, ${tg.initDataUnsafe?.user?.first_name || "usuário"}!`;

// Envia dados de volta ao bot quando clicar no botão
document.getElementById("send").addEventListener("click", () => {
  tg.sendData("Olá Bot! Esta é a mensagem do Mini App 😎");
});
