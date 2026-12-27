/* ORKA · Âncora: o card de preço da página inicial. Preços e detalhes vêm do planos.js. */
(function () {
  var raiz = document.querySelector("[data-ancora]");
  if (!raiz || !window.ORKA_PLANOS) return;

  var PLANOS = window.ORKA_PLANOS.planos;
  var RECURSOS = window.ORKA_PLANOS.recursos;
  var COL = { essencial: 2, pro: 3, enterprise: 4, exclusive: 5 };

  // o que aparece na lista de cada plano; o que é novo em relação ao anterior fica em verde
  var DESTAQUES = {
    essencial: ["Pedidos do Tiny chegando sozinhos", "Pedidos e etapas da produção", "Código de barras em todas as etapas", "App da bancada no celular", "Distribuição de tarefas", "Cadastro de clientes e aviso no WhatsApp", "Recados da equipe"],
    pro: ["Tudo do Essencial", "*Painel do gestor completo", "*Modo TV para a fábrica", "*Alertas de pedidos atrasados e parados", "*Controle de peso, material e estoque", "*Revisão de qualidade", "*Conferência com o Tiny", "*Análise de vendas e metas"],
    enterprise: ["Tudo do Pro", "*Logo e cores da sua empresa", "*Nome do sistema definido por você", "*Análise completa: mês a mês, temporadas e canais", "*Relatório de perda de metal", "*Previsão de produção", "*API e webhooks", "*Reunião de resultados a cada 3 meses", "*Acesso antecipado aos recursos novos"],
    exclusive: ["Tudo do Enterprise", "*Cotação e margem do metal", "*Fechamento dos ourives e terceirizados", "*Mostruário e consignado", "*Certificado da peça com QR code", "*Orki analista", "*Previsão de vendas", "*Telas feitas sob medida", "*Gerente de conta só seu", "*Reunião de resultados todo mês", "*Implantação presencial inclusa"]
  };
  var FRASES = {
    essencial: "<b>Para organizar a produção.</b> Cada pedido com etapa, prazo e quem está com ele.",
    pro: "<b>Controle de toda a operação.</b> O gestor vê tudo no painel e no celular.",
    enterprise: "<b>Tudo, com a marca da sua empresa.</b> O sistema com a sua logo e as suas cores.",
    exclusive: "<b>O dinheiro da oficina sob controle.</b> Margem do grama pela cotação, ourives, mostruário, certificado da peça e o Orki analista."
  };
  var LINHAS = ["Pessoas usando", "Unidades (fábricas)", "Suporte", "Tempo de resposta", "Implantação"];

  function valor(nomeLinha, id) {
    for (var g = 0; g < RECURSOS.length; g++) {
      var itens = RECURSOS[g][1];
      for (var i = 0; i < itens.length; i++) if (itens[i][0] === nomeLinha) return String(itens[i][COL[id]]);
    }
    return "";
  }
  function reais(n) { return "R$ " + n.toLocaleString("pt-BR"); }

  var estado = { plano: "enterprise", anual: false };
  var seletor = raiz.querySelector(".ancora-seletor");
  var pilula = raiz.querySelector(".ancora-pilula");
  var numero = raiz.querySelector(".ancora-numero");
  var nota = raiz.querySelector(".ancora-nota");
  var frase = raiz.querySelector(".ancora-frase");
  var lista = raiz.querySelector(".ancora-lista");
  var detalhes = raiz.querySelector(".ancora-detalhes");
  var chave = raiz.querySelector(".ancora-chave");
  var cta = raiz.querySelector(".ancora-cta");
  var cicloTxt = raiz.querySelectorAll("[data-ciclo-txt]");

  // seletor
  PLANOS.forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ancora-opcao";
    b.setAttribute("role", "radio");
    b.dataset.plano = p.id;
    b.innerHTML = p.nome + (p.alvo ? "<small>Melhor escolha</small>" : "");
    b.addEventListener("click", function () { escolher(p.id); });
    seletor.appendChild(b);
  });
  seletor.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    var ids = PLANOS.map(function (p) { return p.id; });
    var i = ids.indexOf(estado.plano) + (e.key === "ArrowRight" ? 1 : -1);
    i = (i + ids.length) % ids.length;
    escolher(ids[i]);
    seletor.querySelector('[data-plano="' + ids[i] + '"]').focus();
  });

  // três casas de número, cada uma com uma fita de 0 a 9 que rola
  var casas = [];
  for (var c = 0; c < 3; c++) {
    var casa = document.createElement("span");
    casa.className = "ancora-digito";
    var fita = document.createElement("span");
    fita.className = "ancora-fita";
    for (var d = 0; d <= 9; d++) { var s = document.createElement("span"); s.textContent = d; fita.appendChild(s); }
    casa.appendChild(fita);
    numero.appendChild(casa);
    casas.push({ casa: casa, fita: fita });
  }
  numero.setAttribute("aria-hidden", "true");

  function mostrarNumero(n) {
    var txt = String(n);
    while (txt.length < 3) txt = " " + txt;
    for (var i = 0; i < 3; i++) {
      var ch = txt.charAt(i);
      if (ch === " ") { casas[i].casa.classList.add("vazio"); continue; }
      casas[i].casa.classList.remove("vazio");
      // cada casa rola com um atraso pequeno, da direita para a esquerda
      casas[i].fita.style.transitionDelay = (2 - i) * 0.06 + "s";
      casas[i].fita.style.transform = "translateY(" + (-Number(ch)) + "em)";
    }
    raiz.querySelector(".ancora-preco-leitor").textContent = reais(n) + " por mês";
  }

  function moverPilula() {
    var b = seletor.querySelector('[data-plano="' + estado.plano + '"]');
    if (!b) return;
    pilula.style.width = b.offsetWidth + "px";
    pilula.style.transform = "translateX(" + b.offsetLeft + "px)";
  }

  function desenhar(primeira) {
    var p = PLANOS.filter(function (x) { return x.id === estado.plano; })[0];
    seletor.querySelectorAll(".ancora-opcao").forEach(function (b) {
      var sim = b.dataset.plano === estado.plano;
      b.setAttribute("aria-checked", sim ? "true" : "false");
      b.tabIndex = sim ? 0 : -1;
    });
    moverPilula();

    var mes = estado.anual ? Math.round((p.mensal * 10) / 12) : p.mensal;
    mostrarNumero(mes);
    var anterior = { pro: 99, enterprise: 197 }[p.id];
    nota.textContent = estado.anual
      ? reais(p.mensal * 10) + " por ano, 2 meses grátis"
      : (anterior ? "Só " + reais(p.mensal - anterior) + " a mais que o " + (p.id === "pro" ? "Essencial" : "Pro") : (p.nota || "30 dias grátis, sem cartão"));

    frase.innerHTML = FRASES[p.id];

    lista.innerHTML = "";
    DESTAQUES[p.id].forEach(function (t, i) {
      var li = document.createElement("li");
      var novo = t.charAt(0) === "*";
      if (novo) { li.className = "novo"; li.innerHTML = "<b>" + t.slice(1) + "</b>"; } else li.textContent = t;
      li.style.animationDelay = (primeira ? 0 : i * 0.045) + "s";
      lista.appendChild(li);
    });

    detalhes.innerHTML = "";
    LINHAS.forEach(function (l, i) {
      var div = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = l === "Unidades (fábricas)" ? "Unidades" : l;
      var dd = document.createElement("dd");
      dd.textContent = valor(l, p.id);
      if (!primeira) { dd.className = "troca"; dd.style.animationDelay = i * 0.04 + "s"; }
      div.appendChild(dt); div.appendChild(dd);
      detalhes.appendChild(div);
    });

    cta.firstChild.textContent = p.premium ? "Falar com a ORKA" : "Testar 30 dias grátis";
    cta.href = p.premium ? "/#contato" : "/teste";
  }

  function escolher(id) {
    if (id === estado.plano) return;
    estado.plano = id;
    desenhar(false);
  }

  function trocarCiclo() {
    estado.anual = !estado.anual;
    chave.setAttribute("aria-checked", estado.anual ? "true" : "false");
    cicloTxt.forEach(function (el) { el.classList.toggle("desliga", el.dataset.cicloTxt !== (estado.anual ? "anual" : "mensal")); });
    desenhar(false);
  }
  chave.addEventListener("click", trocarCiclo);
  cicloTxt.forEach(function (el) {
    el.addEventListener("click", function () {
      if ((el.dataset.cicloTxt === "anual") !== estado.anual) trocarCiclo();
    });
  });

  desenhar(true);
  // a pílula só ganha animação depois de achar o lugar certo
  pilula.style.transition = "none";
  requestAnimationFrame(function () { moverPilula(); requestAnimationFrame(function () { pilula.style.transition = ""; }); });
  window.addEventListener("resize", moverPilula);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moverPilula);
})();
