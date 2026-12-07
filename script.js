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
function abrirConversa(texto) {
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
