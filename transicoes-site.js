/* Transições do transitions.dev no site: icon swap no botão de tema, accordion nas perguntas e learn more nos links com seta. */
(function () {
  var raiz = document.documentElement;
  // Icon swap: lua e sol no mesmo lugar, trocando com desfoque e escala
  var tb = document.getElementById("tema-botao");
  if (tb) {
    var lua = tb.querySelector(".icone-lua"), sol = tb.querySelector(".icone-sol");
    if (lua && sol) {
      var sw = document.createElement("span"); sw.className = "t-icon-swap";
      var a = document.createElement("span"); a.className = "t-icon"; a.dataset.icon = "a"; a.appendChild(lua);
      var b = document.createElement("span"); b.className = "t-icon"; b.dataset.icon = "b"; b.appendChild(sol);
      sw.append(a, b); tb.prepend(sw);
      var marcar = function () { sw.dataset.state = raiz.dataset.tema === "claro" ? "b" : "a"; };
      marcar(); new MutationObserver(marcar).observe(raiz, { attributes: true, attributeFilter: ["data-tema"] });
    }
  }
  // Accordion: as perguntas abrem e fecham com a altura animada
  document.querySelectorAll(".lista-perguntas details").forEach(function (d) {
    var sm = d.querySelector("summary"); if (!sm) return;
    var painel = document.createElement("div"); painel.className = "t-acc-panel";
    var dentro = document.createElement("div"); dentro.className = "t-acc-panel-inner";
    [].slice.call(d.children).forEach(function (c) { if (c !== sm) dentro.appendChild(c); });
    painel.appendChild(dentro); d.appendChild(painel);
    d.open = true; d.classList.add("t-acc"); d.dataset.open = "false"; sm.setAttribute("aria-expanded", "false");
    sm.addEventListener("click", function (e) {
      e.preventDefault();
      var abre = d.dataset.open !== "true"; d.dataset.open = String(abre); sm.setAttribute("aria-expanded", String(abre));
    });
  });
  // Learn more: a seta "→" dos links vira um chevron que se abre em flecha ao passar o mouse
  var CHEV = '<span class="t-learn-chevron" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path class="t-learn-arm t-learn-arm-top" d="M6 4L10 8"/><path class="t-learn-arm t-learn-arm-bot" d="M10 8L6 12"/></svg></span>';
  document.querySelectorAll("a").forEach(function (l) {
    if (l.children.length || !/\s?→\s*$/.test(l.textContent)) return;
    l.classList.add("t-learn"); l.innerHTML = l.textContent.replace(/\s?→\s*$/, "") + CHEV;
  });
})();
