/* guilherme/efeitos · abas com sublinhado que estica e conteúdo direcional (sliding tabs / directional tab content)
   O sublinhado estica até a aba nova (a ponta da frente chega primeiro) e o conteúdo troca deslizando para o lado certo, com a altura da caixa se ajustando ao painel novo.
   Uso: <div data-efeito="abas-deslizantes"><div role="tablist"><button role="tab" aria-controls="p1" aria-selected="true">Planos</button><button role="tab" aria-controls="p2">Horários</button></div><div><section id="p1" role="tabpanel">...</section><section id="p2" role="tabpanel">...</section></div></div>
   Opções: data-cor="#4d8dff" (cor do sublinhado) · data-inicial="0" (aba que começa ativa, se nenhuma estiver marcada)
   Ajustes (CSS): --abas-cor, --abas-texto, --abas-ativo (texto da aba ativa), --abas-trilho (linha de fundo), --abas-tempo (padrão .45s) */
(() => {
  if (!document.getElementById("ef-abas-deslizantes")) {
    const s = document.createElement("style"); s.id = "ef-abas-deslizantes";
    s.textContent = `
:where([data-efeito~="abas-deslizantes"]) { display: block; font-family: system-ui, sans-serif; }
[data-efeito~="abas-deslizantes"] > [role="tablist"] { position: relative; display: flex; gap: 4px; margin: 0 0 18px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--abas-trilho, rgba(143,180,234,.18)); }
[data-efeito~="abas-deslizantes"] > [role="tablist"]::-webkit-scrollbar { display: none; }
:where([data-efeito~="abas-deslizantes"] > [role="tablist"]) > [role="tab"] { flex: none; min-height: 46px; padding: 0 18px; border: 0; background: none; font: 600 15px/1 system-ui, sans-serif; color: var(--abas-texto, #8da2c4); cursor: pointer; transition: color .25s ease; -webkit-tap-highlight-color: transparent; }
[data-efeito~="abas-deslizantes"] > [role="tablist"] > [role="tab"]:hover { color: var(--abas-ativo, #f2f7ff); }
[data-efeito~="abas-deslizantes"] > [role="tablist"] > [role="tab"][aria-selected="true"] { color: var(--abas-ativo, #f2f7ff); }
[data-efeito~="abas-deslizantes"] > [role="tablist"] > [role="tab"]:focus-visible { outline: 2px solid var(--abas-cor, #4d8dff); outline-offset: -3px; border-radius: 8px; }
[data-efeito~="abas-deslizantes"] .ef-ad-linha { position: absolute; bottom: -1px; height: 3px; left: var(--ef-l, 0); right: var(--ef-r, 100%); border-radius: 3px 3px 0 0; background: var(--abas-cor, #4d8dff); box-shadow: 0 0 12px color-mix(in srgb, var(--abas-cor, #4d8dff) 70%, transparent); pointer-events: none;
  transition: left calc(var(--abas-tempo, .45s)) cubic-bezier(.3,.9,.3,1) var(--ef-dl, 0s), right calc(var(--abas-tempo, .45s)) cubic-bezier(.3,.9,.3,1) var(--ef-dr, 0s); }
[data-efeito~="abas-deslizantes"]:not(.ef-ad-pronto) .ef-ad-linha { transition: none; }
[data-efeito~="abas-deslizantes"] .ef-ad-paineis { position: relative; overflow: hidden; height: var(--ef-h, auto); transition: height var(--abas-tempo, .45s) cubic-bezier(.3,.9,.3,1); }
[data-efeito~="abas-deslizantes"]:not(.ef-ad-pronto) .ef-ad-paineis { transition: none; }
[data-efeito~="abas-deslizantes"] .ef-ad-paineis > [role="tabpanel"] { position: absolute; left: 0; right: 0; top: 0; visibility: hidden; }
[data-efeito~="abas-deslizantes"] .ef-ad-paineis > [role="tabpanel"].ef-ad-ativo, [data-efeito~="abas-deslizantes"] .ef-ad-paineis > [role="tabpanel"].ef-ad-saindo { visibility: visible; }
[data-efeito~="abas-deslizantes"] .ef-ad-paineis > [role="tabpanel"]:focus-visible { outline: 2px solid var(--abas-cor, #4d8dff); outline-offset: -2px; border-radius: 10px; }
@media (prefers-reduced-motion: reduce) { [data-efeito~="abas-deslizantes"] .ef-ad-linha, [data-efeito~="abas-deslizantes"] .ef-ad-paineis { transition: none !important; } }`;
    document.head.append(s);
  }
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function iniciar(el) {
    if (el.dataset.efAbasDesl) return; el.dataset.efAbasDesl = "1";
    if (el.dataset.cor) el.style.setProperty("--abas-cor", el.dataset.cor);
    const lista = el.querySelector('[role="tablist"]'); if (!lista) return;
    const abas = [...lista.querySelectorAll('[role="tab"]')]; if (!abas.length) return;
    const paineis = abas.map((a, i) => (a.getAttribute("aria-controls") && document.getElementById(a.getAttribute("aria-controls"))) || null);
    if (paineis.some((p) => !p)) return;
    const caixa = paineis[0].parentElement; caixa.classList.add("ef-ad-paineis");
    paineis.forEach((p, i) => { p.setAttribute("role", "tabpanel"); p.hidden = false; p.tabIndex = 0; if (!p.getAttribute("aria-labelledby")) { abas[i].id ||= "ef-ad-aba-" + Math.random().toString(36).slice(2, 8); p.setAttribute("aria-labelledby", abas[i].id); } });
    const linha = document.createElement("span"); linha.className = "ef-ad-linha"; linha.setAttribute("aria-hidden", "true"); lista.append(linha);
    let atual = abas.findIndex((a) => a.getAttribute("aria-selected") === "true"); if (atual < 0) atual = Math.min(abas.length - 1, +el.dataset.inicial || 0);
    const vidroEstavel = el.id === "faq";
    let anims = [];
    const medirLinha = (i, dir) => {
      const a = abas[i], l = a.offsetLeft, r = lista.scrollWidth - (a.offsetLeft + a.offsetWidth);
      // a ponta da frente sai primeiro; a de trás vem atrasada, e a linha estica no caminho
      linha.style.setProperty("--ef-dl", dir > 0 ? ".07s" : "0s"); linha.style.setProperty("--ef-dr", dir > 0 ? "0s" : ".07s");
      linha.style.setProperty("--ef-l", l + "px"); linha.style.setProperty("--ef-r", r + "px");
    };
    const altura = () => { caixa.style.setProperty("--ef-h", paineis[atual].offsetHeight + "px"); };
    const ir = (novo, foco) => {
      if (novo === atual) { if (foco) abas[novo].focus(); return; }
      const dir = novo > atual ? 1 : -1, antigo = atual; atual = novo;
      abas.forEach((a, i) => { const ativa = i === novo; a.setAttribute("aria-selected", ativa ? "true" : "false"); a.tabIndex = ativa ? 0 : -1; });
      medirLinha(novo, dir);
      anims.forEach((x) => x.cancel()); anims = [];
      const velho = paineis[antigo], novoP = paineis[novo];
      paineis.forEach((p, i) => { p.classList.toggle("ef-ad-ativo", i === novo); if (i !== antigo) p.classList.remove("ef-ad-saindo"); });
      altura();
      if (!calmo && velho.animate && vidroEstavel) {
        // Keep FAQ glass stable: fading its parent changes the backdrop root.
        velho.classList.remove("ef-ad-saindo");
        const entra = novoP.animate([{ transform: `translateX(${dir * 56}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.85,.2,1)", fill: "backwards" });
        anims = [entra];
      } else if (!calmo && velho.animate) {
        velho.classList.add("ef-ad-saindo");
        const sai = velho.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 56}px)` }], { duration: 300, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" });
        const entra = novoP.animate([{ opacity: 0, transform: `translateX(${dir * 56}px)` }, { opacity: 1, transform: "none" }], { duration: 520, delay: 80, easing: "cubic-bezier(.2,.85,.2,1)", fill: "backwards" });
        anims = [sai, entra];
        sai.onfinish = () => { velho.classList.remove("ef-ad-saindo"); sai.cancel(); };
      }
      if (foco) abas[novo].focus();
      abas[novo].scrollIntoView?.({ inline: "nearest", block: "nearest", behavior: calmo ? "auto" : "smooth" });
      el.dispatchEvent(new CustomEvent("abas-deslizantes", { bubbles: true, detail: { indice: novo, aba: abas[novo], painel: novoP } }));
    };
    abas.forEach((a, i) => {
      a.setAttribute("role", "tab"); if (a.tagName === "BUTTON") a.type = "button";
      a.addEventListener("click", () => ir(i));
    });
    lista.addEventListener("keydown", (e) => {
      const n = abas.indexOf(document.activeElement); if (n < 0) return;
      const mapa = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: abas.length - 1 };
      if (!(e.key in mapa)) return; e.preventDefault(); ir((mapa[e.key] + abas.length) % abas.length, true);
    });
    abas.forEach((a, i) => { a.setAttribute("aria-selected", i === atual ? "true" : "false"); a.tabIndex = i === atual ? 0 : -1; });
    paineis.forEach((p, i) => p.classList.toggle("ef-ad-ativo", i === atual));
    medirLinha(atual, 1); altura();
    new ResizeObserver(() => { medirLinha(atual, 1); altura(); }).observe(el);
    new ResizeObserver(altura).observe(paineis[0]); paineis.forEach((p) => new ResizeObserver(() => { if (paineis[atual] === p) altura(); }).observe(p));
    document.fonts?.ready.then(() => { medirLinha(atual, 1); altura(); });
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("ef-ad-pronto")));
  }
  const tudo = () => document.querySelectorAll('[data-efeito~="abas-deslizantes"]').forEach(iniciar);
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", tudo) : tudo();
  (window.Efeitos ||= {})["abas-deslizantes"] = iniciar;
})();
