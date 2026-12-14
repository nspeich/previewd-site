async function startCheckout(plan, button) {
  const original = button.textContent;
  button.disabled = true;
  button.textContent = "Redirection vers le paiement…";
  try {
    const res = await fetch(`${window.APP_CONFIG.API_URL}/create-checkout-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    if (!res.ok || !data.url) throw new Error(data.error || "Erreur inconnue");
    window.location.href = data.url;
  } catch (err) {
    alert("Impossible de lancer le paiement. Réessaie dans un instant.");
    console.error(err);
    button.disabled = false;
    button.textContent = original;
  }
}

document.querySelectorAll("[data-plan]").forEach((btn) => {
  btn.addEventListener("click", () => startCheckout(btn.dataset.plan, btn));
});
