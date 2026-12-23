/* Fisiologia (2º ano), unidade Neuro II: receptores autônomos, LCR e pressão intracraniana (parcial 4). Criado em 16/12/2026 pelo Claude do Pedro.
 Fonte: Guía ampliada de Neurofisiología (seções 5 a 11, a mesma da unidade Neuro) e o resumo da sessão de 14/12 (cartões errados e pontos a confirmar).
 Completa os pendentes da unidade Neuro. Glasgow é conhecimento geral (não está no guia). Cartões: só acrescentar no fim.
 23/12/2026: entrou o que faltava do parcial 4 (dupla inervação, fármacos, meningite, medidas da PIC e o tema Glasgow). */
window.registrarUnidade("fisiologia", "neuro2", 7, (T, U, H) => {
 const { tx, g, caixa, seta, svg, v, tabela } = H;
 const AVISO = H.AVISO || T("Modelo simplificado. Confira com o livro ou com o professor.", "Modelo simplificado. Confirma con el libro o con el profesor.");
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + AVISO;
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}.sv .t-rd{fill:var(--rd)}</style>`;
 const no = (x, y, w, cor, s, on) => g(on, `<rect class="f-${cor}" x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/>` + tx(x, y + 4.5, s, { a: "middle" }));
 const xis = (x, y) => `<path d="M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}" stroke="var(--rd)" stroke-width="4" stroke-linecap="round"/>`;

 const figuras = {
 /* 4.2 tabela dos receptores (modo Testar) */
 receptores: () => tabela(T("Receptores autônomos", "Receptores autonómicos"), [T("Proteína", "Proteína"), T("Efeito típico", "Efecto típico")], [
 [T("Nicotínico (Nn)", "Nicotínico (Nn)"), v.tx(T("canal iônico", "canal iónico")), v.tx(T("gânglio e medula suprarrenal", "ganglio y médula suprarrenal"))],
 ["M2", v.tx("Gi"), v.tx(T("coração: ↓ frequência e condução", "corazón: ↓ frecuencia y conducción"))],
 ["M3", v.tx("Gq"), v.tx(T("músculo liso e glândulas: contrai, secreta", "músculo liso y glándulas: contrae, secreta"))],
 ["α1", v.tx("Gq"), v.tx(T("vasoconstrição, esfíncteres, midríase", "vasoconstricción, esfínteres, midriasis"))],
 ["α2", v.tx("Gi"), v.tx(T("freia a liberação de noradrenalina", "frena la liberación de noradrenalina"))],
 ["β1", v.tx("Gs"), v.tx(T("coração: ↑ frequência, condução, força", "corazón: ↑ frecuencia, conducción, fuerza"))],
 ["β2", v.tx("Gs"), v.tx(T("broncodilatação", "broncodilatación"))],
 ["β3", v.tx("Gs"), v.tx(T("relaxa o detrusor, lipólise", "relaja el detrusor, lipólisis"))]
 ], T("Cubra tudo e diga a proteína e o efeito de cada receptor.", "Cubrí todo y decí la proteína y el efecto de cada receptor."),
 T("Gs ↑ AMPc · Gi ↓ AMPc · Gq → PLC → IP3 e DAG → ↑ Ca²⁺. O nicotínico não usa proteína G: é canal iônico.", "Gs ↑ AMPc · Gi ↓ AMPc · Gq → PLC → IP3 y DAG → ↑ Ca²⁺. El nicotínico no usa proteína G: es canal iónico.")),
 /* 4.2 órgãos: susto x sofá (modo Testar) */
 orgaos: () => tabela(T("Susto x sofá: órgão por órgão", "Susto x sillón: órgano por órgano"), [T("Simpático (susto)", "Simpático (susto)"), T("Parassimpático (sofá)", "Parasimpático (sillón)")], [
 [T("Pupila", "Pupila"), v.tx(T("α1: midríase", "α1: midriasis")), v.tx(T("M3: miose", "M3: miosis"))],
 [T("Coração", "Corazón"), v.tx(T("β1: ↑ FC e força", "β1: ↑ FC y fuerza")), v.tx(T("M2: ↓ FC e condução", "M2: ↓ FC y conducción"))],
 [T("Brônquios", "Bronquios"), v.tx(T("β2: dilata", "β2: dilata")), v.tx(T("M3: contrai, secreta", "M3: contrae, secreta"))],
 [T("Vasos", "Vasos"), v.tx(T("α1: contrai (β2: dilata alguns)", "α1: contrae (β2: dilata algunos)")), v.tx(T("quase sem inervação", "casi sin inervación"))],
 [T("Bexiga", "Vejiga"), v.tx(T("β3 relaxa detrusor, α1 fecha: guarda", "β3 relaja detrusor, α1 cierra: guarda")), v.tx(T("M3 contrai detrusor: urina", "M3 contrae detrusor: orina"))],
 [T("Suor", "Sudor"), v.tx(T("simpático com ACh: M3", "simpático con ACh: M3")), v.tx(T("não tem", "no tiene"))]
 ], T("Cubra e diga o receptor e o efeito em cada lado.", "Cubrí y decí el receptor y el efecto de cada lado."),
 T("Exceções: o <b>suor</b> é simpático mas usa ACh em M3; a <b>medula suprarrenal</b> é um gânglio simpático modificado (nicotínico) que joga adrenalina e noradrenalina no sangue.", "Excepciones: el <b>sudor</b> es simpático pero usa ACh en M3; la <b>médula suprarrenal</b> es un ganglio simpático modificado (nicotínico) que vuelca adrenalina y noradrenalina a la sangre.")),
 /* 4.2 a pupila: dois músculos */
 pupila: () => {
 const iris = (rp, on) => {
 let raios = ""; for (let a = 0; a < 360; a += 20) { const r = a * Math.PI / 180; raios += `<path d="M${180 + (rp + 6) * Math.cos(r)} ${100 + (rp + 6) * Math.sin(r)}L${180 + 70 * Math.cos(r)} ${100 + 70 * Math.sin(r)}" stroke="var(--am)" stroke-width="3"/>`; }
 return g(on, `<circle cx="180" cy="100" r="74" class="f-sur"/>` + raios + `<circle cx="180" cy="100" r="${rp + 4}" fill="none" stroke="var(--vi)" stroke-width="7"/><circle cx="180" cy="100" r="${rp}" fill="var(--ink)"/>`);
 };
 const corpo = ESTILO + g("", iris(38, ""), "sus") + g("", iris(14, ""), "sof") +
 g("", tx(8, 30, T("radial (α1)", "radial (α1)"), { c: "t-am" }) + tx(8, 46, T("contrai: abre", "contrae: abre"), { c: "mut" }) + tx(352, 30, T("susto", "susto"), { a: "end" }), "sus") +
 g("", tx(8, 30, T("esfíncter (M3)", "esfínter (M3)"), { c: "t-vi" }) + tx(8, 46, T("contrai: fecha", "contrae: cierra"), { c: "mut" }) + tx(352, 30, T("sofá", "sillón"), { a: "end" }), "sof") +
 g("", caixa(8, 188, 344, 40, "am", T("MIDRÍASE", "MIDRIASIS"), T("simpático, α1, músculo radial", "simpático, α1, músculo radial")), "sus") +
 g("", caixa(8, 188, 344, 40, "vi", T("MIOSE", "MIOSIS"), T("parassimpático, M3, esfíncter da pupila", "parasimpático, M3, esfínter de la pupila")), "sof");
 return U.estados(T("A pupila: dois músculos", "La pupila: dos músculos"), svg(236, T("A íris tem um músculo radial, que o simpático contrai por alfa-1 e abre a pupila, e um esfíncter, que o parassimpático contrai por M3 e fecha a pupila", "El iris tiene un músculo radial, que el simpático contrae por alfa-1 y abre la pupila, y un esfínter, que el parasimpático contrae por M3 y cierra la pupila"), corpo), [
 { id: "sus", r: T("Susto", "Susto"), d: T("Simpático, <b>α1</b>, contrai o músculo <b>radial</b> (os raios laranja): a pupila abre. <b>Midríase</b>.", "Simpático, <b>α1</b>, contrae el músculo <b>radial</b> (los rayos naranja): la pupila se abre. <b>Midriasis</b>.") },
 { id: "sof", r: T("Sofá", "Sillón"), d: T("Parassimpático, <b>M3</b>, contrai o <b>esfíncter</b> (o anel roxo): a pupila fecha. <b>Miose = M3</b>, não α1. Na Síndrome de Horner falta o simpático: miose.", "Parasimpático, <b>M3</b>, contrae el <b>esfínter</b> (el anillo violeta): la pupila se cierra. <b>Miosis = M3</b>, no α1. En el síndrome de Horner falta el simpático: miosis.") }
 ], { cap: CAPF });
 },
 /* 4.3 o caminho do LCR */
 ventriculos: () => {
 const passo = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" class="f-gr"/>` + tx(x, y + 4.5, String(n), { a: "middle" });
 const corpo = ESTILO +
 /* crânio, espaço subaracnóideo e encéfalo */
 `<ellipse cx="170" cy="130" rx="150" ry="104" class="f-sunk"/>` + `<ellipse cx="170" cy="130" rx="134" ry="90" class="f-rs" opacity=".55"/>` +
 tx(170, 228, T("espaço subaracnóideo (entre o encéfalo e o crânio)", "espacio subaracnoideo (entre el encéfalo y el cráneo)"), { a: "middle", c: "mut" }) +
 /* seio sagital no topo, com granulações */
 `<path d="M140 24L170 14L200 24Z" class="f-bl"/>` + `<circle cx="158" cy="36" r="5" class="f-bl"/><circle cx="182" cy="36" r="5" class="f-bl"/>` +
 tx(214, 20, T("seio sagital superior", "seno sagital superior"), { c: "t-bl" }) +
 /* ventrículos */
 g("prod circ tudo nc", `<path d="M90 120C90 80 150 66 200 74C236 80 246 104 232 120C212 104 140 100 124 124Z" class="f-bl" opacity=".75"/>` + tx(150, 92, T("laterais", "laterales"), { a: "middle" })) +
 g("circ tudo nc", `<rect x="176" y="118" width="12" height="40" rx="5" class="f-bl" opacity=".75"/>` + tx(200, 146, "3º", {}) +
 `<path d="M182 158C184 170 196 176 204 180" stroke="var(--bl)" stroke-width="4" fill="none"/>` + tx(150, 178, T("aqueduto", "acueducto"), { c: "mut" }) +
 `<path d="M204 176L224 188L208 206L196 190Z" class="f-bl" opacity=".75"/>` + tx(230, 202, "4º", {})) +
 /* plexos coroides */
 g("prod tudo", `<path d="M120 112q6 -8 12 0t12 0t12 0" stroke="var(--rd)" stroke-width="3" fill="none"/>` + tx(76, 140, T("plexo coroide", "plexo coroideo"), { c: "t-rd" })) +
 /* passos */
 g("circ tudo", passo(186, 106, 1) + passo(198, 166, 2) + passo(236, 214, 3) + passo(290, 70, 4) + `<path d="M226 206C268 170 300 120 290 84" stroke="var(--gr)" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/>`) +
 g("reab tudo", passo(170, 50, 5) + `<path d="M280 62C250 40 220 34 196 36" stroke="var(--gr)" stroke-width="2.5" fill="none" stroke-dasharray="5 4" marker-end="url(#ah-gr)"/>`) +
 /* obstrução no aqueduto */
 g("", `<path transform="translate(160 100) scale(1.3) translate(-160 -100)" d="M90 120C90 80 150 66 200 74C236 80 246 104 232 120C212 104 140 100 124 124Z" fill="var(--rd)" opacity=".35"/>` + `<rect x="172" y="114" width="20" height="46" rx="7" fill="var(--rd)" opacity=".35"/>` + xis(184, 166) + tx(40, 60, T("laterais e 3º dilatam", "laterales y 3º se dilatan"), { c: "t-rd" }), "nc");
 return U.estados(T("O caminho do LCR", "El camino del LCR"), svg(240, T("O LCR é produzido nos plexos coroides, passa dos ventrículos laterais pelos forames de Monro ao terceiro ventrículo, pelo aqueduto de Sylvius ao quarto, sai por Magendie e Luschka ao espaço subaracnóideo e é reabsorvido nas granulações aracnoides para o seio sagital", "El LCR se produce en los plexos coroideos, pasa de los ventrículos laterales por los agujeros de Monro al tercer ventrículo, por el acueducto de Silvio al cuarto, sale por Magendie y Luschka al espacio subaracnoideo y se reabsorbe en las granulaciones aracnoideas hacia el seno sagital"), corpo), [
 { id: "prod", r: T("Produção", "Producción"), d: T("Nos <b>plexos coroides</b> dos ventrículos (sobretudo os laterais). Não é só filtração: o epitélio transporta Na⁺, Cl⁻ e HCO₃⁻ e a água segue. Cerca de <b>500 ml por dia</b>, com ~150 ml circulando: renova-se várias vezes ao dia.", "En los <b>plexos coroideos</b> de los ventrículos (sobre todo los laterales). No es solo filtración: el epitelio transporta Na⁺, Cl⁻ y HCO₃⁻ y el agua sigue. Cerca de <b>500 ml por día</b>, con ~150 ml circulando: se renueva varias veces al día.") },
 { id: "circ", r: T("Circulação", "Circulación"), d: T("1 laterais → <b>forames de Monro</b> → 3º ventrículo · 2 <b>aqueduto de Sylvius</b> → 4º ventrículo · 3 <b>Magendie</b> (medial) e <b>Luschka</b> (laterais) → 4 espaço subaracnóideo, ao redor do encéfalo e da medula.", "1 laterales → <b>agujeros de Monro</b> → 3º ventrículo · 2 <b>acueducto de Silvio</b> → 4º ventrículo · 3 <b>Magendie</b> (medial) y <b>Luschka</b> (laterales) → 4 espacio subaracnoideo, alrededor del encéfalo y la médula.") },
 { id: "reab", r: T("Reabsorção", "Reabsorción"), d: T("5 Nas <b>granulações (vilosidades) aracnoides</b>, para os seios venosos, sobretudo o <b>sagital superior</b>. Depende de gradiente: a pressão do LCR maior que a venosa.", "5 En las <b>granulaciones (vellosidades) aracnoideas</b>, hacia los senos venosos, sobre todo el <b>sagital superior</b>. Depende de un gradiente: presión del LCR mayor que la venosa.") },
 { id: "nc", r: T("Hidrocefalia", "Hidrocefalia"), d: T("<b>Não comunicante (obstrutiva)</b>: bloqueio dentro dos ventrículos, ex. estenose do aqueduto; dilatam os ventrículos <b>antes</b> do bloqueio. <b>Comunicante</b>: o LCR sai, mas falha a reabsorção (granulações, depois de inflamação ou hemorragia). No bebê cresce o perímetro cefálico; no adulto sobe a PIC.", "<b>No comunicante (obstructiva)</b>: bloqueo dentro de los ventrículos, ej. estenosis del acueducto; se dilatan los ventrículos <b>antes</b> del bloqueo. <b>Comunicante</b>: el LCR sale, pero falla la reabsorción (granulaciones, tras inflamación o hemorragia). En el bebé crece el perímetro cefálico; en el adulto sube la PIC.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Na prova, separe as três etapas: <b>produção</b> (plexos coroides), <b>circulação</b> (ventrículos e espaço subaracnóideo), <b>reabsorção</b> (granulações para os seios).", "En la prueba, separá las tres etapas: <b>producción</b> (plexos coroideos), <b>circulación</b> (ventrículos y espacio subaracnoideo), <b>reabsorción</b> (granulaciones hacia los senos).") }
 ], { cap: T("Corte esquemático, posições aproximadas. ", "Corte esquemático, posiciones aproximadas. ") + CAPF });
 },
 /* 4.3 punção lombar */
 puncao: () => {
 let vert = ""; const nomes = ["L1", "L2", "L3", "L4", "L5"];
 nomes.forEach((n, i) => { const y = 30 + i * 40; vert += `<rect x="40" y="${y}" width="70" height="30" rx="6" class="f-sur"/>` + tx(75, y + 20, n, { a: "middle" }); });
 const corpo = ESTILO + vert +
 `<rect x="118" y="20" width="20" height="200" rx="8" class="f-sunk"/>` +
 `<path d="M128 20V78" stroke="var(--vi)" stroke-width="8" stroke-linecap="round"/>` + `<path d="M128 78L120 96M128 78L128 210M128 78L136 96M124 90L120 210M132 90L136 210" stroke="var(--vi)" stroke-width="1.5"/>` +
 tx(150, 52, T("medula termina", "la médula termina"), { c: "t-vi" }) + tx(150, 68, T("em L1–L2", "en L1–L2"), { c: "t-vi" }) +
 tx(150, 172, T("cauda equina:", "cola de caballo:"), { c: "mut" }) + tx(150, 186, T("raízes que se afastam", "raíces que se apartan"), { c: "mut" }) +
 g("ok tudo", `<path d="M330 145L146 145" stroke="var(--gr)" stroke-width="4" stroke-linecap="round" marker-end="url(#ah-gr)"/>` + tx(250, 136, T("agulha em L3–L4 ou L4–L5", "aguja en L3–L4 o L4–L5"), { a: "middle", c: "t-gr" })) +
 g("", caixa(150, 196, 202, 40, "rd", T("cuidado: massa ou HIC", "cuidado: masa o HIC"), T("risco de herniação", "riesgo de herniación")), "risco");
 return U.estados(T("Punção lombar: onde e quando não", "Punción lumbar: dónde y cuándo no"), svg(244, T("A medula termina em L1 e L2 no adulto; a punção lombar se faz entre L3 e L4 ou L4 e L5, onde só há raízes da cauda equina; com massa ou hipertensão intracraniana pode causar herniação", "La médula termina en L1 y L2 en el adulto; la punción lumbar se hace entre L3 y L4 o L4 y L5, donde solo hay raíces de la cola de caballo; con masa o hipertensión intracraneal puede causar herniación"), corpo), [
 { id: "ok", r: T("Onde", "Dónde"), d: T("No adulto a medula termina por volta de <b>L1–L2</b>. A punção se faz em <b>L3–L4 ou L4–L5</b>: ali só há raízes da cauda equina, que se afastam da agulha. Serve para estudar o LCR (meningite) e medir a pressão de abertura.", "En el adulto la médula termina alrededor de <b>L1–L2</b>. La punción se hace en <b>L3–L4 o L4–L5</b>: ahí solo hay raíces de la cola de caballo, que se apartan de la aguja. Sirve para estudiar el LCR (meningitis) y medir la presión de apertura.") },
 { id: "risco", r: T("Quando não", "Cuándo no"), d: T("Com suspeita de <b>massa</b> ou <b>hipertensão intracraniana</b>, tirar LCR por baixo cria um gradiente de pressão e pode causar <b>herniação</b>. Antes: exame neurológico e imagem.", "Con sospecha de <b>masa</b> o <b>hipertensión intracraneal</b>, sacar LCR por abajo crea un gradiente de presión y puede causar <b>herniación</b>. Antes: examen neurológico e imagen.") }
 ], { cap: CAPF });
 },
 /* 4.4 Monro-Kellie */
 monro: () => {
 const barra = (y, w, cor, txt) => `<rect x="90" y="${y}" width="${w}" height="30" rx="6" class="f-${cor}"/>` + tx(98, y + 20, txt, {});
 const corpo = ESTILO + `<rect x="80" y="20" width="200" height="140" rx="40" fill="none" stroke="var(--ink)" stroke-width="5"/>` + tx(180, 14, T("crânio rígido", "cráneo rígido"), { a: "middle", c: "mut" }) +
 g("", barra(40, 148, "rs", T("cérebro 80%", "cerebro 80%")) + barra(76, 60, "rd", T("sangue 10%", "sangre 10%")) + barra(112, 60, "bl", T("LCR 10%", "LCR 10%")), "nl") +
 g("", barra(40, 176, "rs", T("cérebro + edema/tumor", "cerebro + edema/tumor")) + barra(76, 40, "rd", T("sangue", "sangre")) + barra(112, 34, "bl", "LCR") +
 seta("M140 91H330", "gr") + tx(352, 106, T("sangue sai", "sale sangre"), { a: "end", c: "t-gr" }) + seta("M134 127H330", "gr") + tx(352, 142, T("LCR desce", "LCR baja"), { a: "end", c: "t-gr" }), "comp") +
 g("", barra(40, 184, "rs", T("cérebro + edema/tumor", "cerebro + edema/tumor")) + barra(76, 18, "rd", "") + barra(112, 14, "bl", "") + tx(120, 96, T("reserva acabou", "se acabó la reserva"), { c: "t-rd" }), "desc") +
 g("", caixa(40, 176, 280, 40, "sur", T("volume total constante", "volumen total constante"), T("PIC normal 5–15 mmHg", "PIC normal 5–15 mmHg")), "nl") +
 g("", caixa(40, 176, 280, 40, "gr", T("compensa: os outros dois cedem", "compensa: los otros dos ceden"), T("a PIC quase não sobe", "la PIC casi no sube")), "comp") +
 g("", caixa(40, 176, 280, 40, "rd", T("descompensa: PIC dispara", "descompensa: la PIC se dispara"), T("um pouco mais de volume, muita pressão", "un poco más de volumen, mucha presión")), "desc");
 return U.estados(T("Monro-Kellie: três volumes numa caixa", "Monro-Kellie: tres volúmenes en una caja"), svg(224, T("Dentro do crânio rígido o volume de cérebro, sangue e LCR é constante; se um aumenta, os outros cedem até a reserva acabar e a pressão intracraniana disparar", "Dentro del cráneo rígido el volumen de cerebro, sangre y LCR es constante; si uno aumenta, los otros ceden hasta que se acaba la reserva y la presión intracraneal se dispara"), corpo), [
 { id: "nl", r: T("Normal", "Normal"), d: T("Crânio rígido com três conteúdos: <b>cérebro ~80%</b>, <b>sangue ~10%</b>, <b>LCR ~10%</b>. A soma é constante. O valor de PIC normal (5–15 mmHg) está no guia, p. 11.", "Cráneo rígido con tres contenidos: <b>cerebro ~80%</b>, <b>sangre ~10%</b>, <b>LCR ~10%</b>. La suma es constante. El valor de PIC normal (5–15 mmHg) está en la guía, p. 11.") },
 { id: "comp", r: T("Compensa", "Compensa"), d: T("Se um cresce (tumor, edema, hemorragia, hidrocefalia), os outros cedem: o <b>LCR desce</b> para o espaço subaracnóideo da medula e é mais reabsorvido; o <b>sangue venoso</b> sai do crânio. A PIC quase não muda.", "Si uno crece (tumor, edema, hemorragia, hidrocefalia), los otros ceden: el <b>LCR baja</b> al espacio subaracnoideo espinal y se reabsorbe más; la <b>sangre venosa</b> sale del cráneo. La PIC casi no cambia.") },
 { id: "desc", r: T("Descompensa", "Descompensa"), d: T("Quando a reserva acaba, um pouquinho a mais de volume faz a PIC <b>disparar</b> (a curva volume-pressão fica muito empinada).", "Cuando se acaba la reserva, un poquito más de volumen hace que la PIC se <b>dispare</b> (la curva volumen-presión se vuelve muy empinada).") }
 ], { cap: CAPF });
 },
 /* 4.4 o círculo vicioso e a PPC */
 circulo: () => {
 const P = [[180, 34, T("PIC ↑", "PIC ↑"), "rd"], [306, 92, T("PPC ↓", "PPC ↓"), "am"], [290, 192, T("isquemia, ATP ↓", "isquemia, ATP ↓"), "sur"], [180, 236, T("bomba Na⁺/K⁺ falha", "bomba Na⁺/K⁺ falla"), "sur"], [70, 192, T("entra água: edema", "entra agua: edema"), "bl"], [54, 92, T("volume ↑", "volumen ↑"), "rs"]];
 const ws = [70, 74, 128, 140, 126, 80];
 let s = ""; P.forEach(([x, y, t, c], i) => { s += no(x, y, ws[i], c, t, "ciclo tudo"); });
 const ar = [["M224 42L280 76"], ["M308 106L300 176"], ["M262 210L230 228"], ["M120 232L92 210"], ["M62 178L56 108"], ["M86 82L136 42"]].map(([d]) => seta(d, "rd")).join("").replace(/k-rd/g, "k-ink").replace(/tb-rd/g, "ah-ink");
 const corpo = ESTILO + s + g("ciclo tudo", ar) +
 g("ppc tudo", `<rect x="110" y="104" width="140" height="78" rx="12" class="f-sunk"/>` + tx(180, 126, T("PPC = PAM − PIC", "PPC = PAM − PIC"), { a: "middle" }) +
 tx(180, 146, "90 − 10 = 80", { a: "middle", c: "t-bl" }) + tx(180, 164, "90 − 30 = 60", { a: "middle", c: "t-rd" })) +
 g("", caixa(30, 260, 300, 40, "rd", T("tríade de Cushing (tardia)", "tríada de Cushing (tardía)"), T("hipertensão · bradicardia · respiração irregular", "hipertensión · bradicardia · respiración irregular")), "cush");
 return U.estados(T("PIC alta: o círculo vicioso", "PIC alta: el círculo vicioso"), svg(306, T("A pressão intracraniana alta baixa a pressão de perfusão cerebral, que é a pressão arterial média menos a intracraniana; vem isquemia, falta ATP, a bomba sódio-potássio falha, entra água, o edema aumenta o volume e a pressão sobe mais", "La presión intracraneal alta baja la presión de perfusión cerebral, que es la presión arterial media menos la intracraneal; viene isquemia, falta ATP, la bomba sodio-potasio falla, entra agua, el edema aumenta el volumen y la presión sube más"), corpo), [
 { id: "ppc", r: "PPC", d: T("<b>PPC = PAM − PIC</b>. PAM 90 e PIC 10: PPC 80. Se a PIC sobe a 30 com a mesma PAM: PPC 60. E a <b>PAM = diastólica + 1/3 da pressão de pulso</b> (usa a diastólica).", "<b>PPC = PAM − PIC</b>. PAM 90 y PIC 10: PPC 80. Si la PIC sube a 30 con la misma PAM: PPC 60. Y la <b>PAM = diastólica + 1/3 de la presión de pulso</b> (usa la diastólica).") },
 { id: "ciclo", r: T("O círculo", "El círculo"), d: T("PIC alta → PPC baixa → isquemia → falta ATP → a <b>bomba Na⁺/K⁺</b> (3 Na⁺ para fora, 2 K⁺ para dentro) falha → entra água: <b>edema citotóxico</b> → volume sobe → PIC sobe mais.", "PIC alta → PPC baja → isquemia → falta ATP → la <b>bomba Na⁺/K⁺</b> (3 Na⁺ afuera, 2 K⁺ adentro) falla → entra agua: <b>edema citotóxico</b> → sube el volumen → la PIC sube más.") },
 { id: "cush", r: "Cushing", d: T("Sinal <b>tardio</b> de HIC grave: <b>hipertensão</b> (com pressão de pulso ampla), <b>bradicardia</b> e <b>respiração irregular</b>. O simpático sobe a PA para manter a perfusão; os barorreceptores respondem com bradicardia; o tronco comprimido altera a respiração. Risco de herniação.", "Signo <b>tardío</b> de HIC grave: <b>hipertensión</b> (con presión de pulso amplia), <b>bradicardia</b> y <b>respiración irregular</b>. El simpático sube la PA para sostener la perfusión; los barorreceptores responden con bradicardia; el tronco comprimido altera la respiración. Riesgo de herniación.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Frase do oral: PIC alta → PPC baixa → isquemia → falha energética → edema → PIC ainda mais alta.", "Frase del oral: PIC alta → PPC baja → isquemia → falla energética → edema → PIC aún más alta.") }
 ], { cap: CAPF });
 }
 };

 Object.assign(figuras, {
    nRecFarm() {
      return tabela(T("Fármacos que ativam ou bloqueiam cada receptor", "Fármacos que activan o bloquean cada receptor"), [T("Agonistas", "Agonistas"), T("Antagonistas", "Antagonistas")], [
        ["α1", v.tx(T("noradrenalina, fenilefrina", "noradrenalina, fenilefrina")), v.tx(T("fenoxibenzamina, prazosina", "fenoxibenzamina, prazosina"))],
        ["α2", v.tx(T("clonidina", "clonidina")), v.tx(T("ioimbina", "yohimbina"))],
        ["β1", v.tx(T("noradrenalina, adrenalina, dobutamina", "noradrenalina, adrenalina, dobutamina")), v.tx(T("propranolol, metoprolol", "propranolol, metoprolol"))],
        ["β2", v.tx(T("adrenalina, albuterol", "adrenalina, albuterol")), v.tx(T("propranolol, butoxamina", "propranolol, butoxamina"))],
        [T("Nicotínico", "Nicotínico"), v.tx(T("ACh, nicotina", "ACh, nicotina")), v.tx(T("curare; hexametônio (gânglio)", "curare; hexametonio (ganglio)"))],
        [T("Muscarínico", "Muscarínico"), v.tx(T("ACh, muscarina", "ACh, muscarina")), v.tx(T("atropina", "atropina"))]
      ], T("Serve para raciocinar efeitos: a atropina tira o freio vagal (taquicardia, boca seca, midríase).", "Sirve para razonar efectos: la atropina saca el freno vagal (taquicardia, boca seca, midriasis)."), null, T("Sua guia nova, do Costanzo cap. 2 (tabela 2-2). ", "Tu guía nueva, del Costanzo cap. 2 (tabla 2-2). ") + AVISO);
    },
    nLCRmen() {
      return tabela(T("Líquor na meningite", "LCR en la meningitis"), [T("Normal", "Normal"), T("Bacteriana", "Bacteriana"), T("Viral", "Viral")], [
        [T("Aspecto", "Aspecto"), v.tx(T("claro", "claro")), v.up(T("turvo", "turbio")), v.tx(T("claro", "claro"))],
        [T("Células", "Células"), v.tx(T("quase nenhuma", "casi ninguna")), v.up(T("neutrófilos", "neutrófilos")), v.up(T("linfócitos", "linfocitos"))],
        [T("Glicose", "Glucosa"), v.tx(T("60% da do sangue", "60% de la sangre")), v.dn(T("baixa", "baja")), v.eq(T("normal", "normal"))],
        [T("Proteínas", "Proteínas"), v.tx(T("baixas", "bajas")), v.up(T("altas", "altas")), v.up(T("pouco altas", "poco altas"))]
      ], T("A bactéria consome glicose e chama neutrófilos; o vírus deixa a glicose normal. A tuberculosa tem linfócitos com glicose baixa.", "La bacteria consume glucosa y llama neutrófilos; el virus deja la glucosa normal. La tuberculosa tiene linfocitos con glucosa baja."), null, T("Bacteriana: caso da sua aula; resto: conhecimento geral. ", "Bacteriana: caso de tu clase; el resto: conocimiento general. ") + AVISO);
    },
    nPicMed() {
      return tabela(T("Como baixar a PIC: cada medida tira um volume", "Cómo bajar la PIC: cada medida saca un volumen"), [T("Volume que cai", "Volumen que baja"), T("Como", "Cómo")], [
        [T("Drenar líquor", "Drenar LCR"), v.dn(T("líquor", "LCR")), v.tx(T("cateter no ventrículo", "catéter en el ventrículo"))],
        [T("Hiperventilar", "Hiperventilar"), v.dn(T("sangue", "sangre")), v.tx(T("CO₂ baixo contrai os vasos; só por pouco tempo", "CO₂ bajo contrae los vasos; solo por poco tiempo"))],
        [T("Salina hipertônica ou manitol", "Salina hipertónica o manitol"), v.dn(T("água do encéfalo", "agua del encéfalo")), v.tx(T("puxa água por osmose", "saca agua por ósmosis"))],
        [T("Cabeceira a 30°", "Cabecera a 30°"), v.dn(T("sangue venoso", "sangre venosa")), v.tx(T("cabeça reta: ajuda o retorno venoso", "cabeza recta: ayuda el retorno venoso"))]
      ], T("É Monro-Kellie ao contrário: para a PIC cair, um dos três volumes tem de cair.", "Es Monro-Kellie al revés: para que la PIC baje, uno de los tres volúmenes tiene que bajar."), null, T("Caso do seu apunte de Endocrinologia 1 e sua guia ampliada de neuro (seção 11). ", "Caso de tu apunte de Endocrinología 1 y tu guía ampliada de neuro (sección 11). ") + AVISO);
    },
    nGCS() {
      return tabela(T("Escala de coma de Glasgow", "Escala de coma de Glasgow"), [T("Ocular", "Ocular"), T("Verbal", "Verbal"), T("Motora", "Motora")], [
        ["6", v.na("—"), v.na("—"), v.tx(T("obedece", "obedece"))],
        ["5", v.na("—"), v.tx(T("orientado", "orientado")), v.tx(T("localiza a dor", "localiza el dolor"))],
        ["4", v.tx(T("espontânea", "espontánea")), v.tx(T("confuso", "confuso")), v.tx(T("retira", "retira"))],
        ["3", v.tx(T("ao falar", "al hablarle")), v.tx(T("palavras inadequadas", "palabras inapropiadas")), v.dn(T("decorticação", "decorticación"))],
        ["2", v.tx(T("à dor", "al dolor")), v.tx(T("sons", "sonidos")), v.dn(T("descerebração", "descerebración"))],
        ["1", v.na(T("não abre", "no abre")), v.na(T("nenhuma", "ninguna")), v.na(T("nenhuma", "ninguna"))]
      ], T("Some a melhor resposta de cada coluna: 3 a 15. 13 a 15 leve, 9 a 12 moderado, 8 ou menos grave.", "Sumá la mejor respuesta de cada columna: 3 a 15. 13 a 15 leve, 9 a 12 moderado, 8 o menos grave."), null, T("Conhecimento geral (Teasdale e Jennett). ", "Conocimiento general (Teasdale y Jennett). ") + AVISO);
    },
 });

 const temas = [
 {
 id: "receptores", n: "4.2",
 nome: T("Receptores autônomos e efeitos por órgão", "Receptores autonómicos y efectos por órgano"),
 curto: T("Receptores do SNA", "Receptores del SNA"),
 sub: T("Nicotínico, M2, M3, α1, α2, β1, β2, β3; susto x sofá; exceções", "Nicotínico, M2, M3, α1, α2, β1, β2, β3; susto x sillón; excepciones"),
 estudado: "2026-12-14",
 figuras: ["receptores", "orgaos", "pupila", "nRecFarm"],
 aviso: T("Do Guía ampliada de Neurofisiología, pp. 7–9. β1 na renina (rim) é conhecimento geral, não está no guia. Dupla inervação, regras e fármacos: guia de 14/12 à noite, conferida com o Costanzo cap. 2 (tabelas 2-2 a 2-4).", "De la Guía ampliada de Neurofisiología, pp. 7–9. β1 en la renina (riñón) es conocimiento general, no está en la guía. Doble inervación, reglas y fármacos: guía del 14/12 a la noche, cotejada con el Costanzo cap. 2 (tablas 2-2 a 2-4)."),
 confirmar: [T("Bexiga: no Costanzo (tabela 2-3) o detrusor relaxa por β2; na sua guia ampliada, por β3. Qual a cátedra usa?", "Vejiga: en el Costanzo (tabla 2-3) el detrusor se relaja por β2; en tu guía ampliada, por β3. ¿Cuál usa la cátedra?")],
 chave: T("Pré-ganglionar sempre ACh em nicotínico. Pós: simpático noradrenalina (α e β), parassimpático ACh (M2 coração, M3 músculo liso e glândulas). α1 contrai vasos, β1 acelera o coração, β2 dilata brônquios, M3 faz miose.", "Preganglionar siempre ACh en nicotínico. Pos: simpático noradrenalina (α y β), parasimpático ACh (M2 corazón, M3 músculo liso y glándulas). α1 contrae vasos, β1 acelera el corazón, β2 dilata bronquios, M3 hace miosis."),
 resumo: [
 [T("Regra de ouro", "Regla de oro"), [
 T("Pré-ganglionar = ACh em receptor nicotínico (Nn, canal iônico), nos dois sistemas.", "Preganglionar = ACh en receptor nicotínico (Nn, canal iónico), en los dos sistemas."),
 T("Pós-ganglionar: simpático = noradrenalina (α, β); parassimpático = ACh (muscarínicos).", "Posganglionar: simpático = noradrenalina (α, β); parasimpático = ACh (muscarínicos)."),
 T("Simpático: pré curta, pós longa (gânglio perto da medula). Parassimpático: pré longa, pós curta (gânglio perto do órgão).", "Simpático: pre corta, pos larga (ganglio cerca de la médula). Parasimpático: pre larga, pos corta (ganglio cerca del órgano).")
 ]],
 [T("Receptores", "Receptores"), [
 T("M2 (Gi): coração, ↓ frequência e condução. M3 (Gq): músculo liso e glândulas, contrai e secreta.", "M2 (Gi): corazón, ↓ frecuencia y conducción. M3 (Gq): músculo liso y glándulas, contrae y secreta."),
 T("α1 (Gq): vasoconstrição, esfíncteres, músculo radial da íris (midríase). α2 (Gi): freia a liberação de NE.", "α1 (Gq): vasoconstricción, esfínteres, músculo radial del iris (midriasis). α2 (Gi): frena la liberación de NA."),
 T("β1 (Gs): coração ↑ frequência, condução e força. β2 (Gs): broncodilatação, vasodilatação em alguns leitos. β3 (Gs): relaxa o detrusor, lipólise.", "β1 (Gs): corazón ↑ frecuencia, conducción y fuerza. β2 (Gs): broncodilatación, vasodilatación en algunos lechos. β3 (Gs): relaja el detrusor, lipólisis.")
 ]],
 [T("Exceções e clínica", "Excepciones y clínica"), [
 T("Suor: simpático, mas com ACh em M3. Medula suprarrenal: gânglio modificado, nicotínico; libera adrenalina e noradrenalina no sangue.", "Sudor: simpático, pero con ACh en M3. Médula suprarrenal: ganglio modificado, nicotínico; libera adrenalina y noradrenalina a la sangre."),
 T("Atropina bloqueia muscarínicos (↑ FC, ↓ secreções). Betabloqueador β1 baixa FC e força. Horner: ptose, miose, anidrose.", "La atropina bloquea muscarínicos (↑ FC, ↓ secreciones). El betabloqueante β1 baja FC y fuerza. Horner: ptosis, miosis, anhidrosis.")
 ]],
 [T("Dupla inervação", "Doble inervación"), [
 T("Quase todos os órgãos recebem as duas divisões, que agem de forma recíproca ou sinérgica. Coração: o simpático sobe e o parassimpático baixa frequência, condução e força. Parede digestiva e da bexiga: o simpático relaxa, o parassimpático contrai.", "Casi todos los órganos reciben las dos divisiones, que actúan de forma recíproca o sinérgica. Corazón: el simpático sube y el parasimpático baja frecuencia, conducción y fuerza. Pared digestiva y de la vejiga: el simpático relaja, el parasimpático contrae."),
 T("Nodo SA: se a pressão cai, o centro vasomotor sobe o simpático e baixa o parassimpático ao mesmo tempo. Não competem: as duas mudanças sobem a frequência.", "Nodo SA: si baja la presión, el centro vasomotor sube el simpático y baja el parasimpático a la vez. No compiten: los dos cambios suben la frecuencia."),
 T("Bexiga. Enchimento: manda o simpático (L1 a L3); o detrusor relaxa por β2 (β3 na sua guia ampliada) e o esfíncter interno contrai por α1. Esvaziamento: manda o parassimpático (S2 a S4); o detrusor contrai e o esfíncter interno relaxa, os dois por receptor M. O esfíncter externo é esquelético e voluntário.", "Vejiga. Llenado: manda el simpático (L1 a L3); el detrusor se relaja por β2 (β3 en tu guía ampliada) y el esfínter interno se contrae por α1. Vaciado: manda el parasimpático (S2 a S4); el detrusor se contrae y el esfínter interno se relaja, los dos por receptor M. El esfínter externo es esquelético y voluntario."),
 T("Só têm simpático: sudoríparas, músculo liso dos vasos, pilomotores, fígado, tecido adiposo e rim. Genitais masculinos: ejaculação simpática, ereção parassimpática.", "Solo tienen simpático: sudoríparas, músculo liso de los vasos, pilomotores, hígado, tejido adiposo y riñón. Genitales masculinos: eyaculación simpática, erección parasimpática.")
 ]],
 [T("Três regras do livro", "Tres reglas del libro"), [
 T("1) No parassimpático, o órgão efetor tem SÓ receptores muscarínicos. 2) No simpático há os quatro adrenérgicos e, nas sudoríparas, muscarínicos. 3) O receptor vai com a função: α1 contrai músculo liso (vasos, esfíncteres, pilomotores, radial da íris); β1 faz o coração e o metabolismo (gliconeogênese, lipólise, renina); β2 relaxa músculo liso (bronquíolos, parede da bexiga e do tubo digestivo).", "1) En el parasimpático, el órgano efector tiene SOLO receptores muscarínicos. 2) En el simpático están los cuatro adrenérgicos y, en las sudoríparas, muscarínicos. 3) El receptor va con la función: α1 contrae músculo liso (vasos, esfínteres, pilomotores, radial del iris); β1 hace el corazón y el metabolismo (gluconeogénesis, lipólisis, renina); β2 relaja músculo liso (bronquiolos, pared de la vejiga y del tubo digestivo)."),
 T("α2 é inibidor. Como autorreceptor na terminal simpática, a noradrenalina freia sua própria liberação; como heterorreceptor na terminal parassimpática digestiva, freia a liberação de ACh. A medula suprarrenal não tem α2.", "El α2 es inhibidor. Como autorreceptor en la terminal simpática, la noradrenalina frena su propia liberación; como heterorreceptor en la terminal parasimpática digestiva, frena la liberación de ACh. La médula suprarrenal no tiene α2."),
 T("Noradrenalina x adrenalina: o α1 é pouco sensível e precisa da noradrenalina concentrada que sai da terminal; o β1 é ativado pelas duas; o β2 sobretudo pela adrenalina da medula suprarrenal.", "Noradrenalina x adrenalina: el α1 es poco sensible y necesita la noradrenalina concentrada que sale de la terminal; el β1 lo activan las dos; el β2 sobre todo la adrenalina de la médula suprarrenal.")
 ]],
 [T("Nicotínicos e muscarínicos", "Nicotínicos y muscarínicos"), [
 T("Nicotínicos: placa motora (N1), todos os pós-ganglionares simpáticos e parassimpáticos (N2) e medula suprarrenal. São receptor e canal de Na⁺ e K⁺ ao mesmo tempo: entra Na⁺, sai K⁺ e o potencial fica perto de 0 mV, despolariza. O curare bloqueia os dois; o hexametônio só o do gânglio (bloqueador ganglionar).", "Nicotínicos: placa motora (N1), todas las posganglionares simpáticas y parasimpáticas (N2) y médula suprarrenal. Son receptor y canal de Na⁺ y K⁺ a la vez: entra Na⁺, sale K⁺ y el potencial queda cerca de 0 mV, despolariza. El curare bloquea los dos; el hexametonio solo el del ganglio (bloqueante ganglionar)."),
 T("Muscarínicos: em todos os órgãos efetores do parassimpático e, do simpático, nas sudoríparas. M1, M3 e M5 agem como o α1 (Gq, IP3, sobe o Ca²⁺); M2 e M4 baixam o AMPc. No nodo SA a Gi do M2 abre canais de K⁺ direto e baixa a frequência.", "Muscarínicos: en todos los órganos efectores del parasimpático y, del simpático, en las sudoríparas. M1, M3 y M5 actúan como el α1 (Gq, IP3, sube el Ca²⁺); M2 y M4 bajan el AMPc. En el nodo SA la Gi del M2 abre canales de K⁺ directo y baja la frecuencia.")
 ]]
 ],
 memo: [
 [T("gânglio", "ganglio"), ">", T("sempre nicotínico", "siempre nicotínico")],
 [T("susto", "susto"), ">", T("α1 pupila e vasos", "α1 pupila y vasos"), ">", T("β1 coração", "β1 corazón"), ">", T("β2 pulmão", "β2 pulmón")],
 [T("sofá", "sillón"), ">", T("M2 coração", "M2 corazón"), ">", T("M3 resto", "M3 resto")],
 ["Gs", ">", "↑ AMPc", "·", "Gi", ">", "↓ AMPc", "·", "Gq", ">", "Ca²⁺"]
 ],
 mapa: { c: T("Receptores|do SNA", "Receptores|del SNA"), r: [
 { t: T("Colinérgicos", "Colinérgicos"), f: [T("Nn: gânglio", "Nn: ganglio"), T("M2 coração, M3 resto", "M2 corazón, M3 resto")] },
 { t: "α", f: [T("α1 Gq: contrai", "α1 Gq: contrae"), T("α2 Gi: freia NE", "α2 Gi: frena NA")] },
 { t: "β", f: [T("β1 coração", "β1 corazón"), T("β2 brônquio, β3 bexiga", "β2 bronquio, β3 vejiga")] },
 { t: T("Exceções", "Excepciones"), f: [T("Suor: ACh M3", "Sudor: ACh M3"), T("Suprarrenal: nicotínico", "Suprarrenal: nicotínico")] }
 ] },
 guiada: {
 q: T("Uma pessoa leva um susto. Conte o que acontece na pupila, no coração e nos brônquios, com os receptores.", "Una persona se asusta. Contá qué pasa en la pupila, el corazón y los bronquios, con los receptores."),
 dicas: [T("Qual sistema domina no susto?", "¿Qué sistema domina en el susto?"), T("Qual receptor contrai o músculo radial da íris?", "¿Qué receptor contrae el músculo radial del iris?"), T("No coração é β1 ou β2? E nos brônquios?", "¿En el corazón es β1 o β2? ¿Y en los bronquios?")],
 r: T("Simpático: α1 contrai o radial (midríase), β1 acelera e fortalece o coração, β2 dilata os brônquios.", "Simpático: α1 contrae el radial (midriasis), β1 acelera y fortalece el corazón, β2 dilata los bronquios.")
 },
 quiz: [
 { q: T("Qual receptor faz vasoconstrição?", "¿Qué receptor hace vasoconstricción?"), o: ["α1", "β1", "β2", "M2"], c: 0, d: 1,
 e: T("A certa é a primeira. β1 é coração; β2 dilata.", "La correcta es la primera. β1 es corazón; β2 dilata.") },
 { q: T("Qual proteína G o β1 usa?", "¿Qué proteína G usa el β1?"), o: [T("Gs (↑ AMPc)", "Gs (↑ AMPc)"), T("Gq (Ca²⁺)", "Gq (Ca²⁺)"), T("Gi (↓ AMPc)", "Gi (↓ AMPc)"), T("Nenhuma, é canal", "Ninguna, es canal")], c: 0, d: 1,
 e: T("A certa é a primeira. Todos os β usam Gs.", "La correcta es la primera. Todos los β usan Gs.") },
 { q: T("Miose é feita por:", "La miosis la hace:"), o: [T("M3, esfíncter da pupila", "M3, esfínter de la pupila"), T("α1, músculo radial", "α1, músculo radial"), T("β2", "β2"), T("Nicotínico", "Nicotínico")], c: 0, d: 1,
 e: T("A certa é a primeira. α1 no radial dá midríase.", "La correcta es la primera. α1 en el radial da midriasis.") },
 { q: T("Que receptor tem a medula suprarrenal?", "¿Qué receptor tiene la médula suprarrenal?"), o: [T("Nicotínico", "Nicotínico"), T("Muscarínico M3", "Muscarínico M3"), "β1", "α2"], c: 0, d: 1,
 e: T("A certa é a primeira: ela é um gânglio simpático modificado.", "La correcta es la primera: es un ganglio simpático modificado.") },
 { q: T("O hexametônio bloqueia:", "El hexametonio bloquea:"), o: [T("Só o nicotínico do gânglio", "Solo el nicotínico del ganglio"), T("O nicotínico da placa motora", "El nicotínico de la placa motora"), T("Os muscarínicos do órgão", "Los muscarínicos del órgano"), T("Os receptores β", "Los receptores β")], c: 0, e: T("É bloqueador ganglionar; o curare bloqueia a placa motora e também o gânglio.", "Es bloqueante ganglionar; el curare bloquea la placa motora y también el ganglio."), d: 1 }
 ],
 termos: [["nicotínico", "nicotínico"], ["muscarínico", "muscarínico"], ["midríase", "midriasis"], ["miose", "miosis"], ["detrusor", "detrusor"]],
 erro: T("Dizer que β1 faz vasoconstrição (é α1), que β1 usa Gq (é Gs), que a miose é α1 (é M3), ou chamar o receptor da suprarrenal só de \"colinérgico\" (é nicotínico). E trocar somático (movimento voluntário) com autônomo (visceral).", "Decir que β1 hace vasoconstricción (es α1), que β1 usa Gq (es Gs), que la miosis es α1 (es M3), o llamar al receptor de la suprarrenal solo \"colinérgico\" (es nicotínico). Y confundir somático (movimiento voluntario) con autónomo (visceral).")
 },
 {
 id: "lcr", n: "4.3",
 nome: T("Líquido cefalorraquidiano, hidrocefalia e punção lombar", "Líquido cefalorraquídeo, hidrocefalia y punción lumbar"),
 curto: "LCR",
 sub: T("Produção, circulação, reabsorção; comunicante x não comunicante; onde punçar", "Producción, circulación, reabsorción; comunicante x no comunicante; dónde punzar"),
 estudado: "2026-12-14",
 figuras: ["ventriculos", "puncao", "nLCRmen"],
 aviso: T("Do Guía ampliada de Neurofisiología, seções 7 e 8. Os volumes (500 ml/dia, 150 ml) são orientativos e variam com a fonte. Composição conferida com o Costanzo (tabela 3-6); pressão de abertura, flutuação do encéfalo e meningite viral são conhecimento geral.", "De la Guía ampliada de Neurofisiología, secciones 7 y 8. Los volúmenes (500 ml/día, 150 ml) son orientativos y varían según la fuente. Composición cotejada con el Costanzo (tabla 3-6); presión de apertura, flotación del encéfalo y meningitis viral son conocimiento general."),
 chave: T("Produz nos plexos coroides, circula laterais → Monro → 3º → Sylvius → 4º → Magendie e Luschka → subaracnóideo, e é reabsorvido nas granulações aracnoides para os seios venosos.", "Se produce en los plexos coroideos, circula laterales → Monro → 3º → Silvio → 4º → Magendie y Luschka → subaracnoideo, y se reabsorbe en las granulaciones aracnoideas hacia los senos venosos."),
 resumo: [
 [T("Funções", "Funciones"), [
 T("Amortece golpes, faz o encéfalo flutuar (pesa menos), mantém o ambiente químico e leva nutrientes e resíduos.", "Amortigua golpes, hace flotar al encéfalo (pesa menos), mantiene el ambiente químico y lleva nutrientes y desechos.")
 ]],
 [T("O caminho", "El camino"), [
 T("Produção: plexos coroides (transporte ativo de Na⁺, Cl⁻, HCO₃⁻; a água segue). ~500 ml/dia, ~150 ml no total.", "Producción: plexos coroideos (transporte activo de Na⁺, Cl⁻, HCO₃⁻; el agua sigue). ~500 ml/día, ~150 ml en total."),
 T("Circulação: laterais → forames de Monro → 3º ventrículo → aqueduto de Sylvius → 4º ventrículo → Magendie e Luschka → espaço subaracnóideo.", "Circulación: laterales → agujeros de Monro → 3º ventrículo → acueducto de Silvio → 4º ventrículo → Magendie y Luschka → espacio subaracnoideo."),
 T("Reabsorção: granulações aracnoides → seios venosos (sagital superior), por gradiente de pressão.", "Reabsorción: granulaciones aracnoideas → senos venosos (sagital superior), por gradiente de presión.")
 ]],
 [T("Hidrocefalia e punção", "Hidrocefalia y punción"), [
 T("Não comunicante: bloqueio dentro dos ventrículos (estenose do aqueduto). Comunicante: falha a reabsorção.", "No comunicante: bloqueo dentro de los ventrículos (estenosis del acueducto). Comunicante: falla la reabsorción."),
 T("Punção lombar em L3–L4 ou L4–L5 (a medula termina em L1–L2). Perigosa com massa ou HIC: herniação.", "Punción lumbar en L3–L4 o L4–L5 (la médula termina en L1–L2). Peligrosa con masa o HIC: herniación.")
 ]],
 [T("Composição e barreira", "Composición y barrera"), [
 T("Composição comparada ao plasma (Costanzo, tabela 3-6): iguais Na⁺, Cl⁻, HCO₃⁻ e osmolaridade; mais baixos K⁺, Ca²⁺, glicose (uns 60% da do sangue), aminoácidos e pH; quase nada de proteína (cerca de 15 a 45 mg/dL) e colesterol; mais creatinina. Pressão de abertura na punção, deitado: cerca de 5 a 20 cmH₂O.", "Composición comparada con el plasma (Costanzo, tabla 3-6): iguales Na⁺, Cl⁻, HCO₃⁻ y osmolaridad; más bajos K⁺, Ca²⁺, glucosa (un 60% de la sangre), aminoácidos y pH; casi nada de proteína (unos 15 a 45 mg/dL) y colesterol; más creatinina. Presión de apertura en la punción, acostado: unos 5 a 20 cmH₂O."),
 T("Barreira hematoencefálica: junções estreitas entre as células endoteliais dos capilares cerebrais, com astrócitos ao redor. Passam fácil as substâncias lipossolúveis (O₂, CO₂); a glicose passa por transportador; muitas drogas não passam.", "Barrera hematoencefálica: uniones estrechas entre las células endoteliales de los capilares cerebrales, con astrocitos alrededor. Pasan fácil las sustancias liposolubles (O₂, CO₂); la glucosa pasa por transportador; muchas drogas no pasan."),
 T("Órgãos circunventriculares: lugares sem barreira, onde o cérebro \"prova\" o sangue. Área postrema (vômito por toxinas), eminência média e neuro-hipófise (hormônios).", "Órganos circunventriculares: lugares sin barrera, donde el cerebro \"prueba\" la sangre. Área postrema (vómito por toxinas), eminencia media y neurohipófisis (hormonas).")
 ]],
 [T("Meningite", "Meningitis"), [
 T("Meningite: bacteriana tem líquor turvo, neutrófilos, glicose baixa e proteína alta; viral tem líquor claro, linfócitos e glicose normal; tuberculosa tem linfócitos, glicose baixa e proteína muito alta. Hidrocefalia de pressão normal do idoso: marcha alterada, incontinência urinária e demência.", "Meningitis: la bacteriana tiene LCR turbio, neutrófilos, glucosa baja y proteína alta; la viral tiene LCR claro, linfocitos y glucosa normal; la tuberculosa tiene linfocitos, glucosa baja y proteína muy alta. Hidrocefalia normotensiva del anciano: marcha alterada, incontinencia urinaria y demencia.")
 ]]
 ],
 memo: [
 [T("plexo coroide", "plexo coroideo"), ">", T("laterais", "laterales"), ">", "Monro", ">", "3º", ">", "Sylvius", ">", "4º", ">", "Magendie/Luschka", ">", T("subaracnóideo", "subaracnoideo"), ">", T("granulações", "granulaciones")]
 ],
 mapa: { c: "LCR", r: [
 { t: T("Produção", "Producción"), f: [T("Plexos coroides", "Plexos coroideos"), T("~500 ml/dia", "~500 ml/día")] },
 { t: T("Circulação", "Circulación"), f: [T("Monro, Sylvius", "Monro, Silvio"), T("Magendie, Luschka", "Magendie, Luschka")] },
 { t: T("Reabsorção", "Reabsorción"), f: [T("Granulações aracnoides", "Granulaciones aracnoideas"), T("Seio sagital", "Seno sagital")] },
 { t: T("Hidrocefalia", "Hidrocefalia"), f: [T("Não comunicante: bloqueio", "No comunicante: bloqueo"), T("Comunicante: reabsorção", "Comunicante: reabsorción")] }
 ] },
 guiada: {
 q: T("Estenose do aqueduto de Sylvius: quais ventrículos dilatam e que tipo de hidrocefalia é?", "Estenosis del acueducto de Silvio: ¿qué ventrículos se dilatan y qué tipo de hidrocefalia es?"),
 dicas: [T("O aqueduto liga quais ventrículos?", "¿El acueducto une qué ventrículos?"), T("O que fica antes do bloqueio?", "¿Qué queda antes del bloqueo?")],
 r: T("Dilatam os laterais e o 3º (antes do bloqueio); o 4º não. É não comunicante (obstrutiva).", "Se dilatan los laterales y el 3º (antes del bloqueo); el 4º no. Es no comunicante (obstructiva).")
 },
 quiz: [
 { q: T("Onde o LCR é reabsorvido?", "¿Dónde se reabsorbe el LCR?"), o: [T("Granulações aracnoides, para os seios venosos", "Granulaciones aracnoideas, hacia los senos venosos"), T("Plexos coroides", "Plexos coroideos"), T("Aqueduto de Sylvius", "Acueducto de Silvio"), T("Forames de Monro", "Agujeros de Monro")], c: 0, d: 1,
 e: T("A certa é a primeira. Plexos coroides produzem.", "La correcta es la primera. Los plexos coroideos producen.") },
 { q: T("Em que nível se faz a punção lombar no adulto?", "¿A qué nivel se hace la punción lumbar en el adulto?"), o: [T("L3–L4 ou L4–L5", "L3–L4 o L4–L5"), T("L1–L2", "L1–L2"), T("T12–L1", "T12–L1"), T("S1–S2", "S1–S2")], c: 0,
 e: T("A certa é a primeira: abaixo do fim da medula (L1–L2).", "La correcta es la primera: debajo del final de la médula (L1–L2).") },
 { q: T("Líquor turvo, glicose baixa, proteínas altas e polimorfonucleares:", "LCR turbio, glucosa baja, proteínas altas y polimorfonucleares:"), o: [T("Meningite (caso da sua aula)", "Meningitis (caso de tu clase)"), T("Líquor normal", "LCR normal"), T("Hidrocefalia sem infecção", "Hidrocefalia sin infección"), T("Hemorragia antiga", "Hemorragia antigua")], c: 0, e: T("Da aula de infecções do SNC.", "De la clase de infecciones del SNC."), d: 1 }
 ],
 termos: [["plexo coroide", "plexo coroideo"], ["aqueduto", "acueducto"], ["granulação aracnoide", "granulación aracnoidea"], ["hidrocefalia", "hidrocefalia"]],
 erro: T("Trocar produção (plexos coroides) com reabsorção (granulações), ou comunicante com não comunicante.", "Confundir producción (plexos coroideos) con reabsorción (granulaciones), o comunicante con no comunicante.")
 },
 {
 id: "pic", n: "4.4",
 nome: T("Pressão intracraniana: Monro-Kellie, PPC e Cushing", "Presión intracraneal: Monro-Kellie, PPC y Cushing"),
 curto: "PIC",
 sub: T("Três volumes, PPC = PAM − PIC, círculo vicioso, tríade de Cushing, Glasgow", "Tres volúmenes, PPC = PAM − PIC, círculo vicioso, tríada de Cushing, Glasgow"),
 estudado: "2026-12-14",
 figuras: ["monro", "circulo", "nPicMed"],
 aviso: T("Do Guía ampliada de Neurofisiología, seções 9 a 11 (PIC normal 5–15 mmHg está na p. 11). A escala de Glasgow é conhecimento geral: não está no guia nem no Costanzo. O corte de 20 a 22 mmHg, o fluxo e a autorregulação, o VI par e a herniação uncal também são conhecimento geral.", "De la Guía ampliada de Neurofisiología, secciones 9 a 11 (PIC normal 5–15 mmHg está en la p. 11). La escala de Glasgow es conocimiento general: no está en la guía ni en el Costanzo. El corte de 20 a 22 mmHg, el flujo y la autorregulación, el VI par y la herniación uncal también son conocimiento general."),
 confirmar: [T("Os valores de PIC (5 a 15 mmHg, hipertensão acima de 20 a 22) e o exemplo da PPC: são os que a cátedra usa?", "Los valores de PIC (5 a 15 mmHg, hipertensión por encima de 20 a 22) y el ejemplo de la PPC: ¿son los que usa la cátedra?")],
 chave: T("Crânio rígido: cérebro 80%, sangue 10%, LCR 10%, soma constante. PPC = PAM − PIC. PIC alta → PPC baixa → isquemia → edema → PIC mais alta. Cushing: hipertensão, bradicardia, respiração irregular.", "Cráneo rígido: cerebro 80%, sangre 10%, LCR 10%, suma constante. PPC = PAM − PIC. PIC alta → PPC baja → isquemia → edema → PIC más alta. Cushing: hipertensión, bradicardia, respiración irregular."),
 resumo: [
 [T("Monro-Kellie", "Monro-Kellie"), [
 T("No crânio rígido, cérebro (~80%), sangue (~10%) e LCR (~10%) somam um volume constante. Se um cresce, os outros cedem (LCR desce à medula, sangue venoso sai) até a reserva acabar; depois a PIC dispara.", "En el cráneo rígido, cerebro (~80%), sangre (~10%) y LCR (~10%) suman un volumen constante. Si uno crece, los otros ceden (el LCR baja a la médula, sale sangre venosa) hasta que se acaba la reserva; después la PIC se dispara."),
 T("PIC normal: 5–15 mmHg em repouso.", "PIC normal: 5–15 mmHg en reposo.")
 ]],
 [T("Perfusão", "Perfusión"), [
 T("PPC = PAM − PIC. PAM 90, PIC 10: PPC 80; PIC 30: PPC 60. PAM = diastólica + 1/3 da pressão de pulso.", "PPC = PAM − PIC. PAM 90, PIC 10: PPC 80; PIC 30: PPC 60. PAM = diastólica + 1/3 de la presión de pulso."),
 T("Círculo vicioso: PIC alta → PPC baixa → isquemia → falta ATP → bomba Na⁺/K⁺ falha → edema → PIC mais alta.", "Círculo vicioso: PIC alta → PPC baja → isquemia → falta ATP → bomba Na⁺/K⁺ falla → edema → PIC más alta.")
 ]],
 [T("Clínica", "Clínica"), [
 T("HIC: cefaleia, vômitos, alteração da consciência, papiledema, alterações pupilares. Tríade de Cushing (tardia): hipertensão, bradicardia, respiração irregular.", "HIC: cefalea, vómitos, alteración de la conciencia, papiledema, alteraciones pupilares. Tríada de Cushing (tardía): hipertensión, bradicardia, respiración irregular."),
 T("Glasgow (conhecimento geral): olho 4, verbal 5, motor 6; máximo 15.", "Glasgow (conocimiento general): ojo 4, verbal 5, motor 6; máximo 15."),
 T("Tratamento: cabeceira a 30°, cabeça neutra, manitol ou salina hipertônica, drenagem de LCR, tratar a causa; hiperventilação só temporária.", "Tratamiento: cabecera a 30°, cabeza neutra, manitol o solución hipertónica, drenaje de LCR, tratar la causa; hiperventilación solo temporal.")
 ]],
 [T("Valores, curva e fluxo", "Valores, curva y flujo"), [
 T("PIC normal no adulto deitado: cerca de 5 a 15 mmHg. Hipertensão intracraniana: acima de 20 a 22 mmHg sustentados.", "PIC normal en el adulto acostado: unos 5 a 15 mmHg. Hipertensión intracraneal: más de 20 a 22 mmHg sostenidos."),
 T("Como compensa: primeiro o líquor vai para o saco dural da coluna e se reabsorve mais; depois sai sangue venoso. Enquanto há reserva, a PIC quase não sobe (parte plana da curva); quando acaba, um pouco mais de volume a dispara (parte íngreme).", "Cómo compensa: primero el LCR se va al saco dural de la columna y se reabsorbe más; después sale sangre venosa. Mientras hay reserva, la PIC casi no sube (parte plana de la curva); cuando se agota, un poco más de volumen la dispara (parte empinada)."),
 T("Fluxo cerebral normal: cerca de 50 mL por 100 g por minuto, uns 15% do débito cardíaco. Com PAM de 60 a 150 mmHg as arteríolas se ajustam e o fluxo fica constante.", "Flujo cerebral normal: unos 50 mL por 100 g por minuto, cerca del 15% del gasto cardíaco. Con PAM de 60 a 150 mmHg las arteriolas se ajustan y el flujo queda constante."),
 T("O CO₂ é o regulador local mais forte: CO₂ alto dilata (mais sangue, mais PIC) e CO₂ baixo contrai (menos sangue, menos PIC).", "El CO₂ es el regulador local más fuerte: CO₂ alto dilata (más sangre, más PIC) y CO₂ bajo contrae (menos sangre, menos PIC).")
 ]],
 [T("Sinais e herniação", "Signos y herniación"), [
 T("Cefaleia (pior deitado e de manhã), vômitos em jato, edema de papila, visão dupla pelo VI par e queda do nível de consciência (Glasgow).", "Cefalea (peor al acostarse y a la mañana), vómitos en chorro, edema de papila, visión doble por el VI par y baja del nivel de conciencia (Glasgow)."),
 T("Herniação uncal: comprime o III par e dá midríase do mesmo lado. Amigdalina (pelo forame magno): comprime o bulbo e pode parar a respiração.", "Herniación uncal: comprime el III par y da midriasis del mismo lado. Amigdalina (por el agujero occipital): comprime el bulbo y puede parar la respiración."),
 T("Edema de papila: a pressão passa pelo espaço ao redor do nervo óptico e trava o transporte axoplasmático; pode demorar a aparecer. Herniação: o tecido passa de um compartimento a outro e comprime vasos, nervos cranianos e tronco; é emergência.", "Papiledema: la presión pasa por el espacio alrededor del nervio óptico y traba el transporte axoplásmico; puede tardar en aparecer. Herniación: el tejido pasa de un compartimento a otro y comprime vasos, nervios craneales y tronco; es una emergencia.")
 ]],
 [T("Avaliar e baixar a PIC", "Evaluar y bajar la PIC"), [
 T("Avaliação: exame neurológico seriado (consciência, pupilas, força), TC ou RM, fundo de olho e, em pacientes graves, monitorização invasiva da PIC. A punção lombar não é o primeiro exame se há suspeita de massa: pode precipitar a herniação.", "Evaluación: examen neurológico seriado (conciencia, pupilas, fuerza), TC o RM, fondo de ojo y, en pacientes graves, monitoreo invasivo de la PIC. La punción lumbar no es el primer estudio si se sospecha una masa: puede precipitar la herniación."),
 T("Tratamento na guia: cabeceira a uns 30° com cabeça e pescoço retos; boa oxigenação e ventilação; tratar febre, dor e agitação; manitol ou salina hipertônica (controlando sódio, rim e hemodinâmica); drenagem ventricular externa; tratar a causa. A hiperventilação é só temporária, na piora aguda.", "Tratamiento en la guía: cabecera a unos 30° con cabeza y cuello rectos; buena oxigenación y ventilación; tratar fiebre, dolor y agitación; manitol o salina hipertónica (controlando sodio, riñón y hemodinamia); drenaje ventricular externo; tratar la causa. La hiperventilación es solo temporaria, en el deterioro agudo.")
 ]]
 ],
 memo: [
 [T("cérebro 80", "cerebro 80"), "+", T("sangue 10", "sangre 10"), "+", "LCR 10", ">", T("constante", "constante")],
 ["PPC", "=", "PAM", "−", "PIC"],
 ["Cushing", ">", T("hipertensão", "hipertensión"), "+", "bradicardia", "+", T("respiração irregular", "respiración irregular")]
 ],
 mapa: { c: "PIC", r: [
 { t: "Monro-Kellie", f: [T("80 / 10 / 10", "80 / 10 / 10"), T("Compensa e depois dispara", "Compensa y después se dispara")] },
 { t: "PPC", f: [T("PAM − PIC", "PAM − PIC"), T("90 − 30 = 60", "90 − 30 = 60")] },
 { t: T("Círculo", "Círculo"), f: [T("Isquemia, ATP ↓", "Isquemia, ATP ↓"), T("Edema citotóxico", "Edema citotóxico")] },
 { t: "Cushing", f: [T("Hipertensão, bradicardia", "Hipertensión, bradicardia"), T("Respiração irregular", "Respiración irregular")] }
 ] },
 guiada: {
 q: T("Paciente com PAM 90 e PIC que sobe de 10 para 30 mmHg. O que acontece com a perfusão cerebral e por que pode piorar sozinha?", "Paciente con PAM 90 y PIC que sube de 10 a 30 mmHg. ¿Qué pasa con la perfusión cerebral y por qué puede empeorar sola?"),
 dicas: [T("Qual a fórmula da PPC?", "¿Cuál es la fórmula de la PPC?"), T("Sem oxigênio, o que acontece com a bomba Na⁺/K⁺?", "Sin oxígeno, ¿qué pasa con la bomba Na⁺/K⁺?")],
 r: T("A PPC cai de 80 para 60. Com menos perfusão vem isquemia, falta ATP, a bomba Na⁺/K⁺ falha, entra água (edema), o volume sobe e a PIC sobe mais: círculo vicioso.", "La PPC cae de 80 a 60. Con menos perfusión viene isquemia, falta ATP, la bomba Na⁺/K⁺ falla, entra agua (edema), sube el volumen y la PIC sube más: círculo vicioso.")
 },
 quiz: [
 { q: T("Tríade de Cushing:", "Tríada de Cushing:"), o: [T("Hipertensão, bradicardia, respiração irregular", "Hipertensión, bradicardia, respiración irregular"), T("Hipotensão, taquicardia, taquipneia", "Hipotensión, taquicardia, taquipnea"), T("Febre, rigidez de nuca, vômito", "Fiebre, rigidez de nuca, vómitos"), T("Midríase, ptose, anidrose", "Midriasis, ptosis, anhidrosis")], c: 0, d: 1,
 e: T("A certa é a primeira. Febre e rigidez de nuca lembram meningite.", "La correcta es la primera. Fiebre y rigidez de nuca recuerdan meningitis.") },
 { q: T("PAM 90 e PIC 30. PPC?", "PAM 90 y PIC 30. ¿PPC?"), o: ["60", "120", "80", "30"], c: 0,
 e: T("A certa é a primeira: 90 − 30 = 60.", "La correcta es la primera: 90 − 30 = 60.") },
 { q: T("Glasgow máximo:", "Glasgow máximo:"), o: ["15", "12", "10", "20"], c: 0, d: 1,
 e: T("A certa é a primeira: olho 4 + verbal 5 + motor 6.", "La correcta es la primera: ojo 4 + verbal 5 + motor 6.") },
 { q: T("PAM 100 mmHg e PIC 25 mmHg. A PPC é:", "PAM 100 mmHg y PIC 25 mmHg. La PPC es:"), o: ["125 mmHg", "25 mmHg", "75 mmHg", "4 mmHg"], c: 2, e: "PPC = PAM − PIC." },
 { q: T("Na herniação uncal, a pupila do mesmo lado:", "En la herniación uncal, la pupila del mismo lado:"), o: [T("Contrai pelo simpático", "Se contrae por el simpático"), T("Não muda", "No cambia"), T("Dilata pela compressão do III par", "Se dilata por la compresión del III par"), T("Dilata pelo VI par", "Se dilata por el VI par")], c: 2, e: T("O III par leva as fibras parassimpáticas da pupila.", "El III par lleva las fibras parasimpáticas de la pupila.") },
 { q: T("Por que a hiperventilação é só uma medida curta?", "¿Por qué la hiperventilación es solo una medida corta?"), o: [T("Porque sobe o CO₂", "Porque sube el CO₂"), T("Porque CO₂ muito baixo contrai demais os vasos e dá isquemia", "Porque CO₂ muy bajo contrae demasiado los vasos y da isquemia"), T("Porque aumenta o líquor", "Porque aumenta el LCR"), T("Porque baixa a PAM", "Porque baja la PAM")], c: 1, e: T("Baixa a PIC, mas pode deixar o cérebro sem sangue.", "Baja la PIC, pero puede dejar al cerebro sin sangre.") }
 ],
 termos: [["pressão de perfusão cerebral", "presión de perfusión cerebral"], ["papiledema", "papiledema"], ["herniação", "herniación"], ["tríade de Cushing", "tríada de Cushing"]],
 erro: T("Calcular a PAM com a sistólica (é diastólica + 1/3 do pulso), esquecer que a bomba Na⁺/K⁺ tira 3 Na⁺ e põe 2 K⁺, ou dar Glasgow máximo diferente de 15.", "Calcular la PAM con la sistólica (es diastólica + 1/3 del pulso), olvidar que la bomba Na⁺/K⁺ saca 3 Na⁺ y mete 2 K⁺, o dar un Glasgow máximo distinto de 15.")
 },
 { id: "glasgow", n: "4.5",
 nome: T("Escala de coma de Glasgow", "Escala de coma de Glasgow"), curto: "Glasgow",
 sub: T("Abertura ocular, resposta verbal e motora: como se pontua, gravidade, decorticação e descerebração", "Apertura ocular, respuesta verbal y motora: cómo se puntúa, gravedad, decorticación y descerebración"),
 estudado: "2026-12-14", figuras: ["nGCS"],
 confirmar: [T("A cátedra usa a escala clássica (ao falar, à dor) ou a versão nova (ao som, à pressão)?", "¿La cátedra usa la escala clásica (al hablarle, al dolor) o la versión nueva (al sonido, a la presión)?")],
 aviso: T("A escala é conhecimento geral (Teasdale e Jennett) e decorticação e descerebração vêm do Costanzo cap. 3. O caso de Glasgow 11 é do seu apunte de Endocrinologia 1. A versão nova da escala troca alguns nomes (\"ao som\", \"à pressão\"): use a que a cátedra pedir.", "La escala es conocimiento general (Teasdale y Jennett) y decorticación y descerebración salen del Costanzo cap. 3. El caso de Glasgow 11 es de tu apunte de Endocrinología 1. La versión nueva de la escala cambia algunos nombres (\"al sonido\", \"a la presión\"): usá la que pida la cátedra."),
 chave: T("Ocular (1 a 4) + verbal (1 a 5) + motora (1 a 6) = 3 a 15. Anota-se a melhor resposta de cada um, separado. 8 ou menos é coma grave.", "Ocular (1 a 4) + verbal (1 a 5) + motora (1 a 6) = 3 a 15. Se anota la mejor respuesta de cada uno, por separado. 8 o menos es coma grave."),
 resumo: [
 [T("Como pontuar", "Cómo puntuar"), [T("Ocular: 4 espontânea, 3 ao falar, 2 à dor, 1 não abre.", "Ocular: 4 espontánea, 3 al hablarle, 2 al dolor, 1 no abre."), T("Verbal: 5 orientado, 4 confuso, 3 palavras inadequadas, 2 sons incompreensíveis, 1 nenhuma. Intubado não se avalia: anota-se V como \"T\".", "Verbal: 5 orientado, 4 confuso, 3 palabras inapropiadas, 2 sonidos incomprensibles, 1 ninguna. Intubado no se evalúa: se anota V como \"T\"."), T("Motora: 6 obedece, 5 localiza a dor, 4 retira (flexão normal), 3 flexão anormal (decorticação), 2 extensão (descerebração), 1 nenhuma. A motora é a que mais prediz o prognóstico.", "Motora: 6 obedece, 5 localiza el dolor, 4 retira (flexión normal), 3 flexión anormal (decorticación), 2 extensión (descerebración), 1 ninguna. La motora es la que más predice el pronóstico.")]],
 [T("Gravidade", "Gravedad"), [T("13 a 15 leve, 9 a 12 moderado, 3 a 8 grave. Com 8 ou menos é coma: não protege a via aérea e se pensa em intubar.", "13 a 15 leve, 9 a 12 moderado, 3 a 8 grave. Con 8 o menos es coma: no protege la vía aérea y se piensa en intubar."), T("Um Glasgow que cai é um dos sinais de que a PIC está subindo.", "Un Glasgow que baja es uno de los signos de que la PIC sube.")]],
 [T("Posturas", "Posturas"), [T("Decorticação (M3): braços flexionados sobre o peito e pernas estendidas; lesão acima do tronco (córtex ou cápsula interna).", "Decorticación (M3): brazos flexionados sobre el pecho y piernas extendidas; lesión por encima del tronco (corteza o cápsula interna)."), T("Descerebração (M2): braços e pernas estendidos, braços em pronação; lesão do tronco abaixo do núcleo rubro. É pior.", "Descerebración (M2): brazos y piernas extendidos, brazos en pronación; lesión del tronco por debajo del núcleo rojo. Es peor.")]],
 [T("O caso do seu apunte", "El caso de tu apunte"), [T("16 anos, depois de um vírus: abre os olhos à dor (O2), diz frases confusas (V4) e localiza a dor (M5). Glasgow 11, moderado.", "16 años, después de un virus: abre los ojos al dolor (O2), dice frases confusas (V4) y localiza el dolor (M5). Glasgow 11, moderado.")]]
 ],
 memo: [["O 4", "+", "V 5", "+", "M 6", "=", "15"], [T("#Grave:", "#Grave:"), "≤ 8", ">", T("intubar", "intubar")], ["#M3:", T("decorticação", "decorticación"), ">", "#M2:", T("descerebração", "descerebración")]],
 mapa: { c: "Glasgow", r: [
 { t: T("Ocular", "Ocular"), f: [T("1 a 4", "1 a 4"), T("4 espontânea", "4 espontánea")] },
 { t: T("Verbal", "Verbal"), f: [T("1 a 5", "1 a 5"), T("5 orientado", "5 orientado")] },
 { t: T("Motora", "Motora"), f: [T("1 a 6", "1 a 6"), T("3 decorticação", "3 decorticación"), T("2 descerebração", "2 descerebración")] },
 { t: T("Gravidade", "Gravedad"), f: [T("13–15 leve", "13–15 leve"), T("9–12 moderado", "9–12 moderado"), T("3–8 grave", "3–8 grave")] }] },
 guiada: { q: T("Abre os olhos quando você fala, diz palavras soltas sem sentido e retira o braço à dor. Qual é o Glasgow e a gravidade?", "Abre los ojos cuando le hablás, dice palabras sueltas sin sentido y retira el brazo al dolor. ¿Cuál es el Glasgow y la gravedad?"), dicas: [T("Pontue cada componente separado.", "Puntuá cada componente por separado."), T("Retirar o braço é diferente de localizar a dor.", "Retirar el brazo es distinto de localizar el dolor.")],
 r: T("O3 + V3 + M4 = 10: moderado.", "O3 + V3 + M4 = 10: moderado.") },
 quiz: [
 { q: T("A escala de Glasgow vai de:", "La escala de Glasgow va de:"), o: ["3 a 15", "0 a 15", "1 a 10", "3 a 12"], c: 0, e: T("O 1-4, V 1-5, M 1-6.", "O 1-4, V 1-5, M 1-6.") },
 { q: T("Retira o braço diante da dor (flexão normal). Resposta motora:", "Retira el brazo ante el dolor (flexión normal). Respuesta motora:"), o: ["M5", "M4", "M3", "M2"], c: 1, e: T("Localizar é M5; flexão anormal é M3.", "Localizar es M5; flexión anormal es M3.") },
 { q: T("Abre os olhos ao falar, está confuso e obedece ordens. Glasgow:", "Abre los ojos al hablarle, está confuso y obedece órdenes. Glasgow:"), o: ["12", "11", "13", "14"], c: 2, e: "O3 + V4 + M6 = 13.", d: 1 },
 { q: T("Postura de decorticação corresponde a:", "Postura de decorticación corresponde a:"), o: [T("M2, extensão de braços e pernas", "M2, extensión de brazos y piernas"), T("M5, localiza a dor", "M5, localiza el dolor"), T("M3, flexão anormal dos braços", "M3, flexión anormal de los brazos"), T("M1, sem resposta", "M1, sin respuesta")], c: 2, e: T("A lesão está acima do tronco.", "La lesión está por encima del tronco.") },
 { q: T("Um Glasgow de 8 ou menos é:", "Un Glasgow de 8 o menos es:"), o: [T("Leve", "Leve"), T("Moderado", "Moderado"), T("Normal se está dormindo", "Normal si está dormido"), T("Grave: coma, pensar em intubar", "Grave: coma, pensar en intubar")], c: 3, e: T("Não protege a via aérea.", "No protege la vía aérea.") }
 ],
 termos: [["abertura ocular", "apertura ocular"], ["decorticação", "decorticación"], ["descerebração", "descerebración"], ["localiza a dor", "localiza el dolor"], ["núcleo rubro", "núcleo rojo"]],
 erro: T("Dar 0 a quem não responde: o mínimo de cada item é 1, então o Glasgow mínimo é 3.", "Poner 0 a quien no responde: el mínimo de cada ítem es 1, así que el Glasgow mínimo es 3.") }
 ];

 const cartoes = [
 ["receptores", 1, T("Qual receptor faz vasoconstrição? E qual dilata brônquio?", "¿Qué receptor hace vasoconstricción? ¿Y cuál dilata el bronquio?"), T("Vasoconstrição: α1 (não β1). Broncodilatação: β2.", "Vasoconstricción: α1 (no β1). Broncodilatación: β2.")],
 ["receptores", 1, T("β1 usa qual proteína G?", "¿β1 usa qué proteína G?"), T("Gs (↑ AMPc), não Gq. Todos os β usam Gs.", "Gs (↑ AMPc), no Gq. Todos los β usan Gs.")],
 ["receptores", 1, T("Miose: qual receptor e qual músculo?", "Miosis: ¿qué receptor y qué músculo?"), T("M3 no esfíncter da pupila (parassimpático). α1 no músculo radial dá midríase.", "M3 en el esfínter de la pupila (parasimpático). α1 en el músculo radial da midriasis.")],
 ["receptores", 1, T("Receptor da medula suprarrenal?", "¿Receptor de la médula suprarrenal?"), T("Nicotínico (não só \"colinérgico\"): é um gânglio simpático modificado que libera adrenalina e noradrenalina no sangue.", "Nicotínico (no solo \"colinérgico\"): es un ganglio simpático modificado que libera adrenalina y noradrenalina a la sangre.")],
 ["receptores", 1, T("Somático x autônomo?", "¿Somático x autónomo?"), T("Somático: músculo esquelético, movimento voluntário, um neurônio. Autônomo: visceral (liso, cardíaco, glândulas), dois neurônios com gânglio.", "Somático: músculo esquelético, movimiento voluntario, una neurona. Autónomo: visceral (liso, cardíaco, glándulas), dos neuronas con ganglio.")],
 ["receptores", 0, T("Pré-ganglionar: neurotransmissor e receptor nos dois sistemas?", "Preganglionar: ¿neurotransmisor y receptor en los dos sistemas?"), T("ACh em receptor nicotínico (canal iônico), no simpático e no parassimpático.", "ACh en receptor nicotínico (canal iónico), en el simpático y en el parasimpático.")],
 ["receptores", 0, T("M2 e M3: onde e qual proteína G?", "M2 y M3: ¿dónde y qué proteína G?"), T("M2 (Gi): coração, ↓ frequência e condução. M3 (Gq): músculo liso e glândulas, contrai e secreta.", "M2 (Gi): corazón, ↓ frecuencia y conducción. M3 (Gq): músculo liso y glándulas, contrae y secreta.")],
 ["receptores", 0, T("A exceção do suor?", "¿La excepción del sudor?"), T("É simpático, mas o pós-ganglionar libera ACh em receptor muscarínico (M3).", "Es simpático, pero la posganglionar libera ACh en receptor muscarínico (M3).")],
 ["lcr", 0, T("Caminho do LCR, da produção à reabsorção?", "¿Camino del LCR, de la producción a la reabsorción?"), T("Plexos coroides → laterais → Monro → 3º → Sylvius → 4º → Magendie e Luschka → subaracnóideo → granulações aracnoides → seio sagital superior.", "Plexos coroideos → laterales → Monro → 3º → Silvio → 4º → Magendie y Luschka → subaracnoideo → granulaciones aracnoideas → seno sagital superior.")],
 ["lcr", 0, T("Hidrocefalia comunicante x não comunicante?", "¿Hidrocefalia comunicante x no comunicante?"), T("Não comunicante: bloqueio dentro dos ventrículos (ex.: aqueduto). Comunicante: o LCR sai, mas falha a reabsorção.", "No comunicante: bloqueo dentro de los ventrículos (ej.: acueducto). Comunicante: el LCR sale, pero falla la reabsorción.")],
 ["lcr", 0, T("Por que a punção lombar é em L3–L4 ou L4–L5?", "¿Por qué la punción lumbar es en L3–L4 o L4–L5?"), T("A medula termina em L1–L2; abaixo só há raízes da cauda equina, que se afastam da agulha.", "La médula termina en L1–L2; debajo solo hay raíces de la cola de caballo, que se apartan de la aguja.")],
 ["pic", 1, T("PAM: como se calcula?", "PAM: ¿cómo se calcula?"), T("Diastólica + 1/3 da pressão de pulso (usa a diastólica).", "Diastólica + 1/3 de la presión de pulso (usa la diastólica).")],
 ["pic", 0, T("PPC: fórmula e exemplo do guia?", "PPC: ¿fórmula y ejemplo de la guía?"), T("PPC = PAM − PIC. PAM 90 e PIC 10: 80. PIC 30: 60.", "PPC = PAM − PIC. PAM 90 y PIC 10: 80. PIC 30: 60.")],
 ["pic", 1, T("Bomba Na⁺/K⁺: quantos de cada?", "Bomba Na⁺/K⁺: ¿cuántos de cada uno?"), T("3 Na⁺ para fora, 2 K⁺ para dentro.", "3 Na⁺ afuera, 2 K⁺ adentro.")],
 ["pic", 0, T("Monro-Kellie em uma frase?", "¿Monro-Kellie en una frase?"), T("No crânio rígido cérebro (80%), sangue (10%) e LCR (10%) somam um volume constante: se um cresce, os outros cedem até a reserva acabar.", "En el cráneo rígido cerebro (80%), sangre (10%) y LCR (10%) suman un volumen constante: si uno crece, los otros ceden hasta que se acaba la reserva.")],
 ["pic", 0, T("O círculo vicioso da PIC alta?", "¿El círculo vicioso de la PIC alta?"), T("PIC alta → PPC baixa → isquemia → falta ATP → bomba Na⁺/K⁺ falha → edema → PIC mais alta.", "PIC alta → PPC baja → isquemia → falta ATP → bomba Na⁺/K⁺ falla → edema → PIC más alta.")],
 ["pic", 0, T("Tríade de Cushing?", "¿Tríada de Cushing?"), T("Hipertensão (pressão de pulso ampla), bradicardia e respiração irregular. Sinal tardio de HIC grave.", "Hipertensión (presión de pulso amplia), bradicardia y respiración irregular. Signo tardío de HIC grave.")],
 ["pic", 1, T("Glasgow: máximo de cada parte e total?", "Glasgow: ¿máximo de cada parte y total?"), T("Olho 4, verbal 5 (4 = confusa), motor 6. Total 15. Conhecimento geral.", "Ojo 4, verbal 5 (4 = confusa), motor 6. Total 15. Conocimiento general.")],
 ["receptores", 0, T("As três regras do Costanzo para os receptores do órgão?", "¿Las tres reglas del Costanzo para los receptores del órgano?"), T("Parassimpático: só muscarínicos. Simpático: os quatro adrenérgicos (e M nas sudoríparas). α1 contrai, β1 coração e metabolismo, β2 relaxa.", "Parasimpático: solo muscarínicos. Simpático: los cuatro adrenérgicos (y M en las sudoríparas). α1 contrae, β1 corazón y metabolismo, β2 relaja.")],
 ["receptores", 0, T("Bexiga: quem manda no enchimento e no esvaziamento?", "Vejiga: ¿quién manda en el llenado y en el vaciado?"), T("Enchimento: simpático (detrusor relaxa por β2 no Costanzo, β3 na sua guia; esfíncter interno contrai por α1). Esvaziamento: parassimpático (detrusor contrai e esfíncter relaxa, por M).", "Llenado: simpático (detrusor se relaja por β2 en el Costanzo, β3 en tu guía; esfínter interno se contrae por α1). Vaciado: parasimpático (detrusor se contrae y esfínter se relaja, por M).")],
 ["receptores", 1, T("Curare x hexametônio?", "¿Curare x hexametonio?"), T("O curare bloqueia o nicotínico da placa motora e do gânglio; o hexametônio só o do gânglio (bloqueador ganglionar).", "El curare bloquea el nicotínico de la placa motora y del ganglio; el hexametonio solo el del ganglio (bloqueante ganglionar).")],
 ["receptores", 0, T("Por que um agonista β2 ajuda na asma?", "¿Por qué un agonista β2 ayuda en el asma?"), T("β2 (Gs, AMPc) relaxa o músculo liso do brônquio: broncodilatação.", "β2 (Gs, AMPc) relaja el músculo liso del bronquio: broncodilatación.")],
 ["lcr", 0, T("Líquor na meningite bacteriana x viral?", "¿LCR en la meningitis bacteriana x viral?"), T("Bacteriana: turvo, neutrófilos, glicose baixa, proteína alta. Viral: claro, linfócitos, glicose normal.", "Bacteriana: turbio, neutrófilos, glucosa baja, proteína alta. Viral: claro, linfocitos, glucosa normal.")],
 ["pic", 1, T("Por que hiperventilar baixa a PIC?", "¿Por qué hiperventilar baja la PIC?"), T("O CO₂ baixo contrai os vasos cerebrais, cai o volume de sangue e, por Monro-Kellie, cai a PIC.", "El CO₂ bajo contrae los vasos cerebrales, baja el volumen de sangre y, por Monro-Kellie, baja la PIC.")],
 ["pic", 0, T("PIC normal e quando é hipertensão intracraniana?", "¿PIC normal y cuándo es hipertensión intracraneal?"), T("5 a 15 mmHg; acima de 20 a 22 sustentados.", "5 a 15 mmHg; más de 20 a 22 sostenidos.")],
 ["pic", 0, T("Três medidas para baixar a PIC do caso do apunte?", "¿Tres medidas para bajar la PIC del caso del apunte?"), T("Drenar líquor, hiperventilar e salina hipertônica: cada uma tira um volume.", "Drenar LCR, hiperventilar y salina hipertónica: cada una saca un volumen.")],
 ["pic", 0, T("Midríase de um lado com PIC alta?", "¿Midriasis de un lado con PIC alta?"), T("Herniação uncal comprimindo o III par do mesmo lado.", "Herniación uncal comprimiendo el III par del mismo lado.")],
 ["glasgow", 1, T("Componentes e pontuação do Glasgow?", "¿Componentes y puntuación del Glasgow?"), T("Ocular 1 a 4, verbal 1 a 5, motora 1 a 6: total de 3 a 15.", "Ocular 1 a 4, verbal 1 a 5, motora 1 a 6: total de 3 a 15.")],
 ["glasgow", 0, T("Glasgow leve, moderado e grave?", "¿Glasgow leve, moderado y grave?"), T("13 a 15 leve, 9 a 12 moderado, 8 ou menos grave (coma, pensar em intubar).", "13 a 15 leve, 9 a 12 moderado, 8 o menos grave (coma, pensar en intubar).")],
 ["glasgow", 0, T("Decorticação x descerebração?", "¿Decorticación x descerebración?"), T("Decorticação (M3): braços em flexão, lesão acima do tronco. Descerebração (M2): tudo em extensão, lesão no tronco; é pior.", "Decorticación (M3): brazos en flexión, lesión por encima del tronco. Descerebración (M2): todo en extensión, lesión en el tronco; es peor.")]
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "neuro2",
 nome: T("Neuro II: receptores, LCR e PIC", "Neuro II: receptores, LCR y PIC"),
 curto: T("Neuro II", "Neuro II"),
 fonte: T("Guía ampliada de Neurofisiología e sessão de 14/12/2026", "Guía ampliada de Neurofisiología y sesión del 14/12/2026"),
 temas,
 pendentes: [],
 nota: null
 }
 };
});
