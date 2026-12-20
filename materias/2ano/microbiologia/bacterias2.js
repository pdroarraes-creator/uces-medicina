/* Microbiologia (2º ano), unidade Bactérias II: enterococo, bacilos Gram + e clostrídios. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: o "Atlas de bacterias" que a Raquel estudou com o Claude dela (versão de 16/12, entregue em 20/12 na pasta "Atlas - código / novos"),
 que por sua vez vem das aulas (Cocos Gram +, Bacilos Gram +, Clase 6 campus, ATB I e Antimicrobianos II). O que ela marcou como conhecimento geral
 continua marcado. Final: 21/12/2026 às 16:00. Cartões: só acrescentar no fim, nunca reordenar. */
window.registrarUnidade("microbiologia", "bacterias2", 5.1, (T, U, H) => {
 const { tx, g, caixa, seta, svg, tabela, v, selo, xis } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const FONTE = T("Do atlas de bactérias da Raquel (16/12), feito a partir das aulas. ", "Del atlas de bacterias de Raquel (16/12), hecho a partir de las clases. ");
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}</style>`;
 const bastao = (x, y, w, h, cor, rot) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" class="f-${cor || "vi"}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""}/>`;
 const tubo = (x, y, cor, rot1, rot2, cheio) => `<path d="M${x - 13} ${y}V${y + 62}a13 13 0 0 0 26 0V${y}" class="f-sur"/>` +
  `<path d="M${x - 11} ${y + 22}V${y + 62}a11 11 0 0 0 22 0V${y + 22}Z" class="f-${cheio || cor}" stroke-width="0"/>` +
  tx(x, y + 96, rot1, { a: "middle" }) + (rot2 ? tx(x, y + 110, rot2, { a: "middle", c: "mut" }) : "");

 const figuras = {
 /* 7.1 enterococo: sobrevive a tudo, translocação e sinergia */
 enteroProvas: () => {
  const corpo = ESTILO + `<style>.sv .tb-k{fill:#2b2622}</style>` +
   g("prov tudo", tubo(44, 8, "gr", "NaCl 6,5%", T("cresce", "crece")) + tubo(135, 8, "sur", T("bile esculina", "bilis esculina"), T("fica preto", "se ennegrece"), "sur") +
    `<path d="M124 50V70a11 11 0 0 0 22 0V50Z" class="tb-k"/>` + tubo(225, 8, "am", "10 °C / 45 °C", T("cresce", "crece")) + tubo(314, 8, "vi", "PYR +", T("vermelho", "rojo"), "rs")) +
   g("", caixa(10, 142, 164, 44, "sur", T("antibiótico", "antibiótico"), T("cefalosporina, metronidazol", "cefalosporina, metronidazol")) + seta("M176 164H184", "ink") +
    caixa(186, 142, 164, 44, "rd", T("cai a RegIIIγ", "cae RegIIIγ"), T("some a flora Gram −", "se va la flora Gram −")) + seta("M268 188V204", "ink") +
    caixa(186, 206, 164, 44, "am", T("enterococo cresce", "enterococo crece"), T("inclusive o VRE", "incluso el VRE")) + seta("M184 228H176", "ink") +
    caixa(10, 206, 164, 44, "rd", T("cruza a mucosa", "cruza la mucosa"), T("fígado → sangue", "hígado → sangre")), "trans") +
   g("", caixa(10, 142, 164, 44, "bl", T("agente de parede", "agente de pared"), T("β-lactâmico ou vanco", "β-lactámico o vanco")) +
    tx(180, 169, "+", { a: "middle" }) + caixa(186, 142, 164, 44, "vi", T("aminoglicosídeo", "aminoglucósido"), T("sozinho não entra", "solo no entra")) +
    seta("M180 190V204", "gr") + caixa(60, 206, 240, 44, "gr", T("juntos: BACTERICIDA", "juntos: BACTERICIDA"), T("sinergia (endocardite)", "sinergia (endocarditis)")), "sin");
  return U.estados(T("Enterococo: o sobrevivente do intestino", "Enterococo: el sobreviviente del intestino"), svg(258, T("Provas do enterococo, translocação e sinergia", "Pruebas del enterococo, translocación y sinergia"), corpo), [
   { id: "tudo", r: T("Provas", "Pruebas"), d: T("Coco Gram + <b>catalase −</b> que aguenta tudo: cresce em <b>NaCl 6,5%</b>, <b>bile esculina +</b> (fica preto), cresce a 10 e 45 °C e é <b>PYR +</b>. Bile esculina + NaCl 6,5% juntos o separam do estreptococo.", "Coco Gram + <b>catalasa −</b> que aguanta todo: crece en <b>NaCl 6,5%</b>, <b>bilis esculina +</b> (se ennegrece), crece a 10 y 45 °C y es <b>PYR +</b>. Bilis esculina + NaCl 6,5% juntas lo separan del estreptococo.") },
   { id: "trans", r: T("Translocação", "Translocación"), d: T("Esquema da aula: cefalosporina ou metronidazol varrem os Gram −, cai a lectina <b>RegIIIγ</b>, o enterococo (e o VRE) cresce, cruza a mucosa danificada, passa pelo fígado e chega ao sangue.", "Esquema de la clase: cefalosporina o metronidazol barren a los Gram −, cae la lectina <b>RegIIIγ</b>, el enterococo (y el VRE) sobrecrece, cruza la mucosa dañada, pasa el hígado y llega a la sangre.") },
   { id: "sin", r: T("Sinergia", "Sinergia"), d: T("Sozinho o aminoglicosídeo não entra (resistência de <b>baixo nível</b>). Um agente de parede (β-lactâmico ou glicopeptídeo) abre caminho e juntos ficam <b>bactericidas</b>: é o esquema da endocardite.", "Solo, el aminoglucósido no entra (resistencia de <b>bajo nivel</b>). Un agente de pared (β-lactámico o glucopéptido) abre camino y juntos son <b>bactericidas</b>: es el esquema de la endocarditis.") }
  ], { cap: CAPF });
 },
 /* 7.2 antraz: toxina A-B em três peças */
 antraz: () => {
  const cel = `<path d="M20 120Q180 100 340 120V200H20Z" class="f-sur"/>` + tx(330, 192, T("célula", "célula"), { a: "end", c: "mut" });
  const corpo = ESTILO +
   g("plas tudo", bastao(80, 40, 110, 30, "vi") + `<circle cx="54" cy="40" r="9" class="f-am"/>` + `<circle cx="104" cy="40" r="9" class="f-bl"/>` +
    tx(54, 44.5, "1", { a: "middle" }) + tx(104, 44.5, "2", { a: "middle" }) +
    tx(150, 30, "pXO1 → " + T("toxina (PA, EF, LF)", "toxina (PA, EF, LF)"), { c: "t-am" }) + tx(150, 50, "pXO2 → " + T("cápsula", "cápsula"), { c: "t-bl" }) +
    tx(150, 68, T("2 plasmídeos = virulento", "2 plásmidos = virulento"), { c: "mut" })) +
   g("", cel + `<rect x="150" y="96" width="60" height="22" rx="6" class="f-gr"/>` + tx(180, 111, "PA", { a: "middle" }) +
    `<circle cx="120" cy="88" r="15" class="f-am"/>` + tx(120, 92.5, "EF", { a: "middle" }) + `<circle cx="240" cy="88" r="15" class="f-rd"/>` + tx(240, 92.5, "LF", { a: "middle" }) +
    seta("M136 92L152 102", "ink") + seta("M224 92L208 102", "ink") +
    tx(180, 140, T("PA = a porta (B)", "PA = la puerta (B)"), { a: "middle" }) + tx(100, 170, T("EF → edema", "EF → edema"), { a: "middle", c: "t-am" }) +
    tx(260, 170, T("LF → morte celular", "LF → muerte celular"), { a: "middle", c: "t-rd" }), "tox") +
   g("", `<rect x="20" y="92" width="320" height="110" rx="12" class="f-sur"/>` +
    `<rect x="32" y="104" width="54" height="22" rx="11" class="f-rd"/>` + tx(59, 119.5, "95%", { a: "middle" }) + tx(96, 119.5, T("cutâneo: escara NEGRA indolor", "cutáneo: escara NEGRA indolora")) +
    `<rect x="32" y="134" width="54" height="22" rx="11" class="f-am"/>` + tx(59, 149.5, "5%", { a: "middle" }) + tx(96, 149.5, T("inalatório: mediastino largo", "inhalatorio: mediastino ancho")) +
    `<rect x="32" y="164" width="54" height="22" rx="11" class="f-vi"/>` + tx(59, 179.5, "<1%", { a: "middle" }) + tx(96, 179.5, T("digestivo; injetável (drogas)", "digestivo; inyectable (drogas)")), "tudo formas") +
   g("", `<rect x="20" y="96" width="155" height="104" rx="12" class="f-am"/>` + tx(97, 118, T("EMÉTICO", "EMÉTICO"), { a: "middle" }) +
    tx(97, 138, T("cereulida pré-formada", "cereulida preformada"), { a: "middle", c: "mut" }) + tx(97, 156, T("arroz requentado", "arroz recalentado"), { a: "middle", c: "mut" }) + tx(97, 176, T("vômito em 1–6 h [g]", "vómito en 1–6 h [g]"), { a: "middle", c: "mut" }) +
    `<rect x="185" y="96" width="155" height="104" rx="12" class="f-bl"/>` + tx(262, 118, T("DIARREICO", "DIARREICO"), { a: "middle" }) +
    tx(262, 138, T("diarreia aquosa", "diarrea acuosa"), { a: "middle", c: "mut" }) + tx(262, 156, T("dura ~24 h", "dura ~24 h"), { a: "middle", c: "mut" }) + tx(262, 176, "≥10⁵ UFC/g", { a: "middle", c: "mut" }), "cer");
  return U.estados(T("Bacillus: antraz e cereus", "Bacillus: ántrax y cereus"), svg(210, T("Plasmídeos e toxina do antraz, formas clínicas e B. cereus", "Plásmidos y toxina del ántrax, formas clínicas y B. cereus"), corpo), [
   { id: "tudo", r: T("2 mochilas", "2 mochilas"), d: T("B. anthracis carrega dois plasmídeos: <b>pXO1</b> (a toxina de três peças) e <b>pXO2</b> (a cápsula, que não é imunogênica). Sem os dois, não é virulento.", "B. anthracis lleva dos plásmidos: <b>pXO1</b> (la toxina de tres piezas) y <b>pXO2</b> (la cápsula, no inmunógena). Sin los dos, no es virulento.") },
   { id: "tox", r: T("Toxina", "Toxina"), d: T("<b>PA</b> (fator protetor) é a porta que entra na célula; leva o <b>EF</b> (fator do edema) e o <b>LF</b> (fator letal).", "<b>PA</b> (factor protector) es la puerta que entra a la célula; lleva el <b>EF</b> (factor del edema) y el <b>LF</b> (factor letal).") },
   { id: "formas", r: T("Formas", "Formas"), d: T("<b>Cutâneo 95%</b>: pápula → úlcera → escara negra <b>indolor</b> com edema. Inalatório 5%: alargamento do mediastino e choque. Digestivo <1% (carne). Injetável: partes moles sem escara.", "<b>Cutáneo 95%</b>: pápula → úlcera → escara negra <b>indolora</b> con edema. Inhalatorio 5%: ensanchamiento mediastínico y shock. Digestivo <1% (carne). Inyectable: partes blandas sin escara.") },
   { id: "cer", r: "B. cereus", d: T("<b>Emético</b>: cereulida já formada no alimento (arroz). <b>Diarreico</b>: diarreia aquosa ~24 h. O intervalo de 1 a 6 h é conhecimento geral. Também endoftalmite pós-trauma.", "<b>Emético</b>: cereulida ya formada en el alimento (arroz). <b>Diarreico</b>: diarrea acuosa ~24 h. El intervalo de 1 a 6 h es conocimiento general. También endoftalmitis postraumática.") }
  ], { cap: CAPF });
 },
 /* 7.3 listeria: ciclo intracelular */
 listeria: () => {
  const celA = `<rect x="10" y="40" width="168" height="150" rx="22" class="f-sur"/>`, celB = `<rect x="182" y="40" width="168" height="150" rx="22" class="f-sur"/>`;
  const corpo = ESTILO + celA + celB + tx(94, 32, T("célula 1", "célula 1"), { a: "middle", c: "mut" }) + tx(266, 32, T("célula vizinha", "célula vecina"), { a: "middle", c: "mut" }) +
   g("ent tudo", bastao(40, 18, 26, 11, "vi") + seta("M44 26L52 52", "ink") + tx(64, 16, "InlA / InlB", { c: "t-bl" })) +
   g("vac tudo", `<circle cx="64" cy="82" r="22" class="f-sunk"/>` + bastao(64, 82, 24, 10, "vi") + `<path d="M84 72l10-6M86 90l10 4" class="ln k-rd"/>` + tx(64, 126, "LLO", { a: "middle", c: "t-rd" }) + tx(64, 140, T("rompe a vacúolo", "rompe la vacuola"), { a: "middle", c: "mut" })) +
   g("act tudo", bastao(140, 100, 26, 11, "vi") + `<path d="M127 100h-8M125 104h-12M125 96h-10M123 108h-16M123 92h-14" class="ln k-am" stroke-width="2"/>` + tx(130, 150, "ActA", { a: "middle", c: "t-am" }) + tx(130, 164, T("cauda de actina", "cola de actina"), { a: "middle", c: "mut" })) +
   g("viz tudo", `<path d="M168 100q14-22 28 0" class="f-vi"/>` + bastao(214, 100, 26, 11, "vi") + `<path d="M201 100h-6M199 104h-9M199 96h-8" class="ln k-am" stroke-width="2"/>` +
    tx(266, 140, T("passa sem sair", "pasa sin salir"), { a: "middle" }) + tx(266, 156, T("anticorpo não alcança", "el anticuerpo no llega"), { a: "middle", c: "mut" })) +
   g("tudo", tx(180, 214, T("entra → escapa → foguete → célula vizinha", "entra → escapa → cohete → célula vecina"), { a: "middle", c: "mut" }));
  return U.estados(T("Listeria: vida dentro da célula", "Listeria: vida dentro de la célula"), svg(224, T("Ciclo intracelular de Listeria monocytogenes", "Ciclo intracelular de Listeria monocytogenes"), corpo), [
   { id: "tudo", r: T("Ciclo", "Ciclo"), d: T("Intracelular: entra, escapa da vacúolo, monta um foguete de actina e passa à célula vizinha <b>sem se expor aos anticorpos</b>.", "Intracelular: entra, escapa de la vacuola, arma un cohete de actina y pasa a la célula vecina <b>sin exponerse a los anticuerpos</b>.") },
   { id: "ent", r: T("Entra", "Entra"), d: T("As <b>internalinas InlA e InlB</b> fazem a célula engolir a bactéria.", "Las <b>internalinas InlA e InlB</b> hacen que la célula la trague.") },
   { id: "vac", r: "LLO", d: T("A <b>listeriolisina O</b> faz poros e rompe a vacúolo: é o <b>principal fator de virulência</b>.", "La <b>listeriolisina O</b> hace poros y rompe la vacuola: es el <b>principal factor de virulencia</b>.") },
   { id: "act", r: "ActA", d: T("A <b>ActA</b> polimeriza a actina da célula: a bactéria anda empurrada por uma cauda, como um foguete.", "La <b>ActA</b> polimeriza la actina de la célula: la bacteria avanza empujada por una cola, como un cohete.") },
   { id: "viz", r: T("Vizinha", "Vecina"), d: T("Empurra a membrana e entra na célula vizinha. Por isso atravessa a <b>placenta</b> e a barreira do SNC.", "Empuja la membrana y entra a la célula vecina. Por eso cruza la <b>placenta</b> y la barrera del SNC.") }
  ], { cap: CAPF });
 },
 /* 7.4 difteria: fago, toxina e diagnóstico */
 difteria: () => {
  const corpo = ESTILO +
   g("fago tudo dx", bastao(70, 50, 90, 26, "vi") + `<path d="M150 22v16M144 38h12l-6 8z" class="ln k-am"/><path d="M142 10h16v12h-16z" class="f-am"/>` + seta("M140 38L118 46", "am") +
    tx(176, 22, T("β-fago traz o gene tox", "β-fago trae el gen tox"), { c: "t-am" }) + tx(176, 40, T("sem fago = sem toxina", "sin fago = sin toxina"), { c: "mut" })) +
   g("", caixa(20, 84, 150, 40, "rd", T("toxina diftérica", "toxina diftérica"), T("viaja pelo sangue", "viaja por la sangre")) + seta("M172 104H192", "rd") +
    caixa(194, 84, 146, 40, "sur", T("EF-2 inativado", "EF-2 inactivado"), T("para a síntese proteica", "frena la síntesis proteica")) +
    tx(180, 144, T("a bactéria fica na garganta; o dano é à distância", "la bacteria queda en la garganta; el daño es a distancia"), { a: "middle", c: "mut" }) +
    tx(100, 162, T("coração (miocardite)", "corazón (miocarditis)"), { a: "middle", c: "t-rd" }) + tx(262, 162, T("nervos", "nervios"), { a: "middle", c: "t-rd" }), "tudo") +
   g("", caixa(10, 84, 104, 48, "sur", T("telurito", "telurito"), T("colônias PRETAS", "colonias NEGRAS")) + seta("M116 108H128", "ink") +
    caixa(130, 84, 100, 48, "sur", "MALDI / " + T("bioq.", "bioq."), T("só a espécie", "solo la especie")) + seta("M232 108H244", "ink") +
    caixa(246, 84, 104, 48, "gr", T("Elek ou PCR tox", "Elek o PCR tox"), T("prova a TOXINA", "prueba la TOXINA")) +
    tx(180, 158, T("melhor amostra: a pseudomembrana", "mejor muestra: la pseudomembrana"), { a: "middle", c: "mut" }), "dx");
  return U.estados(T("Difteria: o veneno vem de um fago", "Difteria: el veneno viene de un fago"), svg(172, T("Gene tox trazido por fago, ação da toxina e diagnóstico da difteria", "Gen tox traído por fago, acción de la toxina y diagnóstico de la difteria"), corpo), [
   { id: "tudo", r: T("Toxina", "Toxina"), d: T("O gene <b>tox</b> chega por um <b>β-fago</b> lisogênico. A toxina inativa o <b>EF-2</b> e para a síntese proteica. Não há bacteriemia: o dano no coração e nos nervos é pela toxina.", "El gen <b>tox</b> llega por un <b>β-fago</b> lisogénico. La toxina inactiva el <b>EF-2</b> y frena la síntesis proteica. No hay bacteriemia: el daño en corazón y nervios es por la toxina.") },
   { id: "dx", r: T("Diagnóstico", "Diagnóstico"), d: T("Pseudomembrana → <b>telurito</b> (colônias pretas) e Loeffler. MALDI e bioquímica dão a espécie, mas só a <b>prova de Elek</b> ou a <b>PCR do gen tox</b> provam a toxina.", "Pseudomembrana → <b>telurito</b> (colonias negras) y Loeffler. MALDI y bioquímica dan la especie, pero solo la <b>prueba de Elek</b> o la <b>PCR del gen tox</b> prueban la toxina.") }
  ], { cap: CAPF });
 },
 /* 7.5 outros BGP: tabela */
 outrosBgp: () => tabela(T("Outros bacilos Gram +: quem é quem", "Otros bacilos Gram +: quién es quién"), ["Nocardia", "Erysipelothrix", "Arcanobacterium", "Actinotignum"], [
  [T("Pista no laboratório", "Pista en el laboratorio"), v.tx(T("filamentos ramificados, Kinyoun +", "filamentos ramificados, Kinyoun +")), v.tx(T("α-hemólise, catalase −", "α-hemólisis, catalasa −")), v.tx(T("CAMP inversa", "CAMP inversa")), v.tx(T("não cresce em CLED; 4–7 dias", "no crece en CLED; 4–7 días"))],
  [T("Quem pega", "Quién se contagia"), v.tx(T("imunocomprometido", "inmunocomprometido")), v.tx(T("quem lida com porco ou peixe", "quien trabaja con cerdo o pescado")), v.tx(T("15 a 18 anos", "15 a 18 años")), v.tx(T("homem idoso, próstata", "hombre mayor, próstata"))],
  [T("Quadro", "Cuadro"), v.tx(T("pulmão, pele, cérebro, actinomicetoma", "pulmón, piel, cerebro, actinomicetoma")), v.tx(T("erisipeloide na mão; endocardite aórtica", "erisipeloide en la mano; endocarditis aórtica")), v.tx(T("faringite com exantema", "faringitis con exantema")), v.tx(T("ITU com urocultivo negativo", "ITU con urocultivo negativo"))],
  [T("Lembrar", "Recordar"), v.tx(T("sempre se jerarquiza", "siempre se jerarquiza")), v.tx(T("sempre se jerarquiza", "siempre se jerarquiza")), v.tx(T("diferencial de S. pyogenes", "diferencial de S. pyogenes")), v.tx(T("resiste a TMS e quinolonas", "resiste a TMS y quinolonas"))]
 ], T("Toque em Testar e diga cada casa antes de abrir.", "Toca Probar y di cada casilla antes de abrir."), null, FONTE + H.AVISO, "c5"),
 /* 7.6 C. difficile: algoritmo */
 difficileAlg: () => {
  const corpo = ESTILO +
   g("gdh tudo", caixa(110, 6, 140, 40, "bl", "GDH (EIA)", T("1º passo: sensível", "1er paso: sensible")) +
    seta("M140 48L80 70", "ink") + seta("M220 48L280 70", "ink") + tx(96, 62, "−", { a: "middle" }) + tx(264, 62, "+", { a: "middle" }) +
    caixa(10, 72, 140, 40, "sur", T("ICD improvável", "ICD poco probable"))) +
   g("tox tudo", caixa(210, 72, 140, 40, "am", T("toxinas A/B", "toxinas A/B"), T("específica", "específica")) +
    seta("M250 114L220 136", "ink") + seta("M310 114L320 136", "ink") + tx(226, 128, "+", { a: "middle" }) + tx(326, 128, "−", { a: "middle" }) +
    caixa(150, 138, 110, 40, "rd", T("ICD provável", "ICD probable"))) +
   g("naat tudo", caixa(264, 138, 90, 40, "vi", "NAAT", T("ou cultivo", "o cultivo")) +
    tx(180, 204, T("NAAT acha o GENE, não a toxina ativa:", "NAAT detecta el GEN, no la toxina activa:"), { a: "middle", c: "mut" }) + tx(180, 220, T("não separa infecção de colonização", "no separa infección de colonización"), { a: "middle", c: "mut" }));
  return U.estados(T("C. difficile: algoritmo da aula", "C. difficile: algoritmo de la clase"), svg(228, T("Algoritmo diagnóstico de C. difficile: GDH, toxinas e NAAT", "Algoritmo diagnóstico de C. difficile: GDH, toxinas y NAAT"), corpo), [
   { id: "tudo", r: T("Algoritmo", "Algoritmo"), d: T("Amostra: fezes líquidas (no íleo, swab retal). <b>GDH</b> − → improvável. GDH + → <b>toxinas A/B</b>: + = provável; − = <b>NAAT</b> ou cultivo toxigênico.", "Muestra: materia fecal líquida (en íleo, hisopado rectal). <b>GDH</b> − → poco probable. GDH + → <b>toxinas A/B</b>: + = probable; − = <b>NAAT</b> o cultivo toxigénico.") },
   { id: "gdh", r: "GDH", d: T("Muito sensível, rápida e barata, mas <b>não distingue</b> cepas toxigênicas.", "Muy sensible, rápida y barata, pero <b>no distingue</b> cepas toxigénicas.") },
   { id: "tox", r: T("Toxinas", "Toxinas"), d: T("EIA de toxinas A/B: muito <b>específica</b>, pouco sensível.", "EIA de toxinas A/B: muy <b>específica</b>, poco sensible.") },
   { id: "naat", r: "NAAT", d: T("PCR do gene tcdB: muito sensível (~2 h), mas <b>não separa infecção de colonização</b>. O cultivo toxigênico é a referência, lento.", "PCR del gen tcdB: muy sensible (~2 h), pero <b>no separa infección de colonización</b>. El cultivo toxigénico es la referencia, lento.") }
  ], { cap: CAPF });
 },
 /* 7.7 tétano x botulismo: onde a toxina age */
 tetBot: () => {
  const corpo = ESTILO +
   g("tet tudo", `<rect x="8" y="8" width="168" height="196" rx="14" class="f-sur"/>` + tx(92, 30, T("TÉTANO", "TÉTANOS"), { a: "middle" }) +
    `<circle cx="92" cy="68" r="18" class="f-bl"/>` + tx(92, 72.5, T("freio", "freno"), { a: "middle" }) + tx(92, 100, T("glicina e GABA", "glicina y GABA"), { a: "middle", c: "t-bl" }) + xis(122, 60) +
    tx(92, 122, T("bloqueados no SNC", "bloqueados en el SNC"), { a: "middle", c: "mut" }) + `<path d="M30 150q15-16 30 0t30 0t30 0t30 0" class="ln k-rd"/>` +
    tx(92, 178, T("ESPÁSTICA", "ESPÁSTICA"), { a: "middle", c: "t-rd" }) + tx(92, 194, T("trismo, riso sardônico", "trismo, risa sardónica"), { a: "middle", c: "mut" }), "tudo tet bot") +
   g("bot tudo", `<rect x="184" y="8" width="168" height="196" rx="14" class="f-sur"/>` + tx(268, 30, T("BOTULISMO", "BOTULISMO"), { a: "middle" }) +
    `<circle cx="268" cy="68" r="18" class="f-am"/>` + tx(268, 72.5, "ACh", { a: "middle" }) + tx(268, 100, T("acetilcolina", "acetilcolina"), { a: "middle", c: "t-am" }) + xis(298, 60) +
    tx(268, 122, T("não sai (SNARE)", "no sale (SNARE)"), { a: "middle", c: "mut" }) + `<path d="M206 150H330" class="ln k-mut"/>` +
    tx(268, 178, T("FLÁCIDA ↓", "FLÁCIDA ↓"), { a: "middle", c: "t-am" }) + tx(268, 194, T("desce dos pares cranianos", "baja desde pares craneales"), { a: "middle", c: "mut" }), "tudo tet bot") +
   g("", `<rect x="8" y="8" width="344" height="196" rx="14" class="f-sur"/>` + tx(180, 32, "C. perfringens", { a: "middle" }) +
    `<rect x="30" y="50" width="300" height="70" rx="12" class="f-rs"/>` + [60, 110, 170, 230, 290].map((x, i) => `<circle cx="${x}" cy="${74 + (i % 2) * 18}" r="${7 + i % 3 * 2}" class="f-sur"/>`).join("") +
    tx(180, 142, T("gás no músculo: gangrena gasosa", "gas en el músculo: gangrena gaseosa"), { a: "middle" }) + tx(180, 162, T("toxina alfa = fosfolipase C (lecitinase)", "toxina alfa = fosfolipasa C (lecitinasa)"), { a: "middle", c: "t-rd" }) +
    tx(180, 182, T("dupla zona de β-hemólise", "doble zona de β-hemólisis"), { a: "middle", c: "mut" }), "perf");
  return U.estados(T("Clostrídios das toxinas", "Clostridios de las toxinas"), svg(212, T("Tétano bloqueia o freio e dá paralisia espástica; botulismo bloqueia a acetilcolina e dá paralisia flácida; perfringens dá gangrena gasosa", "Tétanos bloquea el freno y da parálisis espástica; botulismo bloquea la acetilcolina y da parálisis flácida; perfringens da gangrena gaseosa"), corpo), [
   { id: "tudo", r: T("Lado a lado", "Lado a lado"), d: T("Os dois matam por paralisia respiratória, mas ao contrário: o tétano tira o <b>freio</b> (espástica), o botulismo tira o <b>acelerador</b> (flácida).", "Los dos matan por parálisis respiratoria, pero al revés: el tétanos saca el <b>freno</b> (espástica), el botulismo saca el <b>acelerador</b> (flácida).") },
   { id: "tet", r: T("Tétano", "Tétanos"), d: T("Tetanospasmina viaja <b>retrógrada</b> ao SNC e bloqueia <b>glicina e GABA</b>: trismo, riso sardônico, opistótono. Diagnóstico <b>clínico</b> (cultivo da ferida só 16% sensível). Esporo terminal em baqueta de tambor.", "La tetanospasmina viaja <b>retrógrada</b> al SNC y bloquea <b>glicina y GABA</b>: trismo, risa sardónica, opistótonos. Diagnóstico <b>clínico</b> (cultivo de herida solo 16% sensible). Espora terminal en palillo de tambor.") },
   { id: "bot", r: T("Botulismo", "Botulismo"), d: T("A toxina age nas <b>SNARE</b> e não deixa sair acetilcolina: paralisia flácida, simétrica, <b>descendente</b>. Alimentar (conservas), infantil (esporos no intestino; mel é conhecimento geral) e de feridas. Diagnóstico: <b>toxina</b> no alimento, fezes ou soro; bioensaio de neutralização.", "La toxina actúa en las <b>SNARE</b> y no deja salir acetilcolina: parálisis flácida, simétrica, <b>descendente</b>. Alimentario (conservas), infantil (esporas en el intestino; la miel es conocimiento general) y de heridas. Diagnóstico: <b>toxina</b> en alimento, heces o suero; bioensayo de neutralización.") },
   { id: "perf", r: "Perfringens", d: T("Principal agente da <b>gangrena gasosa</b> (mionecrose) em feridas sujas. Toxina <b>alfa</b> = fosfolipase C: hemólise, necrose e trombose. Também intoxicação alimentar (enterotoxina CPE).", "Principal agente de <b>gangrena gaseosa</b> (mionecrosis) en heridas sucias. Toxina <b>alfa</b> = fosfolipasa C: hemólisis, necrosis y trombosis. También intoxicación alimentaria (enterotoxina CPE).") }
  ], { cap: CAPF });
 }
 };

 const temas = [
 {
 id: "entero", n: "7.1", nome: "Enterococcus", curto: T("Enterococo", "Enterococo"),
 sub: T("faecalis e faecium: aguenta tudo, ITU por sonda, endocardite, VRE", "faecalis y faecium: aguanta todo, ITU por sonda, endocarditis, VRE"),
 estudado: "2026-12-16", figuras: ["enteroProvas"],
 aviso: FONTE + T("Resistência intrínseca às cefalosporinas: ela marcou como conhecimento geral.", "Resistencia intrínseca a cefalosporinas: ella la marcó como conocimiento general."),
 chave: T("Coco Gram + catalase − do intestino que sobrevive a sal, bile, frio e calor. Nenhuma cefalosporina serve; para matar, sinergia de agente de parede + aminoglicosídeo.", "Coco Gram + catalasa − del intestino que sobrevive a sal, bilis, frío y calor. Ninguna cefalosporina sirve; para matarlo, sinergia de agente de pared + aminoglucósido."),
 resumo: [
  [T("Quem é", "Quién es"), [T("Grupo D de Lancefield. Patógenos: <b>E. faecalis</b> e <b>E. faecium</b>. E. gallinarum e E. casseliflavus: vanC intrínseco, móveis (casseliflavus com pigmento amarelo).", "Grupo D de Lancefield. Patógenos: <b>E. faecalis</b> y <b>E. faecium</b>. E. gallinarum y E. casseliflavus: vanC intrínseco, móviles (casseliflavus con pigmento amarillo)."),
   T("Prova de estresse: cresce a 10 e 45 °C, sobrevive 30 min a 60 °C, pH 4,6–9,6, NaCl 6,5%, bile 40%.", "Prueba de estrés: crece a 10 y 45 °C, sobrevive 30 min a 60 °C, pH 4,6–9,6, NaCl 6,5%, bilis 40%.")]],
  [T("O que causa", "Qué causa"), [T("Comunidade: ITU (inclusive prostatite crônica em homens >60), feridas (mordida, pé diabético), peritonite com B. fragilis e E. coli.", "Comunidad: ITU (incluida prostatitis crónica en hombres >60), heridas (mordedura, pie diabético), peritonitis con B. fragilis y E. coli."),
   T("Hospital: cateter, ITU por sonda, ferida cirúrgica, queimadura, diálise, sepse neonatal. Uma das 3 grandes causas de <b>endocardite</b> (com S. aureus e viridans).", "Hospital: catéter, ITU por sonda, herida quirúrgica, quemadura, diálisis, sepsis neonatal. Una de las 3 grandes causas de <b>endocarditis</b> (con S. aureus y viridans).")]],
  [T("Laboratório", "Laboratorio"), [T("Não hemolítico ou α. Cresce em chocolate e CLDE, não em McConkey nem SS. <b>PYR +, bile esculina +, NaCl 6,5% +, LAP +, catalase −</b>. Meio cromogênico para buscar VRE retal.", "No hemolítico o α. Crece en chocolate y CLDE, no en McConkey ni SS. <b>PYR +, bilis esculina +, NaCl 6,5% +, LAP +, catalasa −</b>. Medio cromogénico para pesquisa de VRE rectal.")]],
  [T("Resistência", "Resistencia"), [T("Aminoglicosídeo de baixo nível (não entra): vence-se com <b>sinergia</b>. vanA/vanB por PCR; o vanA passou do enterococo para o S. aureus (VRSA).", "Aminoglucósido de bajo nivel (no entra): se vence por <b>sinergia</b>. vanA/vanB por PCR; el vanA pasó del enterococo a S. aureus (VRSA).")]]
 ],
 memo: [["NaCl 6,5%", "+", T("bile esculina", "bilis esculina"), ">", T("enterococo", "enterococo")], [T("agente de parede", "agente de pared"), "+", T("aminoglicosídeo", "aminoglucósido"), ">", T("bactericida", "bactericida")]],
 mapa: { c: "Enterococcus", r: [
  { t: T("Provas", "Pruebas"), f: ["PYR +", T("bile esculina +", "bilis esculina +"), "NaCl 6,5% +"] },
  { t: T("Clínica", "Clínica"), f: [T("ITU por sonda", "ITU por sonda"), T("endocardite", "endocarditis"), T("peritonite", "peritonitis")] },
  { t: T("Tratamento", "Tratamiento"), f: [T("sem cefalosporina", "sin cefalosporina"), T("sinergia", "sinergia"), "VRE"] }] },
 guiada: { q: T("Idoso com sonda vesical e ITU por coco Gram + catalase −. Qual é e por que a ceftriaxona não serve?", "Anciano con sonda vesical e ITU por coco Gram + catalasa −. ¿Cuál es y por qué la ceftriaxona no sirve?"),
  dicas: [T("Que coco Gram + vive no intestino e cresce em NaCl 6,5%?", "¿Qué coco Gram + vive en el intestino y crece en NaCl 6,5%?"), T("Que família de antibióticos ele ignora por natureza?", "¿Qué familia de antibióticos ignora por naturaleza?"), T("E se fosse endocardite, como mataria?", "¿Y si fuera endocarditis, cómo lo matarías?")],
  r: T("Enterococcus: resistência intrínseca a todas as cefalosporinas. Na endocardite: β-lactâmico ou glicopeptídeo + aminoglicosídeo (sinergia).", "Enterococcus: resistencia intrínseca a todas las cefalosporinas. En endocarditis: β-lactámico o glucopéptido + aminoglucósido (sinergia).") },
 quiz: [
  { q: T("Coco Gram + catalase − que cresce em NaCl 6,5% e é bile esculina +:", "Coco Gram + catalasa − que crece en NaCl 6,5% y es bilis esculina +:"), o: ["Enterococcus", "S. pyogenes", "S. agalactiae", "S. pneumoniae"], c: 0, e: T("As duas provas juntas separam o enterococo dos estreptococos.", "Las dos pruebas juntas separan el enterococo de los estreptococos.") },
  { q: T("Qual cefalosporina serve para o enterococo?", "¿Qué cefalosporina sirve para Enterococcus?"), o: [T("Nenhuma: resistência intrínseca", "Ninguna: resistencia intrínseca"), "Ceftriaxona", "Cefazolina", "Cefepime"], c: 0, e: T("PBP de baixa afinidade: todas falham.", "PBP de baja afinidad: todas fallan.") },
  { q: T("O efeito bactericida contra o enterococo vem de:", "El efecto bactericida contra el enterococo se logra con:"), o: [T("β-lactâmico ou glicopeptídeo + aminoglicosídeo", "β-lactámico o glucopéptido + aminoglucósido"), T("aminoglicosídeo sozinho", "aminoglucósido solo"), T("cefalosporina + macrolídeo", "cefalosporina + macrólido"), T("metronidazol", "metronidazol")], c: 0, e: T("Sinergia: o agente de parede deixa o aminoglicosídeo entrar.", "Sinergia: el agente de pared deja entrar al aminoglucósido.") },
  { q: T("De onde o S. aureus pegou o gene vanA?", "¿De dónde adquirió S. aureus el gen vanA?"), o: ["Enterococcus", "S. epidermidis", "Bacillus", "Listeria"], c: 0, e: T("Transferência do transposon Tn1546.", "Transferencia del transposón Tn1546."), d: 1 },
  { q: T("Enterococo móvel, pigmento amarelo e vanC intrínseco:", "Enterococo móvil, pigmento amarillo y vanC intrínseco:"), o: ["E. casseliflavus", "E. faecalis", "E. faecium", "E. durans"], c: 0, e: T("E. gallinarum também é vanC e móvel, mas sem pigmento.", "E. gallinarum también es vanC y móvil, pero sin pigmento."), d: 1 }
 ],
 termos: [["VRE", "EVR"], ["bile esculina", "bilis esculina"], ["sinergia", "sinergia"], ["translocação", "translocación"]],
 erro: T("Achar que cefalosporina cobre enterococo, ou confundir com estreptococo sem olhar NaCl 6,5% e bile esculina.", "Creer que una cefalosporina cubre enterococo, o confundirlo con estreptococo sin mirar NaCl 6,5% y bilis esculina.")
 },
 {
 id: "bacillus", n: "7.2", nome: T("Bacillus: antraz e B. cereus", "Bacillus: ántrax y B. cereus"), curto: "Bacillus",
 sub: T("esporulados aeróbios: escara negra indolor e arroz requentado", "esporulados aerobios: escara negra indolora y arroz recalentado"),
 estudado: "2026-12-16", figuras: ["antraz"],
 aviso: FONTE + T("O intervalo de 1 a 6 h do B. cereus emético é conhecimento geral.", "El intervalo de 1 a 6 h del B. cereus emético es conocimiento general."),
 chave: T("Bacilos Gram + aeróbios com esporo e catalase + (isso os separa do Clostridium). Antraz = escara negra indolor e toxina de três peças; cereus = toxina pré-formada no arroz.", "Bacilos Gram + aerobios con espora y catalasa + (eso los separa de Clostridium). Ántrax = escara negra indolora y toxina de tres piezas; cereus = toxina preformada en el arroz."),
 resumo: [
  [T("Como separar os bacilos Gram +", "Cómo separar los bacilos Gram +"), [T("Aeróbios esporulados (<b>Bacillus</b>), aeróbios sem esporo (Listeria, Corynebacterium, Nocardia, Erysipelothrix...), anaeróbios sem esporo (Actinomyces, Arcanobacterium) e anaeróbios esporulados (<b>Clostridium</b>). Primeira linha: Gram, lipofilia, catalase, hemólise.", "Aerobios esporulados (<b>Bacillus</b>), aerobios no esporulados (Listeria, Corynebacterium, Nocardia, Erysipelothrix...), anaerobios no esporulados (Actinomyces, Arcanobacterium) y anaerobios esporulados (<b>Clostridium</b>). Primera línea: Gram, lipofilia, catalasa, hemólisis."),
   T("Sempre se jerarquizam, mesmo isolados uma vez: <b>B. anthracis, Listeria, Erysipelothrix e Nocardia</b>.", "Siempre se jerarquizan, aunque aparezcan una sola vez: <b>B. anthracis, Listeria, Erysipelothrix y Nocardia</b>.")]],
  [T("B. anthracis", "B. anthracis"), [T("Reservatório animal e ambiental; arma biológica. Cápsula (pXO2) + toxina PA, EF, LF (pXO1).", "Reservorio animal y ambiental; arma biológica. Cápsula (pXO2) + toxina PA, EF, LF (pXO1)."),
   T("Cutâneo 95% (escara negra indolor, 1% de mortalidade sem tratamento), inalatório 5% (mediastino largo, choque), digestivo <1%, injetável (drogas).", "Cutáneo 95% (escara negra indolora, 1% de mortalidad sin tratar), inhalatorio 5% (mediastino ancho, shock), digestivo <1%, inyectable (drogas).")]],
  [T("B. cereus", "B. cereus"), [T("Esporos centrais que aguentam 100 °C por 5–10 min. Emético (cereulida pré-formada, arroz) e diarreico (aquosa, ~24 h). Toxinfecção: ≥10⁵ UFC/g; ágar MYP: colônias rosadas com lecitinase.", "Esporas centrales que resisten 100 °C 5–10 min. Emético (cereulida preformada, arroz) y diarreico (acuosa, ~24 h). Toxiinfección: ≥10⁵ UFC/g; agar MYP: colonias rosadas con lecitinasa."),
   T("Também endoftalmite pós-traumática fulminante e bacteriemia em usuários de drogas IV.", "También endoftalmitis postraumática fulminante y bacteriemia en usuarios de drogas IV.")]]
 ],
 memo: [["pXO1", ">", T("toxina PA·EF·LF", "toxina PA·EF·LF")], ["pXO2", ">", T("cápsula", "cápsula")], [T("arroz", "arroz"), ">", T("cereulida", "cereulida"), ">", T("vômito", "vómito")]],
 mapa: { c: "Bacillus", r: [
  { t: "anthracis", f: [T("escara negra", "escara negra"), "pXO1 / pXO2", T("tosquiadores", "esquiladores")] },
  { t: "cereus", f: [T("emético: arroz", "emético: arroz"), T("diarreico", "diarreico"), T("endoftalmite", "endoftalmitis")] }] },
 guiada: { q: T("Trabalhador de couros com lesão negra, indolor e com edema na mão. O que é e quais as duas peças de virulência?", "Trabajador de cueros con lesión negra, indolora y con edema en la mano. ¿Qué es y cuáles son las dos piezas de virulencia?"),
  dicas: [T("Que bacilo Gram + tem reservatório animal e vira arma biológica?", "¿Qué bacilo Gram + tiene reservorio animal y es arma biológica?"), T("Quantos plasmídeos ele precisa?", "¿Cuántos plásmidos necesita?"), T("Qual forma é a de 95%?", "¿Qué forma es la del 95%?")],
  r: T("Antraz cutâneo por B. anthracis (95% dos casos). Virulência: cápsula (pXO2) e toxina de três peças PA, EF, LF (pXO1).", "Ántrax cutáneo por B. anthracis (95% de los casos). Virulencia: cápsula (pXO2) y toxina de tres piezas PA, EF, LF (pXO1).") },
 quiz: [
  { q: T("Qual plasmídeo do B. anthracis codifica a toxina (PA, EF, LF)?", "¿Qué plásmido de B. anthracis codifica la exotoxina (PA, EF, LF)?"), o: ["pXO1", "pXO2", "pBR322", T("cromossomo", "cromosoma")], c: 0, e: T("pXO2 codifica a cápsula.", "pXO2 codifica la cápsula.") },
  { q: T("Forma mais frequente de antraz:", "Forma más frecuente de ántrax:"), o: [T("Cutânea (95%)", "Cutánea (95%)"), T("Inalatória", "Inhalatoria"), T("Digestiva", "Gastrointestinal"), T("Injetável", "Inyectable")], c: 0, e: T("Escara negra indolor com edema.", "Escara negra indolora con edema.") },
  { q: T("Vômitos poucas horas depois de comer arroz requentado:", "Vómitos pocas horas después de comer arroz recalentado:"), o: [T("B. cereus emético", "B. cereus emético"), "C. perfringens", "Listeria", "S. aureus"], c: 0, e: T("Cereulida pré-formada no alimento.", "Cereulida preformada en el alimento.") },
  { q: T("Quais bacilos Gram + se jerarquizam sempre, mesmo isolados uma vez?", "¿Qué bacilos Gram + se jerarquizan siempre aunque aparezcan una sola vez?"), o: [T("B. anthracis, Listeria, Erysipelothrix e Nocardia", "B. anthracis, Listeria, Erysipelothrix y Nocardia"), T("difteroides e Bacillus spp.", "difteroides y Bacillus spp."), T("C. jeikeium e C. striatum", "C. jeikeium y C. striatum"), T("só Listeria", "solo Listeria")], c: 0, e: T("Os outros podem ser contaminantes.", "Los otros pueden ser contaminantes."), d: 1 }
 ],
 termos: [[T("escara", "escara"), T("escara", "escara")], [T("esporo", "espora"), T("espora", "espora")], ["cereulida", "cereulida"]],
 erro: T("Esperar dor na lesão de antraz (é indolor) ou trocar pXO1 (toxina) com pXO2 (cápsula).", "Esperar dolor en la lesión de ántrax (es indolora) o cambiar pXO1 (toxina) con pXO2 (cápsula).")
 },
 {
 id: "listeria", n: "7.3", nome: "Listeria monocytogenes", curto: "Listeria",
 sub: T("geladeira, queijo e frios; grávidas, bebês e idosos", "heladera, queso y fiambre; embarazadas, bebés y ancianos"),
 estudado: "2026-12-16", figuras: ["listeria"],
 aviso: FONTE,
 chave: T("Bacilo Gram + intracelular que cresce a 4 °C. Atravessa a placenta: grávida com quadro gripal pode perder o bebê. Um dos 3 grandes da meningite neonatal.", "Bacilo Gram + intracelular que crece a 4 °C. Cruza la placenta: embarazada con cuadro gripal puede perder el bebé. Uno de los 3 grandes de la meningitis neonatal."),
 resumo: [
  [T("Virulência", "Virulencia"), [T("InlA e InlB (entrada), <b>listeriolisina O</b> (principal: rompe a vacúolo), ActA (foguete de actina), biofilm. 13 sorovares.", "InlA e InlB (entrada), <b>listeriolisina O</b> (principal: rompe la vacuola), ActA (cohete de actina), biofilm. 13 serovares.")]],
  [T("Quem e como", "Quién y cómo"), [T("Cresce na <b>geladeira</b>: queijos moles, frios, verdura crua, leite não pasteurizado.", "Crece en la <b>heladera</b>: quesos blandos, fiambres, verdura cruda, leche no pasteurizada."),
   T("Grávida do 3º trimestre com quadro gripal → aborto, morte fetal, parto prematuro. Neonato: precoce = <b>granulomatose infantisséptica</b>; tardia = meningite. Também imunocomprometidos e >50–60 anos. Letalidade 15–29%.", "Embarazada del 3er trimestre con cuadro gripal → aborto, muerte fetal, parto prematuro. Neonato: temprana = <b>granulomatosis infantiséptica</b>; tardía = meningitis. También inmunocomprometidos y >50–60 años. Letalidad 15–29%.")]],
  [T("Diagnóstico", "Diagnóstico"), [T("Cresce em 48 h com β-hemólise muito tênue; enriquecimento a frio (placenta). Mobilidade <b>aos tombos</b> (gota fresca) e <b>em guarda-chuva</b> (semissólido). PCR múltipla no LCR em 1–2 h. Sorologia não serve no agudo.", "Crece a las 48 h con β-hemólisis muy tenue; enriquecimiento en frío (placenta). Movilidad <b>a los tumbos</b> (gota fresca) y <b>en paraguas</b> (semisólido). PCR múltiple en LCR en 1–2 h. La serología no sirve en el agudo.")]]
 ],
 memo: [[T("geladeira", "heladera"), ">", T("queijo mole", "queso blando"), ">", T("grávida", "embarazada"), ">", T("placenta", "placenta")], ["InlA/B", ">", "LLO", ">", "ActA", ">", T("vizinha", "vecina")]],
 mapa: { c: "Listeria", r: [
  { t: T("Alimento", "Alimento"), f: [T("cresce a 4 °C", "crece a 4 °C"), T("queijo, frios", "queso, fiambre")] },
  { t: T("Quem sofre", "Quién sufre"), f: [T("grávida", "embarazada"), T("neonato", "neonato"), T("idoso, imunossupr.", "anciano, inmunosupr.")] },
  { t: T("Laboratório", "Laboratorio"), f: [T("aos tombos", "a los tumbos"), T("guarda-chuva", "paraguas"), T("β-hemólise tênue", "β-hemólisis tenue")] }] },
 guiada: { q: T("Grávida de 32 semanas com febre e mialgia depois de comer queijo fresco. Qual germe e qual risco?", "Embarazada de 32 semanas con fiebre y mialgias después de comer queso fresco. ¿Qué germen y qué riesgo?"),
  dicas: [T("Que bacilo Gram + cresce na geladeira?", "¿Qué bacilo Gram + crece en la heladera?"), T("Por que ele chega ao feto?", "¿Por qué llega al feto?"), T("Como se chama a forma neonatal precoce?", "¿Cómo se llama la forma neonatal temprana?")],
  r: T("Listeria monocytogenes. Passa de célula a célula e atravessa a placenta: aborto, morte fetal, parto prematuro ou granulomatose infantisséptica.", "Listeria monocytogenes. Pasa de célula a célula y cruza la placenta: aborto, muerte fetal, parto prematuro o granulomatosis infantiséptica.") },
 quiz: [
  { q: T("Principal fator de virulência da Listeria:", "Principal factor de virulencia de Listeria:"), o: [T("Listeriolisina O", "Listeriolisina O"), "ActA", "InlA", T("Cápsula", "Cápsula")], c: 0, e: T("Faz poros e permite escapar da vacúolo.", "Forma poros y permite escapar de la vacuola.") },
  { q: T("Mobilidade \"aos tombos\" na gota fresca e \"em guarda-chuva\" no semissólido:", "Movilidad \"a los tumbos\" en gota fresca y \"en paraguas\" en semisólido:"), o: ["Listeria", "Bacillus", "Corynebacterium", "Nocardia"], c: 0, e: T("Duas pistas clássicas da Listeria.", "Dos pistas clásicas de Listeria.") },
  { q: T("Forma neonatal precoce da listeriose:", "Forma neonatal temprana de la listeriosis:"), o: [T("Granulomatose infantisséptica", "Granulomatosis infantiséptica"), T("Meningite tardia", "Meningitis tardía"), T("Onfalite", "Onfalitis"), T("Pneumonia afebril", "Neumonía afebril")], c: 0, e: T("A tardia é a meningite.", "La tardía es la meningitis."), d: 1 }
 ],
 termos: [["listeriolisina O", "listeriolisina O"], [T("granulomatose infantisséptica", "granulomatosis infantiséptica"), T("granulomatosis infantiséptica", "granulomatosis infantiséptica")]],
 erro: T("Achar que a geladeira protege (a Listeria cresce a 4 °C) ou pedir sorologia no quadro agudo.", "Creer que la heladera protege (Listeria crece a 4 °C) o pedir serología en el cuadro agudo.")
 },
 {
 id: "difteria", n: "7.4", nome: T("Corynebacterium e difteria", "Corynebacterium y difteria"), curto: T("Difteria", "Difteria"),
 sub: T("pseudomembrana cinza, toxina de fago, antitoxina", "pseudomembrana grisácea, toxina de fago, antitoxina"),
 estudado: "2026-12-16", figuras: ["difteria"],
 aviso: FONTE,
 chave: T("O dano é da toxina, não da bactéria: um fago traz o gene tox, a toxina para o EF-2. O pilar do tratamento é a antitoxina; o antibiótico é complemento.", "El daño es de la toxina, no de la bacteria: un fago trae el gen tox, la toxina frena el EF-2. El pilar del tratamiento es la antitoxina; el antibiótico es complemento."),
 resumo: [
  [T("A bactéria", "La bacteria"), [T("Só o ser humano é reservatório. Biotipos gravis, mitis, intermedius e belfanti. Sem bacteriemia: coração e nervos sofrem pela toxina.", "Solo el ser humano es reservorio. Biotipos gravis, mitis, intermedius y belfanti. Sin bacteriemia: corazón y nervios sufren por la toxina.")]],
  [T("Clínica", "Clínica"), [T("Incubação 2–4 dias. <b>Pseudomembrana cinza aderente</b> em amígdalas, úvula e palato, adenopatias, risco de obstrução laríngea. Cutânea: úlceras crônicas. Outono e inverno.", "Incubación 2–4 días. <b>Pseudomembrana grisácea adherente</b> en amígdalas, úvula y paladar, adenopatías, riesgo de obstrucción laríngea. Cutánea: úlceras crónicas. Otoño e invierno.")]],
  [T("Diagnóstico e tratamento", "Diagnóstico y tratamiento"), [T("Amostra: pseudomembrana. Telurito 0,04% (colônias pretas) e Loeffler. Toxina: <b>Elek</b> (48 h) ou <b>PCR tox</b> (6 h).", "Muestra: pseudomembrana. Telurito 0,04% (colonias negras) y Loeffler. Toxina: <b>Elek</b> (48 h) o <b>PCR tox</b> (6 h)."),
   T("Suspeita = <b>antitoxina</b> imediata + antibiótico. Vacina DPT: 2, 4 e 6 meses; reforços 15–18 meses e 5 anos. Último caso na Argentina: 2006.", "Sospecha = <b>antitoxina</b> inmediata + antibiótico. Vacuna DPT: 2, 4 y 6 meses; refuerzos 15–18 meses y 5 años. Último caso en Argentina: 2006.")]],
  [T("Outras corinebactérias", "Otras corinebacterias"), [T("C. jeikeium (multirresistente → vancomicina), C. urealyticum (urease +, ITU por instrumentação), C. ulcerans (pode ter toxina diftérica), C. striatum (dispositivos).", "C. jeikeium (multirresistente → vancomicina), C. urealyticum (ureasa +, ITU por instrumentación), C. ulcerans (puede dar toxina diftérica), C. striatum (dispositivos).")]]
 ],
 memo: [[T("β-fago", "β-fago"), ">", "tox", ">", "EF-2", ">", T("sem proteína", "sin proteína")], [T("suspeita", "sospecha"), ">", T("ANTITOXINA já", "ANTITOXINA ya")]],
 mapa: { c: "C. diphtheriae", r: [
  { t: T("Toxina", "Toxina"), f: [T("gene do fago", "gen del fago"), "EF-2"] },
  { t: T("Lab", "Lab"), f: [T("telurito: pretas", "telurito: negras"), T("Elek / PCR tox", "Elek / PCR tox")] },
  { t: T("Conduta", "Conducta"), f: [T("antitoxina", "antitoxina"), "DPT"] }] },
 guiada: { q: T("O MALDI identificou C. diphtheriae. Isso basta para dizer que é toxigênico?", "El MALDI identificó C. diphtheriae. ¿Alcanza para decir que es toxigénico?"),
  dicas: [T("De onde vem o gene da toxina?", "¿De dónde viene el gen de la toxina?"), T("Uma cepa sem fago produz toxina?", "¿Una cepa sin fago produce toxina?")],
  r: T("Não. O gene tox vem de um fago; MALDI e bioquímica só dão a espécie. A toxina se prova com Elek ou PCR do gen tox.", "No. El gen tox viene de un fago; MALDI y bioquímica solo dan la especie. La toxina se prueba con Elek o PCR del gen tox.") },
 quiz: [
  { q: T("Colônias pretas em ágar com telurito de potássio:", "Colonias negras en agar con telurito de potasio:"), o: ["C. diphtheriae", "Listeria", "Nocardia", "B. cereus"], c: 0, e: T("Telurito 0,04%, 18–48 h.", "Telurito 0,04%, 18–48 h.") },
  { q: T("Mecanismo da toxina diftérica:", "Mecanismo de la toxina diftérica:"), o: [T("Inativa o EF-2 e para a síntese proteica", "Inactiva el EF-2 y frena la síntesis proteica"), T("Bloqueia a acetilcolina", "Bloquea la acetilcolina"), T("Sobe o AMPc", "Sube el AMPc"), T("Faz poros na membrana", "Forma poros en la membrana")], c: 0, e: T("Por isso o dano é à distância.", "Por eso el daño es a distancia.") },
  { q: T("Pilar do tratamento da difteria:", "Pilar del tratamiento de la difteria:"), o: [T("Antitoxina diftérica", "Antitoxina diftérica"), T("Penicilina sozinha", "Penicilina sola"), T("Vacina DPT", "Vacuna DPT"), T("Corticoide", "Corticoide")], c: 0, e: T("O antibiótico é complementar.", "El antibiótico es complementario.") },
  { q: T("Esquema de DPT no calendário argentino:", "Esquema de DPT en el calendario argentino:"), o: [T("2, 4 e 6 meses; reforços 15–18 meses e 5 anos", "2, 4 y 6 meses; refuerzos 15–18 meses y 5 años"), T("só aos 12 meses", "solo a los 12 meses"), T("ao nascer e aos 6 meses", "al nacer y a los 6 meses"), T("aos 11 anos", "a los 11 años")], c: 0, e: T("Do atlas dela (Bacilos Gram +).", "De su atlas (Bacilos Gram +)."), d: 1 }
 ],
 termos: [[T("pseudomembrana", "pseudomembrana"), "pseudomembrana"], [T("prova de Elek", "prueba de Elek"), T("prueba de Elek", "prueba de Elek")], ["EF-2", "EF-2"]],
 erro: T("Confiar no MALDI para dizer que a cepa é toxigênica, ou esperar o resultado para dar a antitoxina.", "Confiar en el MALDI para decir que la cepa es toxigénica, o esperar el resultado para dar la antitoxina.")
 },
 {
 id: "bgpoutros", n: "7.5", nome: T("Outros bacilos Gram +: Nocardia, Erysipelothrix, Arcanobacterium, Actinotignum", "Otros bacilos Gram +: Nocardia, Erysipelothrix, Arcanobacterium, Actinotignum"), curto: T("Outros BGP", "Otros BGP"),
 sub: T("uma pista de laboratório e um paciente típico para cada um", "una pista de laboratorio y un paciente típico para cada uno"),
 estudado: "2026-12-16", figuras: ["outrosBgp"],
 aviso: FONTE,
 chave: T("Quatro bacilos para reconhecer pelo paciente: imunocomprometido com filamentos ramificados (Nocardia), mão de quem lida com porco (Erysipelothrix), adolescente com faringite e exantema (Arcanobacterium), idoso com ITU e urocultivo negativo (Actinotignum).", "Cuatro bacilos para reconocer por el paciente: inmunocomprometido con filamentos ramificados (Nocardia), mano de quien trabaja con cerdo (Erysipelothrix), adolescente con faringitis y exantema (Arcanobacterium), anciano con ITU y urocultivo negativo (Actinotignum)."),
 resumo: [
  ["Nocardia", [T("Filamentos ramificados, aeróbia estrita, catalase e urease +, <b>Kinyoun modificado</b> (ácido-resistente). Oportunista: pulmão, pele, cérebro, actinomicetoma. Sempre se jerarquiza.", "Filamentos ramificados, aerobia estricta, catalasa y ureasa +, <b>Kinyoun modificado</b> (ácido resistente). Oportunista: pulmón, piel, cerebro, actinomicetoma. Siempre se jerarquiza.")]],
  ["Erysipelothrix rhusiopathiae", [T("Porco é o reservatório (30–50% portadores). Ocupacional: pecuaristas, veterinários, pescadores. <b>Erisipeloide</b> nos membros superiores, vermelho-violáceo de bordas nítidas (não é a erisipela estreptocócica). Endocardite aórtica. α-hemólise.", "El cerdo es reservorio (30–50% portadores). Ocupacional: ganaderos, veterinarios, pescadores. <b>Erisipeloide</b> en miembros superiores, rojo violáceo de bordes netos (no es la erisipela estreptocócica). Endocarditis aórtica. α-hemólisis.")]],
  ["Arcanobacterium haemolyticum", [T("Faringite com exantema escarlatiniforme em 15–18 anos: diferencial com S. pyogenes. <b>CAMP inversa</b>, DNase +. Sensível a eritromicina e clindamicina.", "Faringitis con exantema escarlatiniforme en 15–18 años: diferencial con S. pyogenes. <b>CAMP inversa</b>, ADNasa +. Sensible a eritromicina y clindamicina.")]],
  ["Actinotignum schaalii", [T("Homem idoso com doença prostática, sedimento patológico e <b>urocultivo de rotina negativo</b>: não cresce em CLED, incubar 4–7 dias em anaerobiose. Resiste a metronidazol, TMS, fosfomicina e quinolonas; sensível a penicilina.", "Hombre mayor con patología prostática, sedimento patológico y <b>urocultivo de rutina negativo</b>: no crece en CLED, incubar 4–7 días en anaerobiosis. Resiste a metronidazol, TMS, fosfomicina y quinolonas; sensible a penicilina.")]]
 ],
 memo: [["Nocardia", ">", T("filamentos + Kinyoun", "filamentos + Kinyoun")], ["Erysipelothrix", ">", T("porco, mão violácea", "cerdo, mano violácea")], ["Arcanobacterium", ">", T("CAMP inversa", "CAMP inversa")]],
 mapa: { c: T("Outros BGP", "Otros BGP"), r: [
  { t: "Nocardia", f: [T("imunocomprometido", "inmunocomprometido"), "Kinyoun"] },
  { t: "Erysipelothrix", f: [T("porco, peixe", "cerdo, pescado"), T("erisipeloide", "erisipeloide")] },
  { t: "Arcanobacterium", f: [T("faringite + exantema", "faringitis + exantema")] },
  { t: "Actinotignum", f: [T("urocultivo negativo", "urocultivo negativo")] }] },
 guiada: { q: T("Açougueiro de porcos com lesão vermelho-violácea de bordas nítidas na mão. O que é e com que não confundir?", "Carnicero de cerdos con lesión rojo violácea de bordes netos en la mano. ¿Qué es y con qué no confundir?"),
  dicas: [T("Que bacilo Gram + tem o porco como reservatório?", "¿Qué bacilo Gram + tiene al cerdo como reservorio?"), T("Qual infecção de pele estreptocócica tem nome parecido?", "¿Qué infección de piel estreptocócica tiene nombre parecido?")],
  r: T("Erisipeloide por Erysipelothrix rhusiopathiae. Não confundir com a erisipela por S. pyogenes.", "Erisipeloide por Erysipelothrix rhusiopathiae. No confundir con la erisipela por S. pyogenes.") },
 quiz: [
  { q: T("Filamentos ramificados, aeróbios estritos e ácido-resistentes com Kinyoun modificado:", "Filamentos ramificados, aerobios estrictos, ácido resistentes con Kinyoun modificado:"), o: ["Nocardia", "Actinomyces", "Listeria", "Erysipelothrix"], c: 0, e: T("Actinomyces é anaeróbio e não é ácido-resistente (conhecimento geral).", "Actinomyces es anaerobio y no es ácido resistente (conocimiento general).") },
  { q: T("Adolescente com faringite, exantema escarlatiniforme e CAMP inversa:", "Adolescente con faringitis, exantema escarlatiniforme y CAMP inversa:"), o: ["Arcanobacterium haemolyticum", "S. pyogenes", "C. diphtheriae", "S. agalactiae"], c: 0, e: T("Diferencial da faringite estreptocócica.", "Diferencial de la faringitis estreptocócica.") },
  { q: T("Homem idoso com prostatite, sedimento patológico e urocultivo de rotina negativo:", "Hombre mayor con prostatitis, sedimento patológico y urocultivo de rutina negativo:"), o: ["Actinotignum schaalii", "E. coli", "Enterococcus", "C. urealyticum"], c: 0, e: T("Não cresce em CLED; incubar 4–7 dias.", "No crece en CLED; incubar 4–7 días.") }
 ],
 termos: [[T("erisipeloide", "erisipeloide"), "erisipeloide"], ["CAMP inversa", "CAMP inversa"], ["Kinyoun", "Kinyoun"]],
 erro: T("Chamar o erisipeloide de erisipela, ou dar o urocultivo negativo como \"sem infecção\" num idoso com sedimento alterado.", "Llamar erisipela al erisipeloide, o tomar el urocultivo negativo como \"sin infección\" en un anciano con sedimento alterado.")
 },
 {
 id: "difficile", n: "7.6", nome: "Clostridioides difficile", curto: "C. difficile",
 sub: T("diarreia depois de antibiótico: colite pseudomembranosa", "diarrea después de antibióticos: colitis pseudomembranosa"),
 estudado: "2026-12-16", figuras: ["difficileAlg"],
 aviso: FONTE + T("Algoritmo e tratamento da Clase 6 do campus.", "Algoritmo y tratamiento de la Clase 6 del campus."),
 chave: T("Principal causa de diarreia associada aos cuidados de saúde. O fator mais conhecido é o antibiótico (de 1 dia a 10 semanas antes). Diagnóstico: GDH → toxinas → NAAT. Recorrente: fidaxomicina.", "Principal causa de diarrea asociada a cuidados de la salud. El factor más conocido es el antibiótico (de 1 día a 10 semanas antes). Diagnóstico: GDH → toxinas → NAAT. Recurrente: fidaxomicina."),
 resumo: [
  [T("Clostrídios em geral", "Clostridios en general"), [T("Bacilos Gram + <b>anaeróbios esporulados, catalase −</b> (separa do Bacillus). Esporos resistem a calor, UV, antissépticos e até ao <b>álcool</b>.", "Bacilos Gram + <b>anaerobios esporulados, catalasa −</b> (los separa de Bacillus). Las esporas resisten calor, UV, antisépticos y hasta el <b>alcohol</b>.")]],
  [T("Fatores de risco", "Factores de riesgo"), [T("Antibióticos, internação, idade avançada, imunossupressão, DII, <b>IBP</b> ou anti-H2, sonda nasogástrica, cirurgia digestiva. Recorrência 20–30%; mortalidade 9–38%.", "Antibióticos, internación, edad avanzada, inmunosupresión, EII, <b>IBP</b> o anti-H2, SNG, cirugía GI. Recurrencia 20–30%; mortalidad 9–38%.")]],
  [T("Patogenia", "Patogenia"), [T("<b>TcdA</b> (enterotoxina) e <b>TcdB</b> (citotoxina, 100–1000× mais potente) inativam Rho, Rac e Cdc42: cai o citoesqueleto, sobe a permeabilidade, vem a diarreia; neutrófilos → <b>pseudomembranas</b>.", "<b>TcdA</b> (enterotoxina) y <b>TcdB</b> (citotoxina, 100–1000× más potente) inactivan Rho, Rac y Cdc42: cae el citoesqueleto, sube la permeabilidad, diarrea; neutrófilos → <b>pseudomembranas</b>."),
   T("Grave: leucócitos ≥15.000 ou creatinina >1,5. Fulminante: hipotensão, choque, íleo, <b>megacólon</b>.", "Severa: GB ≥15.000 o creatinina >1,5. Fulminante: hipotensión, shock, íleo, <b>megacolon</b>.")]],
  [T("Tratamento", "Tratamiento"), [T("Suspender o antibiótico, evitar antiperistálticos, rever IBP. Não grave: metronidazol ou vancomicina VO. Grave/fulminante: vanco + metronidazol. <b>Recorrente: fidaxomicina VO</b>.", "Suspender el antibiótico, evitar antiperistálticos, revisar IBP. No severa: metronidazol o vancomicina VO. Severa/fulminante: vanco + metronidazol. <b>Recurrente: fidaxomicina VO</b>.")]]
 ],
 memo: [[T("antibiótico", "antibiótico"), ">", T("some a flora", "se va la flora"), ">", "TcdA + TcdB", ">", T("pseudomembrana", "pseudomembrana")], ["GDH", ">", T("toxinas", "toxinas"), ">", "NAAT"]],
 mapa: { c: "C. difficile", r: [
  { t: T("Risco", "Riesgo"), f: [T("antibiótico", "antibiótico"), "IBP", T("idade", "edad")] },
  { t: T("Diagnóstico", "Diagnóstico"), f: ["GDH", T("toxinas A/B", "toxinas A/B"), "NAAT"] },
  { t: T("Tratamento", "Tratamiento"), f: [T("vanco ou metro VO", "vanco o metro VO"), T("fidaxomicina", "fidaxomicina")] }] },
 guiada: { q: T("Paciente internado, com ceftriaxona há 5 dias, faz diarreia. GDH +, toxinas −. E agora?", "Paciente internado, con ceftriaxona hace 5 días, hace diarrea. GDH +, toxinas −. ¿Y ahora?"),
  dicas: [T("O que a GDH positiva significa e o que não significa?", "¿Qué significa la GDH positiva y qué no?"), T("Qual é o próximo passo do algoritmo?", "¿Cuál es el paso siguiente del algoritmo?"), T("A NAAT positiva confirma infecção?", "¿La NAAT positiva confirma infección?")],
  r: T("Seguir para NAAT (gene tcdB) ou cultivo toxigênico. Lembrar que NAAT + mostra o gene, não a toxina ativa: interpretar com a clínica.", "Pasar a NAAT (gen tcdB) o cultivo toxigénico. Recordar que NAAT + muestra el gen, no la toxina activa: interpretar con la clínica.") },
 quiz: [
  { q: T("Toxina do C. difficile 100 a 1000 vezes mais potente:", "Toxina de C. difficile 100 a 1000 veces más potente:"), o: [T("TcdB (citotoxina)", "TcdB (citotoxina)"), T("TcdA (enterotoxina)", "TcdA (enterotoxina)"), T("Toxina binária", "Toxina binaria"), "CPE"], c: 0, e: T("TcdA é a enterotoxina.", "TcdA es la enterotoxina.") },
  { q: T("Primeiro passo do algoritmo diagnóstico:", "Primer paso del algoritmo diagnóstico:"), o: [T("GDH por EIA", "GDH por EIA"), "NAAT", T("Cultivo toxigênico", "Cultivo toxigénico"), T("Colonoscopia", "Colonoscopia")], c: 0, e: T("Sensível e barata; se der −, ICD improvável.", "Sensible y barata; si da −, ICD poco probable.") },
  { q: T("Tratamento de escolha na recorrência, segundo a aula:", "Tratamiento de elección en la recurrencia según la clase:"), o: [T("Fidaxomicina VO", "Fidaxomicina VO"), T("Metronidazol EV sozinho", "Metronidazol EV solo"), T("Ciprofloxacina", "Ciprofloxacina"), T("Loperamida", "Loperamida")], c: 0, e: T("E suspender o antibiótico que causou, se der.", "Y suspender el antibiótico que la causó, si se puede.") },
  { q: T("Que prova separa Clostridium de Bacillus?", "¿Qué prueba distingue Clostridium de Bacillus?"), o: [T("Catalase negativa no Clostridium", "Catalasa negativa en Clostridium"), T("Gram", "Gram"), T("Esporo", "Espora"), T("Hemólise", "Hemólisis")], c: 0, e: T("Os dois são Gram + com esporo.", "Los dos son Gram + con espora."), d: 1 }
 ],
 termos: [["GDH", "GDH"], ["NAAT", "NAAT"], [T("colite pseudomembranosa", "colitis pseudomembranosa"), T("colitis pseudomembranosa", "colitis pseudomembranosa")], [T("megacólon tóxico", "megacolon tóxico"), T("megacolon tóxico", "megacolon tóxico")]],
 erro: T("Tratar NAAT positiva como infecção certa (pode ser colonização) ou limpar as mãos só com álcool (o esporo resiste).", "Tomar NAAT positiva como infección segura (puede ser colonización) o higienizar manos solo con alcohol (la espora resiste).")
 },
 {
 id: "clostox", n: "7.7", nome: T("Tétano, botulismo e C. perfringens", "Tétanos, botulismo y C. perfringens"), curto: T("Tétano e botulismo", "Tétanos y botulismo"),
 sub: T("espástica x flácida; gangrena gasosa", "espástica x flácida; gangrena gaseosa"),
 estudado: "2026-12-16", figuras: ["tetBot"],
 aviso: FONTE + T("Tabela tétano x botulismo da aula. Mel no botulismo infantil: conhecimento geral.", "Tabla tétanos x botulismo de la clase. Miel en el botulismo infantil: conocimiento general."),
 chave: T("Tétano tira o freio (glicina e GABA): paralisia espástica, diagnóstico clínico. Botulismo tira a acetilcolina: paralisia flácida descendente, diagnóstico pela toxina. Perfringens: gás no músculo.", "Tétanos saca el freno (glicina y GABA): parálisis espástica, diagnóstico clínico. Botulismo saca la acetilcolina: parálisis flácida descendente, diagnóstico por la toxina. Perfringens: gas en el músculo."),
 resumo: [
  ["C. tetani", [T("Entra por ferida, mordida, fratura exposta, queimadura. Tetanospasmina (sai só por lise) viaja <b>retrógrada</b> ao SNC e bloqueia <b>glicina e GABA</b>: trismo, riso sardônico, opistótono. Diagnóstico clínico; cultivo 16% sensível. Esporo terminal em baqueta de tambor; swarming.", "Entra por herida, mordedura, fractura expuesta, quemadura. La tetanospasmina (sale solo por lisis) viaja <b>retrógrada</b> al SNC y bloquea <b>glicina y GABA</b>: trismo, risa sardónica, opistótonos. Diagnóstico clínico; cultivo 16% sensible. Espora terminal en palillo de tambor; swarming.")]],
  ["C. botulinum", [T("Toxina extrema (0,1–1 µg letal), resiste ao ácido gástrico, age nas <b>SNARE</b>: sem acetilcolina → paralisia flácida, simétrica, <b>descendente</b> desde os pares cranianos, com náusea e vômito.", "Toxina extrema (0,1–1 µg letal), resiste al ácido gástrico, actúa en las <b>SNARE</b>: sin acetilcolina → parálisis flácida, simétrica, <b>descendente</b> desde pares craneales, con náuseas y vómitos."),
   T("Formas: alimentar (toxina pré-formada, conservas), infantil (esporos germinam no intestino) e de feridas. Diagnóstico: toxina no alimento, fezes ou soro; <b>bioensaio de neutralização</b>.", "Formas: alimentaria (toxina preformada, conservas), infantil (esporas que germinan en el intestino) y de heridas. Diagnóstico: toxina en alimento, heces o suero; <b>bioensayo de neutralización</b>.")]],
  ["C. perfringens " + T("e outros", "y otros"), [T("O mais isolado do gênero, inclusive em hemocultivos. <b>Gangrena gasosa</b> em ferida suja; intoxicação alimentar (tipo A, enterotoxina CPE). Toxina alfa = fosfolipase C. <b>Dupla zona de β-hemólise</b>.", "El más aislado del género, también en hemocultivos. <b>Gangrena gaseosa</b> en herida sucia; intoxicación alimentaria (tipo A, enterotoxina CPE). Toxina alfa = fosfolipasa C. <b>Doble zona de β-hemólisis</b>."),
   T("C. sordellii: infecção ginecológica grave com edema maciço <b>sem gás</b> e choque rápido.", "C. sordellii: infección ginecológica grave con edema masivo <b>sin gas</b> y shock rápido.")]]
 ],
 memo: [[T("tétano", "tétanos"), ">", T("sem freio", "sin freno"), ">", T("espástica", "espástica")], [T("botulismo", "botulismo"), ">", T("sem ACh", "sin ACh"), ">", T("flácida ↓", "flácida ↓")]],
 mapa: { c: T("Clostrídios das toxinas", "Clostridios de las toxinas"), r: [
  { t: "tetani", f: [T("glicina/GABA", "glicina/GABA"), T("espástica", "espástica"), T("clínico", "clínico")] },
  { t: "botulinum", f: ["SNARE / ACh", T("flácida descendente", "flácida descendente"), T("toxina", "toxina")] },
  { t: "perfringens", f: [T("gangrena gasosa", "gangrena gaseosa"), T("toxina alfa", "toxina alfa")] }] },
 guiada: { q: T("Paciente com visão dupla, pálpebras caídas e depois fraqueza nos braços, dias após comer conserva caseira. O que é e como confirmar?", "Paciente con visión doble, párpados caídos y luego debilidad en brazos, días después de comer una conserva casera. ¿Qué es y cómo se confirma?"),
  dicas: [T("A paralisia é espástica ou flácida? Sobe ou desce?", "¿La parálisis es espástica o flácida? ¿Sube o baja?"), T("O que a toxina bloqueia?", "¿Qué bloquea la toxina?"), T("O que se busca no laboratório: a bactéria ou a toxina?", "¿Qué se busca en el laboratorio: la bacteria o la toxina?")],
  r: T("Botulismo alimentar: paralisia flácida descendente desde os pares cranianos (sem acetilcolina). Confirma-se demonstrando a toxina no alimento, fezes ou soro (bioensaio de neutralização).", "Botulismo alimentario: parálisis flácida descendente desde pares craneales (sin acetilcolina). Se confirma demostrando la toxina en alimento, heces o suero (bioensayo de neutralización).") },
 quiz: [
  { q: T("Paralisia flácida descendente que começa nos pares cranianos:", "Parálisis flácida descendente que comienza en pares craneales:"), o: [T("Botulismo", "Botulismo"), T("Tétano", "Tétanos"), T("Gangrena gasosa", "Gangrena gaseosa"), "Guillain-Barré"], c: 0, e: T("A toxina bloqueia a liberação de acetilcolina.", "La toxina bloquea la liberación de acetilcolina.") },
  { q: T("Mecanismo da tetanospasmina:", "Mecanismo de la tetanospasmina:"), o: [T("Bloqueia glicina e GABA no SNC", "Bloquea glicina y GABA en el SNC"), T("Bloqueia a acetilcolina na placa", "Bloquea la acetilcolina en la placa"), T("Inativa o EF-2", "Inactiva el EF-2"), T("Destrói a mielina", "Destruye la mielina")], c: 0, e: T("Tira o freio dos motoneurônios: espasmos.", "Saca el freno de las motoneuronas: espasmos.") },
  { q: T("Esporo terminal em \"baqueta de tambor\":", "Espora terminal en \"palillo de tambor\":"), o: ["C. tetani", "C. perfringens", "C. difficile", "B. anthracis"], c: 0, e: T("Pista morfológica clássica.", "Pista morfológica clásica.") },
  { q: T("Dupla zona de β-hemólise em ágar sangue:", "Doble zona de β-hemólisis en agar sangre:"), o: ["C. perfringens", "S. pyogenes", "Listeria", "C. tetani"], c: 0, e: T("Toxina alfa (fosfolipase C).", "Toxina alfa (fosfolipasa C).") },
  { q: T("Infecção ginecológica grave com edema maciço e sem gás:", "Infección ginecológica grave con edema masivo y sin gas:"), o: ["C. sordellii", "C. perfringens", "C. difficile", "C. tetani"], c: 0, e: T("Choque rápido.", "Shock rápido."), d: 1 }
 ],
 termos: [["tetanospasmina", "tetanospasmina"], [T("trismo", "trismo"), "trismo"], ["SNARE", "SNARE"], [T("gangrena gasosa", "gangrena gaseosa"), T("gangrena gaseosa", "gangrena gaseosa")]],
 erro: T("Trocar os dois: tétano é espástico e clínico; botulismo é flácido, descendente e se prova pela toxina.", "Cambiar los dos: tétanos es espástico y clínico; botulismo es flácido, descendente y se prueba por la toxina.")
 }
 ];

 const cartoes = [
  ["entero", 0, T("Quais duas provas juntas separam enterococo de estreptococo?", "¿Qué dos pruebas juntas separan Enterococcus de Streptococcus?"), T("Bile esculina + e crescimento em NaCl 6,5%.", "Bilis esculina + y crecimiento en NaCl 6,5%.")],
  ["entero", 0, T("Por que se associa aminoglicosídeo na endocardite por enterococo?", "¿Por qué se asocia un aminoglucósido en la endocarditis por enterococo?"), T("Sinergia: o β-lactâmico ou glicopeptídeo abre a parede e deixa entrar o aminoglicosídeo, que fica bactericida.", "Sinergia: el β-lactámico o glucopéptido daña la pared y deja entrar al aminoglucósido, que se vuelve bactericida.")],
  ["entero", 0, T("Como o enterococo chega ao sangue num paciente com cefalosporina?", "¿Cómo llega el enterococo a la sangre en un paciente con cefalosporinas?"), T("O antibiótico varre os Gram −, cai a RegIIIγ, o enterococo cresce, cruza a mucosa, passa o fígado e chega ao sangue.", "El antibiótico barre los Gram −, cae RegIIIγ, el enterococo sobrecrece, cruza la mucosa, pasa el hígado y llega a la sangre.")],
  ["entero", 0, T("ITU num idoso com sonda: que coco Gram + pensar?", "Infección urinaria en anciano con sonda: ¿qué coco Gram + pensás?"), "Enterococcus."],
  ["bacillus", 0, T("Escara negra indolor na mão de quem trabalha com couro:", "Escara negra indolora en la mano de un trabajador de cueros:"), T("Antraz cutâneo por B. anthracis (95% dos casos).", "Ántrax cutáneo por B. anthracis (95% de los casos).")],
  ["bacillus", 0, T("pXO1 e pXO2: o que cada um traz?", "pXO1 y pXO2: ¿qué trae cada uno?"), T("pXO1 = toxina (PA, EF, LF); pXO2 = cápsula.", "pXO1 = toxina (PA, EF, LF); pXO2 = cápsula.")],
  ["bacillus", 0, T("Vômito poucas horas após arroz requentado:", "Vómitos pocas horas después de arroz recalentado:"), T("B. cereus emético, cereulida pré-formada. (O intervalo em horas é conhecimento geral.)", "B. cereus emético, cereulida preformada. (El intervalo en horas es conocimiento general.)")],
  ["bacillus", 0, T("Quais bacilos Gram + se jerarquizam sempre?", "¿Qué bacilos Gram + se jerarquizan siempre?"), T("B. anthracis, Listeria, Erysipelothrix e Nocardia.", "B. anthracis, Listeria, Erysipelothrix y Nocardia.")],
  ["listeria", 0, T("Grávida com quadro gripal depois de queijo mole: germe e risco?", "Embarazada con cuadro gripal después de queso blando: ¿germen y riesgo?"), T("Listeria monocytogenes; atravessa a placenta: aborto, morte fetal, granulomatose infantisséptica.", "Listeria monocytogenes; cruza la placenta: aborto, muerte fetal, granulomatosis infantiséptica.")],
  ["listeria", 0, T("Principal fator de virulência da Listeria e o que faz:", "Principal factor de virulencia de Listeria y qué hace:"), T("Listeriolisina O: faz poros e deixa escapar da vacúolo.", "Listeriolisina O: forma poros y permite escapar de la vacuola.")],
  ["listeria", 0, T("Duas pistas de mobilidade da Listeria:", "Dos pistas de movilidad de Listeria:"), T("Aos tombos na gota fresca; em guarda-chuva no semissólido.", "A los tumbos en gota fresca; en paraguas en semisólido.")],
  ["difteria", 0, T("Que prova confirma que a cepa de C. diphtheriae produz toxina?", "¿Qué prueba confirma que una cepa de C. diphtheriae produce toxina?"), T("Elek (imunodifusão) ou PCR do gen tox. MALDI e bioquímica não distinguem.", "Elek (inmunodifusión) o PCR del gen tox. MALDI y bioquímica no lo distinguen.")],
  ["difteria", 0, T("Pilar do tratamento da difteria:", "Pilar del tratamiento de la difteria:"), T("A antitoxina; o antibiótico é complementar.", "La antitoxina; el antibiótico es complementario.")],
  ["difteria", 0, T("De onde vem o gene da toxina diftérica e o que ela faz?", "¿De dónde viene el gen de la toxina diftérica y qué hace?"), T("De um β-fago lisogênico; inativa o EF-2 e para a síntese proteica.", "De un β-fago lisogénico; inactiva el EF-2 y frena la síntesis proteica.")],
  ["bgpoutros", 0, T("Filamentos ramificados ácido-resistentes (Kinyoun modificado):", "Filamentos ramificados ácido resistentes (Kinyoun modificado):"), "Nocardia."],
  ["bgpoutros", 0, T("Faringite com exantema e CAMP inversa num adolescente:", "Faringitis con exantema y CAMP inversa en un adolescente:"), "Arcanobacterium haemolyticum."],
  ["bgpoutros", 0, T("Lesão vermelho-violácea na mão de quem lida com porco:", "Lesión rojo violácea en la mano de quien trabaja con cerdos:"), T("Erisipeloide (Erysipelothrix rhusiopathiae).", "Erisipeloide (Erysipelothrix rhusiopathiae).")],
  ["bgpoutros", 0, T("Idoso com prostatite e urocultivo de rotina negativo:", "Hombre mayor con prostatitis y urocultivo de rutina negativo:"), T("Actinotignum schaalii: não cresce em CLED, incubar 4–7 dias.", "Actinotignum schaalii: no crece en CLED, incubar 4–7 días.")],
  ["difficile", 0, T("Algoritmo do C. difficile:", "Algoritmo de C. difficile:"), T("GDH −: improvável. GDH +: toxinas A/B; + = provável; − = NAAT ou cultivo toxigênico.", "GDH −: poco probable. GDH +: toxinas A/B; + = probable; − = NAAT o cultivo toxigénico.")],
  ["difficile", 0, T("Por que uma PCR positiva para C. difficile não confirma infecção?", "¿Por qué una PCR positiva para C. difficile no confirma infección?"), T("Detecta o gene da toxina, não a toxina ativa: não separa infecção de colonização.", "Detecta el gen de la toxina, no la toxina activa: no diferencia infección de colonización.")],
  ["difficile", 0, T("Tratamento do C. difficile não grave e recorrente:", "Tratamiento de C. difficile no severo y recurrente:"), T("Não grave: metronidazol ou vancomicina VO. Recorrente: fidaxomicina VO. Suspender o antibiótico causador.", "No severa: metronidazol o vancomicina VO. Recurrente: fidaxomicina VO. Suspender el antibiótico causante.")],
  ["clostox", 0, T("Tétano x botulismo numa frase:", "Tétanos vs botulismo en una frase:"), T("Tétano: espástico, bloqueia glicina e GABA. Botulismo: flácido descendente, bloqueia acetilcolina.", "Tétanos: espástico, bloquea glicina y GABA. Botulismo: flácido descendente, bloquea acetilcolina.")],
  ["clostox", 0, T("Como se diagnostica o tétano?", "¿Cómo se diagnostica el tétanos?"), T("Pela clínica (trismo, riso sardônico, espasticidade); o cultivo da ferida é pouco sensível.", "Por la clínica (trismo, risa sardónica, espasticidad); el cultivo de la herida es poco sensible.")],
  ["clostox", 0, T("O que se busca para diagnosticar botulismo?", "¿Qué se busca para diagnosticar botulismo?"), T("A toxina no alimento, fezes ou soro; bioensaio de neutralização.", "La toxina en alimento, heces o suero; bioensayo de neutralización.")],
  ["clostox", 0, T("Ferida suja com crepitação e necrose muscular: agente e toxina?", "Herida sucia con crepitación y necrosis muscular: ¿agente y toxina?"), T("C. perfringens, toxina alfa (fosfolipase C).", "C. perfringens, toxina alfa (fosfolipasa C).")]
 ];

 return {
  figuras, cartoes,
  unidade: {
   id: "bacterias2",
   nome: T("Bactérias II: enterococo, bacilos Gram + e clostrídios", "Bacterias II: enterococo, bacilos Gram + y clostridios"),
   curto: T("Bacilos Gram +", "Bacilos Gram +"),
   fonte: T("Atlas de bactérias da Raquel (16/12), entregue em 20/12/2026", "Atlas de bacterias de Raquel (16/12), entregado el 20/12/2026"),
   temas, pendentes: [], nota: null
  }
 };
});
