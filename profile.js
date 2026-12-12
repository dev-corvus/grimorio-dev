import { supabase } from "./backend/supabaseClient.js";

const accountTrigger = document.querySelector("#account-trigger");
const accountMenu = document.querySelector("#account-menu");
const avatarFile = document.querySelector("#avatar-file");
const avatarPreview = document.querySelector("#avatar-preview");
const avatarFallback = document.querySelector("#avatar-fallback");
const profileForm = document.querySelector("#profile-form");
const profileMessage = document.querySelector("#profile-message");
const saveProfileButton = document.querySelector("#save-profile-button");
const accountForm = document.querySelector("#account-form");
const accountFormMessage = document.querySelector("#account-form-message");
const saveAccountButton = document.querySelector("#save-account-button");
const techStackInput = document.querySelector("#tech-stack-input");
const techStackTags = document.querySelector("#tech-stack-tags");

let currentUser;
let avatarUrl = "";
let techStack = [];
let selectedAvatar;

function setMessage(element, message) {
    element.textContent = message;
}

function setMenuOpen(isOpen) {
    accountTrigger.setAttribute("aria-expanded", String(isOpen));
    accountMenu.hidden = !isOpen;
}

function renderAvatar(url, username) {
    avatarFallback.textContent = (username || "U").slice(0, 1).toUpperCase();
    avatarFallback.hidden = Boolean(url);
    avatarPreview.hidden = !url;
    if (url) avatarPreview.src = url;
    accountTrigger.replaceChildren();
    if (url) {
        const image = document.createElement("img");
        image.src = url;
        image.alt = "";
        accountTrigger.append(image);
        accountTrigger.classList.add("account-trigger--photo");
    } else {
        accountTrigger.textContent = (username || "U").slice(0, 1).toUpperCase();
        accountTrigger.classList.remove("account-trigger--photo");
    }
}

function renderTechStack() {
    techStackTags.replaceChildren();

    techStack.forEach((technology, index) => {
        const tag = document.createElement("li");
        const label = document.createElement("span");
        const removeButton = document.createElement("button");
        label.textContent = technology;
        removeButton.type = "button";
        removeButton.textContent = "×";
        removeButton.setAttribute("aria-label", `Remover ${technology}`);
        removeButton.addEventListener("click", () => {
            techStack.splice(index, 1);
            renderTechStack();
        });
        tag.append(label, removeButton);
        techStackTags.append(tag);
    });
}

function addTechnology() {
    const technology = techStackInput.value.trim();
    setMessage(profileMessage, "");

    if (!technology) return;
    if (techStack.some((item) => item.toLowerCase() === technology.toLowerCase())) {
        setMessage(profileMessage, "Essa tecnologia já está na sua stack.");
        return;
    }
    if (techStack.length >= 12) {
        setMessage(profileMessage, "Você pode adicionar até 12 tecnologias.");
        return;
    }

    techStack.push(technology);
    techStackInput.value = "";
    renderTechStack();
}

document.querySelector("#add-tech-button").addEventListener("click", addTechnology);
techStackInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        addTechnology();
    }
});

avatarFile.addEventListener("change", () => {
    const file = avatarFile.files[0];
    selectedAvatar = null;
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) {
        avatarFile.value = "";
        setMessage(profileMessage, "Escolha uma imagem PNG, JPG, WEBP ou GIF.");
        return;
    }
    if (file.size > 3 * 1024 * 1024) {
        avatarFile.value = "";
        setMessage(profileMessage, "A foto deve ter no máximo 3 MB.");
        return;
    }

    selectedAvatar = file;
    avatarPreview.src = URL.createObjectURL(file);
    avatarPreview.hidden = false;
    avatarFallback.hidden = true;
    setMessage(profileMessage, "");
});

profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabase || !currentUser) return;

    const username = document.querySelector("#profile-username").value.trim().toLowerCase();
    if (!username) {
        setMessage(profileMessage, "Informe um nome de usuário.");
        return;
    }

    saveProfileButton.disabled = true;
    setMessage(profileMessage, "");
    try {
        if (selectedAvatar) {
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from("profile-avatars")
                .upload(`${currentUser.id}/avatar`, selectedAvatar, {
                    cacheControl: "3600",
                    contentType: selectedAvatar.type,
                    upsert: true,
                });
            if (uploadError) throw uploadError;
            avatarUrl = `${supabase.storage.from("profile-avatars").getPublicUrl(uploadData.path).data.publicUrl}?v=${Date.now()}`;
        }

        const { error } = await supabase
            .from("profiles")
            .update({
                username,
                avatar_url: avatarUrl || null,
                study_work: document.querySelector("#profile-study-work").value.trim() || null,
                tech_stack: techStack,
            })
            .eq("id", currentUser.id);
        if (error) throw error;

        selectedAvatar = null;
        avatarFile.value = "";
        renderAvatar(avatarUrl, username);
        setMessage(profileMessage, "Perfil atualizado com sucesso.");
    } catch (error) {
        console.error("Erro ao atualizar perfil:", error);
        setMessage(profileMessage, "Não foi possível salvar seu perfil. Tente novamente.");
    } finally {
        saveProfileButton.disabled = false;
    }
});

accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabase || !currentUser) return;

    const email = document.querySelector("#account-email").value.trim();
    const password = document.querySelector("#account-password").value;
    const emailChanged = email !== (currentUser.email || "");
    if (!emailChanged && !password) {
        setMessage(accountFormMessage, "Nenhuma alteração para salvar.");
        return;
    }
    if (password && password.length < 8) {
        setMessage(accountFormMessage, "A nova senha precisa ter pelo menos 8 caracteres.");
        return;
    }

    saveAccountButton.disabled = true;
    setMessage(accountFormMessage, "");
    try {
        const updates = {};
        if (emailChanged) updates.email = email;
        if (password) updates.password = password;

        const { data, error } = await supabase.auth.updateUser(updates);
        if (error) throw error;
        if (data.user) currentUser = data.user;

        document.querySelector("#account-password").value = "";
        setMessage(
            accountFormMessage,
            emailChanged
                ? "Solicitação enviada. Confirme o novo e-mail pelo link recebido para concluir a alteração."
                : "Senha atualizada com sucesso.",
        );
    } catch (error) {
        console.error("Erro ao atualizar dados da conta:", error);
        setMessage(accountFormMessage, "Não foi possível atualizar os dados da conta. Confira as informações e tente novamente.");
    } finally {
        saveAccountButton.disabled = false;
    }
});

accountTrigger.addEventListener("click", () => setMenuOpen(accountMenu.hidden));
document.addEventListener("click", (event) => {
    if (!event.target.closest(".account")) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountMenu.hidden) {
        setMenuOpen(false);
        accountTrigger.focus();
    }
});

async function loadProfile() {
    if (!supabase) return;
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
        setMessage(profileMessage, "Não foi possível carregar sua conta. Entre novamente.");
        return;
    }
    currentUser = userData.user;

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("username, avatar_url, study_work, tech_stack")
        .eq("id", currentUser.id)
        .maybeSingle();
    if (error) {
        console.error("Erro ao carregar perfil:", error);
        setMessage(profileMessage, "Não foi possível carregar seu perfil.");
        return;
    }

    const username = profile?.username || currentUser.user_metadata?.username || "";
    avatarUrl = profile?.avatar_url || "";
    techStack = Array.isArray(profile?.tech_stack) ? [...profile.tech_stack] : [];
    document.querySelector("#profile-username").value = username;
    document.querySelector("#profile-study-work").value = profile?.study_work || "";
    document.querySelector("#account-email").value = currentUser.email || "";
    renderAvatar(avatarUrl, username);
    renderTechStack();
}

await loadProfile();
