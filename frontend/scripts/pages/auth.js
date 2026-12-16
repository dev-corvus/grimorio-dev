import { supabase, supabaseConfigError } from "../shared/supabaseClient.js";

const authForm = document.querySelector("#auth-form");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const identifierInput = document.querySelector("#identifier");
const passwordInput = document.querySelector("#senha");
const authTitle = document.querySelector("#auth-title");
const submitBtn = document.querySelector("#submit-btn");
const toggleModeBtn = document.querySelector("#toggle-mode-btn");
const authMessage = document.querySelector("#auth-message");

let isSignUpMode = new URLSearchParams(window.location.search).get("mode") !== "login";

function updateMode() {
  usernameInput.closest(".input-group").hidden = !isSignUpMode;
  emailInput.closest(".input-group").hidden = !isSignUpMode;
  identifierInput.closest(".input-group").hidden = isSignUpMode;
  usernameInput.required = isSignUpMode;
  emailInput.required = isSignUpMode;
  identifierInput.required = !isSignUpMode;
  passwordInput.autocomplete = isSignUpMode ? "new-password" : "current-password";
  authTitle.textContent = isSignUpMode ? "Junte-se a nós gratuitamente!" : "Entre na sua conta";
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
    if (!isSignUpMode) {
      const { data, error } = await supabase.functions.invoke("login", {
        body: {
          identifier: identifierInput.value.trim(),
          password,
        },
      });

      if (error) {
        const status = error.context instanceof Response ? error.context.status : 0;
        authMessage.textContent =
          status === 401
            ? "Usuário/e-mail ou senha inválidos."
            : status === 429
              ? "Muitas tentativas. Tente novamente mais tarde."
              : "Não foi possível fazer login agora. Tente novamente.";
        return;
      }

      if (!data?.session?.access_token || !data.session.refresh_token) {
        authMessage.textContent = "Não foi possível fazer login agora. Tente novamente.";
        return;
      }

      const { error: sessionError } = await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });

      if (sessionError) {
        authMessage.textContent = "Não foi possível iniciar sua sessão. Tente novamente.";
        return;
      }

      window.location.replace("index.html");
      return;
    }

    const result = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username: usernameInput.value.trim().toLowerCase() },
      },
    });

    if (result.error) {
      authMessage.textContent = result.error.message;
      return;
    }

    if (isSignUpMode && !result.data.session) {
      authMessage.textContent =
        "Cadastro realizado. Confira seu e-mail para confirmar a conta.";
      return;
    }

    authMessage.textContent = "Cadastro realizado e sessão iniciada.";
  } catch {
    authMessage.textContent = "Não foi possível conectar ao serviço de autenticação.";
  } finally {
    submitBtn.disabled = false;
  }
});

updateMode();

if (supabaseConfigError) {
  submitBtn.disabled = true;
  authMessage.textContent = supabaseConfigError;
}