/* IPC (2º ano), unidade 3: sonda nasogástrica, cateterismo vesical e balanço hídrico. Criado em 16/12/2026 pelo Claude do Pedro.
 Fonte: página de estudo "IPC: paso a paso de las guías" da Raquel (guias da pasta GUÍAS, IPC 2026). Na página dela, vesical e balanço vinham como "extra".
 Cartões: gerados do quiz, só acrescentar no fim. */
window.registrarUnidade("ipc", "sondas", 3, (T, U, H) => {
 const { tx, g, svg, passos, tabela, v } = H;
 const AV = H.AVISO;
 const Q = (pt, es, ops, ept, ees, d) => ({ q: T(pt, es), o: ops.map(x => T(x[0], x[1] == null ? x[0] : x[1])), c: 0, e: T(ept, ees), d });
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}.sv .t-rd{fill:var(--rd)}.sv .t-gr{fill:var(--gr)}</style>`;

 const figuras = {
 /* 3.1 SNG */
 sngPassos: () => passos(T("Colocação de sonda nasogástrica", "Colocación de sonda nasogástrica"), [
 T("Lavado de mãos", "Lavado de manos"), T("Preparar o equipamento (sonda conforme o objetivo)", "Preparar el equipo (sonda según el objetivo)"), T("Identificar o paciente", "Identificar al paciente"), T("Informar; intimidade e confidencialidade", "Informar; intimidad y confidencialidad"),
 T("Luvas, Fowler alta, cabeça no travesseiro e toalha no peito", "Guantes, Fowler alta, cabeza sobre la almohada y toalla en el pecho"), T("Combinar um sinal para parar (levantar um dedo ou a mão)", "Acordar una señal para detenerse (levantar un dedo o la mano)"),
 T("Revisar as narinas com lanterna e escolher a que passa mais ar; tirar próteses e piercing", "Revisar las fosas nasales con linterna y elegir la de mayor entrada de aire; retirar prótesis y piercing"),
 T("Medir ponta do nariz → lóbulo da orelha → apêndice xifoide e marcar", "Medir punta de la nariz → lóbulo de la oreja → apéndice xifoides y marcar"), T("Lubrificar a ponta com lidocaína gel", "Lubricar la punta con lidocaína gel"),
 T("Inserir com a curvatura para o paciente, pescoço em hiperextensão, devagar", "Insertar con la curvatura hacia el paciente, cuello en hiperextensión, despacio"), T("Dirigir pelo assoalho da narina, em direção à orelha do mesmo lado", "Dirigir por el suelo del orificio, hacia la oreja del mismo lado"),
 T("Leve pressão e giro (os olhos podem lacrimejar)", "Ligera presión y giro (los ojos pueden lagrimear)"), T("Se houver resistência: retirar, lubrificar e tentar a outra narina", "Si hay resistencia: retirar, volver a lubricar e intentar por el otro orificio"),
 T("Na orofaringe: cabeça para frente e engolir (goles de água com canudo se permitido)", "En la orofaringe: cabeza hacia adelante y tragar (sorbos de agua con sorbete si se permite)"), T("Se houver náusea: parar, respirar e beber água", "Si hay náuseas: detenerse, respirar y beber agua"),
 T("Tosse, cianose ou dificuldade respiratória: retirar (está na via aérea)", "Tos, cianosis o dificultad respiratoria: retirar (está en la vía respiratoria)"), T("Avançar 5 a 10 cm a cada deglutição até a marca", "Avanzar 5 a 10 cm con cada deglución hasta la marca"),
 T("Inspecionar a garganta: se enrolou, puxar até endireitar e repetir", "Inspeccionar la garganta: si está enrollada, tirar hasta enderezarla y reintentar"), T("Marca sempre visível na entrada do nariz", "Marca siempre visible en la entrada de la nariz"),
 T("Confirmar com pelo menos 2 métodos: aspirar, pH < 5, Rx, ar com estetoscópio no epigástrio", "Verificar con al menos 2 métodos: aspirar, pH < 5, Rx, aire con estetoscopio en el epigastrio"),
 T("Fixar no dorso do nariz (fita cortada em \"calça\")", "Fijar en el puente nasal (cinta cortada en \"pantalón\")"), T("Conectar conforme o objetivo (drenagem, solução, seringa)", "Conectar según el objetivo (drenaje, soluciones o jeringa)"),
 T("Posição cômoda e higiene bucal", "Posición cómoda e higiene bucal"), T("Arrumar o equipamento", "Acondicionar el equipo"), T("Lavado de mãos", "Lavado de manos"),
 T("Registrar: data, hora, tipo e calibre, tolerância, drenagem e provas de posição", "Registrar: fecha, hora, tipo y calibre, tolerancia, drenaje y pruebas de posición")
 ], T("Guia \"Colocação de sonda nasogástrica\" (26 passos).", "Guía \"Colocación de Sonda Nasogástrica\" (26 pasos).")),
 sngMedida: () => {
 const corpo = ESTILO +
 /* perfil: cabeça, pescoço, tronco */
 `<path d="M118 30C96 30 82 46 82 66c0 10 4 18 8 24l-10 14 12 4-2 12c0 8 6 12 14 12h10l2 22" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>` +
 `<path d="M118 30c26 0 44 18 44 44 0 20-10 34-22 44v28" fill="none" stroke="var(--ink)" stroke-width="2.2"/>` +
 `<path d="M132 148c-30 6-52 20-58 46v40M140 146c40 4 70 18 82 46v42" fill="none" stroke="var(--ink)" stroke-width="2.2"/>` +
 `<ellipse cx="146" cy="74" rx="7" ry="11" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
 g("med tudo", `<circle cx="82" cy="98" r="6" fill="var(--am)"/><circle cx="148" cy="85" r="6" fill="var(--am)"/><circle cx="150" cy="214" r="6" fill="var(--am)"/>` +
 `<path d="M82 98L148 85L150 214" fill="none" stroke="var(--am)" stroke-width="3" stroke-dasharray="7 5"/>` +
 tx(24, 104, T("nariz", "nariz"), { c: "t-am" }) + tx(170, 58, T("lóbulo da orelha", "lóbulo de la oreja"), { c: "t-am" }) + tx(230, 210, T("apêndice", "apéndice"), { c: "t-am" }) + tx(230, 225, T("xifoide", "xifoides"), { c: "t-am" })) +
 g("ver tudo", `<path d="M84 96C100 110 110 112 122 116L128 150 130 238" fill="none" stroke="var(--bl)" stroke-width="4" stroke-linecap="round"/><ellipse cx="146" cy="250" rx="34" ry="16" class="f-bl" opacity=".5"/>` +
 tx(186, 252, T("estômago: pH < 5", "estómago: pH < 5"), { c: "t-bl" })) +
 g("", `<path d="M84 96C100 110 106 116 112 130L104 170" fill="none" stroke="var(--rd)" stroke-width="4" stroke-linecap="round"/>` + tx(20, 170, T("via aérea:", "vía aérea:"), { c: "t-rd" }) + tx(20, 186, T("tosse, cianose", "tos, cianosis"), { c: "t-rd" }) + tx(20, 202, T("→ retirar", "→ retirar"), { c: "t-rd" }), "err");
 return U.estados(T("Medir, passar e confirmar", "Medir, pasar y confirmar"), svg(276, T("Perfil de um paciente: a sonda se mede da ponta do nariz ao lóbulo da orelha e daí ao apêndice xifoide; no estômago o pH é menor que 5", "Perfil de un paciente: la sonda se mide de la punta de la nariz al lóbulo de la oreja y de ahí al apéndice xifoides; en el estómago el pH es menor que 5"), corpo), [
 { id: "med", r: T("Medir", "Medir"), d: T("<b>Ponta do nariz → lóbulo da orelha → apêndice xifoide</b>, e marcar com fita ou caneta. (Na sonda nasal de O2 mede-se só nariz → orelha.)", "<b>Punta de la nariz → lóbulo de la oreja → apéndice xifoides</b>, y marcar con cinta o fibrón. (En la sonda nasal de O2 se mide solo nariz → oreja.)") },
 { id: "ver", r: T("Confirmar", "Confirmar"), d: T("Pelo menos <b>2 métodos</b>: aspirar conteúdo gástrico, <b>pH com fita (< 5)</b>, radiografia, ou 10 a 30 ml de ar com estetoscópio no epigástrio (borbulho). Se o pH > 5 (antiácido, água, dieta), precisa de Rx.", "Al menos <b>2 métodos</b>: aspirar contenido gástrico, <b>pH con tira (< 5)</b>, radiografía, o 10 a 30 ml de aire con estetoscopio en el epigastrio (burbujeo). Si el pH > 5 (antiácidos, agua, alimentación), hace falta Rx.") },
 { id: "err", r: T("Via errada", "Vía equivocada"), d: T("<b>Tosse, cianose ou dificuldade respiratória</b>: a sonda foi para a via aérea. Retirar na hora. Náusea e engasgo, ao contrário, são esperados.", "<b>Tos, cianosis o dificultad respiratoria</b>: la sonda fue a la vía respiratoria. Retirar enseguida. Náuseas y arcadas, en cambio, son esperables.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Medir, lubrificar, passar engolindo 5 a 10 cm por vez, confirmar com 2 métodos e fixar com a marca visível.", "Medir, lubricar, pasar tragando 5 a 10 cm por vez, confirmar con 2 métodos y fijar con la marca visible.") }
 ], { cap: T("Perfil esquemático, sem anatomia real. ", "Perfil esquemático, sin anatomía real. ") + AV });
 },
 /* 3.2 vesical */
 vesicalHomem: () => passos(T("Sonda vesical no homem", "Sonda vesical en el hombre"), [
 T("Lavado de mãos", "Lavarse las manos"), T("Preparar o equipamento", "Preparar el equipo"), T("Identificar o paciente", "Identificar al paciente"), T("Informar paciente e família", "Informar al paciente y familia"),
 T("Decúbito dorsal, pernas um pouco afastadas; descobrir só a zona", "Decúbito supino, piernas ligeramente separadas; descubrir solo la zona"), T("Higiene com água e sabão ou iodopovidona degermante", "Higiene con agua y jabón o iodopovidona jabonosa"),
 T("Proteger a roupa de cama", "Proteger la ropa de cama"), T("Luvas estéreis e testar o balão com a seringa (em 2 pessoas)", "Guantes estériles y comprobar el balón con la jeringa (entre 2 personas)"), T("Compressa fenestrada", "Compresa fenestrada"),
 T("Antissepsia: glande em círculos do meato para fora; corpo do pênis para o púbis", "Asepsia: glande en círculos desde el meato hacia afuera; cuerpo del pene hacia el pubis"),
 T("Sonda a ~5 cm da ponta na mão dominante; a outra retrai o prepúcio com gaze (deixa de ser estéril)", "Sonda a ~5 cm de la punta en la mano dominante; la otra retrae el prepucio con gasa (deja de ser estéril)"),
 T("Elevar o pênis a 60–90° e pôr 10 ml de lidocaína gel na uretra", "Elevar el pene 60 a 90° y colocar 10 ml de lidocaína gel en la uretra"), T("Inserir 17 a 22 cm até sair urina, e mais 2 cm", "Insertar 17 a 22 cm hasta que fluya orina, y 2 cm más"),
 T("Insuflar o balão com água bidestilada, nunca soro (cristaliza)", "Insuflar el balón con agua bidestilada, nunca solución fisiológica (cristaliza)"), T("Tracionar suave até sentir leve resistência", "Traccionar suave hasta sentir leve resistencia"),
 T("Tirar a compressa e conectar a bolsa", "Retirar la compresa y conectar la bolsa"), T("Bolsa abaixo da bexiga", "Bolsa por debajo de la vejiga"), T("Tirar luvas e fixar na face interna da coxa, sem tração", "Retirar guantes y fijar en la cara interna del muslo, sin tracción"),
 T("Arrumar e descartar", "Acondicionar y desechar"), T("Lavado de mãos", "Lavarse las manos"), T("Registrar", "Registrar")
 ]),
 vesicalMulher: () => passos(T("Sonda vesical na mulher", "Sonda vesical en la mujer"), [
 T("Lavado de mãos", "Lavarse las manos"), T("Preparar o equipamento", "Preparar el equipo"), T("Identificar a paciente", "Identificar a la paciente"), T("Informar paciente e família", "Informar a la paciente y familia"),
 T("Posição de litotomia; descobrir só a zona", "Posición de litotomía; descubrir solo la zona"), T("Higiene: meato de dentro para fora e secar", "Higiene: meato de adentro hacia afuera y secar"),
 T("Tampão vaginal com gaze estéril", "Tapón vaginal con gasa estéril"), T("Proteger a roupa de cama", "Proteger la ropa de cama"), T("Tirar as luvas e lavar as mãos", "Retirarse los guantes y lavarse las manos"),
 T("Material estéril no campo estéril", "Material estéril en el campo estéril"), T("Luvas estéreis e testar o balão", "Guantes estériles y comprobar el balón"), T("Compressa fenestrada e antissepsia de dentro para fora", "Compresa fenestrada y asepsia de adentro hacia afuera"),
 T("Lubrificar a sonda; a mão não dominante separa os grandes lábios e localiza o meato", "Lubricar la sonda; la mano no dominante separa los labios mayores e identifica el meato"), T("Introduzir até sair urina", "Introducir la sonda hasta que salga orina"),
 T("Insuflar o balão e tracionar suave", "Insuflar el balón y traccionar suave"), T("Tirar a compressa e conectar a bolsa", "Retirar la compresa y conectar la bolsa"), T("Tirar o tampão vaginal", "Retirar el tapón vaginal"),
 T("Bolsa abaixo da bexiga (evita refluxo)", "Bolsa por debajo de la vejiga (evita el reflujo)"), T("Tirar luvas e fixar na face interna da coxa", "Retirar guantes y fijar en la cara interna del muslo"), T("Arrumar e descartar", "Acondicionar y desechar"), T("Lavado de mãos", "Lavarse las manos"), T("Registrar", "Registrar")
 ]),
 vesicalDif: () => tabela(T("Homem x mulher", "Hombre x mujer"), [T("Homem", "Hombre"), T("Mulher", "Mujer")], [
 [T("Posição", "Posición"), v.tx(T("Decúbito dorsal, pernas afastadas", "Decúbito supino, piernas separadas")), v.tx(T("Litotomia", "Litotomía"))],
 [T("Antes do campo", "Antes del campo"), v.tx(T("Higiene e antissepsia do glande", "Higiene y asepsia del glande")), v.tx(T("Tampão vaginal com gaze estéril", "Tapón vaginal con gasa estéril"))],
 [T("Inserir", "Insertar"), v.tx(T("Pênis a 60–90°, lidocaína na uretra, 17–22 cm + 2 cm", "Pene a 60–90°, lidocaína en la uretra, 17–22 cm + 2 cm")), v.tx(T("Separar os lábios, até sair urina", "Separar los labios, hasta que salga orina"))],
 [T("Iguais", "Iguales"), v.tx(T("Balão com água bidestilada", "Balón con agua bidestilada")), v.tx(T("Bolsa abaixo da bexiga, fixar na coxa", "Bolsa debajo de la vejiga, fijar en el muslo"))]
 ], T("Cubra e diga o que muda entre homem e mulher.", "Cubrí y decí qué cambia entre hombre y mujer."), null, T("Guia \"Cateterismo vesical\". ", "Guía \"Cateterismo vesical\". ") + AV),
 /* 3.3 balance */
 balancoPassos: () => passos(T("Balanço hídrico", "Balance hídrico"), [
 T("Lavado de mãos", "Lavado de manos"), T("Identificar o paciente", "Identificar al paciente"), T("Informar e explicar", "Informar y explicar"), T("Preparar a folha de BH com os dados do paciente", "Preparar la hoja de BH con los datos del paciente"),
 T("Escolher o instrumental de medida", "Seleccionar el instrumental de medida"), T("Dispositivos com régua de medição", "Dispositivos con regla de medición"), T("Proteção universal (luvas, gorro, máscara)", "Protecciones universales (guantes, gorro, mascarilla)"),
 T("Medir as entradas (enteral e parenteral)", "Medir los ingresos (enteral y parenteral)"), T("Medir as saídas (urina, sondas, drenos, ostomias)", "Medir los egresos (orina, sondas, drenajes, ostomías)"),
 T("Quantificar perdas insensíveis (vômito, suor, respiração)", "Cuantificar pérdidas insensibles (vómito, sudor, respiración)"), T("Conferir recipientes vazios (resto de outra medição falseia)", "Comprobar recipientes vacíos (restos de una medición anterior falsean)"),
 T("Programar as bombas de infusão", "Programar las bombas de infusión"), T("Arrumar a unidade", "Acomodar la unidad"), T("Tirar as luvas", "Retirar los guantes"), T("Lavado de mãos", "Lavado de manos"), T("Registrar na folha de BH e interpretar", "Registrar en la hoja de BH e interpretar")
 ], T("Guia \"Balanço hídrico\".", "Guía \"Balance Hídrico\".")),
 balancoContas: () => tabela(T("O que somar nas perdas", "Qué sumar en las pérdidas"), [T("Quanto", "Cuánto")], [
 [T("Basal", "Basal"), v.tx(T("0,5 ml/kg/h de perdas insensíveis", "0,5 ml/kg/h de pérdidas insensibles"))],
 [T("Febre 38–39 °C", "Fiebre 38–39 °C"), v.tx("+20 ml/h")], [T("Febre 39–40 °C", "Fiebre 39–40 °C"), v.tx("+40 ml/h")], [T("Febre 40–41 °C", "Fiebre 40–41 °C"), v.tx("+60 ml/h")],
 [T("Taquipneia", "Taquipnea"), v.tx(T("+4 ml/h a cada 5 respirações acima de 20", "+4 ml/h por cada 5 respiraciones por encima de 20"))],
 [T("Suor", "Sudor"), v.tx(T("moderado +20 ml/h · intenso +40 ml/h", "moderado +20 ml/h · intenso +40 ml/h"))],
 [T("Intubado", "Intubado"), v.tx(T("500 ml/24 h (20 ml/h) · tubo em T 40 ml/h", "500 ml/24 h (20 ml/h) · tubo en T 40 ml/h"))]
 ], T("Cubra e diga quanto somar em cada situação.", "Cubrí y decí cuánto sumar en cada situación."), null, T("Guia \"Balanço hídrico\". ", "Guía \"Balance Hídrico\". ") + AV),
 balancaFig: () => {
 const corpo = ESTILO + `<path d="M180 40V214M150 214H210M70 60H290" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" fill="none"/>` +
 `<path d="M70 60L40 120H100ZM290 60L260 120H320Z" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
 tx(70, 140, T("ENTRADAS", "INGRESOS"), { a: "middle", c: "t-bl" }) + tx(290, 140, T("SAÍDAS", "EGRESOS"), { a: "middle", c: "t-am" }) +
 g("ent tudo", [T("via oral", "vía oral"), T("endógena 200 ml", "endógena 200 ml"), T("sondas, soro IV", "sondas, IV")].map((s, i) => tx(78, 160 + i * 15, s, { a: "middle" })).join("")) +
 g("sai tudo", [T("diurese 40–80 ml/h", "diuresis 40–80 ml/h"), T("fezes 0,1–0,2 l/dia", "heces 0,1–0,2 l/día"), T("insensíveis 0,7–1 l/dia", "insensibles 0,7–1 l/día")].map((s, i) => tx(284, 160 + i * 15, s, { a: "middle" })).join("")) +
 g("", `<rect x="122" y="222" width="116" height="26" rx="13" class="f-bl"/>` + tx(180, 239, T("positivo", "positivo"), { a: "middle" }), "pos") +
 g("", `<rect x="122" y="222" width="116" height="26" rx="13" class="f-am"/>` + tx(180, 239, T("negativo", "negativo"), { a: "middle" }), "neg");
 return U.estados(T("Entradas menos saídas", "Ingresos menos egresos"), svg(256, T("Balança com as entradas à esquerda e as saídas à direita; o balanço é entradas menos saídas", "Balanza con los ingresos a la izquierda y los egresos a la derecha; el balance es ingresos menos egresos"), corpo), [
 { id: "ent", r: T("Entradas", "Ingresos"), d: T("Via oral, <b>água endógena ~200 ml</b> (200 a 500), sondas, perfusões IV e cargas de volume.", "Vía oral, <b>agua endógena ~200 ml</b> (200 a 500), sondas, perfusiones IV y cargas de volumen.") },
 { id: "sai", r: T("Saídas", "Egresos"), d: T("Diurese <b>40–80 ml/h</b> (~1500 ml/dia), fezes 100–200 ml/dia, suor ~100 ml/dia, perdas insensíveis <b>700–1000 ml/dia</b> (pele 300–400, pulmão ~400).", "Diuresis <b>40–80 ml/h</b> (~1500 ml/día), heces 100–200 ml/día, sudor ~100 ml/día, pérdidas insensibles <b>700–1000 ml/día</b> (cutáneas 300–400, pulmonares ~400).") },
 { id: "pos", r: T("Positivo", "Positivo"), d: T("<b>Entradas > saídas</b>. Precisa do peso e de quantas horas o balanço cobre.", "<b>Ingresos > egresos</b>. Hace falta el peso y cuántas horas abarca el balance.") },
 { id: "neg", r: T("Negativo", "Negativo"), d: T("<b>Saídas > entradas</b>. Se forem iguais, o balanço é neutro.", "<b>Egresos > ingresos</b>. Si son iguales, el balance es neutro.") }
 ], { cap: AV });
 }
 };

 const temas = [
 {
 id: "sng", n: "3.1", estudado: "2026-12-10",
 nome: T("Sonda nasogástrica (SNG)", "Sonda nasogástrica (SNG)"), curto: "SNG",
 sub: T("26 passos, medida, confirmação", "26 pasos, medición, confirmación"),
 figuras: ["sngPassos", "sngMedida"],
 aviso: T("Guia \"Colocação de sonda nasogástrica\" (26 passos).", "Guía \"Colocación de Sonda Nasogástrica\" (26 pasos)."),
 chave: T("Medir nariz → orelha → xifoide, lubrificar com lidocaína, passar engolindo 5–10 cm por vez, retirar se tosse ou cianose, confirmar com 2 métodos (pH < 5) e fixar com a marca visível.", "Medir nariz → oreja → xifoides, lubricar con lidocaína, pasar tragando 5–10 cm por vez, retirar si hay tos o cianosis, confirmar con 2 métodos (pH < 5) y fijar con la marca visible."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Sonda de silicone (flexível) ou teflon (rígida), lidocaína gel 2%, luvas, fita hipoalergênica, abaixador de língua, lanterna, seringa 20 ou 60 ml, caneta, toalha, copo com água e canudo, estetoscópio, bolsa coletora, gaze, tesoura, fita de pH, saco vermelho.", "Sonda siliconada (flexible) o de teflón (rígida), lidocaína gel 2%, guantes, cinta hipoalergénica, bajalengua, linterna, jeringa 20 o 60 cc, fibra indeleble, toalla, vaso con agua y sorbete, estetoscopio, bolsa colectora, gasas, tijera, tira reactiva, bolsa roja.")]],
 [T("Indicações e cuidados", "Indicaciones y cuidados"), [
 T("Indicações: medicação, alimentação enteral com peristaltismo, drenagem, lavagem gástrica.", "Indicaciones: medicación, alimentación enteral con peristaltismo conservado, drenaje, lavado gástrico."),
 T("Contraindicações: tamponamento nasal, trauma de face, cirurgia de septo, perfuração esofágica, coagulopatia não controlada, ingestão de cáusticos.", "Contraindicaciones: taponamiento nasal, trauma de huesos de la cara, cirugía de tabique, perforación esofágica, coagulopatías no controladas, ingesta de cáusticos."),
 T("French: 1 Fr = 1/3 mm. Adulto: 8 a 14 Fr. As mais usadas: Salem e Levin.", "French: 1 Fr = 1/3 mm. Adulto: 8 a 14 Fr. Las más usadas: Salem y Levin.")
 ]]
 ],
 memo: [[T("nariz → orelha → xifoide", "nariz → oreja → xifoides"), ">", T("lidocaína", "lidocaína"), ">", T("engolir 5–10 cm", "tragar 5–10 cm"), ">", T("2 métodos", "2 métodos"), ">", "pH < 5", ">", T("fixar", "fijar")]],
 mapa: { c: "SNG", r: [
 { t: T("Medir", "Medir"), f: [T("Nariz, orelha, xifoide", "Nariz, oreja, xifoides"), T("Marcar", "Marcar")] },
 { t: T("Passar", "Pasar"), f: [T("Cabeça para frente", "Cabeza hacia adelante"), T("5–10 cm por deglutição", "5–10 cm por deglución")] },
 { t: T("Alarme", "Alarma"), f: [T("Tosse, cianose", "Tos, cianosis"), T("Retirar", "Retirar")] },
 { t: T("Confirmar", "Confirmar"), f: [T("2 métodos", "2 métodos"), "pH < 5"] }
 ] },
 guiada: { q: T("A sonda chegou à marca. Como você confirma que está no estômago?", "La sonda llegó a la marca. ¿Cómo confirmás que está en el estómago?"),
 dicas: [T("Quantos métodos pede a guia?", "¿Cuántos métodos pide la guía?"), T("Que pH tem o suco gástrico?", "¿Qué pH tiene el jugo gástrico?"), T("E se o pH der maior que 5?", "¿Y si el pH da mayor que 5?")],
 r: T("Com pelo menos 2 métodos: aspirar conteúdo e medir pH (< 5), ar com estetoscópio no epigástrio ou Rx. Se o pH > 5 (antiácido, água, dieta), pedir Rx.", "Con al menos 2 métodos: aspirar contenido y medir pH (< 5), aire con estetoscopio en el epigastrio o Rx. Si el pH > 5 (antiácidos, agua, alimentación), pedir Rx.") },
 quiz: [
 Q("Como se mede a SNG?", "¿Cómo se mide la SNG?", [["Ponta do nariz → lóbulo da orelha → apêndice xifoide", "Punta de la nariz → lóbulo de la oreja → apéndice xifoides"], ["Nariz → lóbulo da orelha", "Nariz → lóbulo de la oreja"], ["Boca → umbigo", "Boca → ombligo"], ["Nariz → mamilo", "Nariz → pezón"]], "Passo 8.", "Paso 8."),
 Q("Com o que se lubrifica a sonda?", "¿Con qué se lubrica la sonda?", [["Lidocaína gel"], ["Vaselina"], ["Soro fisiológico", "Solución fisiológica"], ["Álcool", "Alcohol"]], "Passo 9.", "Paso 9."),
 Q("Quando a sonda chega à orofaringe, pede-se ao paciente:", "Cuando la sonda llega a la orofaringe, se le pide al paciente:", [["Cabeça para frente e engolir", "Cabeza hacia adelante y tragar"], ["Hiperestender e prender a respiração", "Hiperextender y contener la respiración"], ["Tossir", "Toser"], ["Dizer o nome", "Decir su nombre"]], "Passo 14.", "Paso 14."),
 Q("Tosse, cianose ou dificuldade respiratória ao passar a sonda:", "Tos, cianosis o dificultad respiratoria al pasar la sonda:", [["Retirar: está na via aérea", "Retirarla: está en la vía respiratoria"], ["Avançar mais rápido", "Avanzar más rápido"], ["Dar água", "Dar agua"], ["Insuflar ar", "Insuflar aire"]], "Passo 16.", "Paso 16."),
 Q("Quanto se avança a cada deglutição?", "¿Cuánto se avanza con cada deglución?", [["5 a 10 cm"], ["1 a 2 cm"], ["20 cm"], ["Tudo de uma vez", "Todo de una vez"]], "Passo 17.", "Paso 17."),
 Q("Com quantos métodos se confirma a posição?", "¿Con cuántos métodos se verifica la posición?", [["Pelo menos 2", "Al menos 2"], ["1 basta", "1 alcanza"], ["3 obrigatórios", "3 obligatorios"], ["Nenhum se a marca está no nariz", "Ninguno si la marca está en la nariz"]], "Passo 20.", "Paso 20."),
 Q("O pH do aspirado confirma estômago quando é:", "El pH del aspirado confirma estómago cuando es:", [["Menor que 5", "Menor de 5"], ["Maior que 7", "Mayor de 7"], ["Exatamente 7", "Exactamente 7"], ["Maior que 5", "Mayor de 5"]], "Maior que 5 pede Rx.", "Mayor de 5 requiere Rx.", 1),
 Q("Calibre habitual de SNG no adulto:", "Calibre habitual de SNG en el adulto:", [["8 a 14 Fr"], ["20 a 24 Fr"], ["2 a 4 Fr"], ["30 Fr"]], "1 Fr = 1/3 mm.", "1 Fr = 1/3 mm.")
 ],
 termos: [["sonda nasogástrica", "sonda nasogástrica"], ["apêndice xifoide", "apéndice xifoides"], ["canudo", "sorbete"], ["deglutição", "deglución"], ["náusea", "náusea / arcada"]],
 erro: T("Confiar só na marca ou num único método para confirmar a posição, ou seguir avançando com tosse e cianose.", "Confiar solo en la marca o en un único método para confirmar la posición, o seguir avanzando con tos y cianosis.")
 },
 {
 id: "vesical", n: "3.2", estudado: "2026-12-10",
 nome: T("Cateterismo vesical", "Cateterismo vesical"), curto: T("Sonda vesical", "Sonda vesical"),
 sub: T("Sonda Foley no homem e na mulher", "Sonda Foley en el hombre y en la mujer"),
 figuras: ["vesicalHomem", "vesicalMulher", "vesicalDif"],
 aviso: T("Guia \"Cateterismo vesical\". Na página da Raquel vinha marcado como extra.", "Guía \"Cateterismo vesical\". En la página de Raquel venía marcado como extra."),
 chave: T("Técnica estéril; balão testado antes e insuflado com água bidestilada (nunca soro); homem: pênis a 60–90°, 17–22 cm + 2 cm; mulher: litotomia e tampão vaginal; bolsa abaixo da bexiga e fixação na coxa.", "Técnica estéril; balón probado antes e insuflado con agua bidestilada (nunca solución fisiológica); hombre: pene a 60–90°, 17–22 cm + 2 cm; mujer: litotomía y tapón vaginal; bolsa debajo de la vejiga y fijación en el muslo."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Material de higiene genital, sonda Foley 14 a 20 Fr, bolsa coletora, lidocaína geleia, compressas estéreis (uma fenestrada), luvas estéreis e descartáveis, seringa 10 ml, ampola de água bidestilada, antisséptico, gazes estéreis, fita, óculos.", "Elementos para higiene genital, sonda Foley 14 a 20 Fr, bolsa colectora, lidocaína jalea, compresas estériles (una fenestrada), guantes estériles y descartables, jeringa 10 cc, ampolla de agua bidestilada, solución antiséptica, gasas estériles, tela adhesiva, antiparras.")]],
 [T("Indicações", "Indicaciones"), [
 T("Retenção (permanente), urocultivo (intermitente), lavagem vesical pós-cirurgia de próstata.", "Retención (permanente), urocultivo (intermitente), lavado vesical posquirúrgico de próstata."),
 T("Contraindicações: trauma, reconstrução ou estenose uretral. Complicações: infecção urinária, trauma. Adulto: 12 a 24 Fr.", "Contraindicaciones: trauma, reconstrucción o estenosis uretral. Complicaciones: infección urinaria, trauma. Adultos: 12 a 24 Fr.")
 ]]
 ],
 memo: [[T("testar balão", "probar balón"), ">", T("antissepsia do meato para fora", "asepsia del meato afuera"), ">", T("lubrificar", "lubricar"), ">", T("urina + 2 cm", "orina + 2 cm"), ">", T("balão com água bidestilada", "balón con agua bidestilada"), ">", T("bolsa abaixo", "bolsa abajo")]],
 mapa: { c: T("Sonda|vesical", "Sonda|vesical"), r: [
 { t: T("Homem", "Hombre"), f: ["60–90°", "17–22 cm + 2"] },
 { t: T("Mulher", "Mujer"), f: [T("Litotomia", "Litotomía"), T("Tampão vaginal", "Tapón vaginal")] },
 { t: T("Balão", "Balón"), f: [T("Água bidestilada", "Agua bidestilada"), T("Nunca soro", "Nunca fisiológica")] },
 { t: T("Bolsa", "Bolsa"), f: [T("Abaixo da bexiga", "Debajo de la vejiga"), T("Fixar na coxa", "Fijar en el muslo")] }
 ] },
 guiada: { q: T("Por que o balão da Foley se enche com água bidestilada e não com soro fisiológico?", "¿Por qué el balón de la Foley se llena con agua bidestilada y no con solución fisiológica?"),
 dicas: [T("O que tem o soro além de água?", "¿Qué tiene la solución fisiológica además de agua?"), T("O que acontece quando o sal cristaliza no canal do balão?", "¿Qué pasa cuando la sal cristaliza en el canal del balón?")],
 r: T("O soro cristaliza e pode obstruir o canal, e aí o balão não esvazia na hora de tirar a sonda. Por isso água bidestilada.", "La solución fisiológica cristaliza y puede obstruir el canal, y el balón no se desinfla al retirar la sonda. Por eso agua bidestilada.") },
 quiz: [
 Q("O balão da sonda Foley se infla com:", "El balón de la sonda Foley se infla con:", [["Água bidestilada", "Agua bidestilada"], ["Soro fisiológico", "Solución fisiológica"], ["Ar", "Aire"], ["Lidocaína"]], "O soro fisiológico cristaliza.", "La solución fisiológica cristaliza."),
 Q("No homem, quanto se introduz a sonda?", "En el hombre, ¿cuánto se introduce la sonda?", [["17 a 22 cm até sair urina, e mais 2 cm", "17 a 22 cm hasta que fluya orina, y 2 cm más"], ["5 cm"], ["Até a resistência e parar", "Hasta la resistencia y parar"], ["30 cm"]], "Técnica no homem.", "Técnica en el hombre."),
 Q("Ângulo do pênis para passar a sonda:", "Ángulo del pene para pasar la sonda:", [["60 a 90°"], ["0°"], ["15°"], ["180°"]], "Técnica no homem.", "Técnica en el hombre."),
 Q("Onde vai a bolsa coletora?", "¿Dónde va la bolsa colectora?", [["Abaixo da bexiga", "Por debajo de la vejiga"], ["Acima da bexiga", "Por encima de la vejiga"], ["Na altura do ombro", "A la altura del hombro"], ["Tanto faz", "Es indistinto"]], "Evita o refluxo.", "Evita el reflujo."),
 Q("Onde se fixa a sonda?", "¿Dónde se fija la sonda?", [["Face interna da coxa", "Cara interna del muslo"], ["No abdome", "En el abdomen"], ["Na outra perna, com tração", "En la otra pierna, con tracción"], ["Não se fixa", "No se fija"]], "Sem tração.", "Sin tracción."),
 Q("Na mulher, o que se coloca antes do campo estéril?", "En la mujer, ¿qué se coloca antes del campo estéril?", [["Tampão vaginal com gaze estéril", "Tapón vaginal con gasa estéril"], ["Espéculo", "Espéculo"], ["Compressa quente", "Compresa caliente"], ["Nada", "Nada"]], "Tira-se no final.", "Se retira al final.")
 ],
 termos: [["sonda Foley", "sonda Foley"], ["água bidestilada", "agua bidestilada"], ["litotomia", "litotomía"], ["bolsa coletora", "bolsa colectora"], ["meato", "meato"]],
 erro: T("Encher o balão com soro fisiológico, ou deixar a bolsa acima da bexiga.", "Inflar el balón con solución fisiológica, o dejar la bolsa por encima de la vejiga.")
 },
 {
 id: "balanco", n: "3.3", estudado: "2026-12-10",
 nome: T("Balanço hídrico", "Balance hídrico"), curto: T("Balanço hídrico", "Balance hídrico"),
 sub: T("Entradas, saídas, perdas insensíveis", "Ingresos, egresos, pérdidas insensibles"),
 figuras: ["balancaFig", "balancoContas", "balancoPassos"],
 aviso: T("Guia \"Balanço hídrico\". Na página da Raquel vinha marcado como extra.", "Guía \"Balance Hídrico\". En la página de Raquel venía marcado como extra."),
 chave: T("Balanço = entradas − saídas (positivo, negativo ou neutro), com peso e número de horas. Perdas insensíveis basais 0,5 ml/kg/h, mais febre, taquipneia, suor e intubação.", "Balance = ingresos − egresos (positivo, negativo o neutro), con peso y cantidad de horas. Pérdidas insensibles basales 0,5 ml/kg/h, más fiebre, taquipnea, sudor e intubación."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Folha de BH, instrumental e dispositivos para medir entradas e saídas, luvas, registros, caneta, calculadora.", "Hoja de registro de BH, instrumental y dispositivos para medir ingresos y egresos, guantes no estériles, registros de BIC, lapicera, calculadora.")]],
 [T("Valores", "Valores"), [
 T("Entradas: via oral, água endógena 200 ml (200 a 500), sondas, perfusões IV, cargas de volume.", "Ingresos: vía oral, agua endógena 200 ml (200 a 500), sondas, perfusiones IV, cargas de volumen."),
 T("Saídas: diurese 40–80 ml/h (~1500 ml/dia), fezes 100–200 ml/dia, suor ~100 ml/dia, insensíveis 700–1000 ml/dia (pele 300–400, pulmão ~400).", "Egresos: diuresis 40–80 ml/h (~1500 ml/día), heces 100–200 ml/día, sudor ~100 ml/día, insensibles 700–1000 ml/día (cutáneas 300–400, pulmonares ~400).")
 ]]
 ],
 memo: [[T("entradas", "ingresos"), "–", T("saídas", "egresos"), ">", T("+ / – / neutro", "+ / – / neutro")], [T("basal", "basal"), ">", "0,5 ml/kg/h", "+", T("febre 20/40/60", "fiebre 20/40/60"), "+", T("FR: 4 por 5", "FR: 4 por 5")]],
 mapa: { c: T("Balanço|hídrico", "Balance|hídrico"), r: [
 { t: T("Entradas", "Ingresos"), f: [T("Oral, IV, sondas", "Oral, IV, sondas"), T("Endógena 200 ml", "Endógena 200 ml")] },
 { t: T("Saídas", "Egresos"), f: [T("Diurese 40–80 ml/h", "Diuresis 40–80 ml/h"), T("Insensíveis", "Insensibles")] },
 { t: T("Somar", "Sumar"), f: [T("Febre, taquipneia", "Fiebre, taquipnea"), T("Suor, intubação", "Sudor, intubación")] },
 { t: T("Resultado", "Resultado"), f: [T("Positivo", "Positivo"), T("Negativo / neutro", "Negativo / neutro")] }
 ] },
 guiada: { q: T("Paciente de 70 kg com 39,5 °C. Quanto são as perdas insensíveis por hora?", "Paciente de 70 kg con 39,5 °C. ¿Cuánto son las pérdidas insensibles por hora?"),
 dicas: [T("Comece pela basal: 0,5 ml × kg.", "Empezá por la basal: 0,5 ml × kg."), T("Que faixa de febre é 39,5 °C?", "¿Qué rango de fiebre es 39,5 °C?")],
 r: T("Basal 0,5 × 70 = 35 ml/h; febre de 39–40 °C soma 40 ml/h: total 75 ml/h.", "Basal 0,5 × 70 = 35 ml/h; fiebre de 39–40 °C suma 40 ml/h: total 75 ml/h.") },
 quiz: [
 Q("Perdas insensíveis basais:", "Pérdidas insensibles basales:", [["0,5 ml/kg/h"], ["5 ml/kg/h"], ["1 ml/kg/dia", "1 ml/kg/día"], ["10 ml/h fixos", "10 ml/h fijos"]], "Guia de balanço hídrico.", "Guía de balance hídrico."),
 Q("Paciente com 39,5 °C. Quanto se soma?", "Paciente con 39,5 °C. ¿Cuánto se suma?", [["40 ml por hora"], ["20 ml por hora"], ["60 ml por hora"], ["Nada"]], "38–39: 20; 39–40: 40; 40–41: 60 ml/h.", "38–39: 20; 39–40: 40; 40–41: 60 ml/h."),
 Q("Paciente intubado: quanto se computa?", "Paciente intubado: ¿cuánto se computa?", [["500 ml a cada 24 h (20 ml/h)", "500 ml cada 24 h (20 ml/h)"], ["100 ml/dia", "100 ml/día"], ["1000 ml/h"], ["Nada"]], "Tubo em T: 40 ml/h.", "Tubo en T: 40 ml/h.", 1),
 Q("Balanço positivo significa:", "Balance positivo significa:", [["Entradas maiores que saídas", "Ingresos mayores que egresos"], ["Saídas maiores que entradas", "Egresos mayores que ingresos"], ["Entradas iguais às saídas", "Ingresos iguales a egresos"], ["Diurese normal", "Diuresis normal"]], "Considerações gerais.", "Consideraciones generales."),
 Q("Diurese habitual segundo a guia:", "Diuresis habitual según la guía:", [["40 a 80 ml/h"], ["5 a 10 ml/h"], ["200 ml/h"], ["1000 ml/h"]], "~1500 ml/dia.", "~1500 ml/día."),
 Q("Taquipneia no balanço hídrico:", "Taquipnea en el balance hídrico:", [["+4 ml/h a cada 5 respirações acima de 20", "+4 ml/h por cada 5 respiraciones por encima de 20"], ["+20 ml/h fixos", "+20 ml/h fijos"], ["+1 ml por respiração", "+1 ml por respiración"], ["Não se soma", "No se suma"]], "Guia de balanço hídrico.", "Guía de balance hídrico.", 1)
 ],
 termos: [["balanço hídrico", "balance hídrico"], ["entradas / saídas", "ingresos / egresos"], ["perdas insensíveis", "pérdidas insensibles"], ["diurese", "diuresis"]],
 erro: T("Esquecer as perdas insensíveis (ou o ajuste por febre e taquipneia) e não registrar o peso e as horas do balanço.", "Olvidar las pérdidas insensibles (o el ajuste por fiebre y taquipnea) y no registrar el peso y las horas del balance.")
 }
 ];

 const cartoes = temas.flatMap(t => t.quiz.map(q => [t.id, 0, q.q, q.o[0] + ". " + q.e]));

 return {
 figuras, cartoes,
 unidade: {
 id: "sondas",
 nome: T("Sondas e balanço hídrico", "Sondas y balance hídrico"),
 curto: T("Sondas", "Sondas"),
 fonte: T("Guias do Laboratório de Habilidades Clínicas (IPC 2026), via página de estudo da Raquel", "Guías del Laboratorio de Habilidades Clínicas (IPC 2026), vía la página de estudio de Raquel"),
 temas,
 pendentes: [],
 nota: null
 }
 };
});
