(() => {
  const config = window.POAM_SITE_CONFIG || {};
  const email = String(config.email || "Delorenzo01@outlook.com").trim();
  const form = document.getElementById("access-form");
  const fallback = document.getElementById("access-fallback");
  const preview = document.getElementById("access-preview");
  const copyButton = document.getElementById("copy-request");
  const mailLink = document.getElementById("mail-request");
  const status = document.getElementById("form-status");

  document.querySelectorAll("[data-contact-email]").forEach((link) => {
    link.href = `mailto:${email}`;
    if (!link.textContent.includes("@")) link.textContent = email;
  });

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

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (name) => String(data.get(name) || "").trim();
    const nome = value("nome");
    const assunto = `Solicitação de acesso ao plugin de marcenaria — ${nome}`;
    const pagina = window.location.href.split("#")[0];
    const linhas = [
      "Olá,",
      "",
      "Gostaria de solicitar acesso ao plugin de marcenaria para SketchUp.",
      "",
      `Nome: ${nome}`,
      `E-mail: ${value("email")}`,
      `WhatsApp / telefone: ${value("telefone") || "não informado"}`,
      `Perfil de uso: ${value("perfil")}`,
      `SketchUp: ${value("sketchup")}`,
      `Preferência de pagamento: ${value("pagamento") || "a combinar por e-mail"}`,
      `Mensagem: ${value("mensagem") || "—"}`,
      "",
      "Consentimento: autorizo o contato por e-mail sobre o plugin e o uso dos dados apenas para responder a esta solicitação.",
      `Solicitação preparada em: ${pagina}`,
      "",
      "Aguardo as condições de acesso e pagamento. Obrigado(a)."
    ];
    const corpo = linhas.join("\n");
    const mailto = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

    if (preview) preview.textContent = `Para: ${email}\nAssunto: ${assunto}\n\n${corpo}`;
    if (mailLink) mailLink.href = mailto;
    if (fallback) fallback.hidden = false;
    if (status) status.textContent = "Solicitação preparada. Revise a mensagem no aplicativo de e-mail e envie.";
    window.location.href = mailto;
  });

  if (copyButton && preview) {
    copyButton.addEventListener("click", async () => {
      const texto = preview.textContent || "";
      try {
        await navigator.clipboard.writeText(texto);
        if (status) status.textContent = "Solicitação copiada. Cole no seu aplicativo de e-mail e envie.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(preview);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        if (status) status.textContent = "Texto selecionado. Use Ctrl+C para copiar e envie pelo seu e-mail.";
      }
    });
  }
})();
