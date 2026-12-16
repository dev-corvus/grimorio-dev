import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://ecbizusbcyxfxoibyhhw.supabase.co";
const supabaseAnonKey = "sb_publishable_Vdg5q-sx9qhyvhqWDLTeuQ_ue2eNNFo";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Match your DB CHECK constraints: 'css' | 'html' | 'js' | 'mix' and 'facil' | 'medio' | 'dificil'
const CONFIG = {
  category: "mix",
  difficulty: "mix",
  limit: 15,
  pointsPerQuestion: 100,
};

const els = {
  intro: document.getElementById("quiz-intro"),
  introStatus: document.getElementById("quiz-intro-status"),
  questionCount: document.getElementById("quiz-quantidade"),
  maxScore: document.getElementById("quiz-pontuacao-maxima"),
  btnStart: document.getElementById("btn-iniciar-quiz"),
  status: document.querySelector(".quiz-status"),
  progresso: document.getElementById("quiz-progresso"),
  pontos: document.getElementById("quiz-pontos"),
  container: document.getElementById("quiz-container"),
  tema: document.getElementById("quiz-tema"),
  pergunta: document.getElementById("quiz-pergunta"),
  alternativas: document.getElementById("quiz-alternativas"),
  btnEnviar: document.getElementById("btn-enviar"),
  feedbackMascot: document.getElementById("quiz-feedback-mascot"),
  feedbackText: document.getElementById("quiz-feedback-text"),
  navigation: document.getElementById("quiz-navigation"),
  resultado: document.getElementById("quiz-resultado"),
  resumo: document.getElementById("resultado-resumo"),
  controles: document.getElementById("quiz-controles"),
  btnPular: document.getElementById("btn-pular"),
  btnProxima: document.getElementById("btn-proxima"),
  btnDica: document.getElementById("btn-dica"),
  dica: document.getElementById("quiz-dica"),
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
  selectedOption: null,
  selectedButton: null,
  startedAt: Date.now(),
  savedScore: false,
};

async function loadQuestions(startImmediately = false) {
  els.intro.hidden = false;
  els.introStatus.textContent = "Preparando o quiz...";
  els.btnStart.disabled = true;
  els.status.hidden = true;
  els.container.hidden = true;
  els.controles.hidden = true;
  els.resultado.hidden = true;

  els.pergunta.textContent = "Carregando questões...";
  els.alternativas.innerHTML = "";
  els.feedbackText.textContent = "";
  els.feedbackMascot.hidden = true;
  els.navigation.hidden = true;
  els.btnEnviar.disabled = true;
  els.btnEnviar.hidden = false;
  els.btnDica.disabled = true;
  els.dica.textContent = "Toque no Deninho para ver uma dica.";

  const { data, error } = await supabase.rpc("get_quiz_questions", {
    p_category: CONFIG.category,
    p_difficulty: CONFIG.difficulty,
    p_limit: CONFIG.limit,
  });

  if (error) {
    console.error("Erro ao buscar perguntas:", error);
    els.introStatus.textContent = "Não foi possível carregar o quiz. Atualize a página para tentar novamente.";
    return;
  }

  if (!data || data.length === 0) {
    els.introStatus.textContent = "Nenhuma questão disponível no momento. Tente novamente mais tarde.";
    return;
  }

  state = {
    questions: data,
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    answered: false,
    selectedOption: null,
    selectedButton: null,
    startedAt: 0,
    savedScore: false,
  };

  els.questionCount.textContent = String(data.length);
  els.maxScore.textContent = (data.length * CONFIG.pointsPerQuestion).toLocaleString("pt-BR");
  els.introStatus.textContent = "Tudo pronto. Quando quiser, comece o quiz.";
  els.btnStart.disabled = false;
  if (els.btnSalvar) els.btnSalvar.disabled = false;
  if (els.rankingStatus) els.rankingStatus.textContent = "";

  if (startImmediately) {
    startQuiz();
  }
}

function startQuiz() {
  if (state.questions.length === 0) return;
  state.startedAt = Date.now();
  els.intro.hidden = true;
  els.status.hidden = false;
  els.container.hidden = false;
  els.controles.hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  state.answered = false;
  state.selectedOption = null;
  state.selectedButton = null;
  els.progresso.textContent = `Questão ${state.currentIndex + 1}/${total}`;
  els.pontos.textContent = `${state.score} pts`;
  els.tema.textContent = `${q.category.toUpperCase()} · ${q.difficulty} · ${q.topic}`;
  els.pergunta.textContent = q.question;
  els.feedbackText.textContent = "";
  els.feedbackMascot.hidden = true;
  els.btnEnviar.disabled = true;
  els.btnEnviar.hidden = false;
  els.btnProxima.hidden = true;
  els.navigation.hidden = true;
  els.controles.hidden = false;
  els.btnPular.disabled = false;
  els.btnDica.disabled = false;
  els.dica.textContent = "Toque no Deninho para ver uma dica.";

  // Shuffle again in the browser to protect the order during client rendering.
  const options = Array.isArray(q.options) ? [...q.options] : JSON.parse(q.options);
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  els.alternativas.innerHTML = "";

  options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bt-alt";
    const prefix = LETTERS[idx] ?? String(idx + 1);
    btn.textContent = `${prefix} - ${optText}`;
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => selectAnswer(optText, btn));
    els.alternativas.appendChild(btn);
  });
}

async function showHint() {
  const question = state.questions[state.currentIndex];
  if (!question) return;

  els.btnDica.disabled = true;
  els.dica.textContent = "Carregando dica...";

  const providedHint =
    typeof question.hint === "string" ? question.hint.trim() : "";
  if (providedHint) {
    els.dica.textContent = providedHint;
    return;
  }

  let query = supabase.from("quiz_questions").select("hint").limit(1);
  query =
    question.id !== undefined && question.id !== null
    ? query.eq("id", question.id)
    : query.eq("question", question.question);

  const { data, error } = await query.maybeSingle();
  if (state.questions[state.currentIndex] !== question) return;

  if (error) {
    console.error("Erro ao buscar dica:", error);
    els.dica.textContent = "Não foi possível carregar a dica. Tente novamente.";
    els.btnDica.disabled = false;
    return;
  }

  const hint = typeof data?.hint === "string" ? data.hint.trim() : "";
  els.dica.textContent = hint || "Ainda não há uma dica cadastrada para esta questão.";
}

function selectAnswer(selectedOption, clickedBtn) {
  if (state.answered) return;

  if (state.selectedButton) {
    state.selectedButton.classList.remove("bt-alt--selecionada");
    state.selectedButton.setAttribute("aria-pressed", "false");
  }

  state.selectedOption = selectedOption;
  state.selectedButton = clickedBtn;
  clickedBtn.classList.add("bt-alt--selecionada");
  clickedBtn.setAttribute("aria-pressed", "true");
  els.btnEnviar.disabled = false;
}

function handleAnswer() {
  if (state.answered || state.selectedOption === null || !state.selectedButton) return;
  state.answered = true;
  els.btnPular.disabled = true;
  els.btnEnviar.hidden = true;
  els.controles.hidden = true;

  const q = state.questions[state.currentIndex];
  const allButtons = els.alternativas.querySelectorAll("button.bt-alt");
  allButtons.forEach((b) => (b.disabled = true));

  const isCorrect = state.selectedOption === q.correct_answer;

  if (isCorrect) {
    state.score += CONFIG.pointsPerQuestion;
    state.correctCount += 1;
    els.pontos.textContent = `${state.score} pts`;
    state.selectedButton.classList.add("bt-alt--correta");
    els.feedbackText.textContent = `Correto! ${q.explanation}`;
    els.feedbackMascot.src = "../assets/images/deninho-thumbs-up.png";
    els.feedbackMascot.alt = "Deninho comemorando o acerto";
  } else {
    state.selectedButton.classList.add("bt-alt--errada");
    els.feedbackText.textContent = `Incorreto (resposta certa: ${q.correct_answer}). ${q.explanation}`;
    els.feedbackMascot.src = "../assets/images/deninho-thumbs-down.png";
    els.feedbackMascot.alt = "Deninho indicando uma resposta incorreta";
  }

  els.feedbackMascot.hidden = false;
  els.navigation.hidden = false;
  els.btnProxima.hidden = false;
  els.btnProxima.textContent =
    state.currentIndex + 1 === state.questions.length ? "Ver resultado" : "Próxima";
}

function handleSkip() {
  if (state.answered) return;
  state.answered = true;
  els.btnPular.disabled = true;
  els.controles.hidden = true;

  const q = state.questions[state.currentIndex];
  els.alternativas.querySelectorAll("button.bt-alt").forEach((b) => (b.disabled = true));
  els.btnEnviar.hidden = true;
  els.feedbackText.textContent = `Questão pulada. Resposta certa: ${q.correct_answer} — ${q.explanation}`;
  els.feedbackMascot.hidden = true;
  els.navigation.hidden = false;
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
  saveScore();
}

async function saveScore() {
  if (state.savedScore) return;

  const durationSeconds = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
  if (els.btnSalvar) els.btnSalvar.disabled = true;
  if (els.rankingStatus) els.rankingStatus.textContent = "Salvando pontuação...";

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData?.user) {
    if (els.btnSalvar) els.btnSalvar.disabled = false;
    if (els.rankingStatus) {
      els.rankingStatus.textContent = "Faça login novamente para salvar no ranking.";
    }
    return;
  }

  const user = userData.user;
  const profileResult = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .maybeSingle();

  const playerName =
    profileResult.data?.username?.trim() ||
    user.user_metadata?.username?.trim() ||
    user.email?.split("@")[0] ||
    "Jogador";

  const { error } = await supabase.from("quiz_attempts").insert({
    category: CONFIG.category,
    difficulty: CONFIG.difficulty,
    player_name: playerName,
    user_id: user.id,
    score: state.correctCount,
    points: state.score,
    total_questions: state.questions.length,
    duration_seconds: durationSeconds,
  });

  if (error) {
    console.error("Erro ao salvar tentativa:", error);
    if (els.btnSalvar) els.btnSalvar.disabled = false;
    if (els.rankingStatus) {
      els.rankingStatus.textContent = `Erro ao salvar: ${error.message}`;
    }
    return;
  }

  state.savedScore = true;
  if (els.rankingStatus) {
    els.rankingStatus.textContent = "Pontuação salva no ranking!";
  }
}

els.btnPular.addEventListener("click", handleSkip);
els.btnEnviar.addEventListener("click", handleAnswer);
els.btnDica.addEventListener("click", showHint);
els.btnProxima.addEventListener("click", nextStep);
els.btnStart.addEventListener("click", startQuiz);
els.btnJogarNovamente.addEventListener("click", () => loadQuestions(true));
if (els.btnSalvar) {
  els.btnSalvar.addEventListener("click", saveScore);
}

loadQuestions();