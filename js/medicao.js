/* ==========================================================
   Medição de visitas e contatos (Google Tag Manager)
   Só carrega depois que o visitante aceita os cookies (LGPD).
   ========================================================== */
(() => {
  const GTM_ID = "GTM-5KSD2XNC";
  const NUMERO_WALLEX = "5586988540690";
  const CHAVE = "vitta_cookies"; // "sim" ou "nao"
  let ligado = false;

  const lerEscolha = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
  const gravarEscolha = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegador bloqueou */ } };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function ligar() {
    if (ligado) return;
    ligado = true;
    // só estatística; nada de publicidade
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(s);
  }

  function apagarCookies() {
    const dominio = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").map((c) => c.split("=")[0].trim())
      .filter((nome) => nome.startsWith("_ga"))
      .forEach((nome) => {
        document.cookie = `${nome}=; Max-Age=0; path=/`;
        document.cookie = `${nome}=; Max-Age=0; path=/; domain=.${dominio}`;
      });
  }

  /* Evento "contato": tipo (whatsapp, formulario, telefone, rota) e destino */
  function registrar(tipo, destino = "clinica") {
    if (ligado) window.dataLayer.push({ event: "contato", tipo, destino });
  }

  function mostrarAviso() {
    if (document.querySelector(".cookies")) return;
    const aviso = document.createElement("section");
    aviso.className = "cookies";
    aviso.setAttribute("aria-label", "Aviso de cookies");
    aviso.innerHTML = `
      <p>Usamos cookies do Google para contar visitas e contatos e melhorar o site. Eles só são ligados se você aceitar.
        <a href="privacidade.html">Política de privacidade</a></p>
      <div>
        <button type="button" class="btn btn--ghost" data-resposta="nao">Recusar</button>
        <button type="button" class="btn btn--gold" data-resposta="sim">Aceitar</button>
      </div>`;
    document.body.appendChild(aviso);
    // no celular, o botão do WhatsApp sobe para não ficar coberto
    document.documentElement.style.setProperty("--cookies-h", `${aviso.offsetHeight}px`);
    document.documentElement.classList.add("has-cookies");

    aviso.addEventListener("click", (e) => {
      const resposta = e.target.closest("[data-resposta]")?.dataset.resposta;
      if (!resposta) return;
      gravarEscolha(resposta);
      aviso.remove();
      document.documentElement.classList.remove("has-cookies");
      if (resposta === "sim") {
        ligar();
      } else {
        apagarCookies();
        if (ligado) location.reload(); // desliga o que já estava rodando
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-cookies]")) mostrarAviso();

    const href = e.target.closest("a[href]")?.getAttribute("href");
    if (!href) return;
    if (href.startsWith("https://wa.me/")) registrar("whatsapp", href.includes(NUMERO_WALLEX) ? "dr_wallex" : "clinica");
    else if (href.startsWith("tel:")) registrar("telefone");
    else if (href.includes("/maps/dir/")) registrar("rota");
  });

  const form = document.getElementById("form");
  form?.addEventListener("submit", () => {
    if (form.elements.nome.value.trim()) registrar("formulario");
  });

  const escolha = lerEscolha();
  if (escolha === "sim") ligar();
  else if (escolha !== "nao") mostrarAviso();
})();
