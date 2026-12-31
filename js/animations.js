(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveal = document.querySelectorAll(".section-top,.intro-heading,.wish-row,.image-break-copy,.letter-image,.letter-copy,.finale-content");
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("image-break-copy")) entry.target.closest(".image-break")?.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }), {threshold: 0.14, rootMargin: "0px 0px -45px 0px"});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add("visible"));

  if (!reduce) {
    const hero = document.querySelector(".hero");
    if (hero) for (let i = 0; i < 28; i++) {
      const dot = document.createElement("i");
      dot.className = "ambient-spark";
      dot.style.left = (Math.random() * 100) + "%";
      dot.style.top = (55 + Math.random() * 55) + "%";
      dot.style.animationDelay = (Math.random() * 12) + "s";
      dot.style.animationDuration = (9 + Math.random() * 12) + "s";
      dot.style.opacity = "0";
      hero.appendChild(dot);
    }
    document.querySelectorAll(".countdown strong").forEach(el => {
      new MutationObserver(() => {
        el.classList.remove("tick");
        void el.offsetWidth;
        el.classList.add("tick");
      }).observe(el, {childList:true, characterData:true, subtree:true});
    });
  }
})();