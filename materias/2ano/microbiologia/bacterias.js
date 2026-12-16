/* Microbiologia (2º ano), unidade Bactérias I: classificação e cocos Gram positivos. Criado em 16/12/2026 pelo Claude do Pedro.
 Fonte: o "Atlas de bacterias" que o Claude da Raquel montou em 16/12 a partir das aulas (Cocos Gram + de Flores, IOA e PB I, Osteomielitis/faringitis/OMA,
 HC y catéteres) e o resumo da sessão de voz de 16/12 (pedido de cartões curtos, item 5). O que não vem das aulas está marcado como conhecimento geral.
 Final oral: 21/12/2026 às 16:00. Cartões: só acrescentar no fim, nunca reordenar. Segundo número do cartão: 1 = veio de erro da Raquel na sessão, 0 = revisão. */
window.registrarUnidade("microbiologia", "bacterias", 5, (T, U, H) => {
 const { tx, g, caixa, seta, svg, tabela, v, no, selo, xis } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}</style>`;
 /* coco (bolinha) e arranjos: cacho, cadeia, par */
 const coco = (x, y, r, cor) => `<circle cx="${x}" cy="${y}" r="${r}" class="f-${cor || "vi"}"/>`;
 const cacho = (x, y, cor) => [[0, 0], [-11, -6], [11, -6], [-5, -16], [6, -16], [-16, 5], [16, 5], [0, 11], [-9, 15], [10, 15]].map(([dx, dy]) => coco(x + dx, y + dy, 6, cor)).join("");
 const cadeia = (x, y, n, cor) => Array.from({ length: n }, (_, i) => coco(x + i * 12 - (n - 1) * 6, y + (i % 2 ? 3 : -3), 6, cor)).join("");
 const par = (x, y, cor) => `<ellipse cx="${x - 7}" cy="${y}" rx="7" ry="5.5" class="f-${cor || "vi"}"/><ellipse cx="${x + 7}" cy="${y}" rx="7" ry="5.5" class="f-${cor || "vi"}"/>`;

 const figuras = {
 /* 1.1 parede Gram + x Gram − */
 paredeGram: () => {
 const bicamada = (x, y, w) => { let s = ""; for (let i = 0; i < w; i += 9) s += `<circle cx="${x + i + 4}" cy="${y}" r="3.2" class="f-sur"/><circle cx="${x + i + 4}" cy="${y + 13}" r="3.2" class="f-sur"/><path d="M${x + i + 4} ${y + 3}V${y + 10}" stroke="var(--mut)" stroke-width="1.2"/>`; return s; };
 const pg = (x, y, w, h) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="f-vi"/>`; for (let yy = y + 5; yy < y + h; yy += 6) s += `<path d="M${x + 3} ${yy}H${x + w - 3}" stroke="var(--surface)" stroke-width="1.2" opacity=".6"/>`; return s; };
 /* Gram + */
 let pos = tx(90, 0, "Gram +", { a: "middle" }) + pg(20, 40, 140, 64) + bicamada(20, 112, 140);
 for (let x = 34; x < 160; x += 28) pos += `<path d="M${x} 108V30" stroke="var(--am)" stroke-width="2"/><circle cx="${x}" cy="30" r="3" class="f-am"/>`;
 pos += tx(90, 150, T("peptidoglicano GROSSO", "peptidoglicano GRUESO"), { a: "middle", c: "t-vi" }) + tx(90, 166, T("+ ácidos teicoicos", "+ ácidos teicoicos"), { a: "middle", c: "t-am" });
 /* Gram − */
 let neg = tx(270, 0, "Gram −", { a: "middle" }) + bicamada(200, 40, 140);
 for (let x = 206; x < 340; x += 18) neg += `<path d="M${x} 40V26" stroke="var(--rd)" stroke-width="2"/><rect x="${x - 4}" y="18" width="8" height="8" rx="2" class="f-rd"/>`;
 neg += `<rect x="268" y="36" width="12" height="20" rx="3" class="f-gr"/>` + pg(200, 72, 140, 10) + bicamada(200, 112, 140) +
 tx(346, 66, T("periplasma", "periplasma"), { a: "end", c: "mut" }) +
 tx(270, 150, T("peptidoglicano FINO", "peptidoglicano FINO"), { a: "middle", c: "t-vi" }) + tx(270, 166, T("+ membrana externa com LPS", "+ membrana externa con LPS"), { a: "middle", c: "t-rd" });
 const corpo = ESTILO + `<style>.sv .t-rd{fill:var(--rd)}</style>` +
 `<g transform="translate(0 16)">` + g("pos tudo", pos) + g("neg lps tudo", neg) + `</g>` +
 tx(180, 132, T("membrana", "membrana"), { a: "middle", c: "mut" }) +
 g("", caixa(8, 196, 344, 40, "vi", T("fica VIOLETA", "queda VIOLETA"), T("a parede grossa segura o cristal violeta", "la pared gruesa retiene el cristal violeta")), "pos") +
 g("", caixa(8, 196, 344, 40, "rs", T("fica ROSADA", "queda ROSADA"), T("o álcool lava o violeta; entra a safranina", "el alcohol lava el violeta; entra la safranina")), "neg") +
 g("", caixa(8, 196, 344, 40, "rd", T("LPS = lipopolissacarídeo", "LPS = lipopolisacárido"), T("a parte tóxica é o lipídio A (endotoxina)", "la parte tóxica es el lípido A (endotoxina)")) +
 `<circle cx="206" cy="38" r="13" fill="none" stroke="var(--rd)" stroke-width="2.5"/>`, "lps") +
 g("", caixa(8, 196, 344, 40, "sur", T("a diferença está na parede", "la diferencia está en la pared"), T("grossa e sem membrana externa x fina com membrana externa", "gruesa y sin membrana externa x fina con membrana externa")), "tudo");
 return U.estados(T("Parede: Gram + x Gram −", "Pared: Gram + x Gram −"), svg(242, T("O Gram positivo tem peptidoglicano grosso com ácidos teicoicos e fica violeta; o Gram negativo tem peptidoglicano fino, periplasma e membrana externa com LPS e fica rosado", "El Gram positivo tiene peptidoglicano grueso con ácidos teicoicos y queda violeta; el Gram negativo tiene peptidoglicano fino, periplasma y membrana externa con LPS y queda rosado"), corpo), [
 { id: "tudo", r: T("Lado a lado", "Lado a lado"), d: T("O Gram separa as bactérias pela <b>parede</b>. Mesma membrana por dentro; o que muda é a espessura do peptidoglicano e a membrana externa.", "El Gram separa las bacterias por la <b>pared</b>. Misma membrana por dentro; lo que cambia es el grosor del peptidoglicano y la membrana externa.") },
 { id: "pos", r: "Gram +", d: T("Peptidoglicano <b>grosso</b> com ácidos teicoicos: segura o cristal violeta e a bactéria fica <b>violeta</b>. Cocos Gram + desta unidade: estafilococos, estreptococos e enterococos.", "Peptidoglicano <b>grueso</b> con ácidos teicoicos: retiene el cristal violeta y la bacteria queda <b>violeta</b>. Cocos Gram + de esta unidad: estafilococos, estreptococos y enterococos.") },
 { id: "neg", r: "Gram −", d: T("Peptidoglicano <b>fino</b>, periplasma e <b>membrana externa</b>: o álcool tira o violeta e a safranina deixa a bactéria <b>rosada</b>.", "Peptidoglicano <b>fino</b>, periplasma y <b>membrana externa</b>: el alcohol saca el violeta y la safranina deja la bacteria <b>rosada</b>.") },
 { id: "lps", r: "LPS", d: T("Na membrana externa está o <b>LPS, lipopolissacarídeo</b> (não lipoproteína). A parte tóxica é o <b>lipídio A</b>, a endotoxina. Os passos da coloração são conhecimento geral.", "En la membrana externa está el <b>LPS, lipopolisacárido</b> (no lipoproteína). La parte tóxica es el <b>lípido A</b>, la endotoxina. Los pasos de la coloración son conocimiento general.") }
 ], { cap: CAPF });
 },
 /* 1.2 cocos Gram +: forma, catalase, coagulase */
 arvoreCocos: () => {
 const corpo = ESTILO + caixa(110, 6, 140, 34, "vi", T("coco Gram +", "coco Gram +")) +
 /* forma */
 g("forma tudo", cacho(60, 82, "am") + tx(60, 118, T("cacho", "racimo"), { a: "middle" }) + tx(60, 132, T("estafilococo", "estafilococo"), { a: "middle", c: "mut" }) +
 cadeia(180, 80, 6, "rs") + tx(180, 118, T("corrente", "cadena"), { a: "middle" }) + tx(180, 132, T("estreptococo", "estreptococo"), { a: "middle", c: "mut" }) +
 par(300, 80, "bl") + tx(300, 118, T("par", "par"), { a: "middle" }) + tx(300, 132, T("diplococo", "diplococo"), { a: "middle", c: "mut" }) +
 seta("M140 40L80 58", "ink") + seta("M180 40V62", "ink") + seta("M220 40L290 64", "ink")) +
 /* catalase */
 g("cat tudo", `<path d="M60 140V162" class="ln k-ink" marker-end="url(#ah-ink)"/><path d="M180 140V162" class="ln k-ink" marker-end="url(#ah-ink)"/>` +
 caixa(8, 164, 104, 40, "gr", T("catalase +", "catalasa +"), T("borbulha", "burbujea")) + caixa(128, 164, 104, 40, "sur", T("catalase −", "catalasa −"), T("sem bolhas", "sin burbujas")) +
 tx(300, 182, T("estrepto e", "estrepto y"), { a: "middle", c: "mut" }) + tx(300, 198, T("enterococo: −", "enterococo: −"), { a: "middle", c: "mut" })) +
 /* coagulase */
 g("coa tudo", `<path d="M60 206V226" class="ln k-ink" marker-end="url(#ah-ink)"/>` +
 caixa(8, 228, 104, 44, "am", T("coagulase +", "coagulasa +"), "S. aureus") + caixa(122, 228, 110, 44, "sur", T("coagulase −", "coagulasa −"), T("SCN", "SCN")) +
 `<path d="M80 206L170 226" class="ln k-ink" marker-end="url(#ah-ink)"/>` +
 tx(244, 246, T("epidermidis,", "epidermidis,"), { c: "mut" }) + tx(244, 262, T("saprophyticus...", "saprophyticus..."), { c: "mut" }));
 return U.estados(T("Cocos Gram +: três perguntas", "Cocos Gram +: tres preguntas"), svg(280, T("Cocos Gram positivos em cacho são estafilococos, em corrente estreptococos, em par diplococos; catalase positiva separa estafilo; coagulase positiva separa o S. aureus dos coagulase negativos", "Cocos Gram positivos en racimo son estafilococos, en cadena estreptococos, en par diplococos; catalasa positiva separa estafilo; coagulasa positiva separa a S. aureus de los coagulasa negativos"), corpo), [
 { id: "forma", r: T("1. Forma", "1. Forma"), d: T("<b>Cacho</b> = estafilococo. <b>Corrente</b> = estreptococo. <b>Par</b> = diplococo (o pneumococo é um diplococo). Par não é \"duas correntinhas\".", "<b>Racimo</b> = estafilococo. <b>Cadena</b> = estreptococo. <b>Par</b> = diplococo (el neumococo es un diplococo). Par no es \"dos cadenitas\".") },
 { id: "cat", r: T("2. Catalase", "2. Catalasa"), d: T("Água oxigenada na colônia: <b>borbulhou = catalase +</b> = estafilococo. Sem bolhas = estreptococo ou enterococo.", "Agua oxigenada en la colonia: <b>burbujeó = catalasa +</b> = estafilococo. Sin burbujas = estreptococo o enterococo.") },
 { id: "coa", r: T("3. Coagulase", "3. Coagulasa"), d: T("Só para estafilococo: <b>coagulase +</b> = <b>S. aureus</b>. Os outros são os <b>SCN</b> (coagulase negativos). Coagulase não é teste de estreptococo.", "Solo para estafilococo: <b>coagulasa +</b> = <b>S. aureus</b>. Los demás son los <b>SCN</b> (coagulasa negativos). La coagulasa no es prueba de estreptococo.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Na prova oral: forma, depois catalase, depois coagulase. Três perguntas e o estafilococo está classificado.", "En el oral: forma, después catalasa, después coagulasa. Tres preguntas y el estafilococo está clasificado.") }
 ], { cap: CAPF });
 },
 /* 2.1 S. aureus: as armas */
 armasAureus: () => {
 const quad = (x, y, cor, tit, ls, id) => g(id + " tudo", `<rect class="f-${cor}" x="${x}" y="${y}" width="164" height="92" rx="12"/>` + tx(x + 82, y + 22, tit, { a: "middle" }) +
 ls.map((l, i) => tx(x + 82, y + 42 + i * 16, l, { a: "middle", c: "mut" })).join(""));
 const corpo = ESTILO +
 quad(8, 8, "sur", T("ADERE", "SE PEGA"), [T("ClfA, FnBP", "ClfA, FnBP"), T("biofilm (PIA):", "biofilm (PIA):"), T("cateter, prótese, válvula", "catéter, prótesis, válvula")], "ade") +
 quad(188, 8, "bl", T("ESCONDE", "SE ESCONDE"), [T("proteína A (Fc da IgG)", "proteína A (Fc de IgG)"), T("coagulase, cápsula", "coagulasa, cápsula"), T("catalase", "catalasa")], "esc") +
 quad(8, 172, "gr", T("ESPALHA", "SE ESPARCE"), [T("hialuronidase, lipase", "hialuronidasa, lipasa"), T("DNAse, estafiloquinase", "DNAsa, estafiloquinasa"), T("hemolisinas", "hemolisinas")], "esp") +
 quad(188, 172, "rd", T("ENVENENA", "ENVENENA"), [T("TSST-1, enterotoxinas", "TSST-1, enterotoxinas"), T("esfoliativas A e B", "exfoliativas A y B"), T("PVL", "PVL")], "env") +
 `<circle cx="180" cy="136" r="30" class="f-am"/>` + cacho(180, 136, "am").replace(/class="f-am"/g, 'class="f-surface" fill="var(--surface)" stroke="var(--am)" stroke-width="2"');
 return U.estados(T("S. aureus: adere, esconde, espalha, envenena", "S. aureus: se pega, se esconde, se esparce, envenena"), svg(268, T("Os fatores de virulência do S. aureus em quatro grupos: adesão e biofilm, evasão, enzimas invasivas e toxinas", "Los factores de virulencia de S. aureus en cuatro grupos: adherencia y biofilm, evasión, enzimas invasivas y toxinas"), corpo), [
 { id: "tudo", r: T("Os 4 grupos", "Los 4 grupos"), d: T("A aula organiza em 4 grupos. A frase da Raquel tinha 3 (ENVENENA, ESCONDE, ESPALHA); falta pôr na frente o <b>ADERE</b>: adere, esconde, espalha, envenena.", "La clase lo organiza en 4 grupos. La frase de Raquel tenía 3 (ENVENENA, ESCONDE, ESPARCE); falta poner adelante el <b>SE PEGA</b>: se pega, se esconde, se esparce, envenena.") },
 { id: "ade", r: T("Adere", "Se pega"), d: T("Adesinas <b>ClfA e ClfB</b> (fibrinogênio) e <b>FnBPA e FnBPB</b> (fibronectina) grudam em tecido lesado e válvulas. O <b>biofilm (PIA)</b> forra cateteres e próteses e resiste a antibiótico e defesa.", "Adhesinas <b>ClfA y ClfB</b> (fibrinógeno) y <b>FnBPA y FnBPB</b> (fibronectina) se pegan a tejido dañado y válvulas. El <b>biofilm (PIA)</b> recubre catéteres y prótesis y resiste al antibiótico y a la defensa.") },
 { id: "esc", r: T("Esconde", "Se esconde"), d: T("<b>Proteína A</b> agarra a IgG pelo Fc, ao contrário, e bloqueia a opsonização. <b>Coagulase</b> faz um coágulo protetor. <b>Cápsula</b> esconde das opsoninas. <b>Catalase</b> desmonta o H₂O₂ e ele sobrevive dentro do fagócito.", "<b>Proteína A</b> agarra la IgG por el Fc, al revés, y bloquea la opsonización. <b>Coagulasa</b> arma un coágulo protector. <b>Cápsula</b> esconde de las opsoninas. <b>Catalasa</b> desarma el H₂O₂ y sobrevive dentro del fagocito.") },
 { id: "esp", r: T("Espalha", "Se esparce"), d: T("<b>Hialuronidase e lipase</b> abrem caminho; <b>DNAse, proteases e estafiloquinase</b> destroem tecido e soltam o biofilm para ir ao sangue. Hemolisinas (α forma poros).", "<b>Hialuronidasa y lipasa</b> abren camino; <b>DNAsa, proteasas y estafiloquinasa</b> destruyen tejido y sueltan el biofilm para ir a la sangre. Hemolisinas (α forma poros).") },
 { id: "env", r: T("Envenena", "Envenena"), d: T("<b>TSST-1</b> = choque tóxico. <b>Enterotoxinas</b> = intoxicação alimentar. <b>Esfoliativas A e B</b> = pele escaldada. <b>PVL</b> = mata neutrófilos, pneumonia necrotizante. Veja a tabela de toxinas.", "<b>TSST-1</b> = shock tóxico. <b>Enterotoxinas</b> = intoxicación alimentaria. <b>Exfoliativas A y B</b> = piel escaldada. <b>PVL</b> = mata neutrófilos, neumonía necrotizante. Mirá la tabla de toxinas.") }
 ], { cap: CAPF });
 },
 /* 2.1 tabela das toxinas (modo Testar) */
 toxinas: () => tabela(T("Toxinas do S. aureus", "Toxinas de S. aureus"), [T("Como age", "Cómo actúa"), T("Quadro", "Cuadro")], [
 [T("Enterotoxinas (A a I)", "Enterotoxinas (A a I)"), v.tx(T("pré-formadas no alimento, resistem ao calor", "preformadas en el alimento, resisten el calor")), v.tx(T("vômito em poucas horas, sem febre", "vómitos en pocas horas, sin fiebre"))],
 [T("Esfoliativas A e B", "Exfoliativas A y B"), v.tx(T("rompem a desmogleína 1", "rompen la desmogleína 1")), v.tx(T("pele escaldada (bebê)", "piel escaldada (bebé)"))],
 ["TSST-1", v.tx(T("superantígeno: TNF e IL-1", "superantígeno: TNF e IL-1")), v.tx(T("choque tóxico (tampão)", "shock tóxico (tampón)"))],
 ["PVL", v.tx(T("mata neutrófilos e macrófagos", "mata neutrófilos y macrófagos")), v.tx(T("pneumonia necrotizante, SAMR-CO", "neumonía necrotizante, SAMR-CO"))],
 [T("Hemolisina α", "Hemolisina α"), v.tx(T("forma poros", "forma poros")), v.tx(T("dermonecrose", "dermonecrosis"))]
 ], T("Cubra tudo e diga, para cada toxina, como age e o quadro.", "Cubrí todo y decí, para cada toxina, cómo actúa y el cuadro."),
 T("Na intoxicação alimentar basta a toxina: ela já vem pronta no alimento, por isso é rápida e sem febre. <b>Esfoliativa</b> solta a pele (aureus); <b>eritrogênica</b> deixa vermelho (pyogenes, escarlatina).", "En la intoxicación alimentaria alcanza con la toxina: ya viene hecha en el alimento, por eso es rápida y sin fiebre. <b>Exfoliativa</b> suelta la piel (aureus); <b>eritrogénica</b> pone rojo (pyogenes, escarlatina)."), null, "c5"),
 /* 2.2 SCN: infecção ou contaminação? */
 scn: () => {
 const corpo = ESTILO + caixa(70, 6, 220, 40, "sur", T("SCN no hemocultivo", "SCN en el hemocultivo"), T("vivem na pele", "viven en la piel")) +
 seta("M130 48L80 74", "ink") + seta("M230 48L280 74", "ink") +
 g("cont tudo", caixa(8, 76, 160, 64, "sur", T("1 de 2 frascos", "1 de 2 frascos"), T("sem cateter, sem clínica", "sin catéter, sin clínica")) + tx(88, 160, T("→ contaminante", "→ contaminante"), { a: "middle", c: "t-am" })) +
 g("inf tudo", caixa(192, 76, 160, 64, "gr", T("clínica + vários", "clínica + varios"), T("cultivos + tempo", "cultivos + tiempo")) + tx(272, 160, T("→ infecção", "→ infección"), { a: "middle", c: "t-gr" })) +
 g("esp tudo", caixa(8, 178, 112, 64, "vi", "epidermidis", T("cateter, prótese", "catéter, prótesis")) + caixa(124, 178, 112, 64, "rs", "saprophyticus", T("cistite, jovem", "cistitis, joven")) +
 caixa(240, 178, 112, 64, "am", "lugdunensis", T("trata = aureus", "se trata = aureus")));
 return U.estados(T("SCN: infecção ou contaminação?", "SCN: ¿infección o contaminación?"), svg(250, T("Um estafilococo coagulase negativo em um hemocultivo só pode ser contaminante de pele; para ser infecção precisa de clínica, vários cultivos e tempo de positividade; S. epidermidis dá infecção de cateter e prótese, saprophyticus cistite e lugdunensis se trata como aureus", "Un estafilococo coagulasa negativo en un hemocultivo puede ser solo contaminante de piel; para ser infección hace falta clínica, varios cultivos y tiempo de positividad; S. epidermidis da infección de catéter y prótesis, saprophyticus cistitis y lugdunensis se trata como aureus"), corpo), [
 { id: "cont", r: T("Contaminante", "Contaminante"), d: T("SCN vive na pele. Cresceu em <b>1 de 2 frascos</b>, paciente sem cateter: provável <b>contaminação</b> da coleta.", "Los SCN viven en la piel. Creció en <b>1 de 2 frascos</b>, paciente sin catéter: probable <b>contaminación</b> de la toma.") },
 { id: "inf", r: T("Infecção", "Infección"), d: T("Para jerarquizar um SCN: <b>clínica compatível + vários cultivos positivos + tempo de positividade</b>. Em cateter e prótese (biofilm) são agentes principais; ~60% das infecções de cateter são estafilococos.", "Para jerarquizar un SCN: <b>clínica compatible + varios cultivos positivos + tiempo de positividad</b>. En catéter y prótesis (biofilm) son agentes principales; ~60% de las infecciones de catéter son estafilococos.") },
 { id: "esp", r: T("As 3 espécies", "Las 3 especies"), d: T("<b>S. epidermidis</b>: cateter, prótese, válvula protésica, derivação de LCR. <b>S. saprophyticus</b>: cistite em mulher jovem. <b>S. lugdunensis</b>: agressivo, trata-se como S. aureus.", "<b>S. epidermidis</b>: catéter, prótesis, válvula protésica, derivación de LCR. <b>S. saprophyticus</b>: cistitis en mujer joven. <b>S. lugdunensis</b>: agresivo, se trata como S. aureus.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Contraste com o <b>S. aureus</b>: no sangue ele quase sempre é significativo, mesmo em 1 frasco.", "Contraste con <b>S. aureus</b>: en sangre casi siempre es significativo, aun en 1 frasco.") }
 ], { cap: CAPF });
 },
 /* 3.1 hemólise no ágar sangue */
 hemolise: () => {
 const placa = (cx, cy, halo, id, nome, ex) => g(id + " tudo", `<circle cx="${cx}" cy="${cy}" r="48" fill="#b3263a" stroke="var(--line)" stroke-width="3"/>` +
 [[-18, -14], [14, -18], [-6, 12], [20, 14], [-24, 16]].map(([dx, dy]) => (halo === "b" ? `<circle cx="${cx + dx}" cy="${cy + dy}" r="11" fill="#f6d9c8"/>` : halo === "a" ? `<circle cx="${cx + dx}" cy="${cy + dy}" r="10" fill="#4f7a3a"/>` : "") +
 `<circle cx="${cx + dx}" cy="${cy + dy}" r="4.5" fill="#f2efe6" stroke="#999" stroke-width=".8"/>`).join("") +
 tx(cx, cy + 72, nome, { a: "middle" }) + tx(cx, cy + 88, ex, { a: "middle", c: "mut" }));
 const corpo = ESTILO + placa(62, 64, "a", "alfa", T("α: esverdeado", "α: verdoso"), T("pneumococo", "neumococo")) +
 placa(180, 64, "b", "beta", T("β: halo claro", "β: halo claro"), "pyogenes") + placa(298, 64, "g", "gama", T("γ: sem halo", "γ: sin halo"), T("(enterococo)", "(enterococo)")) +
 tx(180, 186, T("ágar sangue de carneiro", "agar sangre de carnero"), { a: "middle", c: "mut" });
 return U.estados(T("Hemólise no ágar sangue", "Hemólisis en agar sangre"), svg(196, T("No ágar sangue a hemólise alfa deixa um halo esverdeado, a beta um halo transparente e a gama nenhum halo", "En agar sangre la hemólisis alfa deja un halo verdoso, la beta un halo transparente y la gama ningún halo"), corpo), [
 { id: "beta", r: "β", d: T("<b>Beta</b>: destrói as hemácias por completo, halo <b>transparente</b>. S. pyogenes (pela estreptolisina S), S. agalactiae, grupos C e G, e muitas cepas de S. aureus.", "<b>Beta</b>: destruye los glóbulos rojos por completo, halo <b>transparente</b>. S. pyogenes (por la estreptolisina S), S. agalactiae, grupos C y G, y muchas cepas de S. aureus.") },
 { id: "alfa", r: "α", d: T("<b>Alfa</b>: hemólise parcial, halo <b>esverdeado</b>. Pneumococo e grupo viridans.", "<b>Alfa</b>: hemólisis parcial, halo <b>verdoso</b>. Neumococo y grupo viridans.") },
 { id: "gama", r: "γ", d: T("<b>Gama</b>: <b>sem halo</b> (não é \"transparente\": transparente é a beta). O atlas da aula diz que o enterococo é não hemolítico ou alfa; a sessão de voz disse \"gama clássico\": conferir.", "<b>Gama</b>: <b>sin halo</b> (no es \"transparente\": transparente es la beta). El atlas de la clase dice que el enterococo es no hemolítico o alfa; la sesión de voz dijo \"gama clásico\": confirmar.") },
 { id: "tudo", r: T("Os três", "Los tres"), d: T("Truque: <b>β = Bem limpo</b> (halo claro), <b>α = Alface</b> (verde), <b>γ = nada</b>. Só mnemotecnia.", "Truco: <b>β = Bien limpio</b> (halo claro), <b>α = Acelga</b> (verde), <b>γ = nada</b>. Solo mnemotecnia.") }
 ], { cap: T("Cores aproximadas. ", "Colores aproximados. ") + CAPF });
 },
 /* 3.1 S. pyogenes: as duas sequelas */
 sequelas: () => {
 const corpo = ESTILO +
 caixa(8, 8, 150, 44, "rs", T("faringite", "faringitis"), T("garganta", "garganta")) + caixa(202, 8, 150, 44, "am", T("impétigo", "impétigo"), T("pele", "piel")) +
 g("fr tudo", seta("M60 54V104", "ink") + caixa(8, 106, 150, 48, "rd", T("febre reumática", "fiebre reumática"), T("coração, articulação", "corazón, articulación")) +
 tx(70, 82, T("ATB previne", "ATB previene"), { c: "t-gr" }) + selo(52, 78, "gr", "✓")) +
 g("gn tudo", `<path class="ln k-ink" d="M140 54L236 104" marker-end="url(#ah-ink)"/>` + seta("M276 54V104", "ink") +
 caixa(202, 106, 150, 48, "vi", T("glomerulonefrite", "glomerulonefritis"), T("rim", "riñón")) +
 tx(290, 172, T("ATB NÃO previne", "ATB NO previene"), { a: "middle", c: "t-rd" })) +
 g("", tx(180, 200, T("impétigo NÃO dá febre reumática", "el impétigo NO da fiebre reumática"), { a: "middle", c: "t-rd" }), "gn tudo");
 return U.estados(T("S. pyogenes: as sequelas", "S. pyogenes: las secuelas"), svg(212, T("A faringite por S. pyogenes pode levar a febre reumática, que o antibiótico previne, e a glomerulonefrite, que ele não previne; o impétigo só leva a glomerulonefrite", "La faringitis por S. pyogenes puede llevar a fiebre reumática, que el antibiótico previene, y a glomerulonefritis, que no previene; el impétigo solo lleva a glomerulonefritis"), corpo), [
 { id: "fr", r: T("Febre reumática", "Fiebre reumática"), d: T("Só depois de <b>faringite</b>. O antibiótico <b>previne</b>. Febre <b>reumática</b>, não \"reumatoide\" (artrite reumatoide é outra doença). O prazo para prevenir varia nas aulas (7 a 10 dias): conferir com o professor.", "Solo después de <b>faringitis</b>. El antibiótico la <b>previene</b>. Fiebre <b>reumática</b>, no \"reumatoidea\" (la artritis reumatoidea es otra enfermedad). El plazo para prevenirla varía en las clases (7 a 10 días): confirmar con el profesor.") },
 { id: "gn", r: T("Glomerulonefrite", "Glomerulonefritis"), d: T("Pode vir da <b>faringite ou da pele</b> (impétigo). O antibiótico <b>não previne</b>.", "Puede venir de la <b>faringitis o de la piel</b> (impétigo). El antibiótico <b>no la previene</b>.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Pergunta clássica do oral: \"qual complicação o antibiótico previne e qual não?\" Febre reumática sim, glomerulonefrite não.", "Pregunta clásica del oral: \"¿qué complicación previene el antibiótico y cuál no?\" Fiebre reumática sí, glomerulonefritis no.") }
 ], { cap: CAPF });
 },
 /* 3.2 como separar os cocos em cadeia catalase negativos (modo Testar) */
 cadeias: () => tabela(T("Cocos em cadeia, catalase −: quem é quem", "Cocos en cadena, catalasa −: quién es quién"), [T("Hemólise", "Hemólisis"), T("Provas", "Pruebas")], [
 ["S. pyogenes (A)", v.tx("β"), v.tx(T("bacitracina S + PYR +", "bacitracina S + PYR +"))],
 ["S. agalactiae (B)", v.tx("β"), v.tx(T("CAMP + e hipurato +", "CAMP + e hipurato +"))],
 [T("Grupos C e G", "Grupos C y G"), v.tx("β"), v.tx(T("PYR −, colônia grande", "PYR −, colonia grande"))],
 ["S. pneumoniae", v.tx("α"), v.tx(T("optoquina S, bile solúvel", "optoquina S, soluble en bilis"))],
 [T("Viridans", "Viridans"), v.tx("α"), v.tx(T("optoquina R, não cresce em sal", "optoquina R, no crece en sal"))],
 ["Enterococcus (D)", v.tx(T("não hem. ou α", "no hem. o α")), v.tx(T("bile esculina + e NaCl 6,5% +", "bilis esculina + y NaCl 6,5% +"))]
 ], T("Cubra tudo e diga a hemólise e as provas de cada um.", "Cubrí todo y decí la hemólisis y las pruebas de cada uno."),
 T("Lancefield separa pelo carboidrato C da parede: A = pyogenes, B = agalactiae, D = enterococo. Só o pyogenes tem bacitracina S e PYR + juntos.", "Lancefield separa por el carbohidrato C de la pared: A = pyogenes, B = agalactiae, D = enterococo. Solo pyogenes tiene bacitracina S y PYR + juntos."), null, "c5")
 };

 const temas = [
 {
 id: "gramcocos", n: "1.1",
 nome: T("Gram e cocos Gram positivos", "Gram y cocos Gram positivos"),
 curto: T("Gram e cocos", "Gram y cocos"),
 sub: T("Parede, forma (cacho, corrente, par), catalase e coagulase", "Pared, forma (racimo, cadena, par), catalasa y coagulasa"),
 estudado: "2026-12-16",
 figuras: ["paredeGram", "arvoreCocos"],
 aviso: T("Do atlas de bactérias (aula Cocos Gram + de Flores) e da sessão de voz de 16/12. Os passos da coloração de Gram e o lipídio A como endotoxina são conhecimento geral.", "Del atlas de bacterias (clase Cocos Gram + de Flores) y de la sesión de voz del 16/12. Los pasos de la coloración de Gram y el lípido A como endotoxina son conocimiento general."),
 chave: T("Gram + fica violeta (peptidoglicano grosso); Gram − fica rosado (fino, com membrana externa e LPS). Cocos Gram +: cacho = estafilo, corrente = estrepto. Catalase + = estafilo; coagulase + = S. aureus.", "Gram + queda violeta (peptidoglicano grueso); Gram − queda rosado (fino, con membrana externa y LPS). Cocos Gram +: racimo = estafilo, cadena = estrepto. Catalasa + = estafilo; coagulasa + = S. aureus."),
 resumo: [
 [T("A parede", "La pared"), [
 T("Gram +: peptidoglicano grosso com ácidos teicoicos, segura o cristal violeta e fica violeta.", "Gram +: peptidoglicano grueso con ácidos teicoicos, retiene el cristal violeta y queda violeta."),
 T("Gram −: peptidoglicano fino e membrana externa com LPS (lipopolissacarídeo); fica rosado. A parte tóxica do LPS é o lipídio A (conhecimento geral).", "Gram −: peptidoglicano fino y membrana externa con LPS (lipopolisacárido); queda rosado. La parte tóxica del LPS es el lípido A (conocimiento general).")
 ]],
 [T("Classificar um coco Gram +", "Clasificar un coco Gram +"), [
 T("Forma: cacho = estafilococo, corrente = estreptococo, par = diplococo.", "Forma: racimo = estafilococo, cadena = estreptococo, par = diplococo."),
 T("Catalase + = estafilococo; catalase − = estreptococo e enterococo.", "Catalasa + = estafilococo; catalasa − = estreptococo y enterococo."),
 T("Coagulase + só no S. aureus; os outros estafilococos são SCN (coagulase negativos). Também ajudam DNAse e manitol.", "Coagulasa + solo en S. aureus; los demás estafilococos son SCN (coagulasa negativos). También ayudan DNAsa y manitol.")
 ]]
 ],
 memo: [
 ["Gram +", ">", T("parede grossa", "pared gruesa"), ">", T("violeta", "violeta")],
 ["Gram −", ">", T("fina + membrana externa (LPS)", "fina + membrana externa (LPS)"), ">", T("rosado", "rosado")],
 [T("cacho", "racimo"), ">", T("catalase +", "catalasa +"), ">", T("coagulase +", "coagulasa +"), ">", "S. aureus"]
 ],
 mapa: { c: T("Cocos|Gram +", "Cocos|Gram +"), r: [
 { t: T("Forma", "Forma"), f: [T("Cacho: estafilo", "Racimo: estafilo"), T("Corrente: estrepto", "Cadena: estrepto")] },
 { t: T("Catalase", "Catalasa"), f: [T("+ estafilococo", "+ estafilococo"), T("− estrepto, enterococo", "− estrepto, enterococo")] },
 { t: T("Coagulase", "Coagulasa"), f: [T("+ S. aureus", "+ S. aureus"), T("− SCN", "− SCN")] }
 ] },
 guiada: {
 q: T("Chega um coco Gram + em cacho, catalase +, coagulase −. Quem pode ser?", "Llega un coco Gram + en racimo, catalasa +, coagulasa −. ¿Quién puede ser?"),
 dicas: [T("Cacho e catalase + dizem qual gênero?", "Racimo y catalasa + ¿qué género dicen?"), T("Coagulase − exclui qual espécie?", "Coagulasa − ¿excluye qué especie?")],
 r: T("Um estafilococo coagulase negativo (SCN): S. epidermidis, S. saprophyticus, S. lugdunensis, S. hominis... Não é o S. aureus.", "Un estafilococo coagulasa negativo (SCN): S. epidermidis, S. saprophyticus, S. lugdunensis, S. hominis... No es S. aureus.")
 },
 quiz: [
 { q: T("O que significa LPS?", "¿Qué significa LPS?"), o: [T("Lipopolissacarídeo", "Lipopolisacárido"), T("Lipoproteína de superfície", "Lipoproteína de superficie"), T("Peptidoglicano lipídico", "Peptidoglicano lipídico"), T("Polissacarídeo da cápsula", "Polisacárido de la cápsula")], c: 0, d: 1,
 e: T("A certa é a primeira. Está na membrana externa dos Gram −; a parte tóxica é o lipídio A.", "La correcta es la primera. Está en la membrana externa de los Gram −; la parte tóxica es el lípido A.") },
 { q: T("Coco Gram + em corrente, catalase −. Qual gênero?", "Coco Gram + en cadena, catalasa −. ¿Qué género?"), o: [T("Streptococcus", "Streptococcus"), T("Staphylococcus", "Staphylococcus"), T("Neisseria", "Neisseria"), T("Clostridium", "Clostridium")], c: 0,
 e: T("A certa é a primeira. Estafilococo é cacho e catalase +.", "La correcta es la primera. Estafilococo es racimo y catalasa +.") },
 { q: T("Qual teste separa S. aureus dos outros estafilococos?", "¿Qué prueba separa a S. aureus de los otros estafilococos?"), o: [T("Coagulase", "Coagulasa"), T("Catalase", "Catalasa"), T("Bacitracina", "Bacitracina"), T("Optoquina", "Optoquina")], c: 0, d: 1,
 e: T("A certa é a primeira. Catalase separa estafilo de estrepto; bacitracina e optoquina são de estreptococos.", "La correcta es la primera. Catalasa separa estafilo de estrepto; bacitracina y optoquina son de estreptococos.") }
 ],
 termos: [["peptidoglicano", "peptidoglicano"], ["lipopolissacarídeo", "lipopolisacárido"], ["catalase", "catalasa"], ["coagulase", "coagulasa"], ["cacho", "racimo"]],
 erro: T("Dizer \"Streptococcus aureus\" (é Staphylococcus), LPS como lipoproteína, diplococo como \"duas correntinhas\" ou coagulase como teste de estreptococo.", "Decir \"Streptococcus aureus\" (es Staphylococcus), LPS como lipoproteína, diplococo como \"dos cadenitas\" o coagulasa como prueba de estreptococo.")
 },
 {
 id: "aureus", n: "2.1",
 nome: T("Staphylococcus aureus ★", "Staphylococcus aureus ★"),
 curto: "S. aureus",
 sub: T("Fatores de virulência, toxinas e doenças", "Factores de virulencia, toxinas y enfermedades"),
 estudado: "2026-12-16",
 figuras: ["armasAureus", "toxinas"],
 aviso: T("Do atlas de bactérias (aulas Cocos Gram + de Flores, IOA e PB I e Clase 5 do campus). A descolonização com mupirocina e clorexidina é conhecimento geral. MRSA ficou de fora a pedido da Raquel; o professor pode perguntar: o atlas dela traz os números da Argentina.", "Del atlas de bacterias (clases Cocos Gram + de Flores, IOA y PB I y Clase 5 del campus). La descolonización con mupirocina y clorhexidina es conocimiento general. SAMR quedó afuera a pedido de Raquel; el profesor puede preguntarlo: su atlas trae los números de Argentina."),
 chave: T("Coco Gram + em cacho, catalase + e coagulase +. Adere (biofilm), esconde (proteína A, coagulase), espalha (enzimas) e envenena (TSST-1, enterotoxinas, esfoliativas, PVL).", "Coco Gram + en racimo, catalasa + y coagulasa +. Se pega (biofilm), se esconde (proteína A, coagulasa), se esparce (enzimas) y envenena (TSST-1, enterotoxinas, exfoliativas, PVL)."),
 resumo: [
 [T("Identidade", "Identidad"), [
 T("Coco Gram + em cacho, catalase +, coagulase +, DNAse e manitol +. Colônias amarelas (estafiloxantina) e β-hemólise em muitas cepas.", "Coco Gram + en racimo, catalasa +, coagulasa +, DNAsa y manitol +. Colonias amarillas (estafiloxantina) y β-hemólisis en muchas cepas."),
 T("Coloniza nariz e pele (portador).", "Coloniza nariz y piel (portador).")
 ]],
 [T("Doenças por invasão", "Enfermedades por invasión"), [
 T("Pele e partes moles, as mais frequentes: impétigo, foliculite, furúnculo, antraz, celulite, mastite.", "Piel y partes blandas, las más frecuentes: impétigo, foliculitis, forúnculo, ántrax, celulitis, mastitis."),
 T("Osso e articulação (principal agente de osteomielite e artrite séptica), pulmão, sangue, endocardite de válvula nativa, cateteres e próteses.", "Hueso y articulación (principal agente de osteomielitis y artritis séptica), pulmón, sangre, endocarditis de válvula nativa, catéteres y prótesis."),
 T("No hemocultivo, S. aureus quase sempre é significativo, mesmo em 1 frasco.", "En el hemocultivo, S. aureus casi siempre es significativo, aun en 1 frasco.")
 ]],
 [T("Doenças por toxina", "Enfermedades por toxina"), [
 T("Intoxicação alimentar: enterotoxina pré-formada e termoestável, vômito em poucas horas e sem febre (só a toxina, não precisa da bactéria).", "Intoxicación alimentaria: enterotoxina preformada y termoestable, vómitos en pocas horas y sin fiebre (solo la toxina, no hace falta la bacteria)."),
 T("Pele escaldada: esfoliativas A e B. Choque tóxico: TSST-1.", "Piel escaldada: exfoliativas A y B. Shock tóxico: TSST-1.")
 ]]
 ],
 memo: [
 [T("adere", "se pega"), ">", T("esconde", "se esconde"), ">", T("espalha", "se esparce"), ">", T("envenena", "envenena")],
 [T("proteína A", "proteína A"), ">", T("agarra o Fc da IgG", "agarra el Fc de IgG")],
 [T("enterotoxina pronta", "enterotoxina lista"), ">", T("vômito rápido, sem febre", "vómito rápido, sin fiebre")]
 ],
 mapa: { c: "S. aureus", r: [
 { t: T("Adere", "Se pega"), f: [T("ClfA, FnBP", "ClfA, FnBP"), T("Biofilm (PIA)", "Biofilm (PIA)")] },
 { t: T("Esconde", "Se esconde"), f: [T("Proteína A", "Proteína A"), T("Coagulase, cápsula", "Coagulasa, cápsula")] },
 { t: T("Espalha", "Se esparce"), f: [T("Hialuronidase, lipase", "Hialuronidasa, lipasa"), T("DNAse, estafiloquinase", "DNAsa, estafiloquinasa")] },
 { t: T("Envenena", "Envenena"), f: [T("TSST-1, enterotoxinas", "TSST-1, enterotoxinas"), T("Esfoliativas, PVL", "Exfoliativas, PVL")] }
 ] },
 guiada: {
 q: T("Por que a intoxicação alimentar por S. aureus dá vômito em poucas horas e sem febre?", "¿Por qué la intoxicación alimentaria por S. aureus da vómitos en pocas horas y sin fiebre?"),
 dicas: [T("O que a pessoa engoliu: a bactéria ou outra coisa?", "¿Qué tragó la persona: la bacteria u otra cosa?"), T("A toxina é destruída ao cozinhar?", "¿La toxina se destruye al cocinar?")],
 r: T("Porque a pessoa engole a enterotoxina já pronta (pré-formada) no alimento, e ela resiste ao calor. Não é preciso a bactéria se multiplicar nem invadir, por isso é rápido e sem febre.", "Porque la persona traga la enterotoxina ya hecha (preformada) en el alimento, y resiste el calor. No hace falta que la bacteria se multiplique ni invada, por eso es rápido y sin fiebre.")
 },
 quiz: [
 { q: T("O que faz a proteína A?", "¿Qué hace la proteína A?"), o: [T("Liga o Fc da IgG e bloqueia a opsonização", "Une el Fc de IgG y bloquea la opsonización"), T("Coagula o fibrinogênio", "Coagula el fibrinógeno"), T("Rompe a desmogleína 1", "Rompe la desmogleína 1"), T("Mata neutrófilos", "Mata neutrófilos")], c: 0, d: 1,
 e: T("A certa é a primeira. Coagular é a coagulase; desmogleína é a esfoliativa; matar neutrófilos é a PVL.", "La correcta es la primera. Coagular es la coagulasa; desmogleína es la exfoliativa; matar neutrófilos es la PVL.") },
 { q: T("Bebê com a pele descolando em placas. Qual toxina?", "Bebé con la piel despegándose en placas. ¿Qué toxina?"), o: [T("Esfoliativas A e B", "Exfoliativas A y B"), T("Eritrogênica", "Eritrogénica"), T("TSST-1", "TSST-1"), T("Enterotoxina", "Enterotoxina")], c: 0, d: 1,
 e: T("A certa é a primeira: pele escaldada. A eritrogênica é do S. pyogenes e deixa a pele vermelha (escarlatina).", "La correcta es la primera: piel escaldada. La eritrogénica es de S. pyogenes y pone la piel roja (escarlatina).") },
 { q: T("S. aureus cresce em 1 de 2 hemocultivos. O que pensar?", "S. aureus crece en 1 de 2 hemocultivos. ¿Qué pensar?"), o: [T("Quase sempre é significativo", "Casi siempre es significativo"), T("Contaminante de pele", "Contaminante de piel"), T("Repetir só se houver febre", "Repetir solo si hay fiebre"), T("Ignorar", "Ignorar")], c: 0,
 e: T("A certa é a primeira. Contaminante de pele é a regra para SCN, não para o aureus.", "La correcta es la primera. Contaminante de piel es la regla para SCN, no para el aureus.") }
 ],
 termos: [["coagulase", "coagulasa"], ["proteína A", "proteína A"], ["enterotoxina", "enterotoxina"], ["esfoliativa", "exfoliativa"], ["leucocidina", "leucocidina"]],
 erro: T("Esquecer o meio da frase (ESCONDE: proteína A e coagulase), esquecer a hialuronidase em ESPALHA, ou trocar esfoliativa (aureus, solta a pele) por eritrogênica (pyogenes, deixa vermelho).", "Olvidar el medio de la frase (SE ESCONDE: proteína A y coagulasa), olvidar la hialuronidasa en SE ESPARCE, o confundir exfoliativa (aureus, suelta la piel) con eritrogénica (pyogenes, pone rojo).")
 },
 {
 id: "scn", n: "2.2",
 nome: T("Estafilococos coagulase negativos", "Estafilococos coagulasa negativos"),
 curto: "SCN",
 sub: T("epidermidis, saprophyticus, lugdunensis: infecção ou contaminação", "epidermidis, saprophyticus, lugdunensis: infección o contaminación"),
 estudado: "2026-12-16",
 figuras: ["scn"],
 aviso: T("Do atlas de bactérias (aulas Cocos Gram + e HC y catéteres). \"Segunda causa de cistite depois da E. coli\" e \"1 em cada 3 é portador nasal\" saíram da voz: conhecimento geral, conferir.", "Del atlas de bacterias (clases Cocos Gram + y HC y catéteres). \"Segunda causa de cistitis después de E. coli\" y \"1 de cada 3 es portador nasal\" salieron de la voz: conocimiento general, confirmar."),
 chave: T("Vivem na pele: o desafio é saber se é infecção ou contaminação. Epidermidis = cateter e prótese (biofilm); saprophyticus = cistite em mulher jovem; lugdunensis = trata como aureus.", "Viven en la piel: el desafío es saber si es infección o contaminación. Epidermidis = catéter y prótesis (biofilm); saprophyticus = cistitis en mujer joven; lugdunensis = se trata como aureus."),
 resumo: [
 [T("Quem são", "Quiénes son"), [
 T("Grupo S. epidermidis (epidermidis, haemolyticus, hominis...), S. saprophyticus e S. lugdunensis. Flora normal da pele.", "Grupo S. epidermidis (epidermidis, haemolyticus, hominis...), S. saprophyticus y S. lugdunensis. Flora normal de la piel.")
 ]],
 [T("O que causam", "Qué causan"), [
 T("S. epidermidis: cateteres (~60% das infecções de cateter são estafilococos), próteses, endocardite de válvula protésica, meningite com derivação de LCR.", "S. epidermidis: catéteres (~60% de las infecciones de catéter son estafilococos), prótesis, endocarditis de válvula protésica, meningitis con derivación de LCR."),
 T("S. saprophyticus: cistite em mulheres jovens. S. lugdunensis: endocardite agressiva, trata-se como S. aureus.", "S. saprophyticus: cistitis en mujeres jóvenes. S. lugdunensis: endocarditis agresiva, se trata como S. aureus.")
 ]],
 [T("Infecção ou contaminação", "Infección o contaminación"), [
 T("Para jerarquizar um SCN: clínica compatível + vários cultivos positivos + tempo de positividade. 1 de 2 frascos sem cateter: provável contaminante.", "Para jerarquizar un SCN: clínica compatible + varios cultivos positivos + tiempo de positividad. 1 de 2 frascos sin catéter: probable contaminante.")
 ]]
 ],
 memo: [
 ["epidermidis", ">", T("cateter, prótese", "catéter, prótesis")],
 ["saprophyticus", ">", T("cistite, mulher jovem", "cistitis, mujer joven")],
 ["lugdunensis", ">", T("trata como aureus", "se trata como aureus")]
 ],
 mapa: { c: "SCN", r: [
 { t: "epidermidis", f: [T("Cateter, prótese", "Catéter, prótesis"), T("Derivação de LCR", "Derivación de LCR")] },
 { t: "saprophyticus", f: [T("Cistite", "Cistitis"), T("Mulher jovem", "Mujer joven")] },
 { t: "lugdunensis", f: [T("Endocardite", "Endocarditis"), T("Como aureus", "Como aureus")] }
 ] },
 guiada: {
 q: T("S. epidermidis cresce em 1 de 2 hemocultivos de um paciente sem cateter. O que fazer?", "S. epidermidis crece en 1 de 2 hemocultivos de un paciente sin catéter. ¿Qué hacés?"),
 dicas: [T("Onde vive o S. epidermidis?", "¿Dónde vive S. epidermidis?"), T("Quais três coisas são precisas para jerarquizar um SCN?", "¿Qué tres cosas hacen falta para jerarquizar un SCN?")],
 r: T("Provável contaminante da pele na coleta. Para ser infecção precisaria de clínica compatível, vários cultivos positivos e tempo de positividade.", "Probable contaminante de piel en la toma. Para ser infección haría falta clínica compatible, varios cultivos positivos y tiempo de positividad.")
 },
 quiz: [
 { q: T("Qual SCN dá cistite em mulher jovem?", "¿Qué SCN da cistitis en mujer joven?"), o: ["S. saprophyticus", "S. epidermidis", "S. lugdunensis", "S. hominis"], c: 0,
 e: T("A certa é a primeira. Epidermidis é cateter e prótese.", "La correcta es la primera. Epidermidis es catéter y prótesis.") },
 { q: T("Qual SCN se trata como S. aureus?", "¿Qué SCN se trata como S. aureus?"), o: ["S. lugdunensis", "S. saprophyticus", "S. epidermidis", "S. haemolyticus"], c: 0,
 e: T("A certa é a primeira: dá endocardite agressiva.", "La correcta es la primera: da endocarditis agresiva.") }
 ],
 termos: [["coagulase negativo", "coagulasa negativo"], ["biofilm", "biofilm"], ["contaminante", "contaminante"]],
 erro: T("Tratar todo SCN no sangue como infecção (vive na pele) ou esquecer que no cateter e na prótese ele é agente principal.", "Tratar todo SCN en sangre como infección (vive en la piel) u olvidar que en catéter y prótesis es agente principal.")
 },
 {
 id: "pyogenes", n: "3.1",
 nome: T("Streptococcus pyogenes (grupo A) ★", "Streptococcus pyogenes (grupo A) ★"),
 curto: "S. pyogenes",
 sub: T("Hemólise, Lancefield, proteína M, ASO, escarlatina, febre reumática x glomerulonefrite", "Hemólisis, Lancefield, proteína M, ASO, escarlatina, fiebre reumática x glomerulonefritis"),
 estudado: "2026-12-16",
 figuras: ["hemolise", "sequelas"],
 aviso: T("Do atlas de bactérias (aulas Cocos Gram + e Osteomielitis, faringitis, OMA). O prazo para prevenir a febre reumática aparece como 7, 9 e 10 dias nas aulas: conferir com o professor.", "Del atlas de bacterias (clases Cocos Gram + y Osteomielitis, faringitis, OMA). El plazo para prevenir la fiebre reumática aparece como 7, 9 y 10 días en las clases: confirmar con el profesor."),
 chave: T("Coco Gram + em corrente, catalase −, β-hemolítico, grupo A de Lancefield, bacitracina S e PYR +. Proteína M é o principal fator. Antibiótico previne febre reumática, não glomerulonefrite.", "Coco Gram + en cadena, catalasa −, β-hemolítico, grupo A de Lancefield, bacitracina S y PYR +. La proteína M es el factor principal. El antibiótico previene la fiebre reumática, no la glomerulonefritis."),
 resumo: [
 [T("Identidade", "Identidad"), [
 T("Coco Gram + em corrente, catalase −, β-hemolítico. Lancefield pelo carboidrato C da parede: A = pyogenes, B = agalactiae.", "Coco Gram + en cadena, catalasa −, β-hemolítico. Lancefield por el carbohidrato C de la pared: A = pyogenes, B = agalactiae."),
 T("Laboratório: bacitracina sensível + PYR positivo = S. pyogenes (o único germe da faringe com os dois).", "Laboratorio: bacitracina sensible + PYR positivo = S. pyogenes (el único germen de la faringe con los dos).")
 ]],
 [T("Virulência", "Virulencia"), [
 T("Proteína M: antifagocítica (impede o C3b), principal fator; mais de 100 sorotipos sem imunidade cruzada, por isso faringites repetidas.", "Proteína M: antifagocítica (impide el C3b), factor principal; más de 100 serotipos sin inmunidad cruzada, por eso faringitis repetidas."),
 T("Estreptolisina O: antigênica, base do ASO. Estreptolisina S: dá a β-hemólise, não antigênica.", "Estreptolisina O: antigénica, base del ASO. Estreptolisina S: da la β-hemólisis, no antigénica."),
 T("Toxinas pirogênicas (eritrogênicas): escarlatina (rash vermelho e língua de framboesa) e choque tóxico estreptocócico.", "Toxinas pirogénicas (eritrogénicas): escarlatina (rash rojo y lengua de frambuesa) y shock tóxico estreptocócico.")
 ]],
 [T("Doenças", "Enfermedades"), [
 T("Faringite (15-30% nas crianças, 5-10% nos adultos); pele: impétigo, erisipela, celulite, fascite necrotizante (cirurgia urgente + penicilina + clindamicina).", "Faringitis (15-30% en niños, 5-10% en adultos); piel: impétigo, erisipela, celulitis, fascitis necrotizante (cirugía urgente + penicilina + clindamicina)."),
 T("Sequelas: febre reumática (só depois de faringite, o antibiótico previne) e glomerulonefrite (faringe ou pele, o antibiótico não previne).", "Secuelas: fiebre reumática (solo después de faringitis, el antibiótico la previene) y glomerulonefritis (faringe o piel, el antibiótico no la previene).")
 ]]
 ],
 memo: [
 [T("grupo A", "grupo A"), ">", "β", ">", T("bacitracina S + PYR +", "bacitracina S + PYR +")],
 [T("proteína M", "proteína M"), ">", T("antifagocítica", "antifagocítica")],
 [T("estreptolisina O", "estreptolisina O"), ">", "ASO"],
 [T("faringite", "faringitis"), ">", T("febre reumática (ATB previne)", "fiebre reumática (ATB previene)")],
 [T("faringe ou pele", "faringe o piel"), ">", T("glomerulonefrite (ATB não previne)", "glomerulonefritis (ATB no previene)")]
 ],
 mapa: { c: "S. pyogenes", r: [
 { t: T("Lab", "Lab"), f: [T("β, grupo A", "β, grupo A"), T("Bacitracina S, PYR +", "Bacitracina S, PYR +")] },
 { t: T("Virulência", "Virulencia"), f: [T("Proteína M", "Proteína M"), T("Estreptolisina O (ASO)", "Estreptolisina O (ASO)")] },
 { t: T("Toxina", "Toxina"), f: [T("Eritrogênica: escarlatina", "Eritrogénica: escarlatina"), T("Choque tóxico", "Shock tóxico")] },
 { t: T("Sequelas", "Secuelas"), f: [T("Febre reumática", "Fiebre reumática"), T("Glomerulonefrite", "Glomerulonefritis")] }
 ] },
 guiada: {
 q: T("Um impétigo por S. pyogenes pode dar febre reumática?", "¿Un impétigo por S. pyogenes puede dar fiebre reumática?"),
 dicas: [T("De qual infecção vem a febre reumática?", "¿De qué infección viene la fiebre reumática?"), T("E a glomerulonefrite, de onde pode vir?", "¿Y la glomerulonefritis, de dónde puede venir?")],
 r: T("Não. A febre reumática vem só da faringite. O impétigo pode dar glomerulonefrite, que o antibiótico não previne.", "No. La fiebre reumática viene solo de la faringitis. El impétigo puede dar glomerulonefritis, que el antibiótico no previene.")
 },
 quiz: [
 { q: T("Qual complicação o antibiótico previne?", "¿Qué complicación previene el antibiótico?"), o: [T("Febre reumática", "Fiebre reumática"), T("Glomerulonefrite", "Glomerulonefritis"), T("As duas", "Las dos"), T("Nenhuma", "Ninguna")], c: 0, d: 1,
 e: T("A certa é a primeira. A glomerulonefrite o antibiótico não previne.", "La correcta es la primera. La glomerulonefritis el antibiótico no la previene.") },
 { q: T("Hemólise gama é:", "La hemólisis gama es:"), o: [T("Sem halo", "Sin halo"), T("Halo transparente", "Halo transparente"), T("Halo esverdeado", "Halo verdoso"), T("Halo vermelho-escuro", "Halo rojo oscuro")], c: 0, d: 1,
 e: T("A certa é a primeira. Transparente é a beta; esverdeado é a alfa.", "La correcta es la primera. Transparente es la beta; verdoso es la alfa.") },
 { q: T("Qual exame mede anticorpos contra a estreptolisina O?", "¿Qué examen mide anticuerpos contra la estreptolisina O?"), o: ["ASO", "PYR", T("Coagulase", "Coagulasa"), "CAMP"], c: 0,
 e: T("A certa é a primeira. PYR é prova da colônia; coagulase é do estafilococo; CAMP do agalactiae.", "La correcta es la primera. PYR es prueba de la colonia; coagulasa es de estafilococo; CAMP de agalactiae.") },
 { q: T("Rash vermelho difuso e língua de framboesa:", "Rash rojo difuso y lengua de frambuesa:"), o: [T("Escarlatina, toxina eritrogênica", "Escarlatina, toxina eritrogénica"), T("Pele escaldada, esfoliativa", "Piel escaldada, exfoliativa"), T("Choque tóxico, TSST-1", "Shock tóxico, TSST-1"), T("Erisipela", "Erisipela")], c: 0, d: 1,
 e: T("A certa é a primeira. Pele escaldada e TSST-1 são do S. aureus.", "La correcta es la primera. Piel escaldada y TSST-1 son de S. aureus.") }
 ],
 termos: [["hemólise", "hemólisis"], ["estreptolisina", "estreptolisina"], ["febre reumática", "fiebre reumática"], ["glomerulonefrite", "glomerulonefritis"], ["escarlatina", "escarlatina"]],
 erro: T("Dizer febre \"reumatoide\", achar que a gama é transparente ou que o antibiótico previne a glomerulonefrite.", "Decir fiebre \"reumatoidea\", creer que la gama es transparente o que el antibiótico previene la glomerulonefritis.")
 },
 {
 id: "outrosstrep", n: "3.2",
 nome: T("Outros estreptococos e enterococo (primeira passada)", "Otros estreptococos y enterococo (primera pasada)"),
 curto: T("Outros estrepto", "Otros estrepto"),
 sub: T("Agalactiae, pneumococo, viridans e Enterococcus", "Agalactiae, neumococo, viridans y Enterococcus"),
 estudado: "2026-12-16",
 figuras: ["cadeias"],
 aviso: T("Tirado do atlas de bactérias (aula Cocos Gram +) e ainda não estudado com a Raquel: primeira passada para o oral. Conferir com o atlas e o professor.", "Tomado del atlas de bacterias (clase Cocos Gram +) y todavía no estudiado con Raquel: primera pasada para el oral. Confirmar con el atlas y el profesor."),
 chave: T("Agalactiae (B): CAMP +, sepse neonatal, hisopado na semana 35-37. Pneumococo: α, optoquina S, bile solúvel. Viridans: α, endocardite. Enterococo (D): bile esculina e NaCl 6,5% +, resiste a quase tudo.", "Agalactiae (B): CAMP +, sepsis neonatal, hisopado en la semana 35-37. Neumococo: α, optoquina S, soluble en bilis. Viridans: α, endocarditis. Enterococo (D): bilis esculina y NaCl 6,5% +, resiste a casi todo."),
 resumo: [
 [T("β-hemolíticos", "β-hemolíticos"), [
 T("S. agalactiae (grupo B): coloniza 5-18% das grávidas na Argentina; sepse neonatal. Hisopado vagino-retal na semana 35 a 37 (Lei 26.369) e profilaxia intraparto. CAMP + e hipurato +.", "S. agalactiae (grupo B): coloniza 5-18% de las embarazadas en Argentina; sepsis neonatal. Hisopado vagino-rectal en la semana 35 a 37 (Ley 26.369) y profilaxis intraparto. CAMP + e hipurato +."),
 T("Grupos C e G: mesma clínica do pyogenes; podem dar glomerulonefrite, não febre reumática.", "Grupos C y G: misma clínica que pyogenes; pueden dar glomerulonefritis, no fiebre reumática.")
 ]],
 [T("α-hemolíticos", "α-hemolíticos"), [
 T("Pneumococo: diplococo, optoquina sensível e solúvel em bile. Otite, sinusite, pneumonia, meningite; não dá faringite. Vacinas conjugadas (2, 4 e 12 meses) e PPV23.", "Neumococo: diplococo, optoquina sensible y soluble en bilis. Otitis, sinusitis, neumonía, meningitis; no da faringitis. Vacunas conjugadas (2, 4 y 12 meses) y PPV23."),
 T("Viridans: flora da boca; 30-40% das endocardites de válvula nativa. Grupo bovis: associação com câncer de cólon.", "Viridans: flora de la boca; 30-40% de las endocarditis de válvula nativa. Grupo bovis: asociación con cáncer de colon.")
 ]],
 [T("Enterococo", "Enterococo"), [
 T("Grupo D, do intestino. Cresce em sal, bile, frio e calor: bile esculina + e NaCl 6,5% +, PYR +. E. faecalis e E. faecium.", "Grupo D, del intestino. Crece en sal, bilis, frío y calor: bilis esculina + y NaCl 6,5% +, PYR +. E. faecalis y E. faecium."),
 T("ITU (idoso com sonda), endocardite, peritonite, infecção hospitalar. Resistente às cefalosporinas; na endocardite se associa aminoglicosídeo por sinergia.", "ITU (anciano con sonda), endocarditis, peritonitis, infección hospitalaria. Resistente a las cefalosporinas; en la endocarditis se asocia un aminoglucósido por sinergia.")
 ]]
 ],
 memo: [
 [T("grupo B", "grupo B"), ">", T("grávida 35-37 semanas", "embarazada 35-37 semanas"), ">", T("sepse neonatal", "sepsis neonatal")],
 [T("pneumococo", "neumococo"), ">", "α", ">", T("optoquina S, bile solúvel", "optoquina S, soluble en bilis")],
 [T("enterococo", "enterococo"), ">", T("bile esculina + NaCl 6,5%", "bilis esculina + NaCl 6,5%")]
 ],
 mapa: { c: T("Outros|estrepto", "Otros|estrepto"), r: [
 { t: T("Grupo B", "Grupo B"), f: [T("CAMP +", "CAMP +"), T("Sepse neonatal", "Sepsis neonatal")] },
 { t: T("Pneumococo", "Neumococo"), f: [T("Optoquina S", "Optoquina S"), T("Pneumonia, meningite", "Neumonía, meningitis")] },
 { t: T("Viridans", "Viridans"), f: [T("Boca", "Boca"), T("Endocardite", "Endocarditis")] },
 { t: T("Enterococo", "Enterococo"), f: [T("Sal e bile", "Sal y bilis"), T("ITU com sonda", "ITU con sonda")] }
 ] },
 guiada: {
 q: T("Como diferenciar o pneumococo do resto dos viridans?", "¿Cómo diferenciás el neumococo del resto de los viridans?"),
 dicas: [T("Os dois são alfa. Que disco se usa?", "Los dos son alfa. ¿Qué disco se usa?"), T("E o que acontece com a bile?", "¿Y qué pasa con la bilis?")],
 r: T("Optoquina sensível (halo de 14 mm ou mais) e solúvel em bile (desoxicolato): pneumococo. Viridans é optoquina resistente.", "Optoquina sensible (halo de 14 mm o más) y soluble en bilis (desoxicolato): neumococo. Viridans es optoquina resistente.")
 },
 quiz: [
 { q: T("Quais duas provas juntas separam Enterococcus de Streptococcus?", "¿Qué dos pruebas juntas separan Enterococcus de Streptococcus?"), o: [T("Bile esculina + e NaCl 6,5% +", "Bilis esculina + y NaCl 6,5% +"), T("Catalase e coagulase", "Catalasa y coagulasa"), T("Optoquina e bile", "Optoquina y bilis"), T("CAMP e hipurato", "CAMP e hipurato")], c: 0,
 e: T("A certa é a primeira. Optoquina e bile são do pneumococo; CAMP e hipurato do agalactiae.", "La correcta es la primera. Optoquina y bilis son del neumococo; CAMP e hipurato de agalactiae.") },
 { q: T("Quando se faz o hisopado para estreptococo do grupo B na grávida?", "¿Cuándo se hace el hisopado para estreptococo del grupo B en la embarazada?"), o: [T("Semana 35 a 37", "Semana 35 a 37"), T("Semana 12", "Semana 12"), T("Semana 24 a 28", "Semana 24 a 28"), T("No parto", "En el parto")], c: 0,
 e: T("A certa é a primeira (Lei 26.369 na Argentina).", "La correcta es la primera (Ley 26.369 en Argentina).") }
 ],
 termos: [["optoquina", "optoquina"], ["bile esculina", "bilis esculina"], ["viridans", "viridans"], ["agalactiae", "agalactiae"]],
 erro: T("Achar que o pneumococo dá faringite, ou que os grupos C e G dão febre reumática.", "Creer que el neumococo da faringitis, o que los grupos C y G dan fiebre reumática.")
 }
 ];

 const cartoes = [
 ["gramcocos", 0, T("Por que o Gram + fica violeta e o Gram − fica rosado?", "¿Por qué el Gram + queda violeta y el Gram − rosado?"), T("Gram + tem peptidoglicano grosso, que segura o cristal violeta. Gram − tem peptidoglicano fino e membrana externa: o álcool tira o violeta e a safranina pinta de rosado.", "Gram + tiene peptidoglicano grueso, que retiene el cristal violeta. Gram − tiene peptidoglicano fino y membrana externa: el alcohol saca el violeta y la safranina tiñe de rosado.")],
 ["gramcocos", 1, T("O que é o LPS e qual a parte tóxica?", "¿Qué es el LPS y cuál es la parte tóxica?"), T("Lipopolissacarídeo (não lipoproteína), da membrana externa dos Gram −. Parte tóxica: lipídio A (endotoxina).", "Lipopolisacárido (no lipoproteína), de la membrana externa de los Gram −. Parte tóxica: lípido A (endotoxina).")],
 ["gramcocos", 1, T("Cacho, corrente e par: quem é quem?", "Racimo, cadena y par: ¿quién es quién?"), T("Cacho = estafilococo; corrente = estreptococo; par = diplococo (não \"duas correntinhas\").", "Racimo = estafilococo; cadena = estreptococo; par = diplococo (no \"dos cadenitas\").")],
 ["gramcocos", 0, T("Catalase: + e − em quem?", "Catalasa: ¿+ y − en quién?"), T("Catalase + = estafilococo. Catalase − = estreptococo e enterococo.", "Catalasa + = estafilococo. Catalasa − = estreptococo y enterococo.")],
 ["gramcocos", 1, T("A coagulase é teste de qual gênero e o que separa?", "¿La coagulasa es prueba de qué género y qué separa?"), T("Do estafilococo (não do estreptococo). Coagulase + = S. aureus; coagulase − = SCN.", "De estafilococo (no de estreptococo). Coagulasa + = S. aureus; coagulasa − = SCN.")],
 ["gramcocos", 1, T("Nome completo do aureus?", "¿Nombre completo del aureus?"), T("Staphylococcus aureus (não \"Streptococcus aureus\").", "Staphylococcus aureus (no \"Streptococcus aureus\").")],
 ["aureus", 1, T("S. aureus em 4 palavras, com 2 exemplos de cada.", "S. aureus en 4 palabras, con 2 ejemplos de cada una."), T("Adere (ClfA, biofilm). Esconde (proteína A, coagulase). Espalha (hialuronidase, DNAse). Envenena (TSST-1, enterotoxinas, esfoliativas, PVL).", "Se pega (ClfA, biofilm). Se esconde (proteína A, coagulasa). Se esparce (hialuronidasa, DNAsa). Envenena (TSST-1, enterotoxinas, exfoliativas, PVL).")],
 ["aureus", 1, T("O que faz a proteína A?", "¿Qué hace la proteína A?"), T("Liga o Fc da IgG (ao contrário) e bloqueia a opsonização e a imunidade humoral.", "Une el Fc de IgG (al revés) y bloquea la opsonización y la inmunidad humoral.")],
 ["aureus", 0, T("TSST-1, enterotoxinas, esfoliativas, PVL: cada uma causa o quê?", "TSST-1, enterotoxinas, exfoliativas, PVL: ¿qué causa cada una?"), T("TSST-1: choque tóxico. Enterotoxinas: intoxicação alimentar. Esfoliativas A e B: pele escaldada. PVL: pneumonia necrotizante.", "TSST-1: shock tóxico. Enterotoxinas: intoxicación alimentaria. Exfoliativas A y B: piel escaldada. PVL: neumonía necrotizante.")],
 ["aureus", 0, T("Por que a intoxicação alimentar estafilocócica é rápida e sem febre?", "¿Por qué la intoxicación alimentaria estafilocócica es rápida y sin fiebre?"), T("A enterotoxina vem pronta (pré-formada) no alimento e resiste ao calor: não precisa da bactéria.", "La enterotoxina viene hecha (preformada) en el alimento y resiste el calor: no hace falta la bacteria.")],
 ["aureus", 0, T("Onde o S. aureus causa doença por invasão?", "¿Dónde causa enfermedad S. aureus por invasión?"), T("Pele (impétigo, foliculite, furúnculo, antraz, celulite), osso e articulação, pulmão, sangue, endocardite, cateter e prótese.", "Piel (impétigo, foliculitis, forúnculo, ántrax, celulitis), hueso y articulación, pulmón, sangre, endocarditis, catéter y prótesis.")],
 ["aureus", 1, T("Esfoliativa x eritrogênica?", "¿Exfoliativa x eritrogénica?"), T("Esfoliativa (S. aureus) solta a pele: pele escaldada. Eritrogênica (S. pyogenes) deixa vermelho: escarlatina.", "Exfoliativa (S. aureus) suelta la piel: piel escaldada. Eritrogénica (S. pyogenes) pone rojo: escarlatina.")],
 ["scn", 0, T("SCN no hemocultivo: o que é preciso para dizer que é infecção?", "SCN en el hemocultivo: ¿qué hace falta para decir que es infección?"), T("Clínica compatível + vários cultivos positivos + tempo de positividade. Em 1 de 2 frascos sem cateter: provável contaminante.", "Clínica compatible + varios cultivos positivos + tiempo de positividad. En 1 de 2 frascos sin catéter: probable contaminante.")],
 ["scn", 0, T("Epidermidis, saprophyticus e lugdunensis: uma marca de cada.", "Epidermidis, saprophyticus y lugdunensis: una marca de cada uno."), T("Epidermidis: cateter e prótese (biofilm). Saprophyticus: cistite em mulher jovem. Lugdunensis: trata-se como aureus.", "Epidermidis: catéter y prótesis (biofilm). Saprophyticus: cistitis en mujer joven. Lugdunensis: se trata como aureus.")],
 ["pyogenes", 1, T("Hemólise α, β e γ: como é cada halo?", "Hemólisis α, β y γ: ¿cómo es cada halo?"), T("β: halo transparente (pyogenes). α: esverdeado (pneumococo, viridans). γ: sem halo (não transparente).", "β: halo transparente (pyogenes). α: verdoso (neumococo, viridans). γ: sin halo (no transparente).")],
 ["pyogenes", 0, T("Lancefield: em que se baseia e quem são A e B?", "Lancefield: ¿en qué se basa y quiénes son A y B?"), T("No carboidrato C da parede. A = S. pyogenes; B = S. agalactiae.", "En el carbohidrato C de la pared. A = S. pyogenes; B = S. agalactiae.")],
 ["pyogenes", 0, T("Principal fator de virulência do S. pyogenes?", "¿Principal factor de virulencia de S. pyogenes?"), T("Proteína M: antifagocítica (impede o C3b). Mais de 100 sorotipos sem imunidade cruzada.", "Proteína M: antifagocítica (impide el C3b). Más de 100 serotipos sin inmunidad cruzada.")],
 ["pyogenes", 0, T("O que é o ASO?", "¿Qué es el ASO?"), T("Anticorpos contra a estreptolisina O (antigênica). A estreptolisina S dá a β-hemólise e não é antigênica.", "Anticuerpos contra la estreptolisina O (antigénica). La estreptolisina S da la β-hemólisis y no es antigénica.")],
 ["pyogenes", 1, T("Qual sequela o antibiótico previne e qual não?", "¿Qué secuela previene el antibiótico y cuál no?"), T("Previne a febre reumática (não \"reumatoide\"). Não previne a glomerulonefrite.", "Previene la fiebre reumática (no \"reumatoidea\"). No previene la glomerulonefritis.")],
 ["pyogenes", 0, T("Escarlatina: o que é e o que a causa?", "Escarlatina: ¿qué es y qué la causa?"), T("Rash vermelho difuso e língua de framboesa, pelas toxinas pirogênicas (eritrogênicas) do S. pyogenes.", "Rash rojo difuso y lengua de frambuesa, por las toxinas pirogénicas (eritrogénicas) de S. pyogenes.")],
 ["pyogenes", 0, T("Como o laboratório identifica o S. pyogenes?", "¿Cómo identifica el laboratorio a S. pyogenes?"), T("Colônia β-hemolítica, bacitracina sensível e PYR positivo.", "Colonia β-hemolítica, bacitracina sensible y PYR positivo.")],
 ["outrosstrep", 0, T("Como se diferencia o pneumococo dos viridans?", "¿Cómo se diferencia el neumococo de los viridans?"), T("Optoquina sensível (halo ≥14 mm) e solúvel em bile.", "Optoquina sensible (halo ≥14 mm) y soluble en bilis.")],
 ["outrosstrep", 0, T("Estreptococo do grupo B na gravidez: quando e como se busca?", "Estreptococo del grupo B en el embarazo: ¿cuándo y cómo se busca?"), T("Hisopado vagino-retal na semana 35 a 37 (Lei 26.369); profilaxia antibiótica intraparto nas portadoras.", "Hisopado vagino-rectal en la semana 35 a 37 (Ley 26.369); profilaxis antibiótica intraparto en las portadoras.")],
 ["outrosstrep", 0, T("Quais provas separam enterococo de estreptococo?", "¿Qué pruebas separan enterococo de estreptococo?"), T("Bile esculina + e crescimento em NaCl 6,5%.", "Bilis esculina + y crecimiento en NaCl 6,5%.")]
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "bacterias",
 nome: T("Bactérias I: classificação e cocos Gram +", "Bacterias I: clasificación y cocos Gram +"),
 curto: T("Cocos Gram +", "Cocos Gram +"),
 fonte: T("Atlas de bactérias (16/12) e sessão de voz de 16/12/2026", "Atlas de bacterias (16/12) y sesión de voz del 16/12/2026"),
 temas,
 pendentes: [
 T("Ainda falta no Atlas: bacilos Gram + em diante (clostrídios, enterobactérias, não fermentadores, micobactérias...), fungos, parasitas e antibióticos. O atlas completo da Raquel tem tudo.", "Falta en el Atlas: bacilos Gram + en adelante (clostridios, enterobacterias, no fermentadores, micobacterias...), hongos, parásitos y antibióticos. El atlas completo de Raquel tiene todo."),
 T("Conferir: hemólise do enterococo (atlas: não hemolítico ou α; voz: gama) e o prazo para prevenir a febre reumática", "Confirmar: hemólisis del enterococo (atlas: no hemolítico o α; voz: gama) y el plazo para prevenir la fiebre reumática"),
 T("Perguntar ao professor se MRSA (mecA, PBP2a) cai", "Preguntar al profesor si SAMR (mecA, PBP2a) entra")
 ],
 nota: null
 }
 };
});
