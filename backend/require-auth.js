import { supabase } from "./supabaseClient.js";

function redirectToLogin() {
  window.location.replace("cadastro.html?mode=login");
}

function showValidationError() {
  const message = document.createElement("main");
  message.setAttribute("role", "alert");
  message.textContent =
    "Não foi possível validar sua sessão. Verifique sua conexão e tente novamente.";
  document.body.replaceChildren(message);
  document.body.classList.remove("auth-pending");
}

export async function requireAuthenticatedUser() {
  if (!supabase) {
    showValidationError();
    return false;
  }

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();
  if (sessionError) {
    showValidationError();
    return false;
  }
  if (!sessionData.session) {
    redirectToLogin();
    return false;
  }

  const { data, error } = await supabase.auth.getUser();
  if (error) {
    if (error.status === 401) {
      redirectToLogin();
    } else {
      showValidationError();
    }
    return false;
  }
  if (!data.user) {
    redirectToLogin();
    return false;
  }

  document.body.classList.remove("auth-pending");
  return true;
}
