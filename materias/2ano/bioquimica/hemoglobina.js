/* Bioquímica (2º ano), unidade Mioglobina e hemoglobina. Criado em 07/12/2026.
 Fonte: PDF do professor "20. Mb y Hb" (lido na sessão de voz de 07/12) e as respostas da Raquel na sessão. O que não vem do PDF está marcado como conhecimento geral no aviso do tema.
 Pedido e OK da Raquel em 07/12/2026.
 DESTINO: materias/2ano/bioquimica/hemoglobina.js
 ANTES DE PUBLICAR: em materias/indice.js, na matéria bioquimica, acrescentar "materias/2ano/bioquimica/hemoglobina.js" depois de saldo_atp.js (e depois de enzimas_vias.js, se ainda não estiver).
 Figuras acrescentadas em 08/12/2026 e testadas no navegador. Cartões: só acrescentar no fim, nunca reordenar. */
window.registrarUnidade("bioquimica", "hemoglobina", 7, (T, U, H) => {
 /* ===== figuras (esquemas próprios em SVG). Peças em _base.js (H). Acrescentadas em 08/12/2026. ===== */
 const { tx, g, caixa, seta, svg, no, selo, xis } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const CAPQ = H.QUAL + H.AVISO;
 const figuras = {
 /* 7.1 curvas de saturação */
 curvas: () => {
 const px = p => 50 + p * 2.9, py = s => 222 - s * 190;
 const curva = (f, cls, extra) => { let d = ""; for (let p = 0; p <= 100; p += 2) d += (p ? "L" : "M") + px(p).toFixed(1) + " " + py(f(p)).toFixed(1); return `<path class="ln ${cls}" d="${d}" ${extra || ""}/>`; };
 const hill = (p50, n, max) => p => (max || 1) * Math.pow(p, n) / (Math.pow(p, n) + Math.pow(p50, n));
 const mb = p => p / (p + 3), hb = hill(26, 2.8), dir = hill(38, 2.8), fet = hill(18, 2.8), co = hill(12, 2.2, .55);
 const eixo = `<path d="M50 32V222H340" stroke="var(--line)" stroke-width="2" fill="none"/>` +
 tx(14, 36, "100%", { c: "mut" }) + tx(26, 226, "0", { c: "mut" }) + tx(340, 244, T("pO₂ (mmHg) →", "pO₂ (mmHg) →"), { a: "end", c: "mut" }) +
 tx(8, 20, T("saturação", "saturación"), { c: "mut" }) +
 [[20, T("músculo|ativo", "músculo|activo")], [40, T("tecido", "tejido")], [100, T("pulmão", "pulmón")]].map(([p, s]) =>
 `<path d="M${px(p)} 32V222" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>` + s.split("|").map((l, i) => tx(px(p) + (p === 20 ? -8 : p === 40 ? 10 : 0), 260 + i * 14, l, { a: p === 100 ? "end" : "middle", c: "mut" })).join("") + tx(px(p), 244, String(p), { a: "middle", c: "mut" })).join("");
 const lab = (x, y, s, cls) => tx(x, y, s, { c: cls });
 const corpo = `<style>.sv .t-rs{fill:var(--rs)}.sv .t-vi{fill:var(--vi)}</style>` + eixo +
 g("", curva(mb, "k-rs") + lab(196, 186, T("mioglobina: hipérbole", "mioglobina: hipérbola"), "t-rs") + curva(hb, "k-vi") + lab(196, 146, T("hemoglobina: S", "hemoglobina: S"), "t-vi"), "mbhb") +
 g("", curva(hb, "k-mut", 'stroke-dasharray="5 4"') + curva(dir, "k-rd") + lab(214, 176, T("→ direita", "→ derecha"), "t-rd") +
 lab(56, 50, T("CO₂ ↑ · H⁺ ↑ (pH ↓)", "CO₂ ↑ · H⁺ ↑ (pH ↓)"), "t-rd") + lab(56, 66, T("temperatura ↑ · 2,3-BPG", "temperatura ↑ · 2,3-BPG"), "t-rd") +
 `<path d="M${px(40)} ${py(hb(40))}V${py(dir(40))}" stroke="var(--rd)" stroke-width="5"/>` + lab(px(40) + 8, py(dir(40)) - 6, T("solta mais", "suelta más"), "t-rd"), "dir") +
 g("", curva(hb, "k-mut", 'stroke-dasharray="5 4"') + curva(fet, "k-gr") + lab(84, 92, T("HbF ← esquerda", "HbF ← izquierda"), "t-gr") +
 lab(200, 176, T("adulta (mãe)", "adulta (madre)"), "mut"), "fet") +
 g("", curva(hb, "k-mut", 'stroke-dasharray="5 4"') + curva(co, "k-rd") + lab(190, 160, T("com CO: menos lugares", "con CO: menos lugares"), "t-rd") +
 lab(190, 176, T("e quase não solta", "y casi no suelta"), "t-rd") + lab(250, 72, T("normal", "normal"), "mut"), "co");
 return U.estados(T("Curvas de saturação", "Curvas de saturación"), svg(290, T("Mioglobina em hipérbole e hemoglobina em S; CO2, H+, temperatura e 2,3-BPG deslocam a hemoglobina para a direita; a fetal fica à esquerda; com CO a hemoglobina quase não solta oxigênio", "Mioglobina en hipérbola y hemoglobina en S; CO2, H+, temperatura y 2,3-BPG desplazan la hemoglobina a la derecha; la fetal queda a la izquierda; con CO la hemoglobina casi no suelta oxígeno"), corpo), [
 { id: "mbhb", r: "Mb x Hb", d: T("<b>Mioglobina</b>: monômero, hipérbole, alta afinidade. Fica cheia até a pO₂ cair muito (abaixo de cerca de 20 mmHg): é a reserva do músculo. <b>Hemoglobina</b>: tetrâmero, curva em S por cooperatividade. Pega no pulmão e solta nos tecidos.", "<b>Mioglobina</b>: monómero, hipérbola, alta afinidad. Queda llena hasta que la pO₂ cae mucho (por debajo de cerca de 20 mmHg): es la reserva del músculo. <b>Hemoglobina</b>: tetrámero, curva en S por cooperatividad. Toma en el pulmón y suelta en los tejidos.") },
 { id: "dir", r: T("Direita", "Derecha"), d: T("CO₂ alto, <b>pH baixo</b> (o mais potente), temperatura alta e <b>2,3-BPG</b> baixam a afinidade: a curva vai para a direita e, na mesma pO₂ do tecido, a hemoglobina <b>solta mais O₂</b>. É o efeito Bohr no músculo em exercício.", "CO₂ alto, <b>pH bajo</b> (el más potente), temperatura alta y <b>2,3-BPG</b> bajan la afinidad: la curva va a la derecha y, a la misma pO₂ del tejido, la hemoglobina <b>suelta más O₂</b>. Es el efecto Bohr en el músculo en ejercicio.") },
 { id: "fet", r: T("Fetal", "Fetal"), d: T("A <b>HbF não se une ao 2,3-BPG</b>: mais afinidade, curva à esquerda. Na placenta, na mesma pO₂, a HbF pega o O₂ que a hemoglobina da mãe solta.", "La <b>HbF no se une al 2,3-BPG</b>: más afinidad, curva a la izquierda. En la placenta, a la misma pO₂, la HbF toma el O₂ que suelta la hemoglobina de la madre.") },
 { id: "co", r: "CO", d: T("O CO ocupa hemes (afinidade <b>250 vezes a do O₂</b>) e as outras subunidades ficam presas ao O₂: a hemoglobina leva menos e <b>quase não solta</b> nos tecidos. A forma desta curva é ilustrativa (conhecimento geral).", "El CO ocupa hemos (afinidad <b>250 veces la del O₂</b>) y las otras subunidades quedan agarradas al O₂: la hemoglobina lleva menos y <b>casi no suelta</b> en los tejidos. La forma de esta curva es ilustrativa (conocimiento general).") }
 ], { cap: CAPQ });
 },
 /* 7.1 o tetrâmero: estados T e R */
 tetramero: () => {
 const C = [[118, 74, "α"], [242, 74, "β"], [118, 176, "β"], [242, 176, "α"]];
 const sub = (st, forma) => C.map(([x, y, n]) => forma === "T" ? `<rect class="f-vi" x="${x - 46}" y="${y - 42}" width="92" height="84" rx="16"/>` : `<circle class="f-vi" cx="${x}" cy="${y}" r="46"/>`).join("") +
 C.map(([x, y, n]) => tx(x + (x < 180 ? -26 : 26), y + 5, n, { a: "middle", c: "mut" })).join("");
 const heme = (x, y, lig) => `<rect x="${x - 13}" y="${y - 9}" width="26" height="18" rx="4" class="f-am"/>` + `<text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:9.5px">Fe</text>` +
 (lig === "O2" ? `<circle cx="${x}" cy="${y - 22}" r="10" class="f-rd"/><text x="${x}" y="${y - 18.5}" text-anchor="middle" style="font-size:9.5px">O₂</text>` :
 lig === "CO" ? `<circle cx="${x}" cy="${y - 22}" r="10" fill="var(--ink)"/><text x="${x}" y="${y - 18.5}" text-anchor="middle" style="font-size:9.5px;fill:var(--surface);stroke:none">CO</text>` : "");
 const hemes = ligs => C.map(([x, y], i) => heme(x + (x < 180 ? 10 : -10), y + 12, ligs[i])).join("");
 const corpo = g("", sub("T", "T") + hemes(["", "", "", ""]) + `<rect class="f-gr" x="150" y="112" width="60" height="26" rx="13"/>` + tx(180, 129.5, "2,3-BPG", { a: "middle" }), "t") +
 g("", sub("R", "R") + hemes(["O2", "O2", "O2", "O2"]), "r") +
 g("", sub("R", "R") + hemes(["CO", "O2", "O2", "O2"]), "co") +
 g("", caixa(8, 236, 344, 40, "sur", T("T (tensa): baixa afinidade", "T (tensa): baja afinidad"), T("o 2,3-BPG trava o centro; nos tecidos", "el 2,3-BPG traba el centro; en los tejidos")), "t") +
 g("", caixa(8, 236, 344, 40, "gr", T("R (relaxada): alta afinidade", "R (relajada): alta afinidad"), T("um O₂ facilita o seguinte; no pulmão", "un O₂ facilita el siguiente; en el pulmón")), "r") +
 g("", caixa(8, 236, 344, 40, "rd", T("um CO e as outras seguram o O₂", "un CO y las otras agarran el O₂"), T("capta no pulmão, quase não solta no tecido", "capta en el pulmón, casi no suelta en el tejido")), "co");
 return U.estados(T("Hemoglobina: quatro peças que conversam", "Hemoglobina: cuatro piezas que conversan"), svg(284, T("Tetrâmero de duas cadeias alfa e duas beta, cada uma com um heme com ferro; no estado T o 2,3-BPG fica no centro, no estado R os quatro hemes têm oxigênio, e com CO as outras subunidades seguram o oxigênio", "Tetrámero de dos cadenas alfa y dos beta, cada una con un hemo con hierro; en el estado T el 2,3-BPG está en el centro, en el estado R los cuatro hemos tienen oxígeno, y con CO las otras subunidades agarran el oxígeno"), corpo), [
 { id: "t", r: T("Estado T", "Estado T"), d: T("Sem O₂, a hemoglobina fica <b>tensa</b> (T), de baixa afinidade. O <b>2,3-BPG</b> se encaixa no centro do tetrâmero e estabiliza essa forma; sobe na hipóxia (altitude). O primeiro O₂ entra com dificuldade.", "Sin O₂, la hemoglobina queda <b>tensa</b> (T), de baja afinidad. El <b>2,3-BPG</b> encaja en el centro del tetrámero y estabiliza esa forma; sube en la hipoxia (altura). El primer O₂ entra con dificultad.") },
 { id: "r", r: T("Estado R", "Estado R"), d: T("Cada O₂ que entra muda a forma e facilita o próximo: <b>cooperatividade</b>, por isso a curva é em S. Cheia, a hemoglobina fica <b>relaxada</b> (R), de alta afinidade. Ao soltar, soltar um favorece soltar os outros.", "Cada O₂ que entra cambia la forma y facilita el siguiente: <b>cooperatividad</b>, por eso la curva es en S. Llena, la hemoglobina queda <b>relajada</b> (R), de alta afinidad. Al soltar, soltar uno favorece soltar los otros.") },
 { id: "co", r: "CO", d: T("O CO se liga ao ferro com afinidade 250 vezes maior que a do O₂. Com um CO a bordo, as outras subunidades ficam em R e <b>seguram o O₂</b>. Carboxi-hemoglobina: menos de 1% normal, 3 a 8% em fumantes (conferir no PDF).", "El CO se une al hierro con afinidad 250 veces mayor que el O₂. Con un CO a bordo, las otras subunidades quedan en R y <b>agarran el O₂</b>. Carboxihemoglobina: menos del 1% normal, 3 a 8% en fumadores (confirmar en el PDF).") }
 ], { cap: T("Disposição das cadeias simplificada. ", "Disposición de las cadenas simplificada. ") + CAPF });
 },
 /* 7.1 o caminho do CO2 */
 co2: () => {
 const corpo = caixa(8, 8, 96, 40, "rs", T("tecido", "tejido"), "CO₂ ↑") + seta("M56 50V108H82", "ink") +
 `<ellipse cx="216" cy="108" rx="134" ry="86" class="f-sunk"/>` + tx(216, 36, T("hemácia", "eritrocito"), { a: "middle", c: "mut cap" }) +
 no(124, 108, 56, "sur", "CO₂") +
 g("bic tudo", seta("M154 108H184", "gr") + tx(169, 78, T("anidrase", "anhidrasa"), { a: "middle", c: "mut" }) + tx(169, 92, T("carbônica", "carbónica"), { a: "middle", c: "mut" }) +
 no(218, 108, 64, "sur", "H₂CO₃") + seta("M252 104L266 90", "gr") + seta("M252 112L266 126", "gr") +
 no(290, 82, 46, "sur", "H⁺") + no(298, 136, 64, "vi", "HCO₃⁻") + seta("M330 136H352", "gr") + tx(298, 166, T("→ plasma (85%)", "→ plasma (85%)"), { a: "middle", c: "t-gr" })) +
 g("hb tudo", no(214, 170, 54, "rs", "Hb") + seta("M282 94L238 158", "ink") + seta("M136 121L188 162", "ink") +
 tx(96, 170, T("pontas amino", "extremos amino"), { c: "mut" }) + tx(96, 184, "(10%)", { c: "mut" })) +
 g("hb", tx(216, 214, T("H⁺ na Hb: ela solta O₂ (efeito Bohr)", "H⁺ en la Hb: suelta O₂ (efecto Bohr)"), { a: "middle", c: "t-rd" }), "hb") +
 /* barra 85 / 5 / 10 */
 `<rect x="8" y="230" width="292" height="26" rx="6" class="f-vi"/>` + tx(154, 247.5, T("85% bicarbonato", "85% bicarbonato"), { a: "middle" }) +
 `<rect x="302" y="230" width="16" height="26" rx="4" class="f-sur"/><rect x="320" y="230" width="32" height="26" rx="6" class="f-rs"/>` +
 tx(310, 274, T("5% dissolvido", "5% disuelto"), { a: "end", c: "mut" }) + tx(352, 290, T("10% na Hb", "10% en la Hb"), { a: "end", c: "mut" });
 return U.estados(T("CO₂: do tecido ao pulmão", "CO₂: del tejido al pulmón"), svg(298, T("Na hemácia a anidrase carbônica transforma CO2 e água em ácido carbônico, que se separa em H+ e bicarbonato; 85% vai como bicarbonato, 5% dissolvido e 10% ligado à hemoglobina", "En el eritrocito la anhidrasa carbónica transforma CO2 y agua en ácido carbónico, que se separa en H+ y bicarbonato; 85% va como bicarbonato, 5% disuelto y 10% unido a la hemoglobina"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("O CO₂ que sai do tecido viaja de três jeitos: <b>85% bicarbonato</b>, 5% dissolvido no plasma e <b>10% ligado à hemoglobina</b>. No pulmão o caminho se inverte e o CO₂ sai.", "El CO₂ que sale del tejido viaja de tres maneras: <b>85% bicarbonato</b>, 5% disuelto en el plasma y <b>10% unido a la hemoglobina</b>. En el pulmón el camino se invierte y el CO₂ sale.") },
 { id: "bic", r: T("Bicarbonato", "Bicarbonato"), d: T("Dentro da hemácia, a <b>anidrase carbônica</b> junta CO₂ e água em ácido carbônico, que se separa em H⁺ e <b>bicarbonato</b>. O bicarbonato sai para o plasma: é a principal forma de transporte.", "Dentro del eritrocito, la <b>anhidrasa carbónica</b> une CO₂ y agua en ácido carbónico, que se separa en H⁺ y <b>bicarbonato</b>. El bicarbonato sale al plasma: es la principal forma de transporte.") },
 { id: "hb", r: T("Na hemoglobina", "En la hemoglobina"), d: T("Parte do CO₂ se liga às <b>pontas amino das globinas</b> (10%). O H⁺ que sobrou também se liga à hemoglobina, baixa a afinidade e faz ela <b>soltar O₂</b> no tecido: efeito Bohr.", "Parte del CO₂ se une a los <b>extremos amino de las globinas</b> (10%). El H⁺ que sobró también se une a la hemoglobina, baja la afinidad y hace que <b>suelte O₂</b> en el tejido: efecto Bohr.") }
 ], { cap: T("Porcentagens do PDF (conferir). ", "Porcentajes del PDF (confirmar). ") + CAPF });
 },
 /* 7.1 duas defesas da hemácia: G6PD e a redutase da meta-Hb */
 hemacia: () => {
 const col = (y, w, cor, s, on) => no(88, y, w, cor, s, on);
 const corpo = tx(88, 16, T("contra o peróxido", "contra el peróxido"), { a: "middle", c: "mut" }) + tx(270, 16, T("ferro do heme", "hierro del hemo"), { a: "middle", c: "mut" }) +
 `<path d="M180 24V220" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>` +
 col(40, 110, "am", "G6P", "") +
 g("ok", seta("M88 53V84", "gr") + tx(96, 72, "G6PD", {}) + col(98, 110, "vi", "NADPH") + seta("M88 111V140", "gr") +
 col(154, 156, "gr", T("glutation reduzido", "glutatión reducido")) + seta("M88 167V194", "gr") + col(208, 160, "sur", T("H₂O₂ neutralizado", "H₂O₂ neutralizado")), "ok met") +
 g("", `<path class="ln k-mut" d="M88 53V84" stroke-dasharray="4 4"/>` + xis(88, 68) + tx(104, 72, "G6PD", { c: "t-rd" }) +
 `<rect class="f-sur" x="33" y="85" width="110" height="26" rx="13" stroke-dasharray="4 4"/>` + tx(88, 102.5, "NADPH ↓", { a: "middle", c: "t-rd" }) +
 tx(88, 152, T("sem glutation", "sin glutatión"), { a: "middle", c: "t-rd" }) + tx(88, 170, T("reduzido", "reducido"), { a: "middle", c: "t-rd" }) +
 no(88, 208, 150, "rd", T("H₂O₂ rompe a hemácia", "H₂O₂ rompe el eritrocito")), "sem") +
 g("met", no(270, 60, 140, "gr", T("Fe²⁺: leva O₂", "Fe²⁺: lleva O₂")) + `<path class="ln k-rd" d="M300 74V130" marker-end="url(#ah-ink)"/>` + tx(306, 106, T("O₂ oxida", "O₂ oxida"), { c: "t-rd" }) +
 seta("M240 130V74", "gr") + no(270, 144, 140, "rd", T("Fe³⁺: meta-Hb", "Fe³⁺: meta-Hb")) +
 tx(270, 176, T("não carrega O₂", "no transporta O₂"), { a: "middle", c: "mut" }) + tx(270, 198, T("citocromo b5 redutase", "citocromo b5 reductasa"), { a: "middle", c: "t-gr" }) +
 tx(270, 214, T("devolve 1 elétron (↑ verde)", "devuelve 1 electrón (↑ verde)"), { a: "middle", c: "mut" })) +
 g("", caixa(8, 236, 344, 40, "gr", T("o glutation protege a hemácia do H₂O₂", "el glutatión protege al eritrocito del H₂O₂"), T("precisa de NADPH, que vem da G6PD", "necesita NADPH, que viene de la G6PD")), "ok") +
 g("", caixa(8, 236, 344, 40, "rd", T("anemia hemolítica", "anemia hemolítica"), T("crises com remédios, infecções ou fava", "crisis con fármacos, infecciones o habas")), "sem") +
 g("", caixa(8, 236, 344, 40, "sur", T("meta-hemoglobina: Fe³⁺", "metahemoglobina: Fe³⁺"), T("a redutase devolve o ferro a Fe²⁺", "la reductasa devuelve el hierro a Fe²⁺")), "met");
 return U.estados(T("Hemácia: duas defesas", "Eritrocito: dos defensas"), svg(284, T("A G6PD faz NADPH, que mantém o glutation reduzido contra o peróxido; o ferro oxidado da meta-hemoglobina volta a Fe2+ pela citocromo b5 redutase", "La G6PD hace NADPH, que mantiene el glutatión reducido contra el peróxido; el hierro oxidado de la metahemoglobina vuelve a Fe2+ por la citocromo b5 reductasa"), corpo), [
 { id: "ok", r: "G6PD", d: T("A <b>G6PD</b> (via das pentoses) faz <b>NADPH</b>, que regenera o <b>glutation reduzido</b>, que neutraliza o peróxido de hidrogênio. A hemácia depende só disso: não tem mitocôndria. A ligação com a hemólise é conhecimento geral.", "La <b>G6PD</b> (vía de las pentosas) hace <b>NADPH</b>, que regenera el <b>glutatión reducido</b>, que neutraliza el peróxido de hidrógeno. El eritrocito depende solo de eso: no tiene mitocondria. La relación con la hemólisis es conocimiento general.") },
 { id: "sem", r: T("Sem G6PD", "Sin G6PD"), d: T("Falta NADPH, o glutation não se regenera e o peróxido rompe a hemácia: <b>anemia hemolítica</b>, com crises por remédios, infecções ou fava (favismo). Cuidado: é <b>NADPH</b>, não NADH.", "Falta NADPH, el glutatión no se regenera y el peróxido rompe el eritrocito: <b>anemia hemolítica</b>, con crisis por fármacos, infecciones o habas (favismo). Cuidado: es <b>NADPH</b>, no NADH.") },
 { id: "met", r: "Meta-Hb", d: T("Às vezes o O₂ oxida o <b>Fe²⁺ para Fe³⁺</b>: é a meta-hemoglobina, que não carrega O₂. A <b>citocromo b5 redutase</b> devolve um elétron e o ferro volta a Fe²⁺.", "A veces el O₂ oxida el <b>Fe²⁺ a Fe³⁺</b>: es la metahemoglobina, que no transporta O₂. La <b>citocromo b5 reductasa</b> devuelve un electrón y el hierro vuelve a Fe²⁺.") }
 ], { cap: CAPF });
 },
 /* 7.2 as cadeias: glicose até o Krebs e glicogênio até a glicose livre */
 cadeias: () => {
 const X = 120;
 const corpo = `<rect class="f-sunk" x="40" y="280" width="312" height="90" rx="18"/>` + tx(344, 298, T("mitocôndria", "mitocondria"), { a: "end", c: "mut" }) +
 no(X, 24, 96, "am", T("glicose", "glucosa")) + no(X, 76, 76, "am", "G6P") +
 g("gli tudo qf", seta(`M${X - 16} 37V62`, "bl") + tx(X - 22, 54, "GK / HK", { a: "end", c: "t-bl" })) + g("", selo(X - 82, 50, "am", "+P"), "qf") +
 g("glg tudo qf", seta(`M${X + 16} 62V37`, "gr") + tx(X + 26, 54, "G6Pase", { c: "t-gr" })) + g("", selo(X + 84, 50, "rd", "−P"), "qf") +
 no(270, 76, 58, "sur", "G1P", "glg tudo qf") + no(270, 24, 104, "sur", T("glicogênio", "glucógeno"), "glg tudo qf") +
 g("glg tudo qf", seta("M270 37V62", "gr") + tx(282, 54, T("fosforilase", "fosforilasa"), { c: "t-gr" }) + seta("M240 76H160", "gr") + tx(200, 96, T("mutase", "mutasa"), { a: "middle", c: "t-gr" })) +
 g("", selo(252, 52, "am", "+Pi") + selo(234, 94, "sur", "↔P"), "qf") +
 g("gli tudo", seta(`M${X} 89V107`, "bl") + no(X, 120, 76, "sur", "F6P", "") + seta(`M${X} 133V151`, "bl") + tx(X + 14, 146, "PFK-1", { c: "t-bl" }) +
 no(X, 164, 84, "sur", "F1,6-BP", "") + `<path class="ln k-ink" d="M${X} 177V200" stroke-dasharray="4 4"/>` + no(X, 214, 76, "sur", "PEP", "") +
 seta(`M${X} 227V245`, "bl") + tx(X + 14, 240, T("piruvato quinase (ATP)", "piruvato quinasa (ATP)"), { c: "t-bl" }) + no(X, 258, 90, "sur", T("piruvato", "piruvato"), "") +
 seta(`M${X} 271V289`, "bl") + tx(X + 14, 286, T("piruvato desidrogenase", "piruvato deshidrogenasa"), { c: "t-bl" }) +
 no(X, 302, 96, "vi", "acetil-CoA", "") + seta(`M${X} 315V333`, "bl") + no(X, 346, 80, "vi", T("citrato", "citrato"), "") +
 no(270, 346, 100, "sur", T("oxalacetato", "oxalacetato"), "") + seta("M218 346H162", "bl") + tx(270, 322, T("citrato sintase", "citrato sintasa"), { a: "middle", c: "t-bl" }));
 return U.estados(T("As cadeias, enzima por enzima", "Las cadenas, enzima por enzima"), svg(374, T("Glicose, glicoquinase, G6P, PFK-1, piruvato quinase, piruvato desidrogenase e citrato sintase; e glicogênio, fosforilase, glicose 1-fosfato, mutase, G6P e glicose 6-fosfatase", "Glucosa, glucoquinasa, G6P, PFK-1, piruvato quinasa, piruvato deshidrogenasa y citrato sintasa; y glucógeno, fosforilasa, glucosa 1-fosfato, mutasa, G6P y glucosa 6-fosfatasa"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("As duas cadeias se cruzam na <b>G6P</b>. Treine dizendo as enzimas em voz alta, na ordem, antes de abrir cada estado.", "Las dos cadenas se cruzan en la <b>G6P</b>. Practicá diciendo las enzimas en voz alta, en orden, antes de abrir cada estado.") },
 { id: "gli", r: T("Glicose → Krebs", "Glucosa → Krebs"), d: T("<b>Glicoquinase</b> (fígado) ou <b>hexoquinase</b>, <b>PFK-1</b> (passo-chave), <b>piruvato quinase</b> (rende ATP), <b>piruvato desidrogenase</b> (já na mitocôndria) e <b>citrato sintase</b>, que junta acetil-CoA e oxalacetato.", "<b>Glucoquinasa</b> (hígado) o <b>hexoquinasa</b>, <b>PFK-1</b> (paso clave), <b>piruvato quinasa</b> (rinde ATP), <b>piruvato deshidrogenasa</b> (ya en la mitocondria) y <b>citrato sintasa</b>, que une acetil-CoA y oxalacetato.") },
 { id: "glg", r: T("Glicogênio → glicose", "Glucógeno → glucosa"), d: T("<b>Fosforilase</b> (ativada pela fosforilase quinase, que a PKA ativa) solta <b>glicose 1-fosfato</b>; a <b>fosfoglicomutase</b> passa o fosfato para o carbono 6; a <b>glicose 6-fosfatase</b> tira o fosfato e solta glicose livre (só no fígado).", "La <b>fosforilasa</b> (activada por la fosforilasa quinasa, que activa la PKA) libera <b>glucosa 1-fosfato</b>; la <b>fosfoglucomutasa</b> pasa el fosfato al carbono 6; la <b>glucosa 6-fosfatasa</b> quita el fosfato y libera glucosa libre (solo en el hígado).") },
 { id: "qf", r: T("Quinase x fosfatase", "Quinasa x fosfatasa"), d: T("<b>Quinase põe</b> fosfato (+P: glicoquinase). <b>Fosfatase tira</b> (−P: G6Pase). <b>Mutase muda</b> de lugar (↔P). A fosforilase usa fosfato inorgânico (+Pi) para cortar o glicogênio. Fosfor<b>ilase</b> quinase, nunca 'fosfatase quinase'.", "<b>Quinasa pone</b> fosfato (+P: glucoquinasa). <b>Fosfatasa quita</b> (−P: G6Pasa). <b>Mutasa cambia</b> de lugar (↔P). La fosforilasa usa fosfato inorgánico (+Pi) para cortar el glucógeno. Fosfor<b>ilasa</b> quinasa, nunca 'fosfatasa quinasa'.") }
 ], { cap: CAPF });
 }
 };

 const temas = [
 {
 id: "mbhb", n: "7.1",
 nome: T("Mioglobina e hemoglobina", "Mioglobina y hemoglobina"),
 curto: T("Mb e Hb", "Mb y Hb"),
 sub: T("Estrutura, curva de saturação, efeito Bohr, 2,3-BPG, hemoglobina fetal, CO, CO2 e G6PD", "Estructura, curva de saturación, efecto Bohr, 2,3-BPG, hemoglobina fetal, CO, CO2 y G6PD"),
 estudado: "2026-12-07",
 figuras: ["curvas", "tetramero", "co2", "hemacia"],
 aviso: T(
 "Montado a partir do PDF do professor e da sessão de voz de 07/12, sem releitura do PDF na hora de escrever o arquivo. A ligação da G6PD com a hemólise é conhecimento geral. Conferir os números (20 mmHg, 250 vezes, 85/5/10%, 3 a 8% em fumantes) direto no PDF 20. Mb y Hb.",
 "Armado a partir del PDF del profesor y de la sesión de voz del 07/12, sin releer el PDF al escribir el archivo. La relación de la G6PD con la hemólisis es conocimiento general. Confirmar los números (20 mmHg, 250 veces, 85/5/10%, 3 a 8% en fumadores) directo en el PDF 20. Mb y Hb."
 ),
 chave: T(
 "A mioglobina (monômero, hipérbole) guarda oxigênio no músculo. A hemoglobina (tetrâmero, sigmoide) transporta oxigênio e solta mais onde o pH cai, o CO2 e a temperatura sobem e há 2,3-BPG.",
 "La mioglobina (monómero, hipérbola) guarda oxígeno en el músculo. La hemoglobina (tetrámero, sigmoide) transporta oxígeno y suelta más donde el pH cae, el CO2 y la temperatura suben y hay 2,3-BPG."
 ),
 resumo: [
 [T("Mioglobina e hemoglobina", "Mioglobina y hemoglobina"), [
 T("A mioglobina guarda oxigênio no músculo. A hemoglobina transporta oxigênio no sangue: pega nos pulmões, solta nos tecidos e também leva H+ e CO2 dos tecidos ao pulmão.", "La mioglobina guarda oxígeno en el músculo. La hemoglobina transporta oxígeno en la sangre: lo toma en los pulmones, lo suelta en los tejidos y también lleva H+ y CO2 de los tejidos al pulmón."),
 T("O oxigênio dissolvido no plasma não basta, porque é pouco solúvel em água. Quase todo vai na hemoglobina dos glóbulos vermelhos.", "El oxígeno disuelto en el plasma no alcanza, porque es poco soluble en agua. Casi todo va en la hemoglobina de los glóbulos rojos."),
 T("Os dois usam o grupo heme, com Fe2+, que se une a uma molécula de O2. A mioglobina é um monômero (1 heme, 1 O2). A hemoglobina é um tetrâmero (4 globinas, 4 hemes, 4 O2).", "Los dos usan el grupo hemo, con Fe2+, que se une a una molécula de O2. La mioglobina es un monómero (1 hemo, 1 O2). La hemoglobina es un tetrámero (4 globinas, 4 hemos, 4 O2).")
 ]],
 [T("Curvas de saturação", "Curvas de saturación"), [
 T("Mioglobina: curva hiperbólica, alta afinidade, sem cooperatividade (é monômero). Só solta oxigênio quando a pO2 cai abaixo de cerca de 20 mmHg.", "Mioglobina: curva hiperbólica, alta afinidad, sin cooperatividad (es monómero). Solo suelta oxígeno cuando la pO2 cae por debajo de cerca de 20 mmHg."),
 T("Hemoglobina: curva sigmoide (em S), por cooperatividade entre as subunidades. O primeiro O2 se une fraco (estado T, baixa afinidade), muda a forma e facilita os seguintes (estado R, alta afinidade). Ao soltar, soltar um favorece soltar os outros.", "Hemoglobina: curva sigmoide (en S), por cooperatividad entre las subunidades. El primer O2 se une débil (estado T, baja afinidad), cambia la forma y facilita los siguientes (estado R, alta afinidad). Al soltar, soltar uno favorece soltar los otros.")
 ]],
 [T("O que desloca a curva para a direita", "Qué desplaza la curva a la derecha"), [
 T("Diminuem a afinidade pelo O2 e favorecem a liberação nos tecidos: CO2 alto, pH baixo, temperatura alta e 2,3-BPG.", "Disminuyen la afinidad por el O2 y favorecen la liberación en los tejidos: CO2 alto, pH bajo, temperatura alta y 2,3-BPG."),
 T("O pH baixo é o determinante mais potente. Efeito Bohr: nos tecidos ativos, CO2 e ácido láctico baixam o pH, os H+ se unem à hemoglobina e ela libera O2.", "El pH bajo es el determinante más potente. Efecto Bohr: en los tejidos activos, CO2 y ácido láctico bajan el pH, los H+ se unen a la hemoglobina y ella libera O2."),
 T("O 2,3-BPG se fixa no centro do tetrâmero, no estado T, e diminui a afinidade. Sobe na hipóxia, como na altitude.", "El 2,3-BPG se fija en el centro del tetrámero, en el estado T, y disminuye la afinidad. Sube en la hipoxia, como en la altitud.")
 ]],
 [T("Hemoglobina fetal", "Hemoglobina fetal"), [
 T("A hemoglobina fetal não se une ao 2,3-BPG, então tem mais afinidade pelo O2 e a curva fica à esquerda da adulta.", "La hemoglobina fetal no se une al 2,3-BPG, entonces tiene más afinidad por el O2 y la curva queda a la izquierda de la adulta."),
 T("Assim o O2 passa da hemoglobina da mãe para a do feto pela placenta.", "Así el O2 pasa de la hemoglobina de la madre a la del feto por la placenta.")
 ]],
 [T("Monóxido de carbono, CO2 e meta-hemoglobina", "Monóxido de carbono, CO2 y metahemoglobina"), [
 T("O CO se une ao ferro do heme com afinidade 250 vezes maior que o O2 (a comparação é com o O2, não com o CO2). Altamente tóxico.", "El CO se une al hierro del hemo con afinidad 250 veces mayor que el O2 (la comparación es con el O2, no con el CO2). Altamente tóxico."),
 T("Se o CO ocupa uma ou duas subunidades, as outras ganham muito mais afinidade pelo O2: a hemoglobina capta O2 no pulmão, mas solta muito pouco nos tecidos. Carboxi-hemoglobina: menos de 1% normalmente, 3 a 8% em fumantes.", "Si el CO ocupa una o dos subunidades, las otras ganan mucha más afinidad por el O2: la hemoglobina capta O2 en el pulmón, pero suelta muy poco en los tejidos. Carboxihemoglobina: menos del 1% normalmente, 3 a 8% en fumadores."),
 T("CO2 dos tecidos ao pulmão: 85% como bicarbonato, 5% dissolvido no plasma e 10% ligado à hemoglobina (nas pontas amino das globinas). A anidrase carbônica forma ácido carbônico, que se separa em H+ e bicarbonato.", "CO2 de los tejidos al pulmón: 85% como bicarbonato, 5% disuelto en el plasma y 10% unido a la hemoglobina (en los extremos amino de las globinas). La anhidrasa carbónica forma ácido carbónico, que se separa en H+ y bicarbonato."),
 T("Às vezes o O2 oxida o Fe2+ para Fe3+ e forma a meta-hemoglobina, que não carrega O2. A citocromo b5 redutase repara, devolvendo um elétron ao ferro.", "A veces el O2 oxida el Fe2+ a Fe3+ y forma la metahemoglobina, que no transporta O2. La citocromo b5 reductasa repara, devolviendo un electrón al hierro.")
 ]],
 [T("Ligação com a G6PD (conhecimento geral)", "Relación con la G6PD (conocimiento general)"), [
 T("Sem G6PD (via das pentoses) falta NADPH. Sem NADPH não se regenera o glutation reduzido, que protege o glóbulo vermelho do peróxido de hidrogênio.", "Sin G6PD (vía de las pentosas) falta NADPH. Sin NADPH no se regenera el glutatión reducido, que protege al glóbulo rojo del peróxido de hidrógeno."),
 T("Resultado: anemia hemolítica, com crises por remédios, infecções ou fava (favismo).", "Resultado: anemia hemolítica, con crisis por fármacos, infecciones o habas (favismo).")
 ]]
 ],
 memo: [
 ["Mb", ">", T("monômero, hipérbole, guarda", "monómero, hipérbola, guarda")],
 ["Hb", ">", T("tetrâmero, S, entrega", "tetrámero, S, entrega")],
 [T("#Direita:", "#Derecha:"), "CO2", "+", "H+", "+", T("temperatura", "temperatura"), "+", "2,3-BPG", ">", T("solta O2", "suelta O2")],
 [T("HbF", "HbF"), ">", T("sem 2,3-BPG", "sin 2,3-BPG"), ">", T("esquerda", "izquierda")],
 ["CO", ">", T("250 vezes o O2", "250 veces el O2")]
 ],
 mapa: { c: T("Mioglobina|e hemoglobina", "Mioglobina|y hemoglobina"), r: [
 { t: T("Estrutura", "Estructura"), f: [T("Mb monômero", "Mb monómero"), T("Hb tetrâmero", "Hb tetrámero"), T("Heme com Fe2+", "Hemo con Fe2+")] },
 { t: T("Curvas", "Curvas"), f: [T("Mb hipérbole", "Mb hipérbola"), T("Hb sigmoide, cooperatividade", "Hb sigmoide, cooperatividad"), T("Estados T e R", "Estados T y R")] },
 { t: T("Desvio à direita", "Desvío a la derecha"), f: [T("CO2, H+ (Bohr)", "CO2, H+ (Bohr)"), T("Temperatura", "Temperatura"), T("2,3-BPG", "2,3-BPG")] },
 { t: T("Situações", "Situaciones"), f: [T("HbF à esquerda", "HbF a la izquierda"), T("CO", "CO"), T("Meta-Hb e G6PD", "Meta-Hb y G6PD")] }
 ] },
 guiada: {
 q: T("Por que o músculo em exercício recebe mais oxigênio da hemoglobina?", "¿Por qué el músculo en ejercicio recibe más oxígeno de la hemoglobina?"),
 dicas: [
 T("O músculo em exercício está mais quente e mais ácido.", "El músculo en ejercicio está más caliente y más ácido."),
 T("Para que lado a curva da hemoglobina se desloca com CO2 alto, pH baixo e temperatura alta?", "¿Hacia qué lado se desplaza la curva de la hemoglobina con CO2 alto, pH bajo y temperatura alta?"),
 T("O que acontece com a afinidade pelo O2?", "¿Qué ocurre con la afinidad por el O2?")
 ],
 r: T("A curva se desloca para a direita (efeito Bohr): a afinidade pelo O2 cai e a hemoglobina solta mais O2 justamente onde o tecido mais precisa.", "La curva se desplaza a la derecha (efecto Bohr): la afinidad por el O2 cae y la hemoglobina suelta más O2 justo donde el tejido más lo necesita.")
 },
 quiz: [
 { q: T("Qual afirmação sobre a hemoglobina fetal está certa?", "¿Qué afirmación sobre la hemoglobina fetal es correcta?"),
 o: [
 T("Não se une ao 2,3-BPG e tem mais afinidade pelo O2", "No se une al 2,3-BPG y tiene más afinidad por el O2"),
 T("Une-se mais ao 2,3-BPG e tem menos afinidade", "Se une más al 2,3-BPG y tiene menos afinidad"),
 T("Tem a mesma curva que a do adulto", "Tiene la misma curva que la del adulto"),
 T("Tem curva hiperbólica", "Tiene curva hiperbólica")
 ], c: 0,
 e: T("A certa é a primeira: a curva fica à esquerda e favorece a passagem de O2 da mãe para o feto.", "La correcta es la primera: la curva queda a la izquierda y favorece el paso de O2 de la madre al feto.") },
 { q: T("Por que o CO é tão perigoso?", "¿Por qué el CO es tan peligroso?"),
 o: [
 T("Afinidade 250 vezes maior que o O2 e a Hb restante solta pouco O2 nos tecidos", "Afinidad 250 veces mayor que el O2 y la Hb restante suelta poco O2 en los tejidos"),
 T("Afinidade 250 vezes maior que o CO2", "Afinidad 250 veces mayor que el CO2"),
 T("Oxida o ferro para Fe3+", "Oxida el hierro a Fe3+"),
 T("Destrói o heme", "Destruye el hemo")
 ], c: 0, d: 1,
 e: T("A certa é a primeira. A segunda é a tentadora: a comparação é com o O2, não com o CO2. A terceira descreve a meta-hemoglobina.", "La correcta es la primera. La segunda es la tentadora: la comparación es con el O2, no con el CO2. La tercera describe la metahemoglobina.") },
 { q: T("Qual é a principal forma de transporte do CO2 dos tecidos ao pulmão?", "¿Cuál es la principal forma de transporte del CO2 de los tejidos al pulmón?"),
 o: [T("Bicarbonato, 85%", "Bicarbonato, 85%"), T("Dissolvido no plasma, 85%", "Disuelto en el plasma, 85%"), T("Ligado à hemoglobina, 85%", "Unido a la hemoglobina, 85%"), T("Como carboxi-hemoglobina", "Como carboxihemoglobina")], c: 0,
 e: T("A certa é a primeira: 85% bicarbonato, 5% dissolvido, 10% ligado à hemoglobina. A anidrase carbônica faz o ácido carbônico.", "La correcta es la primera: 85% bicarbonato, 5% disuelto, 10% unido a la hemoglobina. La anhidrasa carbónica forma el ácido carbónico.") }
 ],
 termos: [["cooperatividade", "cooperatividad"], ["efeito Bohr", "efecto Bohr"], ["2,3-BPG", "2,3-BPG"], ["meta-hemoglobina", "metahemoglobina"], ["anidrase carbônica", "anhidrasa carbónica"]],
 erro: T("Dizer que o CO tem 250 vezes a afinidade do CO2 (é do O2), ou trocar NADPH por NADH na G6PD.", "Decir que el CO tiene 250 veces la afinidad del CO2 (es del O2), o cambiar NADPH por NADH en la G6PD.")
 },
 {
 id: "cadeias", n: "7.2",
 nome: T("Cadeias de revisão", "Cadenas de repaso"),
 curto: T("Cadeias", "Cadenas"),
 sub: T("Glicólise até o Krebs, glicogenólise e os nomes que mais se trocam", "Glucólisis hasta el Krebs, glucogenólisis y los nombres que más se confunden"),
 estudado: "2026-12-07",
 figuras: ["cadeias"],
 aviso: T(
 "Conhecimento geral de bioquímica, treinado na sessão de 07/12 com a Raquel. A fosfoglicerato quinase e a fosfoglicomutase vêm de conhecimento geral. Conferir com o livro e com a professora.",
 "Conocimiento general de bioquímica, practicado en la sesión del 07/12 con Raquel. La fosfoglicerato quinasa y la fosfoglucomutasa vienen de conocimiento general. Confirmar con el libro y con la profesora."
 ),
 chave: T(
 "Quinase põe fosfato e fosfatase tira. Decorar as cadeias na ordem das enzimas evita as trocas mais comuns.",
 "Quinasa pone fosfato y fosfatasa quita. Memorizar las cadenas en el orden de las enzimas evita las confusiones más comunes."
 ),
 resumo: [
 [T("Glicose até o Krebs", "Glucosa hasta el Krebs"), [
 T("Glicoquinase (fígado) ou hexoquinase (outros tecidos): glicose vira glicose 6-fosfato.", "Glucoquinasa (hígado) o hexoquinasa (otros tejidos): la glucosa se convierte en glucosa 6-fosfato."),
 T("Fosfofrutoquinase-1: frutose 6-fosfato vira frutose 1,6-bifosfato (passo-chave).", "Fosfofructoquinasa-1: fructosa 6-fosfato se convierte en fructosa 1,6-bifosfato (paso clave)."),
 T("Piruvato quinase: PEP vira piruvato e rende ATP (a fosfoglicerato quinase rende o outro, conhecimento geral).", "Piruvato quinasa: PEP se convierte en piruvato y rinde ATP (la fosfoglicerato quinasa rinde el otro, conocimiento general)."),
 T("Piruvato desidrogenase (mitocôndria): piruvato vira acetil-CoA. Citrato sintase: acetil-CoA + oxalacetato viram citrato.", "Piruvato deshidrogenasa (mitocondria): piruvato se convierte en acetil-CoA. Citrato sintasa: acetil-CoA + oxalacetato forman citrato.")
 ]],
 [T("Glicogênio até a glicose livre", "Glucógeno hasta la glucosa libre"), [
 T("Glicogênio fosforilase, glicose 1-fosfato, fosfoglicomutase, glicose 6-fosfato, glicose 6-fosfatase, glicose livre.", "Glucógeno fosforilasa, glucosa 1-fosfato, fosfoglucomutasa, glucosa 6-fosfato, glucosa 6-fosfatasa, glucosa libre."),
 T("O produto direto da fosforilase é a glicose 1-fosfato, com o fosfato no carbono 1.", "El producto directo de la fosforilasa es la glucosa 1-fosfato, con el fosfato en el carbono 1."),
 T("Quem ativa a fosforilase quinase é a PKA (glucagon: Gs, adenilato ciclase, AMPc, PKA).", "Quien activa la fosforilasa quinasa es la PKA (glucagón: Gs, adenilato ciclasa, AMPc, PKA).")
 ]],
 [T("Nomes que mais se trocam", "Nombres que más se confunden"), [
 T("Fosforilase quinase (põe fosfato), não fosfatase quinase.", "Fosforilasa quinasa (pone fosfato), no fosfatasa quinasa."),
 T("Glicogenólise quebra, glicogênese faz. ACC é da gordura, PEPCK é da glicose nova.", "Glucogenólisis rompe, glucogénesis hace. ACC es de la grasa, PEPCK es de la glucosa nueva."),
 T("PDK1 é a enfermeira e a Akt é a trabalhadora: PI3K faz PIP2 virar PIP3, que chama as duas para a membrana.", "PDK1 es la enfermera y la Akt es la trabajadora: PI3K convierte PIP2 en PIP3, que llama a las dos a la membrana."),
 T("NADPH (pentoses) não é NADH (glicólise e Krebs).", "NADPH (pentosas) no es NADH (glucólisis y Krebs).")
 ]]
 ],
 memo: [
 ["GK/HK", ">", "PFK-1", ">", "PK", ">", "PDH", ">", T("citrato sintase", "citrato sintasa")],
 [T("Fosforilase", "Fosforilasa"), ">", "G1P", ">", "G6P", ">", "G6Pase", ">", T("glicose", "glucosa")],
 [T("Quinase põe", "Quinasa pone"), ",", T("fosfatase tira", "fosfatasa quita")]
 ],
 mapa: { c: T("Cadeias|de revisão", "Cadenas|de repaso"), r: [
 { t: T("Glicólise a Krebs", "Glucólisis a Krebs"), f: [T("GK/HK, PFK-1, PK", "GK/HK, PFK-1, PK"), T("PDH", "PDH"), T("Citrato sintase", "Citrato sintasa")] },
 { t: T("Glicogenólise", "Glucogenólisis"), f: [T("Fosforilase quinase (PKA)", "Fosforilasa quinasa (PKA)"), T("Fosforilase, G1P", "Fosforilasa, G1P"), T("Mutase, G6Pase", "Mutasa, G6Pasa")] }
 ] },
 guiada: {
 q: T("Qual é o produto direto da glicogênio fosforilase, e que enzimas faltam até a glicose livre?", "¿Cuál es el producto directo de la glucógeno fosforilasa, y qué enzimas faltan hasta la glucosa libre?"),
 dicas: [
 T("A fosforilase usa fosfato inorgânico.", "La fosforilasa usa fosfato inorgánico."),
 T("Esse fosfato fica em qual carbono?", "¿En qué carbono queda ese fosfato?"),
 T("Uma mutase muda o fosfato de lugar, e uma fosfatase o tira.", "Una mutasa cambia el fosfato de lugar, y una fosfatasa lo quita.")
 ],
 r: T("Glicose 1-fosfato. Depois a fosfoglicomutase faz glicose 6-fosfato e a glicose 6-fosfatase tira o fosfato e solta glicose livre.", "Glucosa 1-fosfato. Después la fosfoglucomutasa hace glucosa 6-fosfato y la glucosa 6-fosfatasa quita el fosfato y suelta glucosa libre.")
 },
 quiz: [
 { q: T("Qual enzima põe fosfato na glicose, no fígado, só com glicose alta?", "¿Qué enzima pone fosfato a la glucosa, en el hígado, solo con glucosa alta?"),
 o: [T("Hexoquinase", "Hexoquinasa"), T("Glicoquinase", "Glucoquinasa"), T("Glicose 6-fosfatase", "Glucosa 6-fosfatasa"), T("Fosforilase", "Fosforilasa")], c: 1,
 e: T("A certa é a segunda. A hexoquinase é dos outros tecidos, e a fosfatase tira o fosfato.", "La correcta es la segunda. La hexoquinasa es de los otros tejidos, y la fosfatasa quita el fosfato.") },
 { q: T("Qual é o produto direto da glicogênio fosforilase?", "¿Cuál es el producto directo de la glucógeno fosforilasa?"),
 o: [T("Glicose livre", "Glucosa libre"), T("Glicose 6-fosfato", "Glucosa 6-fosfato"), T("Glicose 1-fosfato", "Glucosa 1-fosfato"), T("Frutose 6-fosfato", "Fructosa 6-fosfato")], c: 2, d: 1,
 e: T("A certa é a terceira. A segunda é a tentadora, porque vem depois da mutase.", "La correcta es la tercera. La segunda es la tentadora, porque viene después de la mutasa.") },
 { q: T("Qual enzima transforma o piruvato em acetil-CoA na mitocôndria?", "¿Qué enzima transforma el piruvato en acetil-CoA en la mitocondria?"),
 o: [T("Piruvato quinase", "Piruvato quinasa"), T("Piruvato carboxilase", "Piruvato carboxilasa"), T("Piruvato desidrogenase", "Piruvato deshidrogenasa"), T("Citrato sintase", "Citrato sintasa")], c: 2,
 e: T("A certa é a terceira. A carboxilase faz oxalacetato e a citrato sintase junta acetil-CoA com oxalacetato.", "La correcta es la tercera. La carboxilasa hace oxalacetato y la citrato sintasa une acetil-CoA con oxalacetato.") }
 ],
 termos: [["glicoquinase", "glucoquinasa"], ["fosfoglicomutase", "fosfoglucomutasa"], ["citrato sintase", "citrato sintasa"]],
 erro: T("Chamar a quinase de fosfatase, ou dizer que o produto da fosforilase é glicose livre.", "Llamar a la quinasa fosfatasa, o decir que el producto de la fosforilasa es glucosa libre.")
 }
 ];

 const cartoes = [
 ["mbhb", 0, T("Mioglobina ou hemoglobina: qual é monômero e qual guarda O2?", "Mioglobina o hemoglobina: ¿cuál es monómero y cuál guarda O2?"), T("Mioglobina: monômero, guarda O2 no músculo. Hemoglobina: tetrâmero, transporta.", "Mioglobina: monómero, guarda O2 en el músculo. Hemoglobina: tetrámero, transporta.")],
 ["mbhb", 0, T("Por que a curva da Hb é sigmoide e a da Mb hiperbólica?", "¿Por qué la curva de la Hb es sigmoide y la de la Mb hiperbólica?"), T("Hb tem cooperatividade entre 4 subunidades. Mb é monômero, sem cooperatividade.", "La Hb tiene cooperatividad entre 4 subunidades. La Mb es monómero, sin cooperatividad.")],
 ["mbhb", 1, T("O que desloca a curva da Hb para a direita?", "¿Qué desplaza la curva de la Hb a la derecha?"), T("CO2 alto, pH baixo, temperatura alta e 2,3-BPG. Solta mais O2 nos tecidos (efeito Bohr).", "CO2 alto, pH bajo, temperatura alta y 2,3-BPG. Suelta más O2 en los tejidos (efecto Bohr).")],
 ["mbhb", 1, T("Por que a hemoglobina fetal tem curva à esquerda?", "¿Por qué la hemoglobina fetal tiene curva a la izquierda?"), T("Não se une ao 2,3-BPG, então tem mais afinidade por O2 e o recebe da mãe pela placenta.", "No se une al 2,3-BPG, entonces tiene más afinidad por O2 y lo recibe de la madre por la placenta.")],
 ["mbhb", 0, T("CO: afinidade e efeito sobre a liberação de O2?", "CO: ¿afinidad y efecto sobre la liberación de O2?"), T("250 vezes a do O2. As outras subunidades ganham afinidade e a Hb solta pouco O2 nos tecidos.", "250 veces la del O2. Las otras subunidades ganan afinidad y la Hb suelta poco O2 en los tejidos.")],
 ["mbhb", 1, T("Como o CO2 viaja dos tecidos ao pulmão?", "¿Cómo viaja el CO2 de los tejidos al pulmón?"), T("85% bicarbonato, 5% dissolvido, 10% ligado à Hb. A anidrase carbônica forma o ácido carbônico.", "85% bicarbonato, 5% disuelto, 10% unido a la Hb. La anhidrasa carbónica forma el ácido carbónico.")],
 ["mbhb", 0, T("Meta-hemoglobina: o que é e quem repara?", "Metahemoglobina: ¿qué es y quién repara?"), T("Hb com Fe3+, não carrega O2. A citocromo b5 redutase devolve um elétron ao ferro.", "Hb con Fe3+, no transporta O2. La citocromo b5 reductasa devuelve un electrón al hierro.")],
 ["mbhb", 1, T("G6PD: o que falta e por que a hemácia se rompe?", "G6PD: ¿qué falta y por qué se rompe el eritrocito?"), T("NADPH. Sem glutation reduzido, o peróxido de hidrogênio rompe o glóbulo vermelho (anemia hemolítica).", "NADPH. Sin glutatión reducido, el peróxido de hidrógeno rompe el glóbulo rojo (anemia hemolítica).")],
 ["cadeias", 0, T("Cadeia da glicose até o Krebs, só as enzimas?", "¿Cadena de la glucosa hasta el Krebs, solo las enzimas?"), T("Glicoquinase/hexoquinase, PFK-1, piruvato quinase, piruvato desidrogenase, citrato sintase.", "Glucoquinasa/hexoquinasa, PFK-1, piruvato quinasa, piruvato deshidrogenasa, citrato sintasa.")],
 ["cadeias", 0, T("Cadeia da glicogenólise até a glicose livre?", "¿Cadena de la glucogenólisis hasta la glucosa libre?"), T("Fosforilase, G1P, fosfoglicomutase, G6P, glicose 6-fosfatase, glicose livre.", "Fosforilasa, G1P, fosfoglucomutasa, G6P, glucosa 6-fosfatasa, glucosa libre.")],
 ["cadeias", 1, T("Quem ativa a fosforilase quinase?", "¿Quién activa la fosforilasa quinasa?"), T("A PKA (glucagon: Gs, adenilato ciclase, AMPc, PKA).", "La PKA (glucagón: Gs, adenilato ciclasa, AMPc, PKA).")],
 ["cadeias", 1, T("Quinase ou fosfatase: quem põe e quem tira fosfato?", "Quinasa o fosfatasa: ¿quién pone y quién quita fosfato?"), T("Quinase põe. Fosfatase tira.", "Quinasa pone. Fosfatasa quita.")],
 ["cadeias", 0, T("PDK1 e Akt: quem é a enfermeira e quem é a trabalhadora?", "PDK1 y Akt: ¿quién es la enfermera y quién la trabajadora?"), T("PDK1 é a enfermeira e a Akt é a trabalhadora. O PIP3 as chama para a membrana.", "PDK1 es la enfermera y la Akt es la trabajadora. El PIP3 las llama a la membrana.")]
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "hemoglobina",
 nome: T("Mioglobina, hemoglobina e cadeias de revisão", "Mioglobina, hemoglobina y cadenas de repaso"),
 curto: T("Hb e cadeias", "Hb y cadenas"),
 fonte: "PDF 20. Mb y Hb e sessão de voz de 07/12/2026",
 temas,
 pendentes: [
 T("Conferir os números da hemoglobina direto no PDF 20. Mb y Hb", "Confirmar los números de la hemoglobina directo en el PDF 20. Mb y Hb"),
 T("Heme e ferro (unidade 19) e icterícia hepática, ainda parciais", "Hemo y hierro (unidad 19) e ictericia hepática, aún parciales")
 ],
 nota: null
 }
 };
});
