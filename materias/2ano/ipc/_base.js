/* IPC (2º ano): base criada em 16/12/2026 pelo Claude do Pedro, com as mesmas peças de figura da Bioquímica e uma tabela de passos (classe ps). */
window.registrarBase("ipc", (T, U) => {
  const AVISO = T("Modelo simplificado. Confira com o livro ou com o professor.", "Modelo simplificado. Confirma con el libro o con el profesor.");
  const QUAL = T("Esquema qualitativo, sem valores reais. ", "Esquema cualitativo, sin valores reales. ");
  /* peças das figuras (SVG): texto, grupo com estado, caixa com 1 ou 2 linhas, seta (+ verde, – vermelha com barra), moldura */
  const tx = (x, y, s, o) => { o = o || {}; return `<text x="${x}" y="${y}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.c ? ` class="${o.c}"` : ""}>${s}</text>`; };
  const g = (on, s, sh) => `<g${on ? ` data-on="${on}"` : ""}${sh ? ` data-show="${sh}"` : ""}>${s}</g>`;
  const caixa = (x, y, w, h, cor, l1, l2) => `<rect class="f-${cor}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>` +
    tx(x + w / 2, y + h / 2 + (l2 ? -2 : 4.5), l1, { a: "middle" }) + (l2 ? tx(x + w / 2, y + h / 2 + 13, l2, { a: "middle", c: "mut" }) : "");
  const seta = (d, cor, tr) => `<path class="ln k-${cor || "ink"}${tr ? " flow" : ""}" d="${d}" marker-end="url(#${cor === "rd" ? "tb-rd" : "ah-" + (cor || "ink")})"/>`;
  /* pílula de metabólito (on = estados em que fica acesa), selo redondo, X de bloqueio, ficha de moeda (ATP, NADH...) */
  const no = (x, y, w, cor, s, on) => g(on, `<rect class="f-${cor}" x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/>` + tx(x, y + 4.5, s, { a: "middle" }));
  const selo = (x, y, cor, s) => `<circle cx="${x}" cy="${y}" r="10" class="f-${cor}"/>` + tx(x, y + 4.5, s, { a: "middle" });
  const xis = (x, y) => `<path d="M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}" stroke="var(--rd)" stroke-width="4" stroke-linecap="round"/>`;
  const ficha = (x, y, w, cor, s) => `<rect class="f-${cor}" x="${x}" y="${y}" width="${w}" height="22" rx="6"/>` + tx(x + w / 2, y + 15.5, s, { a: "middle" });
  const svg = (h, aria, corpo) => `<svg class="sv" viewBox="0 0 360 ${h}" role="img" aria-label="${aria}">${corpo}</svg>`;
  /* tabela comparativa com modo Testar (cobre as casas). linhas: [rótulo, célula, célula...]; célula: [classe, símbolo, texto] */
  const v = { up: s => ["up", "↑", s || ""], dn: s => ["down", "↓", s || ""], eq: s => ["eq", "=", s || T("não muda", "no cambia")],
    na: s => ["na", "", s || "—"], tx: s => ["tx", "", s] };
  const tabela = (titulo, cols, linhas, leitura, nota, cap, cls) => {
    const cont = U.el("div", { class: "muted sm", "aria-live": "polite" }), cels = []; let teste = false;
    const pinta = () => { let ab = 0; cels.forEach(c => { c.b.classList.toggle("cob", teste && !c.ab); c.b.setAttribute("aria-label", teste && !c.ab ? T("Coberta. Toque para ver.", "Cubierta. Toca para ver.") : c.t); if (c.ab) ab++; });
      cont.textContent = teste ? ab + T(" de ", " de ") + cels.length + T(" casas abertas. Diga a resposta antes de tocar.", " casillas abiertas. Di la respuesta antes de tocar.") : leitura; };
    const tb = U.el("table", { class: "cmp" + (cls ? " " + cls : "") }, U.el("thead", null, U.el("tr", null, U.el("td", null, ""), cols.map(n => U.el("th", { scope: "col" }, n)))),
      U.el("tbody", null, linhas.map(l => U.el("tr", null, U.el("th", { scope: "row" }, l[0]), l.slice(1).map(x => { const c = { ab: false, t: (x[1] ? x[1] + " " : "") + x[2] };
        c.b = U.el("button", { class: "cel " + x[0], onclick: () => { if (!teste) return; c.ab = !c.ab; pinta(); } }, x[1] ? U.el("b", null, x[1]) : null, U.el("span", null, x[2])); cels.push(c); return U.el("td", null, c.b); })))));
    const seg = U.el("div", { class: "seg", role: "group", "aria-label": T("Modo", "Modo") });
    const modo = t => { teste = t; cels.forEach(c => c.ab = false); [...seg.children].forEach((b, i) => b.setAttribute("aria-pressed", String(!!i === t))); pinta(); };
    seg.append(U.el("button", { onclick: () => modo(false) }, T("Estudar", "Estudiar")), U.el("button", { onclick: () => modo(true) }, T("Testar: cobrir tudo", "Probar: cubrir todo"))); modo(false);
    return U.el("figure", { class: "fig" }, U.el("style", null, ".cmp.c5 tbody th{width:23%;font-size:.64rem;overflow-wrap:normal;word-break:normal;hyphens:none}.cmp.c5 thead th{font-size:.66rem}.cmp.c5 .cel{min-height:40px}.cmp.c5 .cel span{font-size:.62rem}.cmp.ps thead td{width:11%}.cmp.ps tbody th{text-align:center;font-size:.8rem}.cmp.ps .cel{align-items:flex-start;text-align:left;padding:7px 9px}.cmp.ps .cel span{font-size:.8rem;line-height:1.35}"), U.el("h3", null, titulo), seg, cont, U.el("div", { class: "cmpw" }, tb), nota ? U.el("div", { class: "desc", html: nota }) : null, U.el("figcaption", null, cap || AVISO));
  };
  /* passos de uma técnica, na ordem da guia, com modo Testar (como o modo práctica da página da Raquel) */
  const passos = (titulo, lista, cap) => tabela(titulo, [T("O que fazer", "Qué hacer")], lista.map((p, i) => [String(i + 1), v.tx(p)]),
    T("Leia na ordem da guia. No Testar, diga cada passo em voz alta antes de tocar.", "Leé en el orden de la guía. En Probar, decí cada paso en voz alta antes de tocar."), null,
    cap || T("Passos na ordem da guia do laboratório (IPC 2026).", "Pasos en el orden de la guía del laboratorio (IPC 2026)."), "ps");
  /* figura fixa, sem estados */
  const fixa = (titulo, corpo, cap) => U.el("figure", { class: "fig" }, U.el("h3", null, titulo), U.el("div", { html: corpo }), U.el("figcaption", null, cap || AVISO));
  return { nome: T("IPC", "IPC"), sub: T("Laboratório de Habilidades Clínicas: guias do IPC 2026.", "Laboratorio de Habilidades Clínicas: guías de IPC 2026."),
    H: { AVISO, QUAL, tx, g, caixa, seta, svg, tabela, v, no, selo, xis, ficha, passos, fixa } };
});
