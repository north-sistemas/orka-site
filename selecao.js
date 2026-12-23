/* ORKA · seleção bonita: troca o <select> nativo por uma lista no visual do site.
   O <select> continua lá (escondido) e é ele que o formulário lê. */
(function () {
  document.querySelectorAll("select[data-selecao]").forEach(function (sel, n) {
    var caixa = document.createElement("div");
    caixa.className = "selecao";
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "selecao-botao";
    botao.setAttribute("aria-haspopup", "listbox");
    botao.setAttribute("aria-expanded", "false");
    var lista = document.createElement("ul");
    lista.className = "selecao-lista";
    lista.setAttribute("role", "listbox");
    lista.id = "selecao-" + n;
    botao.setAttribute("aria-controls", lista.id);

    var opcoes = [].slice.call(sel.options).filter(function (o) { return o.value !== ""; });
    var vazio = sel.options[0] && sel.options[0].value === "" ? sel.options[0].text : "Escolha";
    opcoes.forEach(function (o, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.id = lista.id + "-" + i;
      li.textContent = o.text;
      li.style.setProperty("--i", i);
      li.addEventListener("click", function () { escolher(i); fechar(true); });
      li.addEventListener("pointermove", function () { marcar(i); });
      lista.appendChild(li);
    });

    sel.classList.add("selecao-nativo");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel.parentNode.insertBefore(caixa, sel);
    caixa.appendChild(botao);
    caixa.appendChild(lista);
    caixa.appendChild(sel);

    var ativo = -1;
    function texto() {
      var o = sel.selectedOptions[0];
      var tem = o && o.value !== "";
      botao.innerHTML = '<span class="' + (tem ? "" : "selecao-vazio") + '"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      botao.firstChild.textContent = tem ? o.text : vazio;
      [].forEach.call(lista.children, function (li, i) { li.setAttribute("aria-selected", opcoes[i].selected ? "true" : "false"); });
    }
    function marcar(i) {
      ativo = i;
      [].forEach.call(lista.children, function (li, k) { li.classList.toggle("ativo", k === i); });
      if (i >= 0) { botao.setAttribute("aria-activedescendant", lista.children[i].id); lista.children[i].scrollIntoView({ block: "nearest" }); }
    }
    function escolher(i) {
      opcoes[i].selected = true;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      caixa.classList.remove("invalida");
      texto();
    }
    function abrir() {
      if (caixa.classList.contains("aberta")) return;
      caixa.classList.add("aberta");
      botao.setAttribute("aria-expanded", "true");
      marcar(Math.max(0, opcoes.findIndex(function (o) { return o.selected; })));
      setTimeout(function () { document.addEventListener("pointerdown", fora); }, 0);
    }
    function fechar(foco) {
      caixa.classList.remove("aberta");
      botao.setAttribute("aria-expanded", "false");
      botao.removeAttribute("aria-activedescendant");
      document.removeEventListener("pointerdown", fora);
      if (foco) botao.focus();
    }
    function fora(e) { if (!caixa.contains(e.target)) fechar(false); }

    botao.addEventListener("click", function () { caixa.classList.contains("aberta") ? fechar(false) : abrir(); });
    botao.addEventListener("keydown", function (e) {
      var aberta = caixa.classList.contains("aberta");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!aberta) { abrir(); return; }
        marcar((ativo + (e.key === "ArrowDown" ? 1 : -1) + opcoes.length) % opcoes.length);
      } else if ((e.key === "Enter" || e.key === " ") && aberta) {
        e.preventDefault(); if (ativo >= 0) escolher(ativo); fechar(true);
      } else if (e.key === "Escape" && aberta) {
        e.preventDefault(); fechar(true);
      } else if (e.key === "Tab" && aberta) {
        fechar(false);
      }
    });
    // o formulário avisa quando falta escolher
    sel.addEventListener("invalid", function (e) {
      e.preventDefault();
      caixa.classList.remove("invalida"); void caixa.offsetWidth; caixa.classList.add("invalida");
      botao.focus();
    });
    var form = sel.form;
    if (form) form.addEventListener("reset", function () { setTimeout(texto, 0); });
    texto();
  });
})();
