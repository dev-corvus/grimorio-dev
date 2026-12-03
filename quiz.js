import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://ecbizusbcyxfxoibyhhw.supabase.co";
const supabaseAnonKey = "sb_publishable_Vdg5q-sx9qhyvhqWDLTeuQ_ue2eNNFo";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Match your DB CHECK constraints: 'css' | 'html' | 'js' | 'mix' and 'facil' | 'medio' | 'dificil'
const CONFIG = {
  category: "js",
  difficulty: "facil",
  limit: 20, // Matches "Questão 1/4" in your HTML; change to 10 or 20 as desired
  pointsPerQuestion: 100,
};

const els = {
  progresso: document.getElementById("quiz-progresso"),
  pontos: document.getElementById("quiz-pontos"),
  container: document.getElementById("quiz-container"),
  tema: document.getElementById("quiz-tema"),
  pergunta: document.getElementById("quiz-pergunta"),
  alternativas: document.getElementById("quiz-alternativas"),
  feedback: document.getElementById("quiz-feedback"),
  resultado: document.getElementById("quiz-resultado"),
  resumo: document.getElementById("resultado-resumo"),
  controles: document.getElementById("quiz-controles"),
  btnPular: document.getElementById("btn-pular"),
  btnProxima: document.getElementById("btn-proxima"),
  btnJogarNovamente: document.getElementById("btn-jogar-novamente"),
  playerName: document.getElementById("player-name"),
  btnSalvar: document.getElementById("btn-salvar-pontuacao"),
  rankingStatus: document.getElementById("ranking-status"),
};

const LETTERS = ["A", "B", "C", "D"];

let state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  answered: false,
  startedAt: Date.now(),
  savedScore: false,
};

async function loadQuestions() {
  els.pergunta.textContent = "Carregando questões...";
  els.alternativas.innerHTML = "";
  els.feedback.textContent = "";
  els.resultado.hidden = true;
  els.container.hidden = false;
  els.controles.hidden = false;

  const { data, error } = await supabase.rpc("get_quiz_questions", {
    p_category: CONFIG.category,
    p_difficulty: CONFIG.difficulty,
    p_limit: CONFIG.limit,
  });

  if (error) {
    console.error("Erro ao buscar perguntas:", error);
    els.pergunta.textContent = "Não foi possível carregar as questões.";
    els.feedback.textContent = error.message;
    return;
  }

  if (!data || data.length === 0) {
    els.pergunta.textContent = "Nenhuma questão encontrada para esse filtro.";
    return;
  }

  state = {
    questions: data,
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    answered: false,
    startedAt: Date.now(),
    savedScore: false,
  };

  if (els.btnSalvar) els.btnSalvar.disabled = false;
  if (els.rankingStatus) els.rankingStatus.textContent = "";

  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  state.answered = false;
  els.progresso.textContent = `Questão ${state.currentIndex + 1}/${total}`;
  els.pontos.textContent = `${state.score} pts`;
  els.tema.textContent = `${q.category.toUpperCase()} · ${q.difficulty} · ${q.topic}`;
  els.pergunta.textContent = q.question;
  els.feedback.textContent = "";
  els.btnProxima.hidden = true;
  els.btnPular.disabled = false;

  // options comes back as a JS array from JSONB, or string if parsed manually
  const options = Array.isArray(q.options) ? q.options : JSON.parse(q.options);
  els.alternativas.innerHTML = "";

  options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bt-alt";
    const prefix = LETTERS[idx] ?? String(idx + 1);
    btn.textContent = `${prefix} - ${optText}`;
    btn.addEventListener("click", () => handleAnswer(optText, btn));
    els.alternativas.appendChild(btn);
  });
}

function handleAnswer(selectedOption, clickedBtn) {
  if (state.answered) return;
  state.answered = true;
  els.btnPular.disabled = true;

  const q = state.questions[state.currentIndex];
  const allButtons = els.alternativas.querySelectorAll("button.bt-alt");
  allButtons.forEach((b) => (b.disabled = true));

  const isCorrect = selectedOption === q.correct_answer;

  if (isCorrect) {
    state.score += CONFIG.pointsPerQuestion;
    state.correctCount += 1;
    els.pontos.textContent = `${state.score} pts`;
    clickedBtn.classList.add("correta");
    els.feedback.textContent = `Correto! ${q.explanation}`;
  } else {
    clickedBtn.classList.add("incorreta");
    els.feedback.textContent = `Incorreto (resposta certa: ${q.correct_answer}). ${q.explanation}`;
  }

  els.btnProxima.hidden = false;
  els.btnProxima.textContent =
    state.currentIndex + 1 === state.questions.length ? "Ver resultado" : "Próxima";
}

function handleSkip() {
  if (state.answered) return;
  state.answered = true;
  els.btnPular.disabled = true;

  const q = state.questions[state.currentIndex];
  els.alternativas.querySelectorAll("button.bt-alt").forEach((b) => (b.disabled = true));
  els.feedback.textContent = `Questão pulada. Resposta certa: ${q.correct_answer} — ${q.explanation}`;
  els.btnProxima.hidden = false;
  els.btnProxima.textContent =
    state.currentIndex + 1 === state.questions.length ? "Ver resultado" : "Próxima";
}

function nextStep() {
  if (state.currentIndex + 1 < state.questions.length) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  els.container.hidden = true;
  els.controles.hidden = true;
  els.resultado.hidden = false;

  const total = state.questions.length;
  els.resumo.textContent = `Você acertou ${state.correctCount} de ${total} questões e fez ${state.score} pontos.`;
}

async function saveScore() {
  if (state.savedScore || !els.playerName) return;

  const playerName = els.playerName.value.trim();
  if (!playerName) {
    els.rankingStatus.textContent = "Digite um nome para salvar no ranking.";
    return;
  }

  const durationSeconds = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
  els.btnSalvar.disabled = true;
  els.rankingStatus.textContent = "Salvando pontuação...";

  // Note: quiz_attempts has a CHECK constraint: score <= total_questions.
  // If you store points (e.g. 400) instead of raw hits (e.g. 4), either store
  // state.correctCount in `score` or update the CHECK constraint in SQL.
  const { error } = await supabase.from("quiz_attempts").insert({
    category: CONFIG.category,
    difficulty: CONFIG.difficulty,
    player_name: playerName,
    score: state.correctCount,
    total_questions: state.questions.length,
    duration_seconds: durationSeconds,
  });

  if (error) {
    console.error("Erro ao salvar tentativa:", error);
    els.btnSalvar.disabled = false;
    els.rankingStatus.textContent = `Erro ao salvar: ${error.message}`;
    return;
  }

  state.savedScore = true;
  els.rankingStatus.textContent = "Pontuação salva no ranking!";
}

els.btnPular.addEventListener("click", handleSkip);
els.btnProxima.addEventListener("click", nextStep);
els.btnJogarNovamente.addEventListener("click", loadQuestions);
if (els.btnSalvar) {
  els.btnSalvar.addEventListener("click", saveScore);
}

loadQuestions();