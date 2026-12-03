const QUESTOES = [
    // ===== HTML e CSS =====
    {
        tema: "HTML e CSS",
        pergunta: "Qual tag HTML é utilizada para criar um parágrafo de texto?",
        alternativas: [
            "A - <heading>",
            "B - <p>",
            "C - <br>",
            "D - <span>"
        ],
        correta: 1,
        explicacao: "A tag <p> define um parágrafo de texto no HTML. <br> serve apenas para quebra de linha, <span> é usado para trechos em linha sem criar um novo bloco de parágrafo e <heading> não é uma tag HTML padrão."
    },
    {
        tema: "HTML e CSS",
        pergunta: "Qual atributo da tag <img> define o caminho ou URL da imagem?",
        alternativas: [
            "A - alt",
            "B - href",
            "C - src",
            "D - link"
        ],
        correta: 2,
        explicacao: "O atributo src (source) aponta para o arquivo ou endereço da imagem. O alt descreve a imagem para acessibilidade ou caso ela não carregue, e href costuma ser usado em links (<a>) ou folhas de estilo (<link>)."
    },
    {
        tema: "HTML e CSS",
        pergunta: "Qual propriedade CSS controla o espaço interno entre o conteúdo de um elemento e sua borda?",
        alternativas: [
            "A - margin",
            "B - border",
            "C - padding",
            "D - gap"
        ],
        correta: 2,
        explicacao: "O padding cria espaço interno dentro do elemento, entre o conteúdo e a borda. Já margin cria espaço externo (afastando o elemento de outros ao redor) e gap define espaçamento entre itens em layouts como Flexbox ou Grid."
    },
    {
        tema: "HTML e CSS",
        pergunta: "Qual seletor CSS seleciona um elemento HTML com id=\"menu\"?",
        alternativas: [
            "A - .menu",
            "B - *menu",
            "C - menu",
            "D - #menu"
        ],
        correta: 3,
        explicacao: "O símbolo # seleciona um elemento pelo atributo id. O ponto (.menu) seleciona elementos com class=\"menu\", e menu sem prefixo selecionaria uma tag HTML chamada <menu>."
    },

    // ===== JavaScript =====
    {
        tema: "JavaScript",
        pergunta: "Qual palavra-chave declara uma variável cujo valor não deve ser reatribuído diretamente?",
        alternativas: [
            "A - var",
            "B - const",
            "C - let",
            "D - final"
        ],
        correta: 1,
        explicacao: "const cria uma referência constante, impedindo que você faça uma nova atribuição direta à mesma variável (nome = \"outro\" gera erro). let permite reatribuir valores, e final não é palavra-chave padrão do JavaScript para isso."
    },
    {
        tema: "JavaScript",
        pergunta: "Qual será o resultado da expressão abaixo no JavaScript?\n\"Dev\" + \" \" + \"Pro\"",
        alternativas: [
            "A - DevPro",
            "B - Dev + Pro",
            "C - Dev Pro",
            "D - Erro de sintaxe"
        ],
        correta: 2,
        explicacao: "Quando usamos o operador + entre strings no JavaScript, ocorre a concatenação (junção dos textos). Como há um espaço \" \" entre \"Dev\" e \"Pro\", o resultado final é \"Dev Pro\"."
    },
    {
        tema: "JavaScript",
        pergunta: "Qual método é usado para exibir uma mensagem no console do navegador em JavaScript?",
        alternativas: [
            "A - console.log()",
            "B - browser.print()",
            "C - screen.write()",
            "D - log.console()"
        ],
        correta: 0,
        explicacao: "console.log() é o método padrão do objeto console para imprimir mensagens, valores e testes no console do navegador ou ambiente de execução. As demais opções não existem com essa função no JavaScript."
    },
    {
        tema: "JavaScript",
        pergunta: "Qual operador lógico representa \"E\" (ambas as condições precisam ser verdadeiras)?",
        alternativas: [
            "A - ||",
            "B - !",
            "C - &&",
            "D - =="
        ],
        correta: 2,
        explicacao: "O operador && (E lógico) só retorna verdadeiro quando todas as condições envolvidas são verdadeiras. || representa \"OU\", ! representa negação (\"NÃO\") e == é um operador de comparação de igualdade."
    },

    // ===== Informática básica =====
    {
        tema: "Informática básica",
        pergunta: "Qual tipo de armazenamento mantém os dados salvos mesmo quando o computador é desligado?",
        alternativas: [
            "A - Memória cache",
            "B - Memória RAM",
            "C - SSD / HD",
            "D - Registradores da CPU"
        ],
        correta: 2,
        explicacao: "SSDs e HDs são memórias não voláteis, ou seja, preservam arquivos e sistemas mesmo sem energia. Memória RAM, cache e registradores são voláteis e perdem seus dados quando o computador é desligado."
    },
    {
        tema: "Informática básica",
        pergunta: "Qual é a função principal de um sistema operacional?",
        alternativas: [
            "A - Criar sites responsivos automaticamente",
            "B - Gerenciar o hardware e permitir a execução de programas",
            "C - Substituir o navegador de internet",
            "D - Compilar apenas códigos em JavaScript"
        ],
        correta: 1,
        explicacao: "O sistema operacional atua como ponte entre o hardware (processador, memória, disco, periféricos) e os aplicativos, organizando recursos e permitindo que você rode programas no computador."
    },
    {
        tema: "Informática básica",
        pergunta: "Qual atalho de teclado costuma ser usado para copiar um texto selecionado na maioria dos sistemas?",
        alternativas: [
            "A - Ctrl + V",
            "B - Ctrl + Z",
            "C - Ctrl + C",
            "D - Ctrl + X"
        ],
        correta: 2,
        explicacao: "Ctrl + C copia o item selecionado mantendo-o no lugar. Ctrl + X recorta (remove do local original e copia), Ctrl + V cola e Ctrl + Z desfaz a última ação."
    },
    {
        tema: "Informática básica",
        pergunta: "O que significa dizer que um arquivo está salvo na \"nuvem\"?",
        alternativas: [
            "A - Ele fica apenas no monitor do computador",
            "B - Ele é armazenado em servidores remotos acessíveis pela internet",
            "C - Ele não ocupa espaço em nenhum disco",
            "D - Ele só pode ser aberto sem conexão com a internet"
        ],
        correta: 1,
        explicacao: "\"Nuvem\" significa que o arquivo fica guardado em servidores físicos gerenciados por algum serviço remoto, permitindo acessar ou sincronizar os dados pela internet de diferentes dispositivos."
    },

    // ===== Lógica de programação =====
    {
        tema: "Lógica de programação",
        pergunta: "Qual será o resultado da expressão 15 % 4 (resto da divisão inteira de 15 por 4)?",
        alternativas: [
            "A - 3",
            "B - 4",
            "C - 1",
            "D - 0"
        ],
        correta: 0,
        explicacao: "O operador % (módulo) devolve o resto da divisão. Dividindo 15 por 4, obtemos 3 como quociente (3 * 4 = 12) e sobram 3 de resto (15 - 12 = 3)."
    },
    {
        tema: "Lógica de programação",
        pergunta: "O que acontece quando uma condição em um if é avaliada como falsa?",
        alternativas: [
            "A - O programa trava",
            "B - O bloco interno do if não é executado",
            "C - A variável é apagada da memória",
            "D - O código reinicia do início"
        ],
        correta: 1,
        explicacao: "Uma estrutura if só executa o bloco de código interno se a condição for verdadeira. Quando é falsa, o fluxo pula o bloco do if (e vai para um else, se existir) sem travar o programa."
    },
    {
        tema: "Lógica de programação",
        pergunta: "Para que serve uma variável na programação?",
        alternativas: [
            "A - Para estilizar botões na tela",
            "B - Para armazenar dados que podem ser lidos ou alterados durante a execução",
            "C - Para conectar o computador a uma rede Wi-Fi",
            "D - Para fechar janelas do sistema"
        ],
        correta: 1,
        explicacao: "Variáveis são espaços nomeados na memória usados para guardar valores (como números, textos ou estados) que seu programa pode consultar ou atualizar ao longo da execução."
    },
    {
        tema: "Lógica de programação",
        pergunta: "Se pontos = 10 e fazemos pontos = pontos + 5, qual passa a ser o valor de pontos?",
        alternativas: [
            "A - 105",
            "B - 5",
            "C - 15",
            "D - 50"
        ],
        correta: 2,
        explicacao: "Primeiro o lado direito é calculado (10 + 5 = 15), e depois esse novo valor é guardado em pontos, substituindo o 10 anterior."
    },

    // ===== Desenvolvimento profissional =====
    {
        tema: "Desenvolvimento profissional",
        pergunta: "Qual é uma boa prática ao trabalhar em equipe em um projeto de software?",
        alternativas: [
            "A - Manter o código sem explicações para ninguém mexer",
            "B - Comunicar bloqueios e dúvidas com clareza",
            "C - Alterar arquivos de outras pessoas sem avisar",
            "D - Evitar pedir revisão de código"
        ],
        correta: 1,
        explicacao: "Avisar cedo quando algo trava ou gera dúvida evita perda de tempo, retrabalho e desalinhamento entre quem está construindo o projeto junto."
    },
    {
        tema: "Desenvolvimento profissional",
        pergunta: "O que ajuda a manter a organização ao desenvolver um projeto?",
        alternativas: [
            "A - Nomear arquivos e variáveis de forma clara e padronizada",
            "B - Colocar todo o código em um único arquivo gigante sem indentação",
            "C - Apagar testes sempre que der erro",
            "D - Ignorar prazos e prioridades"
        ],
        correta: 0,
        explicacao: "Nomes claros e consistentes tornam mais fácil entender o papel de cada arquivo, função ou variável semanas depois, tanto para você quanto para quem colabora no código."
    },
    {
        tema: "Desenvolvimento profissional",
        pergunta: "Qual postura favorece o crescimento de quem está começando na área tech?",
        alternativas: [
            "A - Ter medo de errar e nunca testar hipóteses",
            "B - Praticar com constância e buscar entender os erros",
            "C - Decorar tudo sem nunca escrever código",
            "D - Evitar feedback de colegas e mentores"
        ],
        correta: 1,
        explicacao: "Erros fazem parte do dia a dia de quem programa. Investigar por que algo falhou e praticar regularmente constrói autonomia e repertório muito mais do que tentar só decorar."
    },
    {
        tema: "Desenvolvimento profissional",
        pergunta: "Por que documentação e anotações de estudo são úteis no dia a dia dev?",
        alternativas: [
            "A - Porque substituem a necessidade de testar o código",
            "B - Porque ajudam a revisar conceitos e facilitar o entendimento do projeto",
            "C - Porque aumentam o tamanho do navegador",
            "D - Porque impedem que outras pessoas leiam o código"
        ],
        correta: 1,
        explicacao: "Anotações e documentação servem como referência rápida para lembrar decisões tomadas, revisar regras e ajudar qualquer pessoa (inclusive o seu \"eu do futuro\") a entender como as coisas funcionam."
    }
];

// ============================================================
// Lógica do quiz
// ============================================================

const PONTOS_POR_ACERTO = 100;

let indiceAtual = 0;
let pontuacao = 0;
let respondeuAtual = false;

const elTema = document.getElementById("quiz-tema");
const elProgresso = document.getElementById("quiz-progresso");
const elPontos = document.getElementById("quiz-pontos");
const elPergunta = document.getElementById("quiz-pergunta");
const elAlternativas = document.getElementById("quiz-alternativas");
const elFeedback = document.getElementById("quiz-feedback");
const elContainer = document.getElementById("quiz-container");
const elResultado = document.getElementById("quiz-resultado");
const elResumo = document.getElementById("resultado-resumo");
const elControles = document.getElementById("quiz-controles");
const btnPular = document.getElementById("btn-pular");
const btnProxima = document.getElementById("btn-proxima");
const btnReiniciar = document.getElementById("btn-jogar-novamente");

// Permite que a quebra de linha (\n) das perguntas apareça na tela
elPergunta.style.whiteSpace = "pre-line";

function atualizarPlacar() {
    elProgresso.textContent = `Questão ${Math.min(indiceAtual + 1, QUESTOES.length)}/${QUESTOES.length}`;
    elPontos.textContent = `${pontuacao} pts`;
}

function renderizarQuestao() {
    const questao = QUESTOES[indiceAtual];
    respondeuAtual = false;

    atualizarPlacar();
    elTema.textContent = questao.tema;
    elPergunta.textContent = questao.pergunta;
    elFeedback.textContent = "";
    elFeedback.className = "quiz-feedback";

    btnProxima.hidden = true;
    btnPular.disabled = false;
    btnPular.hidden = false;

    elAlternativas.innerHTML = "";

    questao.alternativas.forEach((textoAlt, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "bt-alt";
        botao.textContent = textoAlt;
        botao.addEventListener("click", () => selecionarAlternativa(indice, botao));
        elAlternativas.appendChild(botao);
    });
}

function selecionarAlternativa(indiceEscolhido, botaoClicado) {
    if (respondeuAtual) return;
    respondeuAtual = true;

    const questao = QUESTOES[indiceAtual];
    const botoes = elAlternativas.querySelectorAll(".bt-alt");

    botoes.forEach((btn) => {
        btn.disabled = true;
    });

    if (indiceEscolhido === questao.correta) {
        pontuacao += PONTOS_POR_ACERTO;
        botaoClicado.classList.add("bt-alt--correta");
        elFeedback.textContent = `Correto! +${PONTOS_POR_ACERTO} pts. ${questao.explicacao}`;
        elFeedback.classList.add("quiz-feedback--ok");
    } else {
        botaoClicado.classList.add("bt-alt--errada");
        if (botoes[questao.correta]) {
            botoes[questao.correta].classList.add("bt-alt--correta");
        }
        elFeedback.textContent = `Não foi dessa vez. ${questao.explicacao}`;
        elFeedback.classList.add("quiz-feedback--erro");
    }

    atualizarPlacar();
    btnPular.hidden = true;
    btnProxima.hidden = false;
    btnProxima.textContent = indiceAtual === QUESTOES.length - 1 ? "Finalizar Quiz" : "Próxima";
}

function salvarResultadoNoRanking() {
    const nomeSalvo = localStorage.getItem("grimorioUsername") || "Jogador Squad 2";
    const rankingAtual = JSON.parse(localStorage.getItem("grimorioRanking") || "[]");

    rankingAtual.push({
        nome: nomeSalvo,
        pontos: pontuacao,
        data: new Date().toISOString()
    });

    rankingAtual.sort((a, b) => b.pontos - a.pontos);
    localStorage.setItem("grimorioRanking", JSON.stringify(rankingAtual.slice(0, 10)));
}

function avancarQuestao() {
    indiceAtual += 1;

    if (indiceAtual < QUESTOES.length) {
        renderizarQuestao();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    atualizarPlacar();
    salvarResultadoNoRanking();

    elContainer.hidden = true;
    elControles.hidden = true;
    elResultado.hidden = false;

    const maxPontos = QUESTOES.length * PONTOS_POR_ACERTO;
    elResumo.textContent = `Você fez ${pontuacao} de ${maxPontos} pontos possíveis e sua pontuação foi salva no ranking.`;
}

function reiniciarQuiz() {
    indiceAtual = 0;
    pontuacao = 0;
    respondeuAtual = false;

    elResultado.hidden = true;
    elContainer.hidden = false;
    elControles.hidden = false;

    renderizarQuestao();
}

btnPular.addEventListener("click", () => {
    if (respondeuAtual) return;
    avancarQuestao();
});

btnProxima.addEventListener("click", avancarQuestao);
btnReiniciar.addEventListener("click", reiniciarQuiz);

renderizarQuestao();