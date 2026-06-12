// Espera o DOM carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleção de elementos do DOM
    const botaoAtualizar = document.getElementById("btn-atualizar");
    const statusTexto = document.getElementById("status-texto");
    const barraProgresso = document.getElementById("barra-progresso");

    // Validação inicial (Prevenção de Bugs)
    if (!botaoAtualizar || !statusTexto || !barraProgresso) {
        console.error("Erro técnico: Elementos do simulador não foram encontrados no DOM.");
        return;
    }

    // Função para simular a leitura dos dados da Agtech
    function simularLeituraSensores() {
        // Desabilita temporariamente o botão para evitar múltiplos cliques seguidos
        botaoAtualizar.disabled = true;
        statusTexto.textContent = "Conectando aos sensores no campo...";
        barraProgresso.style.width = "20%";

        // Simulação de requisição/delay assíncrono (Técnica profissional)
        setTimeout(() => {
            // Gera uma porcentagem de umidade aleatória entre 30% e 90%
            const umidadeSimulada = Math.floor(Math.random() * (90 - 30 + 1)) + 30;
            
            // Atualiza a interface de forma funcional
            barraProgresso.style.width = `${umidadeSimulada}%`;
            
            // Lógica de negócio baseada no resultado
            if (umidadeSimulada < 50) {
                statusTexto.textContent = `${umidadeSimulada}% - Solo Seco. Sistema de Irrigação Ativado!`;
                barraProgresso.style.backgroundColor = "#ef6c00"; // Alerta laranja
            } else {
                statusTexto.textContent = `${umidadeSimulada}% - Solo Ideal. Nível estável.`;
                barraProgresso.style.backgroundColor = "#2e7d32"; // Verde estável
            }

            // Reativa o botão
            botaoAtualizar.disabled = false;

        }, 1500); // 1.5 segundos de simulação
    }

    // Ouvinte de evento profissional
    botaoAtualizar.addEventListener("click", simularLeituraSensores);
});