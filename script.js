(() => {
  const config = window.POAM_SITE_CONFIG || {};
  const setLink = (id, url, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url) {
      el.href = url;
      el.classList.add("is-configured");
      el.removeAttribute("aria-disabled");
    } else {
      el.href = "#contato";
      el.classList.add("is-unconfigured");
      el.setAttribute("aria-disabled", "true");
      if (label) el.setAttribute("aria-label", `${label} — endereço ainda não configurado`);
    }
  };

  ["app-link", "app-download-link"].forEach((id) => setLink(id, config.appUrl, "Abrir projeto web"));
  setLink("repo-link", config.repositoryUrl, "Repositório do projeto");
  [
    ["youtube-link", config.youtubeUrl, "YouTube"],
    ["instagram-link", config.instagramUrl, "Instagram"],
    ["discord-link", config.discordUrl, "Discord"]
  ].forEach(([id, url, label]) => setLink(id, url, label));

  const emailLink = document.getElementById("email-link");
  const emailNote = document.getElementById("email-note");
  if (config.email && emailLink) {
    emailLink.href = `mailto:${config.email}`;
    emailLink.textContent = config.email;
    emailLink.classList.add("is-configured");
    if (emailNote) emailNote.textContent = "Envie sua mensagem por e-mail";
  } else if (emailLink) {
    emailLink.href = "#contato";
    emailLink.classList.add("is-unconfigured");
    emailLink.setAttribute("aria-disabled", "true");
  }

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
