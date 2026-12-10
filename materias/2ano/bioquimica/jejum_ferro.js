/* Bioquímica (2º ano), unidade Jejum de 3 dias (integração) e Ferro. Criado em 08/12/2026.
 Fonte: respostas da Raquel e correções da sessão de voz de 08/12 (simulado, questão 1) e a unidade 19 (Hierro y Metabolismo del Hemo) só como lembrete de sessão anterior. O que não vem do material do professor está marcado como conhecimento geral no aviso de cada tema.
 Pedido da Raquel em 08/12/2026 (atualizar o Atlas para o Pedro).
 DESTINO: materias/2ano/bioquimica/jejum_ferro.js
 ANTES DE PUBLICAR: em materias/indice.js, na matéria bioquimica, acrescentar "materias/2ano/bioquimica/jejum_ferro.js" depois de hemoglobina.js (que vem depois de saldo_atp.js, que vem depois de enzimas_vias_v2).
 Figuras (5 esquemas) acrescentadas em 10/12/2026 e testadas no navegador. Cartões: só acrescentar no fim, nunca reordenar. O segundo número do cartão: 1 = veio de erro da Raquel na sessão, 0 = revisão geral. */
window.registrarUnidade("bioquimica", "jejum_ferro", 8, (T, U, H) => {
 /* ===== figuras (esquemas próprios em SVG). Peças em _base.js (H). Acrescentadas em 10/12/2026. ===== */
 const { tx, g, caixa, seta, svg, no, selo, xis } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}</style>`;
 const figuras = {
 /* 8.1 combustível ao longo de 3 dias */
 jejumTempo: () => {
 const px = h => 52 + h * (288 / 72), py = v => 210 - v * 170;
 const linha = (f, cls, extra) => { let d = ""; for (let h = 0; h <= 72; h += 1.5) d += (h ? "L" : "M") + px(h).toFixed(1) + " " + py(f(h)).toFixed(1); return `<path class="ln ${cls}" d="${d}" ${extra || ""}/>`; };
 const sig = (h, c, k) => 1 / (1 + Math.exp(-(h - c) / k));
 const glg = h => 0.95 * (1 - sig(h, 14, 3.5)), neo = h => 0.15 + 0.7 * sig(h, 12, 4) - 0.25 * sig(h, 56, 7), cet = h => 0.04 + 0.82 * sig(h, 46, 8);
 const corpo = ESTILO + `<path d="M52 36V210H340" stroke="var(--line)" stroke-width="2" fill="none"/>` +
 [0, 24, 48, 72].map((h, i) => `<path d="M${px(h)} 36V210" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="3 4"/>` + tx(px(h), 228, i ? T("dia ", "día ") + i : T("comeu", "comió"), { a: i ? "middle" : "start", c: "mut" })).join("") +
 tx(8, 26, T("quanto cada fonte pesa (qualitativo)", "cuánto pesa cada fuente (cualitativo)"), { c: "mut" }) +
 g("d1 tudo", linha(glg, "k-am") + tx(px(3), py(.98) - 2, T("glicogênio do fígado", "glucógeno del hígado"), { c: "t-am" })) +
 g("d2 tudo", linha(neo, "k-gr") + tx(px(26), py(.88) - 4, T("gliconeogênese", "gluconeogénesis"), { c: "t-gr" })) +
 g("d3 tudo", linha(cet, "k-vi") + tx(px(70), py(.9) - 8, T("cetonas", "cetonas"), { a: "end", c: "t-vi" })) +
 g("", `<path d="M${px(0)} 36H${px(24)}V210H${px(0)}Z" fill="var(--am)" opacity=".10"/>`, "d1") +
 g("", `<path d="M${px(12)} 36H${px(48)}V210H${px(12)}Z" fill="var(--gr)" opacity=".10"/>`, "d2") +
 g("", `<path d="M${px(40)} 36H${px(72)}V210H${px(40)}Z" fill="var(--vi)" opacity=".10"/>`, "d3");
 return U.estados(T("Três dias sem comer", "Tres días sin comer"), svg(236, T("No primeiro dia a glicose vem do glicogênio do fígado; depois a gliconeogênese assume; no terceiro dia sobem os corpos cetônicos", "El primer día la glucosa viene del glucógeno del hígado; después asume la gluconeogénesis; al tercer día suben los cuerpos cetónicos"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Três fases que se sobrepõem. A glicemia fica baixa, mas <b>mantida</b> o tempo todo: primeiro pelo glicogênio, depois pela gliconeogênese. As cetonas poupam glicose e proteína.", "Tres fases que se superponen. La glucemia queda baja, pero <b>mantenida</b> todo el tiempo: primero por el glucógeno, después por la gluconeogénesis. Las cetonas ahorran glucosa y proteína.") },
 { id: "d1", r: T("Dia 1", "Día 1"), d: T("<b>Glicogenólise</b>: PKA, fosforilase quinase, glicogênio fosforilase, glicose 1-fosfato, mutase, G6P, glicose 6-fosfatase, glicose no sangue. O glicogênio do fígado dura <b>cerca de um dia</b>.", "<b>Glucogenólisis</b>: PKA, fosforilasa quinasa, glucógeno fosforilasa, glucosa 1-fosfato, mutasa, G6P, glucosa 6-fosfatasa, glucosa en sangre. El glucógeno del hígado dura <b>cerca de un día</b>.") },
 { id: "d2", r: T("Dias 1 a 2", "Días 1 a 2"), d: T("<b>Gliconeogênese</b> com lactato, alanina e glicerol: piruvato carboxilase, PEPCK, frutose 1,6-bisfosfatase e glicose 6-fosfatase. Ao mesmo tempo, a lipólise fornece ácidos graxos para a energia do fígado.", "<b>Gluconeogénesis</b> con lactato, alanina y glicerol: piruvato carboxilasa, PEPCK, fructosa 1,6-bisfosfatasa y glucosa 6-fosfatasa. A la vez, la lipólisis aporta ácidos grasos para la energía del hígado.") },
 { id: "d3", r: T("Dia 3", "Día 3"), d: T("Sobra acetil-CoA e sobem os <b>corpos cetônicos</b>. O cérebro passa a usar cetonas, gasta menos glicose, e o corpo degrada menos proteína: a gliconeogênese pode diminuir. Cetose fisiológica, não cetoacidose.", "Sobra acetil-CoA y suben los <b>cuerpos cetónicos</b>. El cerebro pasa a usar cetonas, gasta menos glucosa, y el cuerpo degrada menos proteína: la gluconeogénesis puede bajar. Cetosis fisiológica, no cetoacidosis.") }
 ], { cap: H.QUAL + T("Tempos aproximados (conhecimento geral). ", "Tiempos aproximados (conocimiento general). ") + H.AVISO });
 },
 /* 8.1 os órgãos conversam no jejum */
 orgaos: () => {
 const org = (x, y, w, h, cor, nome, l2) => `<rect class="f-${cor}" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>` + tx(x + w / 2, y + 20, nome, { a: "middle" }) + (l2 ? tx(x + w / 2, y + 36, l2, { a: "middle", c: "mut" }) : "");
 const corpo = ESTILO +
 caixa(110, 6, 140, 40, "bl", T("glucagon ↑ · insulina ↓", "glucagón ↑ · insulina ↓"), T("cortisol ↑", "cortisol ↑")) +
 org(110, 104, 140, 92, "am", T("fígado", "hígado"), T("glicogênio · gliconeo.", "glucógeno · gluconeo.")) +
 tx(180, 160, T("cetogênese", "cetogénesis"), { a: "middle", c: "mut" }) + tx(180, 176, T("(não usa cetonas)", "(no usa cetonas)"), { a: "middle", c: "mut" }) +
 org(8, 70, 88, 64, "rs", T("adipócito", "adipocito"), "LHS") +
 org(264, 70, 88, 64, "sur", T("músculo", "músculo"), T("proteólise", "proteólisis")) +
 org(8, 232, 88, 56, "vi", T("cérebro", "cerebro")) +
 org(264, 232, 88, 56, "sur", T("rim", "riñón")) +
 /* gordura */
 g("d2 d3 tudo", seta("M96 96H108", "ink") + tx(52, 152, T("ácido graxo", "ácido graso"), { a: "middle", c: "mut" }) + tx(52, 166, T("(na albumina)", "(en albúmina)"), { a: "middle", c: "mut" }) + tx(52, 184, T("+ glicerol", "+ glicerol"), { a: "middle", c: "mut" })) +
 /* proteína */
 g("d2 tudo", seta("M264 96H252", "ink") + tx(308, 150, "alanina →", { a: "middle", c: "mut" }) + tx(308, 166, T("fígado", "hígado"), { a: "middle", c: "mut" }) +
 seta("M308 136V228", "ink") + tx(300, 196, T("glutamina", "glutamina"), { a: "end", c: "mut" })) +
 g("d2 d3 tudo", tx(308, 304, T("glicose + NH₄⁺", "glucosa + NH₄⁺"), { a: "middle", c: "mut" })) +
 /* glicose ao cérebro */
 g("d1 d2 tudo", seta("M140 198L80 230", "gr") + tx(88, 212, T("glicose", "glucosa"), { a: "end", c: "t-gr" })) +
 /* cetonas ao cérebro */
 g("d3 tudo", seta("M180 198V250H100", "vi") + tx(180, 274, T("cetonas: cérebro,", "cetonas: cerebro,"), { a: "middle", c: "t-vi" }) + tx(180, 290, T("músculo e coração", "músculo y corazón"), { a: "middle", c: "t-vi" })) +
 seta("M180 48V102", "ink") +
 g("", tx(180, 82, T("PKA: glicogenólise", "PKA: glucogenólisis"), { a: "middle", c: "t-am" }), "d1") +
 g("", tx(180, 82, T("PKA: gliconeogênese", "PKA: gluconeogénesis"), { a: "middle", c: "t-gr" }), "d2") +
 g("", tx(180, 82, T("ACC ↓ · CPT-1 livre", "ACC ↓ · CPT-1 libre"), { a: "middle", c: "t-vi" }), "d3");
 return U.estados(T("Quem manda o quê no jejum", "Quién manda qué en el ayuno"), svg(312, T("No jejum o adipócito manda ácidos graxos e glicerol, o músculo manda alanina ao fígado e glutamina ao rim, o fígado faz glicose e cetonas e o cérebro passa a usar cetonas", "En el ayuno el adipocito manda ácidos grasos y glicerol, el músculo manda alanina al hígado y glutamina al riñón, el hígado hace glucosa y cetonas y el cerebro pasa a usar cetonas"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("O <b>fígado</b> é a fábrica: recebe glicerol, alanina e ácidos graxos e devolve <b>glicose</b> e <b>cetonas</b>. O adipócito e o músculo são os fornecedores; o cérebro, o principal cliente.", "El <b>hígado</b> es la fábrica: recibe glicerol, alanina y ácidos grasos y devuelve <b>glucosa</b> y <b>cetonas</b>. El adipocito y el músculo son los proveedores; el cerebro, el principal cliente.") },
 { id: "d1", r: T("Dia 1", "Día 1"), d: T("O glucagon, pela PKA, solta a glicose do <b>glicogênio do fígado</b>. Ainda não precisa de muita gordura nem de proteína.", "El glucagón, por la PKA, libera la glucosa del <b>glucógeno del hígado</b>. Todavía no necesita mucha grasa ni proteína.") },
 { id: "d2", r: T("Dia 2", "Día 2"), d: T("Glicogênio acabando. A <b>lipase hormônio-sensível</b> solta ácidos graxos (na albumina, não no VLDL) e glicerol. Insulina baixa e cortisol alto fazem o músculo soltar <b>alanina</b> (fígado) e <b>glutamina</b> (rim). Tudo vira glicose.", "El glucógeno se termina. La <b>lipasa hormono-sensible</b> libera ácidos grasos (en albúmina, no en VLDL) y glicerol. Insulina baja y cortisol alto hacen que el músculo libere <b>alanina</b> (hígado) y <b>glutamina</b> (riñón). Todo pasa a glucosa.") },
 { id: "d3", r: T("Dia 3", "Día 3"), d: T("A PKA inibe a ACC, a CPT-1 fica livre, sobra acetil-CoA e o fígado faz <b>cetonas</b>, que ele mesmo não usa (sem tioforase). Cérebro, músculo e coração usam. O cérebro poupa glicose e o músculo poupa proteína.", "La PKA inhibe la ACC, la CPT-1 queda libre, sobra acetil-CoA y el hígado hace <b>cetonas</b>, que él mismo no usa (sin tioforasa). Cerebro, músculo y corazón usan. El cerebro ahorra glucosa y el músculo ahorra proteína.") }
 ], { cap: CAPF });
 },
 /* 8.1 por que sobra acetil-CoA e como vira cetona */
 cetogenese: () => {
 const corpo = ESTILO + `<rect class="f-sunk" x="8" y="8" width="344" height="250" rx="22"/>` + tx(340, 26, T("mitocôndria do fígado", "mitocondria del hígado"), { a: "end", c: "mut" }) +
 no(80, 46, 104, "vi", "acetil-CoA") + tx(80, 78, T("(da β-oxidação)", "(de la β-oxidación)"), { a: "middle", c: "mut" }) +
 /* o caminho fechado para o Krebs */
 g("oaa tudo", no(250, 66, 104, "sur", T("oxalacetato", "oxalacetato")) +
 `<path class="ln k-mut" d="M132 46H196V60" stroke-dasharray="4 4"/>` + xis(196, 46) + tx(196, 34, T("citrato?", "¿citrato?"), { a: "middle", c: "t-rd" }) +
 `<path class="ln k-rd" d="M250 80V112" marker-end="url(#ah-ink)"/>` + no(250, 126, 108, "sur", "PEPCK → glicose") + tx(306, 100, T("puxado", "tirado"), { c: "t-rd" }) +
 `<path class="ln k-rd" d="M302 66H330V160" marker-end="url(#ah-ink)"/>` + tx(338, 182, T("malato", "malato"), { a: "end", c: "t-rd" }) + tx(338, 198, "(NADH ↑)", { a: "end", c: "t-rd" })) +
 /* a fábrica de cetonas */
 g("cet tudo", seta("M80 60V100", "gr") + no(80, 114, 120, "sur", T("acetoacetil-CoA", "acetoacetil-CoA")) +
 seta("M80 128V150", "gr") + tx(92, 143, T("HMG-CoA sintase ★", "HMG-CoA sintasa ★"), { c: "t-gr" }) + no(80, 164, 90, "sur", "HMG-CoA") +
 seta("M80 178V200", "gr") + tx(92, 193, T("liase", "liasa"), { c: "t-gr" }) + no(80, 214, 116, "am", T("acetoacetato", "acetoacetato")) +
 tx(150, 236, T("→ β-hidroxibutirato, acetona", "→ β-hidroxibutirato, acetona"), { c: "mut" })) +
 /* quem usa */
 g("uso tudo", seta("M80 228V276", "gr") + caixa(8, 278, 142, 44, "gr", T("cérebro, músculo,", "cerebro, músculo,"), T("coração: tioforase", "corazón: tioforasa")) +
 caixa(156, 278, 94, 44, "rd", T("fígado", "hígado"), T("sem tioforase", "sin tioforasa")) + caixa(256, 278, 96, 44, "rd", T("hemácia", "eritrocito"), T("sem mitocôndria", "sin mitocondria")));
 return U.estados(T("Por que sobra acetil-CoA", "Por qué sobra acetil-CoA"), svg(328, T("No jejum o oxalacetato é puxado para a gliconeogênese e para malato, a acetil-CoA não forma citrato e vira acetoacetil-CoA, HMG-CoA e acetoacetato; o fígado não usa as cetonas", "En el ayuno el oxalacetato es llevado a la gluconeogénesis y a malato, la acetil-CoA no forma citrato y pasa a acetoacetil-CoA, HMG-CoA y acetoacetato; el hígado no usa las cetonas"), corpo), [
 { id: "oaa", r: T("Falta oxalacetato", "Falta oxalacetato"), d: T("Para entrar no Krebs a acetil-CoA precisa de <b>oxalacetato</b> (citrato sintase). No jejum ele é puxado para dois lados: <b>PEPCK</b> (gliconeogênese) e <b>malato</b>, porque o NADH da β-oxidação está alto. Sem oxalacetato, sem citrato.", "Para entrar al Krebs la acetil-CoA necesita <b>oxalacetato</b> (citrato sintasa). En el ayuno es llevado a dos lados: <b>PEPCK</b> (gluconeogénesis) y <b>malato</b>, porque el NADH de la β-oxidación está alto. Sin oxalacetato, sin citrato.") },
 { id: "cet", r: T("Cetogênese", "Cetogénesis"), d: T("Duas acetil-CoA formam acetoacetil-CoA; a <b>HMG-CoA sintase mitocondrial</b> (★ o passo que manda) faz HMG-CoA; a <b>liase</b> libera acetoacetato, que dá β-hidroxibutirato ou acetona. Enzimas: conhecimento geral.", "Dos acetil-CoA forman acetoacetil-CoA; la <b>HMG-CoA sintasa mitocondrial</b> (★ el paso que manda) hace HMG-CoA; la <b>liasa</b> libera acetoacetato, que da β-hidroxibutirato o acetona. Enzimas: conocimiento general.") },
 { id: "uso", r: T("Quem usa", "Quién usa"), d: T("Cérebro, músculo e coração usam, com a <b>tioforase</b> (succinil-CoA transferase). O <b>fígado produz e não usa</b>: não tem tioforase. A <b>hemácia</b> não usa porque não tem mitocôndria.", "Cerebro, músculo y corazón usan, con la <b>tioforasa</b> (succinil-CoA transferasa). El <b>hígado produce y no usa</b>: no tiene tioforasa. El <b>eritrocito</b> no usa porque no tiene mitocondria.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("A frase da prova: o oxalacetato vai para a glicose, a acetil-CoA sobra, vira cetona no fígado e é queimada fora dele.", "La frase de la prueba: el oxalacetato va a la glucosa, la acetil-CoA sobra, se vuelve cetona en el hígado y se quema fuera de él.") }
 ], { cap: CAPF });
 },
 /* 8.2 o enterócito: entrada e saída do ferro */
 enterocito: () => {
 let vilos = ""; for (let i = 0; i < 9; i++) { const y = 60 + i * 22; vilos += `<path d="M112 ${y}h-12a5 5 0 0 1 0-10h12" class="f-rs"/>`; }
 const corpo = ESTILO +
 tx(50, 30, T("luz", "luz"), { a: "middle", c: "mut cap" }) + tx(50, 46, T("(duodeno)", "(duodeno)"), { a: "middle", c: "mut" }) +
 tx(186, 30, T("enterócito", "enterocito"), { a: "middle", c: "mut cap" }) + tx(316, 30, T("sangue", "sangre"), { a: "middle", c: "mut cap" }) +
 `<rect class="f-rs" x="112" y="44" width="150" height="214" rx="14"/>` + vilos +
 `<ellipse cx="200" cy="226" rx="26" ry="16" class="f-vi"/>` + tx(200, 230, T("núcleo", "núcleo"), { a: "middle", c: "mut" }) +
 `<rect x="280" y="44" width="72" height="214" rx="14" fill="var(--rd)" opacity=".08"/>` +
 /* entrada */
 g("ent tudo", no(46, 84, 62, "am", "Fe³⁺") + seta("M46 98V122", "ink") + tx(56, 114, "Dcytb", { c: "mut" }) + tx(8, 140, T("vit. C ajuda", "vit. C ayuda"), { c: "mut" }) +
 no(46, 160, 62, "gr", "Fe²⁺") + seta("M78 160H128", "gr") + `<rect x="106" y="148" width="14" height="24" rx="4" class="f-gr"/>` + tx(113, 190, "DMT1", { a: "middle" }) +
 no(50, 226, 84, "sur", T("heme (carne)", "hemo (carne)")) + seta("M92 226H108", "gr")) +
 /* dentro */
 no(170, 160, 62, "gr", "Fe²⁺") +
 g("ent tudo", seta("M170 146V108", "ink") + `<rect class="f-am" x="140" y="70" width="60" height="36" rx="8"/>` + tx(170, 93, T("ferritina", "ferritina"), { a: "middle" }) + tx(170, 62, T("cofre", "cofre"), { a: "middle", c: "mut" })) +
 /* saída */
 g("sai tudo alta baixa", seta("M202 160H254", "gr") + `<rect x="256" y="146" width="16" height="28" rx="4" class="f-bl"/>` + tx(264, 136, T("ferroportina", "ferroportina"), { a: "middle", c: "t-bl" }) +
 seta("M272 160H290", "gr") + tx(316, 192, T("hefaestina", "hefaestina"), { a: "middle", c: "mut" }) + tx(316, 206, "Fe²⁺ → Fe³⁺", { a: "middle", c: "mut" }) +
 `<circle cx="316" cy="160" r="30" class="f-am"/>` + tx(316, 157, "Fe³⁺", { a: "middle" }) + tx(316, 171, T("transferrina", "transferrina"), { a: "middle", c: "mut" }).replace("<text", '<text style="font-size:8.5px"')) +
 /* hepcidina */
 g("", caixa(186, 274, 166, 40, "rd", T("hepcidina ↑ (fígado)", "hepcidina ↑ (hígado)"), T("ferro alto, inflamação", "hierro alto, inflamación")) +
 `<path class="ln k-rd" d="M264 274V176" marker-end="url(#tb-rd)"/>` + xis(264, 160) + tx(170, 296, T("ferro preso", "hierro atrapado"), { a: "end", c: "t-rd" }) + tx(170, 312, T("absorção ↓", "absorción ↓"), { a: "end", c: "t-rd" }), "alta") +
 g("", caixa(186, 274, 166, 40, "gr", T("hepcidina ↓", "hepcidina ↓"), T("falta de ferro", "falta de hierro")) + tx(170, 296, T("porta aberta", "puerta abierta"), { a: "end", c: "t-gr" }) + tx(170, 312, T("absorção ↑", "absorción ↑"), { a: "end", c: "t-gr" }), "baixa");
 return U.estados(T("O enterócito e o ferro", "El enterocito y el hierro"), svg(320, T("No duodeno a Dcytb reduz Fe3+ a Fe2+, que entra pela DMT1; dentro fica na ferritina ou sai pela ferroportina; a hefaestina oxida e a transferrina carrega; a hepcidina bloqueia a ferroportina", "En el duodeno la Dcytb reduce Fe3+ a Fe2+, que entra por la DMT1; adentro queda en la ferritina o sale por la ferroportina; la hefaestina oxida y la transferrina carga; la hepcidina bloquea la ferroportina"), corpo), [
 { id: "ent", r: T("Entrar", "Entrar"), d: T("O ferro dos vegetais chega como <b>Fe³⁺ (férrico)</b>. A <b>Dcytb</b>, com ajuda da vitamina C, reduz a <b>Fe²⁺ (ferroso)</b>, que entra pelo <b>DMT1</b>. Dentro, pode ficar guardado na <b>ferritina</b>. O ferro heme, da carne, é bem absorvido.", "El hierro de los vegetales llega como <b>Fe³⁺ (férrico)</b>. La <b>Dcytb</b>, con ayuda de la vitamina C, lo reduce a <b>Fe²⁺ (ferroso)</b>, que entra por el <b>DMT1</b>. Adentro, puede quedar guardado en la <b>ferritina</b>. El hierro hemo, de la carne, se absorbe bien.") },
 { id: "sai", r: T("Sair", "Salir"), d: T("O ferro sai pela <b>ferroportina</b>; a <b>hefaestina</b> oxida Fe²⁺ a Fe³⁺, e o Fe³⁺ viaja na <b>transferrina</b>, nunca livre. As células captam pelo receptor de transferrina.", "El hierro sale por la <b>ferroportina</b>; la <b>hefaestina</b> oxida Fe²⁺ a Fe³⁺, y el Fe³⁺ viaja en la <b>transferrina</b>, nunca libre. Las células captan por el receptor de transferrina.") },
 { id: "alta", r: T("Hepcidina alta", "Hepcidina alta"), d: T("Ferro alto ou <b>inflamação</b>: o fígado faz hepcidina, que <b>bloqueia a ferroportina</b>. O ferro fica preso no enterócito e no macrófago, a absorção cai e o ferro do sangue diminui.", "Hierro alto o <b>inflamación</b>: el hígado hace hepcidina, que <b>bloquea la ferroportina</b>. El hierro queda atrapado en el enterocito y el macrófago, la absorción cae y el hierro de la sangre baja.") },
 { id: "baixa", r: T("Hepcidina baixa", "Hepcidina baja"), d: T("Falta de ferro: a hepcidina cai, a ferroportina fica livre e a <b>absorção sobe</b>.", "Falta de hierro: la hepcidina cae, la ferroportina queda libre y la <b>absorción sube</b>.") }
 ], { cap: T("Conhecimento geral, a conferir na unidade 19. ", "Conocimiento general, a confirmar en la unidad 19. ") + CAPF });
 },
 /* 8.2 a volta do ferro no corpo */
 cicloFerro: () => {
 const o = (x, y, w, cor, l1, l2) => caixa(x - w / 2, y - 22, w, 44, cor, l1, l2);
 const corpo = ESTILO +
 `<circle cx="180" cy="150" r="44" class="f-am"/>` + tx(180, 146, T("transferrina", "transferrina"), { a: "middle" }) + tx(180, 162, T("(sangue)", "(sangre)"), { a: "middle", c: "mut" }) +
 o(70, 40, 124, "rs", T("intestino", "intestino"), T("duodeno · DMT1", "duodeno · DMT1")) +
 o(290, 40, 124, "vi", T("medula óssea", "médula ósea"), T("hemoglobina", "hemoglobina")) +
 o(290, 262, 124, "rs", T("hemácias", "eritrocitos"), T("circulam ~120 dias", "circulan ~120 días")) +
 o(70, 262, 124, "sur", T("baço", "bazo"), T("macrófagos reciclam", "macrófagos reciclan")) +
 o(54, 150, 92, "am", T("fígado", "hígado"), T("ferritina · hepcidina", "ferritina · hepcidina")) +
 seta("M112 62L148 112", "gr") + seta("M212 112L248 62", "gr") + seta("M290 64V238", "ink") + seta("M226 262H134", "ink") + seta("M110 238L150 186", "gr") +
 `<path class="ln k-ink" d="M136 150H102" marker-end="url(#ah-ink)"/>` +
 tx(126, 82, T("absorção", "absorción"), { c: "t-gr", a: "end" }) + tx(240, 96, T("a maior parte", "la mayor parte"), { c: "t-gr" }) + tx(296, 150, T("vira", "pasa a"), { c: "mut" }) + tx(296, 166, T("hemácia", "eritrocito"), { c: "mut" }) +
 tx(180, 254, T("hemácias velhas", "eritrocitos viejos"), { a: "middle", c: "mut" }) + tx(126, 218, T("ferroportina", "ferroportina"), { c: "t-gr" }) +
 caixa(8, 300, 344, 38, "rd", T("quase não há excreção", "casi no hay excreción"), T("perde-se por fezes, descamação e sangramento", "se pierde por heces, descamación y sangrado"));
 return U.estados(T("A volta do ferro", "La vuelta del hierro"), svg(344, T("O ferro absorvido no intestino viaja na transferrina, vai sobretudo à medula para a hemoglobina, volta pelos macrófagos do baço quando as hemácias envelhecem e fica guardado no fígado; quase não é excretado", "El hierro absorbido en el intestino viaja en la transferrina, va sobre todo a la médula para la hemoglobina, vuelve por los macrófagos del bazo cuando los eritrocitos envejecen y queda guardado en el hígado; casi no se excreta"), corpo), [
 { id: "tudo", r: T("O ciclo", "El ciclo"), d: T("O corpo <b>recicla</b> o ferro: o que entra pelo intestino é pouco perto do que os <b>macrófagos do baço</b> devolvem das hemácias velhas. Não existe uma via de excreção regulada; quem controla a quantidade é a <b>absorção</b>, pela hepcidina. Os 120 dias da hemácia são conhecimento geral.", "El cuerpo <b>recicla</b> el hierro: lo que entra por el intestino es poco frente a lo que los <b>macrófagos del bazo</b> devuelven de los eritrocitos viejos. No existe una vía de excreción regulada; quien controla la cantidad es la <b>absorción</b>, por la hepcidina. Los 120 días del eritrocito son conocimiento general.") }
 ], { cap: T("Conhecimento geral, a conferir na unidade 19. ", "Conocimiento general, a confirmar en la unidad 19. ") + CAPF });
 }
 };

 const temas = [
 {
 id: "jejum3d", n: "8.1",
 nome: T("Jejum de 3 dias: a cadeia completa", "Ayuno de 3 días: la cadena completa"),
 curto: T("Jejum 3 dias", "Ayuno 3 días"),
 sub: T("Glucagon, Gs, PKA, glicogenólise, gliconeogênese, lipólise, cetogênese e proteólise", "Glucagón, Gs, PKA, glucogenólisis, gluconeogénesis, lipólisis, cetogénesis y proteólisis"),
 estudado: "2026-12-08",
 figuras: ["jejumTempo", "orgaos", "cetogenese"],
 aviso: T(
 "Montado a partir da resposta da Raquel no simulado de 08/12 e das correções feitas na sessão de voz. Os nomes das enzimas centrais (PKA, fosforilase quinase, glicogênio fosforilase, fosfoglicomutase, glicose 6-fosfatase, piruvato carboxilase, PEPCK, frutose 1,6-bisfosfatase, CPT-1, ACC) vêm do material já estudado. São conhecimento geral, a conferir no livro ou com a professora: origem do piruvato (ciclo de Cori e alanina), papel do cortisol na PEPCK, tioforase, enzimas da cetogênese (HMG-CoA sintase e liase), glutamina no rim, o gatilho da proteólise e a diferença entre cetose fisiológica e cetoacidose. Se a ativação da lipase hormônio-sensível pelo glucagon no adipócito foi dita assim no material do professor, conferir: a adrenalina também a ativa.",
 "Armado a partir de la respuesta de Raquel en el simulacro del 08/12 y de las correcciones de la sesión de voz. Los nombres de las enzimas centrales (PKA, fosforilasa quinasa, glucógeno fosforilasa, fosfoglucomutasa, glucosa 6-fosfatasa, piruvato carboxilasa, PEPCK, fructosa 1,6-bisfosfatasa, CPT-1, ACC) vienen del material ya estudiado. Son conocimiento general, a confirmar en el libro o con la profesora: origen del piruvato (ciclo de Cori y alanina), papel del cortisol en la PEPCK, tioforasa, enzimas de la cetogénesis (HMG-CoA sintasa y liasa), glutamina en el riñón, el gatillo de la proteólisis y la diferencia entre cetosis fisiológica y cetoacidosis. Si la activación de la lipasa hormono-sensible por el glucagón en el adipocito se dijo así en el material del profesor, confirmar: la adrenalina también la activa."
 ),
 chave: T(
 "Jejum: glucagon sobe e insulina cai. Gs, adenilato ciclase, AMPc e PKA ligam a glicogenólise e a gliconeogênese, e a PKA inibe a ACC. Sem malonil-CoA a CPT-1 libera a beta-oxidação, o oxalacetato falta e a acetil-CoA vira corpos cetônicos.",
 "Ayuno: el glucagón sube y la insulina baja. Gs, adenilato ciclasa, AMPc y PKA activan la glucogenólisis y la gluconeogénesis, y la PKA inhibe la ACC. Sin malonil-CoA la CPT-1 libera la beta-oxidación, falta oxalacetato y la acetil-CoA pasa a cuerpos cetónicos."
 ),
 resumo: [
 [T("Do hormônio à PKA", "Del hormón a la PKA"), [
 T("Glucagon sobe e insulina cai. O glucagon se liga ao receptor acoplado à Gs.", "El glucagón sube y la insulina baja. El glucagón se une al receptor acoplado a Gs."),
 T("A subunidade alfa troca GDP por GTP (é GTP, não ATP) e vai até a adenilato ciclase, que produz AMPc. O AMPc ativa a PKA.", "La subunidad alfa cambia GDP por GTP (es GTP, no ATP) y va hasta la adenilato ciclasa, que produce AMPc. El AMPc activa la PKA.")
 ]],
 [T("Fígado: glicogenólise", "Hígado: glucogenólisis"), [
 T("PKA ativa a fosforilase quinase, que ativa a glicogênio fosforilase. Ela libera glicose 1-fosfato.", "La PKA activa la fosforilasa quinasa, que activa la glucógeno fosforilasa. Ella libera glucosa 1-fosfato."),
 T("A fosfoglicomutase transforma em glicose 6-fosfato e a glicose 6-fosfatase desfosforila e solta a glicose livre no sangue. O glicogênio do fígado dura cerca de um dia.", "La fosfoglucomutasa la transforma en glucosa 6-fosfato y la glucosa 6-fosfatasa desfosforila y suelta la glucosa libre a la sangre. El glucógeno del hígado dura cerca de un día.")
 ]],
 [T("Fígado: gliconeogênese", "Hígado: gluconeogénesis"), [
 T("Matéria-prima: piruvato do lactato (ciclo de Cori), aminoácidos (alanina) e glicerol (pela glicerol quinase). Isto é conhecimento geral.", "Materia prima: piruvato del lactato (ciclo de Cori), aminoácidos (alanina) y glicerol (por la glicerol quinasa). Esto es conocimiento general."),
 T("Quatro enzimas: piruvato carboxilase (piruvato vira oxalacetato, na mitocôndria, ativada pela acetil-CoA), PEPCK (oxalacetato vira fosfoenolpiruvato), frutose 1,6-bisfosfatase (tira fosfato e forma frutose 6-fosfato) e glicose 6-fosfatase.", "Cuatro enzimas: piruvato carboxilasa (piruvato pasa a oxalacetato, en la mitocondria, activada por acetil-CoA), PEPCK (oxalacetato pasa a fosfoenolpiruvato), fructosa 1,6-bisfosfatasa (quita fosfato y forma fructosa 6-fosfato) y glucosa 6-fosfatasa."),
 T("A PKA e o glucagon aumentam a síntese da PEPCK, e o cortisol também (conhecimento geral). A insulina diminui. A PKA ainda inibe a piruvato quinase e a PFK-2, para a glicólise não competir.", "La PKA y el glucagón aumentan la síntesis de la PEPCK, y el cortisol también (conocimiento general). La insulina la disminuye. La PKA además inhibe la piruvato quinasa y la PFK-2, para que la glucólisis no compita.")
 ]],
 [T("Tecido adiposo e beta-oxidação", "Tejido adiposo y beta-oxidación"), [
 T("A lipase hormônio-sensível quebra triglicerídeos em ácidos graxos e glicerol. Os ácidos graxos viajam no sangue ligados à albumina (o VLDL leva triglicerídeos que o fígado fabrica). O glicerol vai ao fígado.", "La lipasa hormono-sensible rompe triglicéridos en ácidos grasos y glicerol. Los ácidos grasos viajan en la sangre unidos a la albúmina (el VLDL lleva triglicéridos que el hígado fabrica). El glicerol va al hígado."),
 T("No fígado, a PKA fosforila e inibe a ACC, o malonil-CoA cai e a CPT-1 fica livre. Os ácidos graxos entram na mitocôndria. Palmitato: 7 voltas, 7 NADH, 7 FADH2, 8 acetil-CoA, cerca de 106 ATP.", "En el hígado, la PKA fosforila e inhibe la ACC, el malonil-CoA cae y la CPT-1 queda libre. Los ácidos grasos entran a la mitocondria. Palmitato: 7 vueltas, 7 NADH, 7 FADH2, 8 acetil-CoA, cerca de 106 ATP.")
 ]],
 [T("Cetogênese", "Cetogénesis"), [
 T("Sobra acetil-CoA porque o oxalacetato é desviado para a gliconeogênese e para malato (NADH alto, pela malato desidrogenase). Sem oxalacetato não se forma citrato e a acetil-CoA não entra no Krebs.", "Sobra acetil-CoA porque el oxalacetato se desvía a la gluconeogénesis y a malato (NADH alto, por la malato deshidrogenasa). Sin oxalacetato no se forma citrato y la acetil-CoA no entra al Krebs."),
 T("Duas acetil-CoA formam acetoacetil-CoA, a HMG-CoA sintase mitocondrial faz HMG-CoA e a HMG-CoA liase libera o acetoacetato, que dá beta-hidroxibutirato ou acetona. Conhecimento geral.", "Dos acetil-CoA forman acetoacetil-CoA, la HMG-CoA sintasa mitocondrial hace HMG-CoA y la HMG-CoA liasa libera el acetoacetato, que da beta-hidroxibutirato o acetona. Conocimiento general."),
 T("O fígado produz e não usa, por falta da tioforase (succinil-CoA transferase). Cérebro, músculo e coração usam. Hemácias não usam, porque não têm mitocôndria.", "El hígado produce y no usa, por falta de la tioforasa (succinil-CoA transferasa). Cerebro, músculo y corazón usan. Los eritrocitos no usan, porque no tienen mitocondria.")
 ]],
 [T("Proteólise e fim do jejum", "Proteólisis y final del ayuno"), [
 T("Insulina baixa e cortisol alto são o gatilho da degradação de proteína do músculo, mais do que o glucagon, que age no fígado. O músculo libera sobretudo alanina e glutamina. Conhecimento geral.", "Insulina baja y cortisol alto son el gatillo de la degradación de proteína del músculo, más que el glucagón, que actúa en el hígado. El músculo libera sobre todo alanina y glutamina. Conocimiento general."),
 T("A alanina vai ao fígado e vira piruvato. A glutamina vai ao rim, onde dá amônio e glicose pela gliconeogênese renal.", "La alanina va al hígado y pasa a piruvato. La glutamina va al riñón, donde da amonio y glucosa por la gluconeogénesis renal."),
 T("No jejum prolongado o cérebro passa a usar cetonas, gasta menos glicose e o corpo degrada menos proteína. A glicemia fica baixa, mas mantida pela gliconeogênese (fígado e rim). É cetose fisiológica, não cetoacidose.", "En el ayuno prolongado el cerebro pasa a usar cetonas, gasta menos glucosa y el cuerpo degrada menos proteína. La glucemia queda baja, pero mantenida por la gluconeogénesis (hígado y riñón). Es cetosis fisiológica, no cetoacidosis.")
 ]]
 ],
 memo: [
 [T("Jejum", "Ayuno"), ">", T("glucagon sobe", "glucagón sube"), "+", T("insulina cai", "insulina cae")],
 ["Gs", ">", T("alfa troca GDP por GTP", "alfa cambia GDP por GTP"), ">", T("adenilato ciclase", "adenilato ciclasa"), ">", "AMPc", ">", "PKA"],
 ["PKA", ">", T("fosforilase quinase", "fosforilasa quinasa"), ">", T("glicogênio fosforilase", "glucógeno fosforilasa"), ">", "G1P", ">", "G6P", ">", T("glicose", "glucosa")],
 ["PKA", ">", T("inibe ACC", "inhibe ACC"), ">", T("malonil-CoA cai", "malonil-CoA cae"), ">", T("CPT-1 livre", "CPT-1 libre")],
 [T("Sem oxalacetato", "Sin oxalacetato"), ">", T("acetil-CoA sobra", "acetil-CoA sobra"), ">", T("corpos cetônicos", "cuerpos cetónicos")]
 ],
 mapa: { c: T("Jejum|de 3 dias", "Ayuno|de 3 días"), r: [
 { t: T("Sinal", "Señal"), f: [T("Glucagon sobe, insulina cai", "Glucagón sube, insulina cae"), T("Gs, AMPc, PKA", "Gs, AMPc, PKA")] },
 { t: T("Glicose", "Glucosa"), f: [T("Glicogenólise (1 dia)", "Glucogenólisis (1 día)"), T("Gliconeogênese: PC, PEPCK, F1,6BPase, G6Pase", "Gluconeogénesis: PC, PEPCK, F1,6BPasa, G6Pasa")] },
 { t: T("Gordura", "Grasa"), f: [T("Lipase hormônio-sensível", "Lipasa hormono-sensible"), T("Albumina, ACC inibida, CPT-1 livre", "Albúmina, ACC inhibida, CPT-1 libre")] },
 { t: T("Cetonas", "Cetonas"), f: [T("HMG-CoA sintase", "HMG-CoA sintasa"), T("Fígado não usa (sem tioforase)", "Hígado no usa (sin tioforasa)")] },
 { t: T("Proteína", "Proteína"), f: [T("Alanina para o fígado", "Alanina al hígado"), T("Glutamina para o rim", "Glutamina al riñón")] }
 ] },
 guiada: {
 q: T("Por que a acetil-CoA vira corpos cetônicos no jejum, e não entra no Krebs?", "¿Por qué la acetil-CoA pasa a cuerpos cetónicos en el ayuno y no entra al Krebs?"),
 dicas: [
 T("Para entrar no Krebs a acetil-CoA se junta a qual molécula?", "Para entrar al Krebs la acetil-CoA se une a ¿cuál molécula?"),
 T("Para onde vai o oxalacetato no jejum, em duas direções?", "¿A dónde va el oxalacetato en el ayuno, en dos direcciones?"),
 T("O que o NADH alto faz com o oxalacetato?", "¿Qué hace el NADH alto con el oxalacetato?")
 ],
 r: T("O oxalacetato é puxado para a gliconeogênese (PEPCK) e para malato (NADH alto). Sem oxalacetato não se forma citrato, a acetil-CoA da beta-oxidação sobra e vai para a cetogênese.", "El oxalacetato es llevado a la gluconeogénesis (PEPCK) y a malato (NADH alto). Sin oxalacetato no se forma citrato, la acetil-CoA de la beta-oxidación sobra y va a la cetogénesis.")
 },
 quiz: [
 { q: T("No jejum, por que o malonil-CoA cai no fígado?", "En el ayuno, ¿por qué cae el malonil-CoA en el hígado?"),
 o: [
 T("O glucagon, pela PKA, fosforila e inibe a ACC", "El glucagón, por la PKA, fosforila e inhibe la ACC"),
 T("A acetil-CoA é gasta na gliconeogênese", "La acetil-CoA se gasta en la gluconeogénesis"),
 T("A insulina ativa a CPT-1", "La insulina activa la CPT-1"),
 T("A PKA ativa a ACC", "La PKA activa la ACC")
 ], c: 0, d: 1,
 e: T("A certa é a primeira. A segunda é a tentadora: a acetil-CoA está em excesso, por causa da beta-oxidação. Cadeia da prova: PKA inibe ACC, malonil-CoA cai, CPT-1 libera.", "La correcta es la primera. La segunda es la tentadora: la acetil-CoA está en exceso, por la beta-oxidación. Cadena de la prueba: PKA inhibe ACC, malonil-CoA cae, CPT-1 libera.") },
 { q: T("Qual enzima faz oxalacetato a partir do piruvato e é ativada pela acetil-CoA?", "¿Qué enzima hace oxalacetato a partir del piruvato y es activada por la acetil-CoA?"),
 o: [T("Piruvato carboxilase", "Piruvato carboxilasa"), T("Piruvato desidrogenase", "Piruvato deshidrogenasa"), T("Piruvato quinase", "Piruvato quinasa"), T("PEPCK", "PEPCK")], c: 0, d: 1,
 e: T("A certa é a primeira. A piruvato desidrogenase faz acetil-CoA (pós-ingesta). A piruvato quinase é da glicólise. A PEPCK consome oxalacetato.", "La correcta es la primera. La piruvato deshidrogenasa hace acetil-CoA (posprandial). La piruvato quinasa es de la glucólisis. La PEPCK consume oxalacetato.") },
 { q: T("Por que o fígado não usa os corpos cetônicos que produz?", "¿Por qué el hígado no usa los cuerpos cetónicos que produce?"),
 o: [T("Falta a tioforase (succinil-CoA transferase)", "Falta la tioforasa (succinil-CoA transferasa)"), T("Não tem mitocôndria", "No tiene mitocondria"), T("Falta a HMG-CoA liase", "Falta la HMG-CoA liasa"), T("Falta a CPT-1", "Falta la CPT-1")], c: 0, d: 1,
 e: T("A certa é a primeira. Não ter mitocôndria é o motivo das hemácias. Sem a HMG-CoA liase o fígado nem produziria.", "La correcta es la primera. No tener mitocondria es el motivo de los eritrocitos. Sin la HMG-CoA liasa el hígado ni produciría.") }
 ],
 termos: [["glucagon", "glucagón"], ["adenilato ciclase", "adenilato ciclasa"], ["cetogênese", "cetogénesis"], ["tioforase", "tioforasa"], ["gliconeogênese", "gluconeogénesis"]],
 erro: T("Trocar quinase por fosfatase, dizer que a piruvato carboxilase faz acetil-CoA, que os ácidos graxos livres viajam no VLDL, ou que o malonil-CoA cai porque a acetil-CoA foi gasta.", "Cambiar quinasa por fosfatasa, decir que la piruvato carboxilasa hace acetil-CoA, que los ácidos grasos libres viajan en el VLDL, o que el malonil-CoA cae porque la acetil-CoA se gastó.")
 },
 {
 id: "ferro", n: "8.2",
 nome: T("Metabolismo do ferro (primeira passada)", "Metabolismo del hierro (primera pasada)"),
 curto: T("Ferro", "Hierro"),
 sub: T("Absorção, transporte, estoque, reciclagem e hepcidina", "Absorción, transporte, almacenamiento, reciclaje y hepcidina"),
 estudado: "2026-12-08",
 figuras: ["enterocito", "cicloFerro"],
 aviso: T(
 "Explicado na sessão de voz de 08/12 como conhecimento geral e lembrança da unidade 19 (Hierro y Metabolismo del Hemo). A Raquel ainda NÃO repetiu a cadeia inteira, então este tema precisa de retomada ativa. Conferir tudo com a unidade 19 do professor, que a Raquel pediu para focar na função e não na estrutura química do heme. A icterícia hepática continua fora do Atlas.",
 "Explicado en la sesión de voz del 08/12 como conocimiento general y recuerdo de la unidad 19 (Hierro y Metabolismo del Hemo). Raquel todavía NO repitió la cadena completa, así que este tema necesita retomarse de forma activa. Confirmar todo con la unidad 19 del profesor, que Raquel pidió enfocar en la función y no en la estructura química del hemo. La ictericia hepática sigue fuera del Atlas."
 ),
 chave: T(
 "O ferro entra no duodeno e jejuno proximal: Dcytb reduz Fe3+ a Fe2+, DMT1 entra, ferritina guarda, ferroportina libera, hefaestina oxida, transferrina carrega. A hepcidina do fígado bloqueia a ferroportina.",
 "El hierro entra en el duodeno y yeyuno proximal: Dcytb reduce Fe3+ a Fe2+, DMT1 entra, ferritina guarda, ferroportina libera, hefaestina oxida, transferrina carga. La hepcidina del hígado bloquea la ferroportina."
 ),
 resumo: [
 [T("Entrada", "Entrada"), [
 T("Absorção no duodeno e no jejuno proximal (não no íleo distal, que absorve B12 e sais biliares).", "Absorción en el duodeno y en el yeyuno proximal (no en el íleon distal, que absorbe B12 y sales biliares)."),
 T("Ferro heme (carne) é bem absorvido. Ferro não heme (vegetais) vem como Fe3+, férrico. Fe2+ é o ferroso.", "Hierro hemo (carne) se absorbe bien. Hierro no hemo (vegetales) viene como Fe3+, férrico. Fe2+ es el ferroso."),
 T("A redutase duodenal (Dcytb), com ajuda da vitamina C, converte Fe3+ em Fe2+, que entra pelo transportador DMT1.", "La reductasa duodenal (Dcytb), con ayuda de la vitamina C, convierte Fe3+ en Fe2+, que entra por el transportador DMT1.")
 ]],
 [T("Dentro, transporte e uso", "Dentro, transporte y uso"), [
 T("Na célula, o ferro fica na ferritina (cofre) ou sai pela ferroportina. A hefaestina oxida Fe2+ a Fe3+.", "En la célula, el hierro queda en la ferritina (cofre) o sale por la ferroportina. La hefaestina oxida Fe2+ a Fe3+."),
 T("No sangue o Fe3+ vai ligado à transferrina, nunca livre. As células captam pelo receptor de transferrina, por endocitose.", "En la sangre el Fe3+ va unido a la transferrina, nunca libre. Las células captan por el receptor de transferrina, por endocitosis."),
 T("A maior parte vai à medula óssea para a hemoglobina. O resto vai à mioglobina, a enzimas e ao estoque do fígado (ferritina).", "La mayor parte va a la médula ósea para la hemoglobina. El resto va a la mioglobina, a enzimas y al depósito del hígado (ferritina).")
 ]],
 [T("Reciclagem e controle", "Reciclaje y control"), [
 T("Os macrófagos do baço fagocitam hemácias velhas e devolvem o ferro pela ferroportina. Quase não há excreção: perda por fezes, descamação e sangramento.", "Los macrófagos del bazo fagocitan eritrocitos viejos y devuelven el hierro por la ferroportina. Casi no hay excreción: pérdida por heces, descamación y sangrado."),
 T("A hepcidina, produzida no fígado, bloqueia a ferroportina e prende o ferro nas células. Sobe com ferro alto e inflamação (absorção cai). Cai com falta de ferro (absorção sobe).", "La hepcidina, producida en el hígado, bloquea la ferroportina y atrapa el hierro en las células. Sube con hierro alto e inflamación (la absorción cae). Cae con falta de hierro (la absorción sube).")
 ]]
 ],
 memo: [
 ["Dcytb", ">", T("Fe3+ vira Fe2+", "Fe3+ pasa a Fe2+")],
 ["DMT1", ">", T("entra", "entra"), ">", T("ferritina guarda", "ferritina guarda")],
 [T("ferroportina", "ferroportina"), ">", T("sai", "sale"), ">", T("hefaestina oxida", "hefaestina oxida"), ">", T("transferrina carrega", "transferrina carga")],
 [T("hepcidina", "hepcidina"), ">", T("bloqueia a ferroportina", "bloquea la ferroportina")]
 ],
 mapa: { c: T("Metabolismo|do ferro", "Metabolismo|del hierro"), r: [
 { t: T("Entrada", "Entrada"), f: [T("Duodeno e jejuno proximal", "Duodeno y yeyuno proximal"), T("Dcytb e DMT1", "Dcytb y DMT1")] },
 { t: T("Saída da célula", "Salida de la célula"), f: [T("Ferritina guarda", "Ferritina guarda"), T("Ferroportina e hefaestina", "Ferroportina y hefaestina")] },
 { t: T("Sangue", "Sangre"), f: [T("Transferrina", "Transferrina"), T("Receptor de transferrina", "Receptor de transferrina")] },
 { t: T("Controle", "Control"), f: [T("Hepcidina do fígado", "Hepcidina del hígado"), T("Reciclagem pelo baço", "Reciclaje por el bazo")] }
 ] },
 guiada: {
 q: T("O que acontece com a absorção de ferro numa inflamação crônica?", "¿Qué pasa con la absorción de hierro en una inflamación crónica?"),
 dicas: [
 T("Qual hormônio do fígado controla a ferroportina?", "¿Qué hormona del hígado controla la ferroportina?"),
 T("Em inflamação, esse hormônio sobe ou cai?", "En inflamación, esa hormona ¿sube o cae?"),
 T("O que acontece com o ferro dentro do enterócito e do macrófago?", "¿Qué pasa con el hierro dentro del enterocito y del macrófago?")
 ],
 r: T("A hepcidina sobe, bloqueia a ferroportina e o ferro fica preso nas células. A absorção cai e o ferro no sangue diminui. Isto é conhecimento geral, a conferir na unidade 19.", "La hepcidina sube, bloquea la ferroportina y el hierro queda atrapado en las células. La absorción cae y el hierro en la sangre disminuye. Esto es conocimiento general, a confirmar en la unidad 19.")
 },
 quiz: [
 { q: T("Onde o ferro da dieta é absorvido?", "¿Dónde se absorbe el hierro de la dieta?"),
 o: [T("Duodeno e jejuno proximal", "Duodeno y yeyuno proximal"), T("Íleo distal", "Íleon distal"), T("Cólon", "Colon"), T("Estômago", "Estómago")], c: 0, d: 1,
 e: T("A certa é a primeira. O íleo distal absorve B12 e sais biliares.", "La correcta es la primera. El íleon distal absorbe B12 y sales biliares.") },
 { q: T("Qual forma de ferro entra pelo DMT1?", "¿Qué forma de hierro entra por el DMT1?"),
 o: [T("Fe2+, ferroso", "Fe2+, ferroso"), T("Fe3+, férrico", "Fe3+, férrico"), T("Fe3+ ligado à transferrina", "Fe3+ unido a la transferrina"), T("Ferritina", "Ferritina")], c: 0, d: 1,
 e: T("A certa é a primeira: a Dcytb reduz o Fe3+ a Fe2+ antes da entrada.", "La correcta es la primera: la Dcytb reduce el Fe3+ a Fe2+ antes de la entrada.") },
 { q: T("O que a hepcidina faz?", "¿Qué hace la hepcidina?"),
 o: [T("Bloqueia a ferroportina", "Bloquea la ferroportina"), T("Ativa a ferroportina", "Activa la ferroportina"), T("Reduz Fe3+ a Fe2+", "Reduce Fe3+ a Fe2+"), T("Transporta ferro no sangue", "Transporta hierro en la sangre")], c: 0,
 e: T("A certa é a primeira. Transportar ferro no sangue é a transferrina.", "La correcta es la primera. Transportar hierro en la sangre es la transferrina.") }
 ],
 termos: [["ferritina", "ferritina"], ["transferrina", "transferrina"], ["hepcidina", "hepcidina"], ["ferroportina", "ferroportina"], ["hefaestina", "hefaestina"]],
 erro: T("Dizer que o ferro é absorvido no íleo, ou trocar ferroso e férrico (Fe2+ é ferroso e é o que entra pelo DMT1).", "Decir que el hierro se absorbe en el íleon, o cambiar ferroso y férrico (Fe2+ es ferroso y es el que entra por el DMT1).")
 }
 ];

 const cartoes = [
 ["jejum3d", 1, T("Gs: qual subunidade troca GDP por GTP e vai até a adenilato ciclase?", "Gs: ¿qué subunidad cambia GDP por GTP y va hasta la adenilato ciclasa?"), T("A alfa (GDP por GTP, não ADP e ATP). A adenilato ciclase produz AMPc, e o AMPc ativa a PKA.", "La alfa (GDP por GTP, no ADP y ATP). La adenilato ciclasa produce AMPc, y el AMPc activa la PKA.")],
 ["jejum3d", 1, T("Cadeia da glicogenólise a partir da PKA, só as enzimas e os produtos?", "¿Cadena de la glucogenólisis desde la PKA, solo enzimas y productos?"), T("PKA, fosforilase quinase, glicogênio fosforilase, glicose 1-fosfato, fosfoglicomutase, glicose 6-fosfato, glicose 6-fosfatase, glicose livre.", "PKA, fosforilasa quinasa, glucógeno fosforilasa, glucosa 1-fosfato, fosfoglucomutasa, glucosa 6-fosfato, glucosa 6-fosfatasa, glucosa libre.")],
 ["jejum3d", 1, T("Piruvato carboxilase: produto e quem a ativa?", "Piruvato carboxilasa: ¿producto y quién la activa?"), T("Produz oxalacetato, na mitocôndria. A acetil-CoA a ativa (sinal), não é o produto. Quem faz acetil-CoA é a piruvato desidrogenase.", "Produce oxalacetato, en la mitocondria. La acetil-CoA la activa (señal), no es el producto. Quien hace acetil-CoA es la piruvato deshidrogenasa.")],
 ["jejum3d", 1, T("As quatro enzimas da gliconeogênese, em ordem, a partir do piruvato?", "¿Las cuatro enzimas de la gluconeogénesis, en orden, desde el piruvato?"), T("Piruvato carboxilase, PEPCK, frutose 1,6-bisfosfatase, glicose 6-fosfatase. A piruvato quinase é da glicólise.", "Piruvato carboxilasa, PEPCK, fructosa 1,6-bisfosfatasa, glucosa 6-fosfatasa. La piruvato quinasa es de la glucólisis.")],
 ["jejum3d", 1, T("PEPCK: o que ela faz e quem aumenta a sua síntese?", "PEPCK: ¿qué hace y quién aumenta su síntesis?"), T("Consome oxalacetato e forma fosfoenolpiruvato. Glucagon (AMPc e PKA) e cortisol aumentam a síntese, a insulina diminui. A acetil-CoA age na piruvato carboxilase, não na PEPCK.", "Consume oxalacetato y forma fosfoenolpiruvato. Glucagón (AMPc y PKA) y cortisol aumentan la síntesis, la insulina la disminuye. La acetil-CoA actúa en la piruvato carboxilasa, no en la PEPCK.")],
 ["jejum3d", 1, T("Frutose 1,6-bisfosfatase: substrato e produto, e qual é o par da glicólise?", "Fructosa 1,6-bisfosfatasa: ¿sustrato y producto, y cuál es su par de la glucólisis?"), T("Tira fosfato da frutose 1,6-bisfosfato e forma frutose 6-fosfato. O par é a PFK-1, que põe o fosfato.", "Quita fosfato de la fructosa 1,6-bisfosfato y forma fructosa 6-fosfato. Su par es la PFK-1, que pone el fosfato.")],
 ["jejum3d", 1, T("Como os ácidos graxos livres viajam no sangue? E o VLDL?", "¿Cómo viajan los ácidos grasos libres en la sangre? ¿Y el VLDL?"), T("Ligados à albumina. O VLDL leva triglicerídeos que o fígado fabrica.", "Unidos a la albúmina. El VLDL lleva triglicéridos que el hígado fabrica.")],
 ["jejum3d", 1, T("Por que o malonil-CoA cai no fígado em jejum?", "¿Por qué cae el malonil-CoA en el hígado en ayuno?"), T("O glucagon, pela PKA, fosforila e inibe a ACC. Com o malonil-CoA baixo, a CPT-1 fica livre. Não é porque a acetil-CoA foi gasta.", "El glucagón, por la PKA, fosforila e inhibe la ACC. Con el malonil-CoA bajo, la CPT-1 queda libre. No es porque la acetil-CoA se gastó.")],
 ["jejum3d", 0, T("Palmitato na beta-oxidação: voltas, NADH, FADH2, acetil-CoA e ATP?", "Palmitato en la beta-oxidación: ¿vueltas, NADH, FADH2, acetil-CoA y ATP?"), T("7 voltas, 7 NADH, 7 FADH2, 8 acetil-CoA e cerca de 106 ATP.", "7 vueltas, 7 NADH, 7 FADH2, 8 acetil-CoA y cerca de 106 ATP.")],
 ["jejum3d", 1, T("Por que a acetil-CoA vai para os corpos cetônicos no jejum?", "¿Por qué la acetil-CoA va a los cuerpos cetónicos en el ayuno?"), T("O oxalacetato é desviado para a gliconeogênese e para malato (NADH alto). Sem oxalacetato não se forma citrato, e a acetil-CoA não entra no Krebs.", "El oxalacetato se desvía a la gluconeogénesis y a malato (NADH alto). Sin oxalacetato no se forma citrato, y la acetil-CoA no entra al Krebs.")],
 ["jejum3d", 1, T("Por que o fígado produz corpos cetônicos e não os usa? E as hemácias?", "¿Por qué el hígado produce cuerpos cetónicos y no los usa? ¿Y los eritrocitos?"), T("Fígado: falta a tioforase (succinil-CoA transferase). Quem usa: cérebro, músculo e coração. Hemácias: sem mitocôndria.", "Hígado: falta la tioforasa (succinil-CoA transferasa). Quien usa: cerebro, músculo y corazón. Eritrocitos: sin mitocondria.")],
 ["jejum3d", 0, T("Enzimas da cetogênese (bônus)?", "¿Enzimas de la cetogénesis (bono)?"), T("HMG-CoA sintase mitocondrial (a que manda na via) faz HMG-CoA. A HMG-CoA liase libera o acetoacetato, que dá beta-hidroxibutirato ou acetona.", "HMG-CoA sintasa mitocondrial (la que manda en la vía) hace HMG-CoA. La HMG-CoA liasa libera el acetoacetato, que da beta-hidroxibutirato o acetona.")],
 ["jejum3d", 0, T("Jejum prolongado: cetose fisiológica ou cetoacidose?", "Ayuno prolongado: ¿cetosis fisiológica o cetoacidosis?"), T("Cetose fisiológica: a insulina ainda existe e freia o excesso, o pH se mantém. Cetoacidose é do diabetes tipo 1 descompensado, sem insulina, com glicose altíssima.", "Cetosis fisiológica: la insulina aún existe y frena el exceso, el pH se mantiene. La cetoacidosis es de la diabetes tipo 1 descompensada, sin insulina, con glucosa altísima.")],
 ["jejum3d", 0, T("Qual o gatilho da proteólise no músculo no jejum, e o que o músculo libera?", "¿Cuál es el gatillo de la proteólisis en el músculo en ayuno y qué libera el músculo?"), T("Insulina baixa e cortisol alto (não o glucagon). Libera sobretudo alanina e glutamina.", "Insulina baja y cortisol alto (no el glucagón). Libera sobre todo alanina y glutamina.")],
 ["jejum3d", 1, T("Para onde vão a alanina e a glutamina?", "¿A dónde van la alanina y la glutamina?"), T("Alanina: fígado, vira piruvato e entra na gliconeogênese. Glutamina: rim (e intestino), glutaminase libera amônio e o esqueleto vira glicose. Não é ela que transporta ácidos graxos.", "Alanina: hígado, pasa a piruvato y entra a la gluconeogénesis. Glutamina: riñón (e intestino), la glutaminasa libera amonio y el esqueleto pasa a glucosa. No es ella quien transporta ácidos grasos.")],
 ["jejum3d", 0, T("Caso: bebê de 8 meses, hipoglicemia após horas sem mamar, sem cetonas na urina, ácidos graxos livres altos. O que falta?", "Caso: bebé de 8 meses, hipoglucemia tras horas sin mamar, sin cetonas en la orina, ácidos grasos libres altos. ¿Qué falta?"), T("Defeito da beta-oxidação (por exemplo, deficiência de acil-CoA desidrogenase de cadeia média): a gordura é liberada, mas não é oxidada, então não há acetil-CoA nem ATP para a gliconeogênese e a cetogênese. Conhecimento geral, caso não respondido na sessão. Conferir com o professor.", "Defecto de la beta-oxidación (por ejemplo, deficiencia de acil-CoA deshidrogenasa de cadena media): la grasa se libera, pero no se oxida, entonces no hay acetil-CoA ni ATP para la gluconeogénesis y la cetogénesis. Conocimiento general, caso no respondido en la sesión. Confirmar con el profesor.")],
 ["ferro", 1, T("Onde o ferro é absorvido?", "¿Dónde se absorbe el hierro?"), T("Duodeno e jejuno proximal. O íleo distal absorve B12 e sais biliares.", "Duodeno y yeyuno proximal. El íleon distal absorbe B12 y sales biliares.")],
 ["ferro", 1, T("Ferroso e férrico: qual é Fe2+ e qual entra pelo DMT1?", "Ferroso y férrico: ¿cuál es Fe2+ y cuál entra por el DMT1?"), T("Ferroso é Fe2+ e é o que entra pelo DMT1. Férrico é Fe3+, que a Dcytb reduz antes. O ferro heme é o da carne.", "Ferroso es Fe2+ y es el que entra por el DMT1. Férrico es Fe3+, que la Dcytb reduce antes. El hierro hemo es el de la carne.")],
 ["ferro", 0, T("Cadeia do ferro: Dcytb, DMT1, ferritina, ferroportina, hefaestina, transferrina. O que cada um faz?", "Cadena del hierro: Dcytb, DMT1, ferritina, ferroportina, hefaestina, transferrina. ¿Qué hace cada uno?"), T("Dcytb reduz, DMT1 entra, ferritina guarda, ferroportina libera, hefaestina oxida, transferrina carrega no sangue.", "Dcytb reduce, DMT1 entra, ferritina guarda, ferroportina libera, hefaestina oxida, transferrina carga en la sangre.")],
 ["ferro", 0, T("Hepcidina: onde é feita e o que faz?", "Hepcidina: ¿dónde se hace y qué hace?"), T("No fígado. Bloqueia a ferroportina e prende o ferro nas células. Sobe com ferro alto e inflamação, cai com falta de ferro.", "En el hígado. Bloquea la ferroportina y atrapa el hierro en las células. Sube con hierro alto e inflamación, cae con falta de hierro.")],
 ["ferro", 0, T("Como o ferro é reciclado e como é perdido?", "¿Cómo se recicla y cómo se pierde el hierro?"), T("Macrófagos do baço fagocitam hemácias velhas e devolvem o ferro pela ferroportina. Perda: fezes, descamação e sangramento, quase não há excreção.", "Macrófagos del bazo fagocitan eritrocitos viejos y devuelven el hierro por la ferroportina. Pérdida: heces, descamación y sangrado, casi no hay excreción.")]
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "jejum_ferro",
 nome: T("Jejum de 3 dias e metabolismo do ferro", "Ayuno de 3 días y metabolismo del hierro"),
 curto: T("Jejum e ferro", "Ayuno y hierro"),
 fonte: "Simulado e sessão de voz de 08/12/2026",
 temas,
 pendentes: [
 T("Conferir com o livro ou com a professora os itens marcados como conhecimento geral (cortisol, tioforase, enzimas da cetogênese, glutamina no rim)", "Confirmar con el libro o con la profesora los puntos marcados como conocimiento general (cortisol, tioforasa, enzimas de la cetogénesis, glutamina en el riñón)"),
 T("Ferro: a Raquel ainda precisa repetir a cadeia com suas palavras e conferir na unidade 19", "Hierro: Raquel todavía debe repetir la cadena con sus palabras y confirmar en la unidad 19"),
 T("Caso do bebê com hipoglicemia sem cetonas ficou sem resposta", "El caso del bebé con hipoglucemia sin cetonas quedó sin respuesta"),
 T("Heme e icterícia hepática ainda não estão no Atlas", "Hemo e ictericia hepática aún no están en el Atlas")
 ],
 nota: null
 }
 };
});
