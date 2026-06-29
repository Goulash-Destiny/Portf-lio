// Aguarda o carregamento completo do DOM para evitar erros de execução
document.addEventListener("DOMContentLoaded", function() {

    // --- FUNCIONALIDADE 1: ALTERNAR TEMA (CLARO/ESCURO) ---
    const themeToggleBtn = document.getElementById("theme-toggle");
    
    themeToggleBtn.addEventListener("click", function() {
        // Alterna a classe 'dark-mode' no elemento body
        document.body.classList.toggle("dark-mode");
    });

    // --- FUNCIONALIDADE 2: VALIDAÇÃO DO FORMULÁRIO ---
    const form = document.getElementById("form-contato");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");

    form.addEventListener("submit", function(event) {
        // Impede rigorosamente o recarregamento da página e abertura de novas abas
        event.preventDefault();
        event.stopPropagation();

        // Captura os valores digitados limpos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Validação de campos obrigatórios
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos obrigatórios.");
            return;
        }

        // Validação do formato do e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, insira um e-mail válido (exemplo: usuario@dominio.com).");
            return;
        }

        // Simulação do envio bem-sucedido na mesma tela
        mensagemSucesso.style.display = "block";
        form.reset();

        // Oculta o aviso de sucesso após 4 segundos
        setTimeout(function() {
            mensagemSucesso.style.display = "none";
        }, 4000);
    });

}); // <--- ESTE FECHAMENTO ESTAVA FALTANDO NO SEU CÓDIGO!
