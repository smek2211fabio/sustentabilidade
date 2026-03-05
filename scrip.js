// == Espera o HTML carregar completamente para executar o JavaScript ==
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. INTERATIVIDADE: BOTÃO DE MENSAGEM ---
    // Pega o botão do HTML pelo ID dele
    const botao = document.getElementById('mensagemBoasVindas');
    // Pega o parágrafo onde a mensagem vai aparecer
    const areaMsg = document.getElementById('areaDaMensagem');

    // Verifica se o botão existe na página (para evitar erros)
    if (botao) {
        // Adiciona um "ouvinte de evento" de clique no botão
        botao.addEventListener('click', function() {
            // Tudo aqui dentro acontece quando o botão é clicado
            areaMsg.innerHTML = '🌱 Obrigado por se interessar por um futuro sustentável! 🌎';
            // Muda a cor da mensagem (opcional, só pra ficar legal)
            areaMsg.style.color = '#27ae60';
            areaMsg.style.fontSize = '1.2rem';
        });
    }

    // --- 2. EFEITO LEGAL: ROLAGEM SUAVE PARA O MENU ---
    // Seleciona todos os links do menu que começam com "#" (links internos)
    const linksDoMenu = document.querySelectorAll('nav ul.menu li a[href^="#"]');

    // Para cada link encontrado...
    linksDoMenu.forEach(link => {
        // Adiciona um ouvinte de evento de clique
        link.addEventListener('click', function(event) {
            // Previne o comportamento padrão do link (que é pular instantaneamente)
            event.preventDefault();

            // Pega o valor do atributo href (ex: "#inicio", "#slide1")
            const href = this.getAttribute('href');

            // Pega o elemento (a seção) para onde o link aponta
            const elementoDestino = document.querySelector(href);

            // Se a seção de destino existir...
            if (elementoDestino) {
                // Faz a rolagem suave até o elemento
                elementoDestino.scrollIntoView({
                    behavior: 'smooth', // Rolagem suave
                    block: 'start' // Alinha o elemento no topo da janela
                });
            }
        });
    });

});