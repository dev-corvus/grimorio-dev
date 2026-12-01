import { supabase, supabaseConfigError } from "./supabaseClient.js";

const authForm = document.querySelector("#auth-form");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#senha");
const submitBtn = document.querySelector("#submit-btn");
const toggleModeBtn = document.querySelector("#toggle-mode-btn");
const authMessage = document.querySelector("#auth-message");

let isSignUpMode = true;

function updateMode() {
  usernameInput.closest(".input-group").hidden = !isSignUpMode;
  usernameInput.required = isSignUpMode;
  submitBtn.textContent = isSignUpMode ? "Cadastre-se" : "Entrar";
  toggleModeBtn.textContent = isSignUpMode
    ? "Já tem conta? Entrar"
    : "Ainda não tem conta? Cadastre-se";
  authMessage.textContent = "";
}

toggleModeBtn.addEventListener("click", () => {
  isSignUpMode = !isSignUpMode;
  updateMode();
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!supabase) return;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  submitBtn.disabled = true;
  authMessage.textContent = "";

  try {
    const result = isSignUpMode
      ? await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username: usernameInput.value.trim() },
          },
        })
      : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) {
      authMessage.textContent = result.error.message;
      return;
    }

    if (isSignUpMode && !result.data.session) {
      authMessage.textContent =
        "Cadastro realizado. Confira seu e-mail para confirmar a conta.";
      return;
    }

    authMessage.textContent = isSignUpMode
      ? "Cadastro realizado e sessão iniciada."
      : "Login realizado com sucesso.";
  } catch (error) {
    authMessage.textContent =
      error instanceof Error ? error.message : "Não foi possível conectar ao Supabase.";
  } finally {
    submitBtn.disabled = false;
  }
});

updateMode();

if (supabaseConfigError) {
  submitBtn.disabled = true;
  authMessage.textContent = supabaseConfigError;
}