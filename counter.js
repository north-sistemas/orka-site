/* Counter (inspirado no Counter do React Bits): cada dígito é uma fita de 0 a 9 que rola até o número,
   com um pequeno balanço no fim e as bordas apagando. Uso: orkaCounter(el, numero). */
(function (g) {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function orkaCounter(el, alvo, opcoes) {
    const o = Object.assign({ dur: 1600, atraso: 110 }, opcoes || {});
    const txt = Number(alvo).toLocaleString("pt-BR");
    el.setAttribute("aria-label", txt);
    if (reduz) { el.textContent = txt; return; }
    el.classList.add("counter");
    el.innerHTML = "";
    const fitas = [];
    [...txt].forEach((ch) => {
      if (!/\d/.test(ch)) { const s = document.createElement("span"); s.className = "counter-sep"; s.textContent = ch; s.setAttribute("aria-hidden", "true"); el.appendChild(s); return; }
      const jan = document.createElement("span"); jan.className = "counter-janela"; jan.setAttribute("aria-hidden", "true");
      const fita = document.createElement("span"); fita.className = "counter-fita";
      fita.innerHTML = "012345678901234567890123456789".split("").map((d) => "<span>" + d + "</span>").join("");
      jan.appendChild(fita); el.appendChild(jan); fitas.push({ fita, d: +ch });
    });
    const t0 = performance.now();
    // Mola amortecida: passa um pouco do número e volta
    const mola = (p) => 1 - Math.exp(-6.2 * p) * Math.cos(9.5 * p);
    const n = fitas.length;
    const passo = (t) => {
      let vivo = false;
      fitas.forEach((f, i) => {
        const p = Math.max(0, Math.min(1, (t - t0 - (n - 1 - i) * o.atraso) / o.dur));
        if (p < 1) vivo = true;
        const voltas = (n - 1 - i) === 0 ? 1 : 0; // o último dígito dá uma volta inteira antes de parar
        const pos = (f.d + voltas * 10) * mola(p);
        f.fita.style.transform = "translateY(" + (-Math.max(0, pos) * (100 / 30)).toFixed(3) + "%)";
        const vel = p < 1 ? Math.min(1, Math.abs(Math.exp(-6.2 * p)) * 1.6) : 0;
        f.fita.style.filter = vel > 0.05 ? "blur(" + (vel * 1.2).toFixed(2) + "px)" : "none";
      });
      if (vivo) requestAnimationFrame(passo);
      else fitas.forEach((f) => { f.fita.style.transform = "translateY(" + (-f.d * (100 / 30)).toFixed(3) + "%)"; f.fita.style.filter = "none"; });
    };
    requestAnimationFrame(passo);
  }
  g.orkaCounter = orkaCounter;
})(window);
