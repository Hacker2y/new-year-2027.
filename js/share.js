// Use Android's native share sheet, with a copy-link fallback.
(() => {
  const toast = document.getElementById("toast");
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }
  async function share() {
    const data = {
      title: "Welcome 2027",
      text: "A little celebration, a little hope, and beautiful wishes for your 2027:",
      url: location.href
    };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard && isSecureContext) {
        await navigator.clipboard.writeText(location.href);
        notify("Website link copied — share the celebration!");
      } else notify("Copy the website address from your browser to share it.");
    } catch (error) {
      if (error.name !== "AbortError") notify("Copy the website address from your browser to share it.");
    }
  }
  ["shareTop", "shareBottom"].forEach(id => {
    const button = document.getElementById(id);
    if (button) button.addEventListener("click", share);
  });
})();