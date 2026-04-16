const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simulação de login
    if (username === "admin" && password === "12345") {
        message.style.color = "green";
        message.textContent = "Login bem-sucedido!";
    } else {
        message.style.color = "red";
        message.textContent = "Usuário ou senha incorretos!";
    }
});