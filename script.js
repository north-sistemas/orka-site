// =========================================================
// ORKA · site
// =========================================================

// Número do WhatsApp da ORKA, só números, com 55 e DDD. Ex.: "5516999998888".
// Se ficar vazio, o formulário e o botão abrem o e-mail.
const WHATSAPP = "5516992407453";
const EMAIL = "usaorka@gmail.com";

// ---------- Topo muda quando a página rola ----------
const topo = document.getElementById("topo");

function atualizarTopo() {
  // scrollY é quantos pixels a página já rolou
  topo.classList.toggle("rolou", window.scrollY > 20);
}

window.addEventListener("scroll", atualizarTopo);
atualizarTopo();

// ---------- Modo claro e escuro ----------
// O tema fica guardado no navegador (localStorage), então a escolha
// continua da próxima vez que a pessoa abrir o site.
document.getElementById("tema-botao").addEventListener("click", () => {
  const html = document.documentElement;
  const claro = html.dataset.tema !== "claro";

  if (claro) html.dataset.tema = "claro";
  else delete html.dataset.tema;

  try {
    localStorage.setItem("orka-tema", claro ? "claro" : "escuro");
  } catch (e) {}
});

// ---------- Menu do celular ----------
const menuBotao = document.getElementById("menu-botao");

menuBotao.addEventListener("click", () => {
  topo.classList.toggle("menu-aberto");
});

// Fecha o menu quando a pessoa clica em um link dele
document.querySelectorAll("#menu a").forEach((link) => {
  link.addEventListener("click", () => topo.classList.remove("menu-aberto"));
});

// ---------- Blocos aparecem quando entram na tela ----------
// O IntersectionObserver avisa quando um elemento aparece na tela.
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target); // anima só uma vez
      }
    });
  },
  { threshold: 0.15 } // dispara quando 15% do bloco está visível
);

document.querySelectorAll(".revelar").forEach((bloco, i) => {
  // Blocos lado a lado entram um pouquinho depois do outro
  bloco.style.transitionDelay = (i % 4) * 0.08 + "s";
  observador.observe(bloco);
});

// ---------- Abas dos recursos ----------
document.querySelectorAll(".aba").forEach((aba) => {
  aba.addEventListener("click", () => {
    document.querySelectorAll(".aba").forEach((a) => a.classList.remove("ativa"));
    aba.classList.add("ativa");

    document.querySelectorAll(".recursos-grupo").forEach((grupo) => {
      // mostra só o grupo com o mesmo nome da aba (data-aba = data-grupo)
      const mostrar = grupo.dataset.grupo === aba.dataset.aba;
      grupo.classList.toggle("ativo", mostrar);
      if (mostrar) grupo.classList.add("visivel");
    });
  });
});

// ---------- WhatsApp e formulário ----------
// Código de indicação: quem chega por usaorka.com.br/?i=CODIGO fica marcado
let indicacao = "";
try {
  const q = new URLSearchParams(location.search).get("i");
  if (q) localStorage.setItem("orka-indicacao", q.replace(/[^\w-]/g, "").slice(0, 40));
  indicacao = localStorage.getItem("orka-indicacao") || "";
} catch (e) {}

function abrirConversa(texto) {
  if (indicacao) texto += "\n\nIndicado por: " + indicacao;
  if (WHATSAPP) {
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank");
  } else {
    window.location.href =
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Demonstração ORKA") + "&body=" + encodeURIComponent(texto);
  }
}

document.getElementById("link-whatsapp").addEventListener("click", (evento) => {
  evento.preventDefault(); // não deixa o link pular para o topo
  abrirConversa("Olá! Quero conhecer a ORKA.");
});

document.getElementById("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault(); // não recarrega a página
  const dados = new FormData(evento.target);

  const texto =
    "Olá! Quero agendar uma demonstração da ORKA.\n\n" +
    "Nome: " + dados.get("nome") + "\n" +
    "Empresa: " + dados.get("empresa") + "\n" +
    "Segmento: " + dados.get("segmento") + "\n" +
    "Funcionários na produção: " + (dados.get("funcionarios") || "não informado");

  abrirConversa(texto);
});

// ---------- Ano do rodapé ----------
document.getElementById("ano").textContent = new Date().getFullYear();


// ---------- Sons (feitos na hora, sem arquivos) ----------
// O navegador só deixa tocar som depois que a pessoa clica ou toca
// em algum lugar da página. Antes disso, as animações rodam sem som.
let audio = null;
function ligarAudio() {
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
  } catch (e) {}
}
["pointerdown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, ligarAudio, { passive: true }));
const podeTocar = () => audio && audio.state === "running";

function tom(freq, inicio, duracao, tipo = "sine", volume = 0.08) {
  if (!podeTocar()) return;
  const t = audio.currentTime + inicio;
  const osc = audio.createOscillator(), g = audio.createGain();
  osc.type = tipo; osc.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duracao);
  osc.connect(g).connect(audio.destination);
  osc.start(t); osc.stop(t + duracao + 0.02);
}
const somBip = () => tom(2350, 0, 0.13, "square", 0.035);
const somCerto = () => { tom(880, 0, 0.18, "sine", 0.09); tom(1318.5, 0.11, 0.32, "sine", 0.09); };
function somTecla() {
  if (!podeTocar()) return;
  const t = audio.currentTime, n = Math.floor(audio.sampleRate * 0.03);
  const buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
  const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
  f.type = "bandpass"; f.frequency.value = 1800 + Math.random() * 1400; f.Q.value = 1.2;
  g.gain.value = 0.35;
  src.buffer = buf; src.connect(f).connect(g).connect(audio.destination); src.start(t);
}

// ---------- Os três passos animam ao passar o mouse (ou tocar) ----------
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const animacoes = {
  async bipa(c) {
    c.classList.remove("feito"); c.classList.add("lendo");
    await esperar(850); somBip(); c.classList.add("feito");
    await esperar(200); c.classList.remove("lendo");
  },
  async informa(c) {
    const alvo = c.querySelector(".ps-digitado"), texto = alvo.dataset.texto;
    alvo.textContent = ""; c.classList.add("digitando");
    for (const letra of texto) {
      if (!c._ativo) break;
      alvo.textContent += letra;
      if (letra !== " ") somTecla();
      await esperar(55 + Math.random() * 60);
    }
    alvo.textContent = texto; await esperar(500); c.classList.remove("digitando");
  },
  async conclui(c) {
    c.classList.remove("feito"); void c.offsetWidth;
    c.classList.add("feito"); somCerto();
  },
};
document.querySelectorAll("[data-passo]").forEach((c) => {
  const rodar = async () => {
    if (c._rodando) return;
    c._rodando = true; c._ativo = true;
    try { await animacoes[c.dataset.passo](c); } finally { c._rodando = false; }
  };
  c.addEventListener("mouseenter", rodar);
  c.addEventListener("click", rodar);
  c.addEventListener("mouseleave", () => { c._ativo = false; });
});
// No celular (sem mouse), roda uma vez quando os passos aparecem na tela
if (!matchMedia("(hover: hover)").matches) {
  const obs = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      document.querySelectorAll("[data-passo]").forEach((c, i) => setTimeout(() => c.dispatchEvent(new Event("click")), 600 + i * 1500));
    });
  }, { threshold: 0.4 });
  const passos = document.querySelector(".passos");
  if (passos) obs.observe(passos);
}

// ---------- Conversa do cartão 03: mensagens trocando ----------
const CONVERSAS = [
  ["Você não imprimiu.", "Eu estava ocupada."],
  ["Cadê o pedido da cliente?", "Achei que já tinha saído."],
  ["Quem ficou com a peça?", "Passei pro polimento ontem.", "Aqui não chegou nada."],
  ["O cliente ligou de novo.", "Não tô achando a ficha."],
  ["Era pra entregar hoje!", "Ninguém me avisou."],
  ["Já pesou esse pedido?", "Qual pedido?"],
];
const conversa = document.getElementById("conversa");
if (conversa && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let c = 0, m = 2, visivel = false, rodando = false;
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    if (visivel && !rodando) seguir();
  }).observe(conversa);
  async function seguir() {
    rodando = true;
    while (visivel) {
      await esperar(m === 0 ? 1400 : 900);
      if (m >= CONVERSAS[c].length) { c = (c + 1) % CONVERSAS.length; m = 0; }
      const resposta = m % 2 === 1;
      const pensando = document.createElement("p");
      pensando.className = "balao digitando-balao entra" + (resposta ? " balao-resposta" : "");
      pensando.innerHTML = "<i></i><i></i><i></i>";
      conversa.appendChild(pensando);
      await esperar(750);
      pensando.className = "balao" + (resposta ? " balao-resposta" : "");
      pensando.textContent = CONVERSAS[c][m];
      m++;
      while (conversa.children.length > 5) conversa.firstElementChild.remove();
    }
    rodando = false;
  }
}

// ---------- Pílula das abas desliza até a aba escolhida ----------
const pilula = document.querySelector(".aba-pilula");
function moverPilula() {
  const ativa = document.querySelector(".aba.ativa");
  if (!pilula || !ativa) return;
  pilula.style.left = ativa.offsetLeft + "px";
  pilula.style.width = ativa.offsetWidth + "px";
}
function animarRecursos(grupo) {
  grupo.querySelectorAll(".recurso").forEach((r, i) => r.style.setProperty("--i", i));
  grupo.classList.remove("anima"); void grupo.offsetWidth; grupo.classList.add("anima");
}
document.querySelectorAll(".aba").forEach((aba) => {
  aba.addEventListener("click", () => {
    moverPilula();
    const g = document.querySelector('.recursos-grupo[data-grupo="' + aba.dataset.aba + '"]');
    if (g) animarRecursos(g);
  });
});
moverPilula();
window.addEventListener("resize", moverPilula);
if (document.fonts) document.fonts.ready.then(moverPilula);
// Primeira vez que os recursos aparecem, os itens surgem um a um
const grupoInicial = document.querySelector(".recursos-grupo.ativo");
if (grupoInicial) {
  const o = new IntersectionObserver((es) => {
    if (es[0].isIntersecting) { o.disconnect(); setTimeout(() => animarRecursos(grupoInicial), 250); }
  }, { threshold: 0.3 });
  o.observe(grupoInicial);
}

// ---------- Menu sempre no meio ----------
// O lado da logo fica com a mesma largura do lado dos botões.
(function () {
  const esq = topo.firstElementChild, dir = topo.querySelector(".topo-acoes");
  if (!esq || !dir) return;
  function igualar() { esq.style.minWidth = ""; if (innerWidth > 1100) esq.style.minWidth = dir.getBoundingClientRect().width + "px"; }
  addEventListener("resize", igualar); igualar();
  if (document.fonts) document.fonts.ready.then(igualar);
})();

// ---------- Contador: há quanto tempo a pessoa está na página ----------
const relogio = document.getElementById("relogio");
if (relogio) {
  const inicio = Date.now();
  setInterval(() => {
    const s = Math.floor((Date.now() - inicio) / 1000);
    const t = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    // Number pop-in (transitions.dev): só os dígitos que mudam trocam, num tambor
    if (window.ttDigitos) window.ttDigitos(relogio, t); else relogio.textContent = t;
  }, 1000);
}

// ---------- Caso real: os números sobem quando aparecem ----------
document.querySelectorAll("[data-ate]").forEach((el) => {
  const o = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    const fim = +el.dataset.ate;
    if (window.orkaCounter) { orkaCounter(el, fim); return; }
    const t0 = performance.now(), dur = 1400;
    const passo = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(fim * e).toLocaleString("pt-BR");
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }, { threshold: 0.5 });
  o.observe(el);
});
