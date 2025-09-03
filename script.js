// Acesso ao objeto Telegram WebApp
const tg = window.Telegram.WebApp;

// Expande o Web App para ocupar a tela inteira
tg.expand();

// Mostra o nome do usuário logado no Telegram
const userName = tg.initDataUnsafe?.user?.first_name || "usuário";
document.getElementById("user").innerText = `Bem-vindo, ${userName}!`;

// Botão envia dados para o bot
document.getElementById("send").addEventListener("click", () => {
  tg.sendData(`Olá Bot! Esta é a mensagem do Mini App enviada por ${userName} 😎`);
});
