/* Questionário "Qual plano combina com a sua fábrica?"
   Uma pergunta por vez, em tela cheia. No fim mostra o plano indicado e abre o WhatsApp da ORKA
   com o resumo das respostas já escrito. Nada é guardado no site: as respostas só vão para a mensagem. */
(function () {
  "use strict";
  var ZAP = "5516992407453";
  var PERGUNTAS = [
    { id: "ramo", t: "O que a sua fábrica produz?", o: ["Joias", "Calçados", "Bolsas e couro", "Roupas e uniformes", "Outra coisa"] },
    { id: "pessoas", t: "Quantas pessoas trabalham na empresa?", o: ["Até 5", "De 6 a 10", "De 11 a 20", "Mais de 20"] },
    { id: "pedidos", t: "Quantos pedidos entram por dia?", o: ["Até 10", "De 10 a 50", "De 50 a 150", "Mais de 150"] },
    { id: "controle", t: "Como vocês controlam a produção hoje?", o: ["Papel e caneta", "Planilha", "No ERP (Tiny, Bling...)", "Na memória de alguém"] },
    { id: "caca", t: "Quantas vezes por dia você sai caçando um pedido pela fábrica?", o: ["Nenhuma, aqui tudo tem lugar", "Uma ou duas, faz parte", "Perdi as contas", "Já tem trilha marcada no chão"] },
    { id: "cliente", t: "O cliente liga: \"e o meu pedido?\". Você...", o: ["Respondo na hora", "\"Já te retorno\" e saio correndo", "Passo o telefone pra outra pessoa", "Finjo que a ligação caiu"] },
    { id: "falta", t: "Se a pessoa que sabe onde está tudo faltar amanhã...", o: ["Tranquilo, está tudo registrado", "A gente se vira", "A fábrica para", "Prefiro nem pensar nisso"] },
    { id: "dor", t: "O que mais pesa hoje?", o: ["Pedido atrasando", "Não saber quem está com cada peça", "Retrabalho e peça com defeito", "Ter um sistema com a cara da minha empresa"] }
  ];
  var PLANOS = {
    Essencial: { preco: "R$ 99/mês", por: "Os pedidos do Tiny chegam sozinhos e você sabe quem está com cada um, com o código de barras em todas as etapas." },
    Pro: { preco: "R$ 197/mês", por: "Painel do gestor, alertas de atrasados e parados, revisão de qualidade, controle de peso e a conferência com o Tiny." },
    Enterprise: { preco: "R$ 299/mês", por: "Tudo do Pro com a logo, as cores e o nome da sua empresa, análise de vendas completa, perda de metal, previsão de produção e atendimento prioritário." }
  };
  var r = {}, passo = 0, raiz = null, ultimoFoco = null;

  // Plano pelo tamanho da equipe: até 5 Essencial, até 10 Pro, 11 ou mais Enterprise.
  // Sinais de operação maior (muito pedido, ERP com equipe, querer a marca própria) sobem um degrau: a meta é o Enterprise.
  var ORDEM = ["Essencial", "Pro", "Enterprise"];
  function indicar() {
    var pes = PERGUNTAS[1].o.indexOf(r.pessoas), ped = PERGUNTAS[2].o.indexOf(r.pedidos);
    var n = pes <= 0 ? 0 : pes === 1 ? 1 : 2;
    if (ped >= 2 || r.dor === PERGUNTAS[7].o[3] || (r.controle === PERGUNTAS[3].o[2] && pes >= 1)) n += 1;
    return ORDEM[Math.min(2, n)];
  }
  // Tudo o que vem no plano, pela mesma lista do comparativo (/compare). Mostra cada recurso, sem "tudo do plano anterior".
  function recursos(pl) {
    var P = window.ORKA_PLANOS; if (!P) return "";
    var col = { Essencial: 2, Pro: 3, Enterprise: 4 }[pl];
    var grupos = P.recursos.map(function (g) {
      var itens = g[1].filter(function (x) { return x[col]; });
      if (!itens.length) return "";
      return '<div class="qz-rec-g"><h3>' + esc(g[0]) + "</h3><ul>" + itens.map(function (x) {
        var v = x[col], breve = x[6] === "breve";
        return "<li><i></i><span>" + esc(x[0]) + (typeof v === "string" ? " <small>" + esc(v) + "</small>" : "") + (breve ? ' <em>em breve</em>' : "") + "</span></li>";
      }).join("") + "</ul></div>";
    }).join("");
    return '<div class="qz-rec"><p class="qz-rec-tit">Tudo o que vem no ' + pl + '</p><div class="qz-rec-grade">' + grupos + '</div><a class="qz-rec-link" href="/compare" target="_blank" rel="noopener">Comparar todos os planos</a></div>';
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function barra() {
    return '<div class="qz-barra" aria-hidden="true">' + PERGUNTAS.concat([{}]).map(function (_, i) { return '<i class="' + (i < passo ? "ok" : i === passo ? "agora" : "") + '"></i>'; }).join("") + "</div>";
  }
  function desenhar(dir) {
    var corpo = raiz.querySelector(".qz-corpo"), h;
    if (passo < PERGUNTAS.length) {
      var p = PERGUNTAS[passo];
      h = '<p class="qz-num">Pergunta ' + (passo + 1) + " de " + PERGUNTAS.length + '</p><h2 class="qz-tit" id="qz-tit">' + esc(p.t) + '</h2><div class="qz-opcoes" role="radiogroup" aria-labelledby="qz-tit">' +
        p.o.map(function (o, i) { return '<button type="button" role="radio" aria-checked="' + (r[p.id] === o) + '" class="qz-op' + (r[p.id] === o ? " on" : "") + '" data-op="' + i + '" style="--i:' + i + '"><span>' + esc(o) + "</span><i></i></button>"; }).join("") + "</div>";
    } else if (passo === PERGUNTAS.length) {
      h = '<p class="qz-num">Quase lá</p><h2 class="qz-tit">Pra quem a gente manda o resultado?</h2><form class="qz-form" novalidate>' +
        '<label>Seu nome<input name="nome" autocomplete="name" maxlength="60" required value="' + esc(r.nome || "") + '"></label>' +
        '<label>Nome da empresa<input name="empresa" autocomplete="organization" maxlength="80" value="' + esc(r.empresa || "") + '"></label>' +
        '<p class="qz-erro" hidden>Escreva seu nome para ver o resultado.</p><button class="qz-seguir" type="submit">Ver meu plano</button></form>';
    } else {
      var pl = indicar(), d = PLANOS[pl];
      h = '<p class="qz-num">Resultado' + (r.empresa ? ' para ' + esc(r.empresa) : '') + '</p><div class="qz-plano"><span>Plano indicado</span><b>' + pl + "</b><em>" + d.preco + "</em><p>" + d.por + "</p></div>" +
        (pl !== "Enterprise" ? '<div class="qz-upsell"><span>Vale olhar também</span><b>Enterprise <em>R$ 299/mês</em></b><p>' + (pl === "Pro" ? "Por R$ 102 a mais: o sistema com a logo, as cores e o nome da sua empresa, análise de vendas completa, perda de metal e previsão de produção." : "O sistema completo: painel do gestor, alertas, revisão, integração com o Tiny e a cara da sua empresa.") + '</p></div>' : "") +
        '<p class="qz-nota">Todos os planos com 30 dias grátis, sem cartão. No teste você usa os recursos do Enterprise. Na região de Franca, a implantação é presencial.</p>' +
        '<a class="qz-zap" href="' + linkZap(pl) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Falar com a ORKA no WhatsApp</a>' +
        recursos(pl) +
        '<button type="button" class="qz-refazer">Refazer o questionário</button>';
    }
    corpo.classList.remove("vem", "volta"); void corpo.offsetWidth;
    corpo.innerHTML = barra() + h;
    corpo.classList.add(dir === -1 ? "volta" : "vem");
    raiz.querySelector(".qz-voltar").hidden = passo === 0 || passo > PERGUNTAS.length;
    var foco = corpo.querySelector("input, .qz-zap");
    if (foco) setTimeout(function () { foco.focus({ preventScroll: true }); }, 60);
  }
  function linkZap(pl) {
    var linhas = ["Oi! Fiz o questionário do site da ORKA.", "", "Nome: " + (r.nome || "-"), "Empresa: " + (r.empresa || "-")];
    PERGUNTAS.forEach(function (p) { linhas.push(p.t.replace(/\.\.\.$/, "") + " " + (r[p.id] || "-")); });
    linhas.push("", "Plano indicado: " + pl, "Quero saber mais!");
    return "https://wa.me/" + ZAP + "?text=" + encodeURIComponent(linhas.join("\n"));
  }
  function abrir() {
    if (raiz) return;
    ultimoFoco = document.activeElement; passo = 0;
    raiz = document.createElement("div"); raiz.className = "qz"; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-modal", "true"); raiz.setAttribute("aria-label", "Qual plano combina com a sua fábrica");
    raiz.innerHTML = '<div class="qz-topo"><button type="button" class="qz-voltar" aria-label="Voltar" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>' +
      '<img src="/img/logo-branca.svg" alt="ORKA" class="qz-logo"><button type="button" class="qz-fechar" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="qz-corpo"></div>';
    document.body.appendChild(raiz); document.documentElement.classList.add("qz-aberto");
    raiz.addEventListener("click", clique); raiz.addEventListener("submit", enviar); document.addEventListener("keydown", tecla);
    requestAnimationFrame(function () { raiz.classList.add("on"); });
    desenhar(1);
  }
  function fechar() {
    if (!raiz) return;
    var el = raiz; raiz = null; el.classList.remove("on");
    document.removeEventListener("keydown", tecla); document.documentElement.classList.remove("qz-aberto");
    setTimeout(function () { el.remove(); }, 300);
    if (location.hash === "#qual-plano") history.replaceState(null, "", location.pathname + location.search);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  function clique(ev) {
    var b;
    if (ev.target.closest(".qz-fechar")) return fechar();
    if (ev.target.closest(".qz-voltar")) { passo = Math.max(0, passo - 1); return desenhar(-1); }
    if (ev.target.closest(".qz-refazer")) { r = {}; passo = 0; return desenhar(-1); }
    if ((b = ev.target.closest(".qz-op")) && !raiz.classList.contains("indo")) {
      var p = PERGUNTAS[passo]; r[p.id] = p.o[+b.dataset.op];
      raiz.querySelectorAll(".qz-op").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
      raiz.classList.add("indo");
      setTimeout(function () { if (!raiz) return; raiz.classList.remove("indo"); passo++; desenhar(1); }, 380);
    }
  }
  function enviar(ev) {
    ev.preventDefault();
    var f = ev.target; r.nome = f.nome.value.trim(); r.empresa = f.empresa.value.trim();
    if (!r.nome) { f.querySelector(".qz-erro").hidden = false; f.nome.focus(); return; }
    passo++; desenhar(1);
  }
  function tecla(ev) {
    if (ev.key === "Escape") return fechar();
    if (ev.key === "Tab" && raiz) { // mantém o foco dentro do questionário
      var f = raiz.querySelectorAll("button:not([hidden]), a[href], input"), a = f[0], z = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); }
      else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
    }
  }
  document.addEventListener("click", function (ev) { var a = ev.target.closest("[data-quiz], a[href='#qual-plano']"); if (a) { ev.preventDefault(); abrir(); } });
  if (location.hash === "#qual-plano") abrir();
  addEventListener("hashchange", function () { if (location.hash === "#qual-plano") abrir(); });
})();
