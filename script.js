// script.js (ou dentro do seu <script> tag)

// --- Variáveis do Jogo ---
// Gerar um número secreto entre 0 e 100
const numeroSecreto = Math.floor(Math.random() * 101);
let tentativasRestantes = 5; // Adicionando um limite de tentativas
console.log(`O número secreto é: ${numeroSecreto}`); // Para fins de teste/depuração

// --- Seleção de Elementos da Página ---
const inputAposta = document.getElementById('bet');
const botaoEnviar = document.getElementById('submitGuess');
const divContent = document.querySelector('.content');

// Criar elementos para feedback ao usuário
const mensagem = document.createElement('p');
const contadorTentativas = document.createElement('p');

// Adicionar elementos de mensagem e contador ao final do conteúdo
divContent.appendChild(mensagem);
divContent.appendChild(contadorTentativas);

// --- Funções do Jogo ---

// Função para atualizar o contador de tentativas na tela
function atualizarContador() {
    contadorTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
}

// Função principal que lida com o palpite do usuário
function lidarComPalpite() {
    // Obter o valor do input e converter para número inteiro
    const numeroApostado = parseInt(inputAposta.value);

    // Verificar se a aposta é um número válido
    if (isNaN(numeroApostado) || numeroApostado < 0 || numeroApostado > 100) {
        mensagem.textContent = 'Por favor, digite um número válido entre 0 e 100.';
        return; // Para a execução da função se o input for inválido
    }

    // Decrementar as tentativas e atualizar a exibição
    tentativasRestantes--;
    atualizarContador();

    // Lógica do jogo
    if (numeroApostado === numeroSecreto) {
        mensagem.textContent = `Parabéns! Você acertou! O número era ${numeroSecreto}.`;
        mensagem.style.color = 'green'; // Mudar cor para sucesso
        fimDeJogo();
    } else if (tentativasRestantes === 0) {
        mensagem.textContent = `Fim de jogo! Você ficou sem tentativas. O número secreto era ${numeroSecreto}.`;
        mensagem.style.color = 'red'; // Mudar cor para erro/fim
        fimDeJogo();
    } else if (numeroApostado < numeroSecreto) {
        mensagem.textContent = 'Muito baixo! Tente um número maior.';
        mensagem.style.color = 'orange'; // Mudar cor para aviso
    } else {
        // Bloco 'else' que estava faltando no seu código original
        mensagem.textContent = 'Muito alto! Tente um número menor.';
        mensagem.style.color = 'orange'; // Mudar cor para aviso
    }

    // Limpar o input e focar para a próxima aposta (se o jogo continuar)
    if (tentativasRestantes > 0) {
        inputAposta.value = '';
        inputAposta.focus();
    }
}

// Função para desativar inputs após o fim do jogo
function fimDeJogo() {
    inputAposta.disabled = true;
    botaoEnviar.disabled = true;
}

// --- Inicialização e Event Listeners ---

// Adicionar um ouvinte de evento para o clique no botão
botaoEnviar.addEventListener('click', lidarComPalpite);

// Também permitir que o usuário pressione 'Enter' no campo de input
inputAposta.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        lidarComPalpite();
    }
});

// Chamar a função de contador pela primeira vez para exibir as tentativas iniciais
atualizarContador();
