// Pour recevoir les réponses gratuitement dans Google Sheets,
// colle ici l'URL de ton Google Apps Script Web App.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyLLIvh0PY18cGLTzl_YaZhGlJPMlRfeTxjjy8SEknYRxlWTEB0rwsl2Nt3AZc-8M5z/exec";

const form = document.getElementById("feedbackForm");
const status = document.getElementById("status");
const button = document.querySelector(".submit");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!GOOGLE_SCRIPT_URL) {
        status.textContent = "⚠️ Le formulaire est prêt. Il faut encore connecter Google Sheets.";
        status.style.color = "#b65c2d";
        return;
    }

    button.disabled = true;
    button.textContent = "🌿 ENVOI EN COURS...";
    status.textContent = "";

    const data = Object.fromEntries(new FormData(form).entries());

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(data)
        });
        form.reset();
        status.textContent = "✅ Rapport envoyé ! Merci, explorateur !";
        status.style.color = "#4e772f";
    } catch (err) {
        status.textContent = "❌ L'envoi a échoué. Vérifie ta connexion puis réessaie.";
        status.style.color = "#b64b35";
    } finally {
        button.disabled = false;
        button.textContent = "🚀 ENVOYER MON RAPPORT";
    }
});
