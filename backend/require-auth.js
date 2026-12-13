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

export async function checkAuthenticatedUser() {
  if (!supabase) {
    showValidationError();
    return "error";
  }

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();
  if (sessionError) {
    showValidationError();
    return "error";
  }
  if (!sessionData.session) {
    return "unauthenticated";
  }

  const { data, error } = await supabase.auth.getUser();
  if (error) {
    if (error.status === 401) {
      return "unauthenticated";
    } else {
      showValidationError();
      return "error";
    }
  }
  if (!data.user) {
    return "unauthenticated";
  }

  document.body.classList.remove("auth-pending");
  return "authenticated";
}

export async function requireAuthenticatedUser() {
  const authStatus = await checkAuthenticatedUser();
  if (authStatus === "unauthenticated") {
    redirectToLogin();
  }
  return authStatus === "authenticated";
}
