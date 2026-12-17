/* IPC (2º ano), unidade 2: oxigenoterapia, ECG, signos vitales y vía periférica. Criado em 16/12/2026 pelo Claude do Pedro.
 Fonte: página de estudo "IPC: paso a paso de las guías" da Raquel (guias da pasta GUÍAS, IPC 2026). Conhecimento geral vai marcado. Cartões: gerados do quiz, só acrescentar no fim. */
window.registrarUnidade("ipc", "procedimentos", 2, (T, U, H) => {
 const { tx, g, svg, passos, tabela, v } = H;
 const AV = H.AVISO;
 const GEN = T(" (conhecimento geral)", " (conocimiento general)");
 const Q = (pt, es, ops, ept, ees, d) => ({ q: T(pt, es), o: ops.map(x => T(x[0], x[1] == null ? x[0] : x[1])), c: 0, e: T(ept, ees), d });
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}.sv .t-rd{fill:var(--rd)}.sv .t-gr{fill:var(--gr)}</style>`;

 const figuras = {
 /* 2.1 oxigenoterapia */
 oxigenioPassos: () => passos(T("Administração de oxigênio", "Administración de oxígeno"), [
 T("Lavado de mãos", "Lavado de manos"), T("Preparar o equipamento antes de entrar no quarto", "Preparar el equipo antes de entrar a la habitación"), T("Identificar o paciente (nome e pulseira)", "Identificar al paciente (nombre y pulsera)"),
 T("Informar paciente e família; preservar intimidade", "Informar al paciente y familia; preservar intimidad"), T("Posição Fowler", "Posición fowler"),
 T("Manômetro na tomada de O2 e frasco umidificador com água destilada", "Manómetro en la toma de O2 y frasco humidificador con agua destilada"),
 T("Conectar cânula ou máscara ao umidificador e regular o fluxo prescrito", "Conectar cánula nasal o máscara al humidificador y regular el flujo prescrito"),
 T("Se for sonda nasal: medir nariz → lóbulo da orelha e introduzir essa distância", "Si es sonda nasal: medir nariz → lóbulo de la oreja e introducir esa distancia"),
 T("Colocar o sistema sem pressionar rosto, orelhas e nariz (gaze nas zonas de atrito)", "Colocar el sistema sin presiones excesivas en cara, orejas y nariz (gasas en zonas de roce)"),
 T("Controlar sinais vitais, incluindo a saturação", "Controlar signos vitales, incluida la saturación"), T("Acomodar o paciente e descartar o material", "Acondicionar al paciente y desechar el material"),
 T("Lavado de mãos", "Lavado de manos"), T("Registrar com horário", "Registrar con horario")
 ], T("Guia \"Oxigenoterapia\", tabela procedimento/justificativa.", "Guía \"Oxigenoterapia\", tabla Procedimiento/Justificación.")),
 dispositivos: () => tabela(T("Baixo e alto fluxo", "Bajo y alto flujo"), [T("Dispositivos", "Dispositivos"), T("O que significa", "Qué significa")], [
 [T("Baixo fluxo", "Bajo flujo"), v.tx(T("Cânula nasal, máscara simples, máscara de reinalação parcial, máscara sem reinalação", "Cánula nasal, máscara simple, máscara de reinhalación parcial, máscara sin reinhalación")), v.tx(T("Parte do ar inspirado é ambiente", "Parte del aire inspirado es ambiental"))],
 [T("Alto fluxo", "Alto flujo"), v.tx(T("Máscara de Venturi", "Máscara de Venturi")), v.tx(T("O dispositivo fornece todo o gás inspirado", "Aporta todo el gas inspirado"))],
 [T("Hipoxemia", "Hipoxemia"), v.tx(T("PaO2 < 60 mmHg e saturação < 93%", "PaO2 < 60 mmHg y saturación < 93%")), v.tx(T("Pouco O2 no sangue; ar ambiente tem 21%", "Poco O2 en sangre; el aire ambiente tiene 21%"))],
 [T("Hipóxia", "Hipoxia"), v.tx(T("Menos O2 nos tecidos", "Menos O2 en los tejidos")), v.tx(T("Pode haver hipóxia sem hipoxemia", "Puede haber hipoxia sin hipoxemia"))]
 ], T("Cubra e diga os dispositivos e o que cada termo quer dizer.", "Cubrí y decí los dispositivos y qué quiere decir cada término."), null, T("Guia \"Oxigenoterapia\". ", "Guía \"Oxigenoterapia\". ") + AV),
 /* 2.2 ECG */
 ecgPassos: () => passos(T("ECG de 12 derivações", "ECG de 12 derivaciones"), [
 T("Identificar o paciente (sobrenome, nome e nº de história: pelo menos 2 dados)", "Identificar al paciente (apellido, nombre y nº de historia clínica: al menos 2 datos)"), T("Avaliar se pode seguir instruções e ficar imóvel em decúbito dorsal", "Evaluar si puede seguir instrucciones y permanecer inmóvil en decúbito supino"),
 T("Lavado de mãos", "Lavado de manos"), T("Preparar o equipamento", "Preparar el equipo"), T("Identificar o paciente (perguntar nome e sobrenome)", "Identificar al paciente (preguntar nombre y apellido)"), T("Informar e explicar", "Informar y explicar"),
 T("Decúbito dorsal na maca", "Decúbito supino en la camilla"), T("Descobrir tórax, punhos e tornozelos com privacidade; tirar objetos de metal", "Descubrir torso, muñecas y tobillos con privacidad; retirar objetos de metal"),
 T("Limpar com algodão e álcool 70% onde vão os eletrodos", "Limpiar con algodón y alcohol 70% donde van los electrodos"),
 T("Periféricas em sentido horário: vermelho MSD, amarelo MSE, verde MIE, preto MID", "Periféricas en sentido horario: rojo MSD, amarillo MSI, verde MII, negro MID"),
 T("Precordiais V1 a V6 pelos reparos anatômicos (se preciso V3R, V4R, V7–V9)", "Precordiales V1 a V6 por reparos anatómicos (si hace falta V3R, V4R, V7–V9)"),
 T("Ligar à tomada e afastar objetos metálicos", "Conectar a la corriente y alejar objetos metálicos"), T("Ligar e calibrar: 25 mm/s e 1 mV", "Encender y calibrar: 25 mm/s y 1 mV"),
 T("Depois das 12 derivações + DII longo: desligar e ordenar os cabos", "Después de las 12 derivaciones + DII largo: apagar, desconectar y ordenar los cables"), T("Identificar o ECG com o nome do paciente", "Identificar el ECG con nombre y apellido"),
 T("Toalhas de papel para tirar o álcool", "Toallas de papel al paciente para retirar el alcohol"), T("Lavado de mãos", "Lavado de manos"), T("Registrar na história clínica", "Registrar en la historia clínica")
 ], T("Guia \"Eletrocardiograma\". A guia volta a numerar do 1 depois do passo 15; aqui seguem 16, 17 e 18.", "Guía \"Electrocardiograma\". La guía vuelve a numerar desde 1 después del paso 15; acá siguen 16, 17 y 18.")),
 torax: () => {
 const pre = [[1, 147, 118], [2, 173, 118], [3, 189, 129], [4, 205, 141], [5, 236, 141], [6, 256, 141]];
 const lim = [["MSD", "#d7263d", 40, 40, "#fff"], [T("MSE", "MSI"), "#f2c014", 300, 40, "#222"], [T("MIE", "MII"), "#2e9b4f", 300, 282, "#fff"], ["MID", "#111", 40, 282, "#fff"]];
 let s = ESTILO + `<path d="M75 60 Q170 22 265 60 L277 72 Q287 160 265 272 L75 272 Q53 160 63 72 Z" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M170 46 V172" stroke="var(--ink)" stroke-width="5" opacity=".3" stroke-linecap="round"/>`;
 s += g("pre dir", `<path d="M70 118 H272" stroke="var(--ink)" stroke-dasharray="4 5" opacity=".45"/><path d="M70 141 H276" stroke="var(--ink)" stroke-dasharray="4 5" opacity=".45"/>` + tx(72, 113, T("4º EIC", "4º EIC"), { c: "mut" }) + tx(72, 158, T("5º EIC", "5º EIC"), { c: "mut" }) +
 [[205, T("LMC", "LMC"), 214], [236, "LAA", 200], [256, "LAM", 228]].map(([x, t, y]) => `<path d="M${x + 10} 150 V${y - 12}" stroke="var(--ink)" stroke-dasharray="3 4" opacity=".45"/>` + tx(x + 10, y, t, { a: "middle", c: "mut" })).join(""));
 pre.forEach(([n, x, y]) => { s += g("pre", `<circle cx="${x + 10}" cy="${y}" r="10" fill="#d4512a"/>` + tx(x + 10, y + 4.5, "V" + n, { a: "middle" }).replace("<text", '<text fill="#fff" style="font-size:9px"')); });
 s += g("dir", `<circle cx="120" cy="141" r="10" fill="#7a4a8c"/>` + tx(120, 145.5, "V4R", { a: "middle" }).replace("<text", '<text fill="#fff" style="font-size:8px"') + `<circle cx="146" cy="129" r="10" fill="#7a4a8c"/>` + tx(146, 133.5, "V3R", { a: "middle" }).replace("<text", '<text fill="#fff" style="font-size:8px"') + tx(170, 236, T("V7 a V9: 5º EIC esquerdo, nas costas", "V7 a V9: 5º EIC izquierdo, en la espalda"), { a: "middle", c: "t-vi" }));
 lim.forEach(([t, c, x, y, f]) => { s += g("per", `<circle cx="${x}" cy="${y}" r="19" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/>` + tx(x, y + 4, t, { a: "middle" }).replace("<text", `<text fill="${f}" style="font-size:10px"`)); });
 s += g("per", `<path d="M78 24 Q170 4 262 24" fill="none" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ah-ink)"/><path d="M318 72 Q328 160 318 250" fill="none" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ah-ink)"/><path d="M262 300 Q170 310 78 300" fill="none" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ah-ink)"/>`);
 return U.estados(T("Onde vão os 10 eletrodos", "Dónde van los 10 electrodos"), svg(314, T("Tórax visto de frente com V1 a V6 e os quatro eletrodos dos membros em sentido horário: vermelho, amarelo, verde e preto", "Tórax visto de frente con V1 a V6 y los cuatro electrodos de los miembros en sentido horario: rojo, amarillo, verde y negro"), s), [
 { id: "per", r: T("Membros", "Miembros"), d: T("Sentido horário a partir do braço direito: <b>vermelho MSD → amarelo MSE → verde MIE → preto MID</b>. Pinças na face anterior dos punhos; nas pernas, dois dedos acima do maléolo medial. O paciente está de frente: a esquerda dele fica à direita do desenho.", "Sentido horario desde el brazo derecho: <b>rojo MSD → amarillo MSI → verde MII → negro MID</b>. Pinzas en la cara anterior de las muñecas; en MMII, dos dedos por encima del maléolo medial. El paciente está de frente: su izquierda queda a la derecha del dibujo.") },
 { id: "pre", r: "V1–V6", d: T("<b>V1</b> 4º EIC direito, paraesternal · <b>V2</b> 4º EIC esquerdo, paraesternal · <b>V3</b> entre V2 e V4 · <b>V4</b> 5º EIC esquerdo, linha medioclavicular · <b>V5</b> 5º EIC, axilar anterior · <b>V6</b> 5º EIC, axilar média.", "<b>V1</b> 4º EIC derecho, paraesternal · <b>V2</b> 4º EIC izquierdo, paraesternal · <b>V3</b> entre V2 y V4 · <b>V4</b> 5º EIC izquierdo, línea medioclavicular · <b>V5</b> 5º EIC, axilar anterior · <b>V6</b> 5º EIC, axilar media.") },
 { id: "dir", r: T("Direitas e posteriores", "Derechas y posteriores"), d: T("<b>V4R</b> 5º EIC direito, medioclavicular · <b>V3R</b> entre V1 e V4R · <b>V7</b> 5º EIC esquerdo, axilar posterior · <b>V8</b> entre V7 e V9 · <b>V9</b> paravertebral.", "<b>V4R</b> 5º EIC derecho, medioclavicular · <b>V3R</b> entre V1 y V4R · <b>V7</b> 5º EIC izquierdo, axilar posterior · <b>V8</b> entre V7 y V9 · <b>V9</b> paravertebral.") }
 ], { cap: T("10 eletrodos: 4 nos membros e 6 no tórax. LMC linha medioclavicular, LAA axilar anterior, LAM axilar média. ", "10 electrodos: 4 en los miembros y 6 en el tórax. LMC línea medioclavicular, LAA axilar anterior, LAM axilar media. ") + AV });
 },
 ondas: () => {
 let gr = "";
 for (let x = 20; x <= 340; x += 8) gr += `<line x1="${x}" y1="20" x2="${x}" y2="130" stroke="#d4512a" stroke-opacity="${(x - 20) % 40 ? 0.12 : 0.3}"/>`;
 for (let y = 20; y <= 130; y += 8) gr += `<line x1="20" y1="${y}" x2="340" y2="${y}" stroke="#d4512a" stroke-opacity="${(y - 20) % 40 ? 0.12 : 0.3}"/>`;
 const br = (x1, x2, y, c, t, on) => g(on, `<path d="M${x1} ${y - 5}V${y}H${x2}V${y - 5}" fill="none" stroke="var(--${c})" stroke-width="2.4"/>` + tx((x1 + x2) / 2, y + 15, t, { a: "middle", c: "t-" + c }));
 const lb = (x, y, t, on) => g(on, tx(x, y, t, { a: "middle" }));
 const fill = (d, c, on) => g("", `<path d="${d}" fill="var(--${c})" opacity=".3"/>`, on);
 const corpo = ESTILO + gr + fill("M50 110Q65 82 80 110Z", "bl", "p") + fill("M102 110L106 117L114 36L122 126L128 110Z", "rd", "qrs") + fill("M160 110Q185 64 210 110Z", "vi", "t") +
 `<path d="M20 110H50Q65 82 80 110H102L106 117L114 36L122 126L128 110H160Q185 64 210 110H232Q244 98 256 110H340" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>` +
 lb(65, 88, "P", "") + lb(101, 132, "Q", "") + lb(114, 31, "R", "") + lb(126, 142, "S", "") + lb(185, 76, "T", "") + lb(244, 96, "U", "") +
 br(50, 106, 160, "bl", "PR", "pr tudo") + br(106, 128, 160, "rd", "QRS", "qrs tudo") + br(128, 160, 160, "vi", "ST", "st tudo") + br(106, 210, 190, "gr", "QT", "qt tudo") +
 g("", `<rect x="300" y="20" width="8" height="8" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="300" y="20" width="40" height="40" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>` + tx(294, 30, "1 mm = 0,04 s", { a: "end" }) + tx(294, 46, "5 mm = 0,20 s", { a: "end" }), "pap");
 return U.estados(T("Ondas e intervalos", "Ondas e intervalos"), svg(208, T("Um batimento no ECG com as ondas P, Q, R, S, T e U e os intervalos PR, QRS, segmento ST e QT", "Un latido del ECG con las ondas P, Q, R, S, T y U y los intervalos PR, QRS, segmento ST y QT"), corpo), [
 { id: "p", r: "P", d: T("<b>Onda P</b>: despolarização atrial (dura menos de 0,12 s" + GEN + ").", "<b>Onda P</b>: despolarización auricular (dura menos de 0,12 s" + GEN + ").") },
 { id: "pr", r: "PR", d: T("<b>Intervalo PR</b>: do início da P ao início do QRS, <b>0,12 a 0,20 s</b>. É o tempo do impulso dos átrios aos ventrículos, passando pelo nó AV (definição: conhecimento geral). A guia escreve \"3 a 4 mm\", mas a 25 mm/s 0,20 s são 5 mm: confirmar.", "<b>Intervalo PR</b>: del inicio de la P al inicio del QRS, <b>0,12 a 0,20 s</b>. Es el tiempo del impulso de aurículas a ventrículos, por el nodo AV (definición: conocimiento general). La guía escribe \"3 a 4 mm\", pero a 25 mm/s 0,20 s son 5 mm: confirmar.") },
 { id: "qrs", r: "QRS", d: T("<b>QRS</b>: despolarização ventricular. Q primeira onda negativa, R primeira positiva, S negativa depois da R. Dura <b>menos de 0,12 s</b>" + GEN + ".", "<b>QRS</b>: despolarización ventricular. Q primera onda negativa, R primera positiva, S negativa después de la R. Dura <b>menos de 0,12 s</b>" + GEN + ".") },
 { id: "st", r: "ST", d: T("<b>Segmento ST</b>: do fim do QRS ao início da T; normalmente na linha de base (isoelétrico)" + GEN + ".", "<b>Segmento ST</b>: del final del QRS al inicio de la T; normalmente en la línea de base (isoeléctrico)" + GEN + ".") },
 { id: "t", r: "T", d: T("<b>Onda T</b>: repolarização ventricular. A <b>U</b> às vezes aparece, com FC baixa.", "<b>Onda T</b>: repolarización ventricular. La <b>U</b> a veces aparece, con FC baja.") },
 { id: "qt", r: "QT", d: T("<b>Intervalo QT</b>: do início do QRS ao fim da T, <b>0,35 a 0,43 s</b>. Encurta quando a FC sobe" + GEN + ".", "<b>Intervalo QT</b>: del inicio del QRS al final de la T, <b>0,35 a 0,43 s</b>. Se acorta cuando sube la FC" + GEN + ".") },
 { id: "pap", r: T("Papel", "Papel"), d: T("A <b>25 mm/s</b>: quadrinho de 1 mm = <b>0,04 s</b>; quadrado grande de 5 mm = <b>0,20 s</b>; 1 mV = 10 mm de altura. FC ≈ 300 ÷ quadrados grandes entre duas R" + GEN + ".", "A <b>25 mm/s</b>: cuadro chico de 1 mm = <b>0,04 s</b>; cuadro grande de 5 mm = <b>0,20 s</b>; 1 mV = 10 mm de alto. FC ≈ 300 ÷ cuadros grandes entre dos R" + GEN + ".") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Da guia: P, QRS, T, U, PR 0,12–0,20 s e QT 0,35–0,43 s. Tira longa de DII, sobretudo em arritmias.", "De la guía: P, QRS, T, U, PR 0,12–0,20 s y QT 0,35–0,43 s. Tira larga de DII, sobre todo en arritmias.") }
 ], { cap: T("Um batimento normal sobre papel milimetrado, sem escala real. ", "Un latido normal sobre papel milimetrado, sin escala real. ") + AV });
 },
 /* 2.3 sinais vitais */
 fcPassos: () => passos(T("Frequência cardíaca (pulso)", "Frecuencia cardíaca (pulso)"), [
 T("Lavado de mãos", "Lavado de manos"), T("Preparar o equipamento", "Preparar el equipo"), T("Identificar o paciente (nome e pulseira)", "Identificar al paciente (nombre y pulsera)"), T("Informar (a ansiedade altera a FC)", "Informar (la ansiedad puede alterar la FC)"),
 T("Posição que permita o pulso radial e o apical", "Posición que permita el pulso radial y apical"), T("Pedir que relaxe e não fale", "Pedir que se relaje y no hable"),
 T("Localizar a artéria com 2 ou 3 dedos sobre um plano ósseo; nunca o polegar", "Localizar la arteria con 2 o 3 dedos sobre un plano óseo; nunca el pulgar"), T("Contar 60 segundos: frequência, ritmo, força e tensão", "Contar 60 segundos: frecuencia, ritmo, fuerza y tensión"),
 T("Acomodar o paciente", "Acondicionar al paciente"), T("Lavado de mãos", "Lavado de manos"), T("Registrar e assinar (data, hora, observações)", "Registrar y firmar (fecha, hora, observaciones)")
 ]),
 taPassos: () => passos(T("Pressão arterial", "Tensión arterial"), [
 T("Lavado de mãos", "Lavado de manos"), T("Preparar o equipamento e desinfetar as olivas", "Preparar el equipo y desinfectar las olivas"), T("Informar paciente e família", "Informar al paciente y familia"),
 T("Deitado ou sentado, braço estendido e apoiado, sem roupa apertando", "Acostado o sentado, brazo extendido y apoyado, sin ropa que presione"), T("Escolher o manguito do tamanho certo", "Elegir el manguito del tamaño adecuado"),
 T("Escolher o braço: não onde há soro, cateter, fístula AV ou cirurgia de braço ou mama", "Elegir el brazo: no en un miembro con suero o catéter, fístula AV o cirugía de brazo o mama"),
 T("Manguito 2 cm acima da prega do cotovelo, câmara sobre a artéria umeral", "Manguito 2 cm por encima del pliegue del codo, cámara sobre la arteria humeral"), T("Olivas inclinadas para a frente", "Olivas inclinadas hacia adelante"),
 T("Estetoscópio sobre a braquial, seguro com indicador e médio, não sob o manguito", "Estetoscopio sobre la braquial, sostenido con índice y medio, no debajo del manguito"), T("Fechar a válvula", "Cerrar la válvula"),
 T("Insuflar rápido até 30 mmHg acima de onde some o pulso (método palpatório)", "Insuflar rápido hasta 30 mmHg por encima de donde desaparece el pulso (método palpatorio)"),
 T("Abrir a válvula devagar", "Abrir la válvula lentamente"), T("1º ruído de Korotkoff = sistólica", "1er ruido de Korotkoff = sistólica"), T("Desaparecimento do som (5º ruído) = diastólica no adulto", "Desaparición del sonido (5º ruido) = diastólica en el adulto"),
 T("Esvaziar rápido e tirar o manguito", "Vaciar rápido y retirar el manguito"), T("Acomodar o paciente", "Acomodar al paciente"), T("Se repetir: esperar 1 minuto", "Si se repite: esperar 1 minuto"), T("Lavado de mãos", "Lavado de manos"), T("Registrar e assinar (ex.: 120/70 mmHg)", "Registrar y firmar (ej.: 120/70 mmHg)")
 ]),
 frTempPassos: () => passos(T("Respiração e temperatura axilar", "Respiración y temperatura axilar"), [
 T("FR: não avisar que vai contar a respiração (o paciente muda o ritmo)", "FR: no avisar que se controla la respiración (el paciente la modifica)"),
 T("FR: braço flexionado sobre o abdome; pulso 1 min e FR 1 min sem mudar a pressão no punho", "FR: brazo flexionado sobre el abdomen; pulso 1 min y FR 1 min sin cambiar la presión sobre la muñeca"),
 T("FR: contar 1 minuto (ritmo, profundidade, ruídos e esforço)", "FR: contar 1 minuto (ritmo, profundidad, ruidos y esfuerzo)"),
 T("Temp.: verificar que a axila esteja seca (a umidade baixa a leitura)", "Temp.: verificar que la axila esté seca (la humedad baja la lectura)"),
 T("Temp.: sensor contra a pele da axila, braço apertado contra o tórax", "Temp.: sensor contra la piel de la axila, brazo apretado contra el tórax"),
 T("Temp.: esperar o alarme (~1 min no digital)", "Temp.: esperar la alarma (~1 min en el digital)"),
 T("Temp.: desinfetar com álcool 70%, girando, do corpo para o bulbo", "Temp.: desinfectar con alcohol 70%, rotatorio, desde el cuerpo hacia el bulbo")
 ], T("Só os passos próprios de cada técnica; o começo e o fim (lavado, identificar, registrar) são iguais aos do pulso.", "Solo los pasos propios de cada técnica; el inicio y el final (lavado, identificar, registrar) son iguales a los del pulso.")),
 valores: () => tabela(T("Valores normais do adulto", "Valores normales del adulto"), [T("Normal", "Normal"), T("Fora do normal", "Fuera de lo normal")], [
 ["FC", v.tx(T("60 a 100 (média 70)", "60 a 100 (promedio 70)")), v.tx(T("< 60 bradicardia · > 100 taquicardia", "< 60 bradicardia · > 100 taquicardia"))],
 ["FR", v.tx(T("12 a 20 por minuto", "12 a 20 por minuto")), v.tx(T("fora dessa faixa", "fuera de ese rango"))],
 [T("Temp. axilar", "Temp. axilar"), v.tx("35,5 a 37 °C"), v.tx(T("37,1–37,9 febrícula · > 38 febre", "37,1–37,9 febrícula · > 38 fiebre"))],
 [T("Bucal / retal", "Bucal / rectal"), v.tx(T("bucal +0,5 °C · retal até +1 °C", "bucal +0,5 °C · rectal hasta +1 °C")), v.tx(T("em relação à axilar", "respecto de la axilar"))],
 [T("Pulso apical", "Pulso apical"), v.tx(T("5º EIC esquerdo, linha do mamilo", "5º EIC izquierdo, línea del pezón")), v.tx(T("em repouso (esperar 5 min se esteve ativo)", "en reposo (esperar 5 min si estuvo activo)"))]
 ], T("Cubra e diga o normal e o anormal de cada sinal.", "Cubrí y decí lo normal y lo anormal de cada signo."), null, T("Guia \"Controle de sinais vitais\". ", "Guía \"Control de Signos Vitales\". ") + AV),
 /* 2.4 vía periférica */
 viaPassos: () => passos(T("Acesso venoso periférico", "Vía periférica"), [
 T("Lavado de mãos", "Lavarse las manos"), T("Preparar o equipamento antes de entrar", "Preparar el equipo antes de entrar a la habitación"), T("Identificar o paciente", "Identificar al paciente"), T("Informar paciente e família", "Informar al paciente y familia"),
 T("Posição cômoda conforme a zona", "Posición cómoda según la zona de punción"), T("Escolher zona, veia e cateter (conforme solução, ritmo e veias)", "Seleccionar zona, vena y catéter (según la solución, el ritmo y las venas)"),
 T("Descartador acessível, sem passar por cima do material estéril nem do paciente", "Descartador accesible, sin pasar por encima del material estéril ni del paciente"), T("Proteger a roupa de cama", "Proteger la ropa de cama"),
 T("Garrote 15 a 20 cm acima; palpar com indicador e médio", "Lazo 15 a 20 cm por encima; palpar con índice y medio"), T("Luvas e óculos de proteção", "Guantes y antiparras"),
 T("Desinfetar em círculos de dentro para fora", "Desinfectar en círculos de adentro hacia afuera"), T("Fixar a veia esticando a pele com o polegar", "Fijar la vena estirando la piel con el pulgar"),
 T("Punção: bisel para cima, 30–45°; ao sentir resistência, baixar a 15–20°; refluxo no canhão", "Punción: bisel arriba, 30–45°; al sentir resistencia, bajar a 15–20°; reflujo en el cono"),
 T("Soltar o garrote e tirar o mandril comprimindo a veia acima", "Soltar el lazo y retirar el mandril comprimiendo la vena por encima"), T("Conectar o equipo rápido", "Conectar la tubuladura rápido"),
 T("Abrir o regulador e testar o retorno venoso baixando a solução", "Abrir el regulador y comprobar el retorno venoso bajando la solución"), T("Fixar (fita em Y ou curativo transparente)", "Fijar (tubuladura en Y o apósito transparente)"),
 T("Regular o gotejamento com relógio", "Regular el goteo con el reloj"), T("Rotular: data e hora, nº de cateter e de equipo, assinatura", "Rotular: fecha y hora, nº de catéter y de tubuladura, firma"),
 T("Acomodar o paciente", "Acondicionar al paciente"), T("Descartar o material sem reencapar o mandril", "Desechar el material sin encapuchar el mandril"), T("Lavado de mãos", "Lavarse las manos"), T("Registrar e assinar na HC", "Registrar y firmar en la HC")
 ], T("Guia \"Colocação de via periférica\". O passo 13 vem da tabela do caso da mesma guia.", "Guía \"Colocación de vía periférica\". El paso 13 sale de la tabla del caso de la misma guía.")),
 viaAngulo: () => {
 const px = 196, py = 78, L = 150;
 const linha = (a, on, cor, tr) => { const r = a * Math.PI / 180, ex = px - L * Math.cos(r), ey = py - L * Math.sin(r), ar = 58, ax = px - ar * Math.cos(r), ay = py - ar * Math.sin(r), m = r / 2;
 return g(on, `<line x1="${px + 14 * Math.cos(r)}" y1="${py + 14 * Math.sin(r)}" x2="${ex}" y2="${ey}" stroke="var(--${cor})" stroke-width="5" stroke-linecap="round"${tr ? ' stroke-dasharray="9 6"' : ""}/><path d="M${px - ar} ${py} A${ar} ${ar} 0 0 1 ${ax} ${ay}" fill="none" stroke="var(--${cor})" stroke-width="2"/>` + tx(px - (ar + 36) * Math.cos(m), py - (ar + 36) * Math.sin(m) + 6, a + "°", { a: "middle", c: "t-" + cor })); };
 const corpo = ESTILO + `<rect x="10" y="100" width="340" height="24" rx="12" class="f-bl" opacity=".35"/><line x1="10" y1="${py}" x2="350" y2="${py}" stroke="var(--ink)" stroke-width="2"/>` +
 tx(346, py - 7, T("pele", "piel"), { a: "end", c: "mut" }) + tx(346, 117, T("veia", "vena"), { a: "end", c: "mut" }) + linha(40, "ent", "vi") + linha(18, "bx", "gr", 1) +
 g("bx", `<circle cx="226" cy="108" r="9" fill="var(--rd)"/>` + tx(240, 146, T("refluxo no canhão", "reflujo en el cono"), { c: "t-rd" }));
 return U.estados(T("Os dois ângulos do cateter", "Los dos ángulos del catéter"), svg(154, T("O cateter entra a 30 a 45 graus e, ao sentir resistência, baixa para 15 a 20 graus para perfurar a veia", "El catéter entra a 30 a 45 grados y, al sentir resistencia, baja a 15 a 20 grados para perforar la vena"), corpo), [
 { id: "ent", r: T("Entrar: 30–45°", "Entrar: 30–45°"), d: T("Cateter paralelo à veia, <b>bisel para cima</b>, a <b>30–45°</b>, avançando até sentir resistência.", "Catéter paralelo a la vena, <b>bisel hacia arriba</b>, a <b>30–45°</b>, avanzando hasta sentir resistencia.") },
 { id: "bx", r: T("Baixar: 15–20°", "Bajar: 15–20°"), d: T("Ao sentir resistência, <b>baixar a 15–20°</b> e perfurar a parede suavemente: aparece o <b>refluxo no canhão</b>. Depois soltar o garrote e tirar o mandril comprimindo a veia acima.", "Al sentir resistencia, <b>bajar a 15–20°</b> y perforar suavemente: aparece el <b>reflujo en el cono</b>. Después soltar el lazo y retirar el mandril comprimiendo la vena por encima.") }
 ], { cap: T("Do caso da guia. ", "Del caso de la guía. ") + AV });
 }
 };

 const temas = [
 {
 id: "oxigenio", n: "2.1", estudado: "2026-12-10",
 nome: T("Oxigenoterapia", "Oxigenoterapia"), curto: T("Oxigenoterapia", "Oxigenoterapia"),
 sub: T("13 passos, baixo e alto fluxo, hipoxemia", "13 pasos, bajo y alto flujo, hipoxemia"),
 figuras: ["oxigenioPassos", "dispositivos"],
 aviso: T("Guia \"Oxigenoterapia\". O Score de TAL e as fotos dos dispositivos estão em imagens da guia e não entraram.", "Guía \"Oxigenoterapia\". El Score de TAL y las fotos de los dispositivos están en imágenes de la guía y no entraron."),
 chave: T("Fowler, umidificador com água destilada, fluxo prescrito, sem pressionar o rosto, controlar a saturação. Venturi é alto fluxo; cânula e máscaras simples são baixo fluxo.", "Fowler, humidificador con agua destilada, flujo prescrito, sin presionar la cara, controlar la saturación. Venturi es alto flujo; cánula y máscaras simples son bajo flujo."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Máscara ou cânula nasal (conforme a concentração), oxigênio central ou cilindro com fluxômetro, frasco umidificador, água destilada.", "Máscara de O2 o cánula nasal (según la concentración), oxígeno central o tubo con flujómetro, frasco humidificador, agua destilada.")]],
 [T("Conceitos", "Conceptos"), [
 T("Ar ambiente: 21% de O2.", "Aire ambiente: 21% de O2."),
 T("Hipoxemia: PaO2 < 60 mmHg e saturação < 93%. Hipóxia: menos O2 nos tecidos; pode haver hipóxia sem hipoxemia.", "Hipoxemia: PaO2 < 60 mmHg y saturación < 93%. Hipoxia: menos O2 en los tejidos; puede haber hipoxia sin hipoxemia."),
 T("Objetivos: tratar a hipoxemia evitando a hipóxia tecidual e diminuir o trabalho respiratório e miocárdico.", "Objetivos: tratar la hipoxemia evitando la hipoxia tisular, disminuir el trabajo respiratorio y el miocárdico."),
 T("Umidificar evita ressecar a via aérea e fluidifica as secreções.", "Humidificar evita resecar la vía aérea y fluidifica las secreciones.")
 ]]
 ],
 memo: [["Fowler", ">", T("umidificador + água destilada", "humidificador + agua destilada"), ">", T("fluxo prescrito", "flujo prescrito"), ">", T("sem pressão no rosto", "sin presión en la cara"), ">", T("saturação", "saturación"), ">", T("registrar hora", "registrar hora")],
 ["Venturi", ">", T("alto fluxo", "alto flujo"), "·", T("cânula, máscaras", "cánula, máscaras"), ">", T("baixo fluxo", "bajo flujo")]],
 mapa: { c: T("Oxigeno-|terapia", "Oxigeno-|terapia"), r: [
 { t: T("Preparo", "Preparación"), f: ["Fowler", T("Umidificador", "Humidificador")] },
 { t: T("Baixo fluxo", "Bajo flujo"), f: [T("Cânula nasal", "Cánula nasal"), T("Máscaras simples", "Máscaras simples")] },
 { t: T("Alto fluxo", "Alto flujo"), f: ["Venturi", T("Todo o gás", "Todo el gas")] },
 { t: T("Conceitos", "Conceptos"), f: [T("Hipoxemia < 60 mmHg", "Hipoxemia < 60 mmHg"), T("Hipóxia: tecido", "Hipoxia: tejido")] }
 ] },
 guiada: { q: T("Por que o O2 passa por um frasco com água destilada antes de chegar ao paciente?", "¿Por qué el O2 pasa por un frasco con agua destilada antes de llegar al paciente?"),
 dicas: [T("O gás da rede é seco ou úmido?", "¿El gas de la red es seco o húmedo?"), T("O que acontece com a mucosa e as secreções?", "¿Qué pasa con la mucosa y las secreciones?")],
 r: T("O O2 medicinal é seco; o umidificador evita ressecar a via aérea e fluidifica as secreções.", "El O2 medicinal es seco; el humidificador evita resecar la vía aérea y fluidifica las secreciones.") },
 quiz: [
 Q("Qual é um dispositivo de alto fluxo?", "¿Cuál es un dispositivo de alto flujo?", [["Máscara de Venturi"], ["Cânula nasal", "Cánula nasal"], ["Máscara simples", "Máscara simple"], ["Máscara sem reinalação", "Máscara sin reinhalación"]], "A guia põe Venturi em alto fluxo.", "La guía pone Venturi en alto flujo."),
 Q("Posição do paciente em oxigenoterapia:", "Posición del paciente en oxigenoterapia:", [["Fowler"], ["Trendelenburg"], ["Decúbito ventral", "Decúbito prono"], ["Litotomia", "Litotomía"]], "Tabela de técnica.", "Tabla de técnica."),
 Q("O frasco umidificador leva:", "El frasco humidificador lleva:", [["Água destilada", "Agua destilada"], ["Soro fisiológico", "Solución fisiológica"], ["Água da torneira", "Agua de la canilla"], ["Álcool 70%", "Alcohol 70%"]], "Tabela de técnica.", "Tabla de técnica."),
 Q("Por que se umidifica o oxigênio?", "¿Por qué se humidifica el oxígeno?", [["Para não ressecar a via aérea e fluidificar secreções", "Para no resecar la vía aérea y fluidificar secreciones"], ["Para aumentar a FiO2", "Para aumentar la FiO2"], ["Para aquecer o gás", "Para calentar el gas"], ["Para medir o fluxo", "Para medir el flujo"]], "Justificativa da guia.", "Justificación de la guía."),
 Q("Sonda nasal de O2: como se mede?", "Sonda nasal de O2: ¿cómo se mide?", [["Nariz – lóbulo da orelha", "Nariz – lóbulo de la oreja"], ["Nariz – apêndice xifoide", "Nariz – apéndice xifoides"], ["Boca – umbigo", "Boca – ombligo"], ["Não se mede", "No se mide"]], "Tabela de técnica. (A SNG é nariz, orelha, xifoide.)", "Tabla de técnica. (La SNG es nariz, oreja, xifoides.)", 1),
 Q("A guia define hipoxemia como:", "La guía define hipoxemia como:", [["PaO2 < 60 mmHg e saturação < 93%", "PaO2 menor de 60 mmHg y saturación menor de 93%"], ["PaO2 < 90 mmHg", "PaO2 menor de 90 mmHg"], ["Saturação < 98%", "Saturación menor de 98%"], ["PaCO2 > 45 mmHg", "PaCO2 mayor de 45 mmHg"]], "Considerações gerais.", "Consideraciones generales.")
 ],
 termos: [["umidificador", "humidificador"], ["fluxômetro", "flujómetro"], ["cânula nasal", "cánula nasal"], ["hipoxemia", "hipoxemia"]],
 erro: T("Confundir hipoxemia (sangue) com hipóxia (tecido), ou achar que a cânula nasal é de alto fluxo.", "Confundir hipoxemia (sangre) con hipoxia (tejido), o creer que la cánula nasal es de alto flujo.")
 },
 {
 id: "ecg", n: "2.2", estudado: "2026-12-10",
 nome: T("Eletrocardiograma (ECG)", "Electrocardiograma (ECG)"), curto: "ECG",
 sub: T("18 passos, 10 eletrodos, ondas e intervalos", "18 pasos, 10 electrodos, ondas e intervalos"),
 figuras: ["ecgPassos", "torax", "ondas"],
 aviso: T("Guia \"Eletrocardiograma (ECG)\". As definições dos intervalos e o papel são conhecimento geral, marcados no texto.", "Guía \"Electrocardiograma (ECG)\". Las definiciones de los intervalos y el papel son conocimiento general, marcados en el texto."),
 chave: T("10 eletrodos: membros em sentido horário (vermelho, amarelo, verde, preto) e V1–V6 pelos espaços intercostais. Calibrar 25 mm/s e 1 mV. PR 0,12–0,20 s; QT 0,35–0,43 s.", "10 electrodos: miembros en sentido horario (rojo, amarillo, verde, negro) y V1–V6 por los espacios intercostales. Calibrar 25 mm/s y 1 mV. PR 0,12–0,20 s; QT 0,35–0,43 s."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Papel termossensível milimetrado, maca com lençol, álcool 70% ou gel condutor, algodão, eletrocardiógrafo com cabos ordenados, luvas, toalhas de papel.", "Papel termosensible milimetrado, camilla con sábana, alcohol 70% o gel conductor, algodón, electrocardiógrafo con cables ordenados, guantes, toallas de papel.")]],
 [T("Derivações", "Derivaciones"), [
 T("Bipolares: I, II, III. Aumentadas: aVR, aVL, aVF. Precordiais: V1 a V6.", "Bipolares: I, II, III. Aumentadas: aVR, aVL, aVF. Precordiales: V1 a V6."),
 T("V1 4º EIC direito paraesternal; V2 4º EIC esquerdo paraesternal; V3 entre V2 e V4; V4 5º EIC medioclavicular; V5 axilar anterior; V6 axilar média.", "V1 4º EIC derecho paraesternal; V2 4º EIC izquierdo paraesternal; V3 entre V2 y V4; V4 5º EIC medioclavicular; V5 axilar anterior; V6 axilar media.")
 ]],
 [T("Ondas", "Ondas"), [
 T("P despolarização atrial; QRS despolarização ventricular; T repolarização ventricular; U às vezes, com FC baixa.", "P despolarización auricular; QRS despolarización ventricular; T repolarización ventricular; U a veces, con FC baja."),
 T("PR 0,12 a 0,20 s; QT 0,35 a 0,43 s. Tira longa de DII, sobretudo em arritmias.", "PR 0,12 a 0,20 s; QT 0,35 a 0,43 s. Tira larga de DII, sobre todo en arritmias.")
 ]]
 ],
 memo: [[T("vermelho MSD", "rojo MSD"), ">", T("amarelo MSE", "amarillo MSI"), ">", T("verde MIE", "verde MII"), ">", T("preto MID", "negro MID")],
 ["V1–V2", ">", T("4º EIC", "4º EIC"), "·", "V4–V6", ">", T("5º EIC", "5º EIC"), "·", "25 mm/s", "+", "1 mV"]],
 mapa: { c: "ECG", r: [
 { t: T("Membros", "Miembros"), f: [T("Sentido horário", "Sentido horario"), T("Vermelho, amarelo, verde, preto", "Rojo, amarillo, verde, negro")] },
 { t: T("Precordiais", "Precordiales"), f: [T("V1–V2: 4º EIC", "V1–V2: 4º EIC"), T("V4–V6: 5º EIC", "V4–V6: 5º EIC")] },
 { t: T("Calibração", "Calibración"), f: ["25 mm/s", "1 mV"] },
 { t: T("Intervalos", "Intervalos"), f: ["PR 0,12–0,20 s", "QT 0,35–0,43 s"] }
 ] },
 guiada: { q: T("Coloque os eletrodos dos membros e diga onde vão V1, V4 e V6.", "Colocá los electrodos de los miembros y decí dónde van V1, V4 y V6."),
 dicas: [T("Comece pelo braço direito e gire em sentido horário.", "Empezá por el brazo derecho y girá en sentido horario."), T("V1 e V2 ficam no mesmo espaço intercostal.", "V1 y V2 van en el mismo espacio intercostal."), T("V4, V5 e V6 seguem o 5º EIC por três linhas.", "V4, V5 y V6 siguen el 5º EIC por tres líneas.")],
 r: T("Vermelho MSD, amarelo MSE, verde MIE, preto MID. V1: 4º EIC direito, paraesternal. V4: 5º EIC esquerdo, medioclavicular. V6: 5º EIC esquerdo, axilar média.", "Rojo MSD, amarillo MSI, verde MII, negro MID. V1: 4º EIC derecho, paraesternal. V4: 5º EIC izquierdo, medioclavicular. V6: 5º EIC izquierdo, axilar media.") },
 quiz: [
 Q("Ordem das derivações periféricas a partir do MSD:", "Orden de las derivaciones periféricas desde el MSD:", [["Vermelho MSD, amarelo MSE, verde MIE, preto MID", "Rojo MSD, amarillo MSI, verde MII, negro MID"], ["Amarelo MSD, vermelho MSE, preto MIE, verde MID", "Amarillo MSD, rojo MSI, negro MII, verde MID"], ["Vermelho MSD, verde MSE, amarelo MIE, preto MID", "Rojo MSD, verde MSI, amarillo MII, negro MID"], ["Preto MSD, vermelho MSE, verde MIE, amarelo MID", "Negro MSD, rojo MSI, verde MII, amarillo MID"]], "Passo 10: sentido horário.", "Paso 10: sentido horario."),
 Q("Onde vai V1?", "¿Dónde va V1?", [["4º EIC direito, paraesternal", "4º EIC derecho, paraesternal"], ["4º EIC esquerdo, paraesternal", "4º EIC izquierdo, paraesternal"], ["5º EIC esquerdo, medioclavicular", "5º EIC izquierdo, medioclavicular"], ["2º EIC direito", "2º EIC derecho"]], "Passo 11.", "Paso 11."),
 Q("Onde vai V4?", "¿Dónde va V4?", [["5º EIC esquerdo, linha medioclavicular", "5º EIC izquierdo, línea medioclavicular"], ["4º EIC esquerdo, paraesternal", "4º EIC izquierdo, paraesternal"], ["5º EIC esquerdo, axilar média", "5º EIC izquierdo, axilar media"], ["Entre V2 e V3", "Entre V2 y V3"]], "Passo 11.", "Paso 11."),
 Q("Onde vai V6?", "¿Dónde va V6?", [["5º EIC esquerdo, axilar média", "5º EIC izquierdo, axilar media"], ["5º EIC esquerdo, axilar anterior", "5º EIC izquierdo, axilar anterior"], ["5º EIC esquerdo, axilar posterior", "5º EIC izquierdo, axilar posterior"], ["6º EIC esquerdo, medioclavicular", "6º EIC izquierdo, medioclavicular"]], "Passo 11. Axilar posterior é V7.", "Paso 11. Axilar posterior es V7."),
 Q("E V3?", "¿Y V3?", [["No meio entre V2 e V4", "A mitad de camino entre V2 y V4"], ["4º EIC direito", "4º EIC derecho"], ["Entre V4 e V5", "Entre V4 y V5"], ["Paravertebral"]], "Passo 11.", "Paso 11."),
 Q("Calibração padrão do eletrocardiógrafo:", "Calibración estándar del electrocardiógrafo:", [["25 mm/s e 1 mV", "25 mm/s y 1 mV"], ["50 mm/s e 2 mV", "50 mm/s y 2 mV"], ["10 mm/s e 1 mV", "10 mm/s y 1 mV"], ["25 mm/s e 5 mV", "25 mm/s y 5 mV"]], "Passo 13.", "Paso 13."),
 Q("Os eletrodos dos membros inferiores vão:", "Los electrodos de los miembros inferiores van:", [["Dois dedos acima do maléolo medial", "Dos dedos por encima del maléolo medial"], ["No joelho", "En la rodilla"], ["Na coxa", "En el muslo"], ["Na planta do pé", "En la planta del pie"]], "Passo 10.", "Paso 10."),
 Q("O que representa a onda P?", "¿Qué representa la onda P?", [["Despolarização atrial", "Despolarización auricular"], ["Repolarização atrial", "Repolarización auricular"], ["Despolarização ventricular", "Despolarización ventricular"], ["Repolarização ventricular", "Repolarización ventricular"]], "Guia de ECG.", "Guía de ECG."),
 Q("O intervalo PR vai:", "El intervalo PR va:", [["Do início da P ao início do QRS", "Del inicio de la onda P al inicio del QRS"], ["Do fim da P ao fim da T", "Del final de la P al final de la T"], ["Do início do QRS ao fim da T", "Del inicio del QRS al final de la T"], ["De uma R à R seguinte", "De una R a la siguiente R"]], "Conhecimento geral.", "Conocimiento general."),
 Q("Intervalo QT normal segundo a guia:", "Intervalo QT normal según la guía:", [["0,35 a 0,43 s"], ["0,12 a 0,20 s"], ["0,04 a 0,10 s"], ["0,60 a 0,80 s"]], "Guia de ECG. Vai do início do QRS ao fim da T.", "Guía de ECG. Va del inicio del QRS al final de la T."),
 Q("A 25 mm/s, quanto vale um quadrinho (1 mm)?", "A 25 mm/s, ¿cuánto tiempo vale un cuadro chico (1 mm)?", [["0,04 s"], ["0,20 s"], ["0,40 s"], ["1 s"]], "Conhecimento geral. Um quadrado grande (5 mm) = 0,20 s.", "Conocimiento general. Un cuadro grande (5 mm) = 0,20 s.", 1),
 Q("Duração normal do QRS:", "Duración normal del QRS:", [["Menos de 0,12 s", "Menos de 0,12 s"], ["Mais de 0,20 s", "Más de 0,20 s"], ["Entre 0,35 e 0,43 s", "Entre 0,35 y 0,43 s"], ["Exatamente 1 s", "Exactamente 1 s"]], "Conhecimento geral.", "Conocimiento general."),
 Q("O segmento ST normal fica:", "El segmento ST normal está:", [["Na linha de base (isoelétrico)", "En la línea de base (isoeléctrico)"], ["Sempre elevado", "Siempre elevado"], ["Sempre infradesnivelado", "Siempre descendido"], ["Invertido", "Invertido"]], "Conhecimento geral.", "Conocimiento general."),
 Q("A onda T representa:", "La onda T representa:", [["Repolarização ventricular", "Repolarización ventricular"], ["Despolarização atrial", "Despolarización auricular"], ["Despolarização ventricular", "Despolarización ventricular"], ["Condução AV", "Conducción AV"]], "Considerações gerais.", "Consideraciones generales."),
 Q("Quantos eletrodos num ECG de 12 derivações?", "¿Cuántos electrodos se colocan en un ECG de 12 derivaciones?", [["10"], ["12"], ["6"], ["4"]], "4 nos membros + 6 no tórax.", "4 en miembros + 6 en el tórax.", 1),
 Q("Intervalo PR normal segundo a guia:", "Intervalo PR normal según la guía:", [["0,12 a 0,20 s"], ["0,35 a 0,43 s"], ["0,04 a 0,08 s"], ["0,5 a 1 s"]], "0,35 a 0,43 s é o QT.", "0,35 a 0,43 s es el QT.")
 ],
 termos: [["eletrodo", "electrodo"], ["derivação", "derivación"], ["espaço intercostal (EIC)", "espacio intercostal (EIC)"], ["maca", "camilla"], ["átrio", "aurícula"]],
 erro: T("Trocar a ordem das cores dos membros, pôr V1 no lado esquerdo ou V4–V6 no 4º espaço, e confundir PR com QT.", "Cambiar el orden de los colores de los miembros, poner V1 del lado izquierdo o V4–V6 en el 4º espacio, y confundir PR con QT.")
 },
 {
 id: "sinais", n: "2.3", estudado: "2026-12-10",
 nome: T("Controle de sinais vitais", "Control de signos vitales"), curto: T("Sinais vitais", "Signos vitales"),
 sub: T("Pulso, pressão, respiração e temperatura", "Pulso, tensión, respiración y temperatura"),
 figuras: ["fcPassos", "taPassos", "frTempPassos", "valores"],
 aviso: T("Guia \"Controle de sinais vitais\". A guia diz desinsuflar a no máximo 30 mmHg por segundo; a bibliografia costuma indicar 2 a 3 mmHg por segundo (conhecimento geral): confirme com o professor.", "Guía \"Control de Signos Vitales\". La guía dice desinflar a un máximo de 30 mmHg por segundo; la bibliografía suele indicar 2 a 3 mmHg por segundo (conocimiento general): confirmá con el profesor."),
 chave: T("Pulso: 2–3 dedos, nunca o polegar, 60 s. PA: manguito 2 cm acima do cotovelo, insuflar 30 mmHg acima de onde some o pulso, 1º ruído sistólica e 5º diastólica. FR sem avisar. Temperatura com axila seca.", "Pulso: 2–3 dedos, nunca el pulgar, 60 s. TA: manguito 2 cm sobre el codo, insuflar 30 mmHg por encima de donde desaparece el pulso, 1er ruido sistólica y 5º diastólica. FR sin avisar. Temperatura con axila seca."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Estetoscópio, esfigmomanômetro com manguito adequado, termômetro, álcool em gel, álcool 70%, algodão, folha de registro, relógio com ponteiro de segundos, caneta.", "Estetoscopio, tensiómetro con manguito adecuado, termómetro, alcohol en gel, alcohol 70%, torundas de algodón, hoja de registro, reloj con segundero, lapicera.")]],
 [T("Pressão arterial: lista de verificação", "Tensión arterial: lista de cotejo"), [
 T("Perguntar por cafeína, medicação, álcool, atividade física na última meia hora e cigarro.", "Preguntar por cafeína, medicación, alcohol, actividad física en la última media hora y cigarrillo."),
 T("Pernas descruzadas, braço à altura do coração, manguito cobrindo 2/3 do braço.", "Piernas descruzadas, brazo a la altura del corazón, manguito que cubra 2/3 del brazo.")
 ]]
 ],
 memo: [[T("pulso", "pulso"), ">", T("2–3 dedos", "2–3 dedos"), ">", "60 s"], [T("PA", "TA"), ">", T("palpar e +30", "palpar y +30"), ">", T("1º ruído = sistólica", "1er ruido = sistólica"), ">", T("5º = diastólica", "5º = diastólica")],
 ["FR", ">", T("sem avisar", "sin avisar"), ">", "12–20"], [T("axila seca", "axila seca"), ">", "35,5–37 °C"]],
 mapa: { c: T("Sinais|vitais", "Signos|vitales"), r: [
 { t: T("Pulso", "Pulso"), f: [T("60–100", "60–100"), T("Nunca o polegar", "Nunca el pulgar")] },
 { t: T("Pressão", "Tensión"), f: [T("Palpar e +30", "Palpar y +30"), "Korotkoff 1º / 5º"] },
 { t: T("Respiração", "Respiración"), f: ["12–20", T("Sem avisar", "Sin avisar")] },
 { t: T("Temperatura", "Temperatura"), f: ["35,5–37 °C", T("Febre > 38", "Fiebre > 38")] }
 ] },
 guiada: { q: T("Como você mede a pressão sem errar a sistólica?", "¿Cómo medís la tensión sin errar la sistólica?"),
 dicas: [T("Antes de usar o estetoscópio, o que se faz com o pulso?", "Antes de usar el estetoscopio, ¿qué se hace con el pulso?"), T("Até onde se insufla?", "¿Hasta dónde se insufla?"), T("Que ruído marca a sistólica?", "¿Qué ruido marca la sistólica?")],
 r: T("Método palpatório: insuflar palpando o pulso até ele sumir e mais 30 mmHg; desinsuflar devagar com o estetoscópio na braquial: 1º ruído de Korotkoff = sistólica, desaparecimento (5º) = diastólica.", "Método palpatorio: insuflar palpando el pulso hasta que desaparece y 30 mmHg más; desinflar despacio con el estetoscopio en la braquial: 1er ruido de Korotkoff = sistólica, desaparición (5º) = diastólica.") },
 quiz: [
 Q("Quanto tempo se conta o pulso?", "¿Cuánto tiempo se cuenta el pulso?", [["60 segundos"], ["15 segundos x 4"], ["30 segundos x 2"], ["10 segundos x 6"]], "Técnica de FC.", "Técnica de FC."),
 Q("Que dedo não se usa para o pulso?", "¿Qué dedo no se usa para tomar el pulso?", [["O polegar", "El pulgar"], ["O indicador", "El índice"], ["O médio", "El medio"], ["O anelar", "El anular"]], "O polegar tem pulso próprio.", "El pulgar tiene pulso propio."),
 Q("Onde vai o manguito?", "¿Dónde se coloca el manguito?", [["2 cm acima da prega do cotovelo, câmara sobre a umeral", "2 cm por encima del pliegue del codo, cámara sobre la arteria humeral"], ["Na prega do cotovelo", "Justo en el pliegue del codo"], ["No antebraço", "En el antebrazo"], ["10 cm acima do cotovelo", "10 cm por encima del codo"]], "Técnica de PA.", "Técnica de TA."),
 Q("Até onde se insufla o manguito?", "¿Hasta dónde se insufla el manguito?", [["30 mmHg acima de onde some o pulso", "30 mmHg por encima del punto donde desaparece el pulso"], ["Sempre até 200 mmHg", "Siempre hasta 200 mmHg"], ["10 mmHg acima da sistólica esperada", "10 mmHg por encima de la sistólica esperada"], ["Até doer", "Hasta que le duela al paciente"]], "Método palpatório.", "Método palpatorio."),
 Q("O 1º ruído de Korotkoff corresponde a:", "El primer ruido de Korotkoff corresponde a:", [["PA sistólica", "TA sistólica"], ["PA diastólica", "TA diastólica"], ["Pressão diferencial", "Presión diferencial"], ["FC"]], "O 5º (desaparece) é a diastólica no adulto.", "El 5º (desaparece) es la diastólica en el adulto."),
 Q("Se repetir a PA, quanto se espera?", "Si se repite la TA, ¿cuánto se espera?", [["1 minuto"], ["10 segundos"], ["5 minutos"], ["Não precisa", "No hace falta"]], "Técnica de PA.", "Técnica de TA."),
 Q("Na FR, avisa-se o paciente que vai contar a respiração?", "En la FR, ¿se le avisa al paciente que se le cuenta la respiración?", [["Não, porque pode modificá-la", "No, porque puede modificarla"], ["Sim, sempre", "Sí, siempre"], ["Só se ele perguntar", "Solo si pregunta"], ["Sim, e pede-se que respire fundo", "Sí, y se le pide que respire hondo"]], "Técnica de FR.", "Técnica de FR."),
 Q("FR normal do adulto:", "FR normal del adulto:", [["12 a 20 por minuto"], ["8 a 12"], ["20 a 30"], ["30 a 40"]], "Considerações gerais.", "Consideraciones generales."),
 Q("Temperatura axilar de 37,5 °C é:", "Temperatura axilar de 37,5 °C es:", [["Febrícula"], ["Normal"], ["Febre", "Fiebre"], ["Hipotermia"]], "Febrícula 37,1 a 37,9 °C; febre acima de 38 °C.", "Febrícula 37,1 a 37,9 °C; fiebre más de 38 °C.", 1),
 Q("Como se desinfeta o termômetro?", "¿Cómo se desinfecta el termómetro?", [["Álcool 70%, girando, do corpo para o bulbo", "Alcohol 70%, rotatorio, desde el cuerpo hacia el bulbo"], ["Do bulbo para o corpo", "Desde el bulbo hacia el cuerpo"], ["Com água e sabão", "Con agua y jabón"], ["Não precisa", "No hace falta"]], "Técnica de temperatura.", "Técnica de temperatura."),
 Q("FC normal do adulto:", "FC normal del adulto:", [["60 a 100"], ["50 a 70"], ["100 a 120"], ["40 a 60"]], "Considerações gerais.", "Consideraciones generales.")
 ],
 termos: [["esfigmomanômetro", "tensiómetro"], ["manguito", "manguito"], ["olivas", "olivas"], ["febrícula", "febrícula"], ["pressão arterial (PA)", "tensión arterial (TA)"]],
 erro: T("Medir a PA sem o método palpatório (pode perder a sistólica) ou avisar o paciente antes de contar a respiração.", "Medir la TA sin el método palpatorio (se puede perder la sistólica) o avisar al paciente antes de contar la respiración.")
 },
 {
 id: "via", n: "2.4", estudado: "2026-12-10",
 nome: T("Acesso venoso periférico", "Colocación de vía periférica"), curto: T("Via periférica", "Vía periférica"),
 sub: T("23 passos, os dois ângulos, rótulo", "23 pasos, los dos ángulos, rótulo"),
 figuras: ["viaPassos", "viaAngulo"],
 aviso: T("Guia \"Colocação de via periférica\". A técnica diz \"álcool iodado\" na desinfecção; o caso diz álcool 70% e o material diz clorexidina 2% ou álcool 70%: confirme com o professor.", "Guía \"Colocación de vía periférica\". La técnica dice \"alcohol yodado\" en la desinfección; el caso dice alcohol 70% y el material dice clorhexidina 2% o alcohol 70%: confirmá con el profesor."),
 chave: T("Garrote 15–20 cm, desinfetar de dentro para fora, bisel para cima a 30–45° e baixar a 15–20° ao sentir resistência, refluxo no canhão, soltar garrote, tirar mandril comprimindo acima, conectar, testar retorno, fixar e rotular.", "Lazo 15–20 cm, desinfectar de adentro hacia afuera, bisel arriba a 30–45° y bajar a 15–20° al sentir resistencia, reflujo en el cono, soltar lazo, retirar mandril comprimiendo arriba, conectar, comprobar retorno, fijar y rotular."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Medicação e indicação médica, luvas, cateter, garrote, antisséptico (clorexidina 2% ou álcool 70%), algodão, sistema de perfusão (solução, equipo, extensor), descartador, óculos, fita, tala perto de articulação, suporte de soro, rótulo, relógio.", "Medicación e indicación médica, guantes, catéter, lazo, antiséptico (clorhexidina 2% o alcohol 70%), algodón, sistema de perfusión (solución, guía, prolongador), contenedor de punzantes, antiparras, cinta, férula cerca de una articulación, soporte, rótulo, reloj.")]],
 [T("Cuidados", "Cuidados"), [
 T("Lista de verificação: não colocar na prega do cotovelo.", "Lista de cotejo: no colocarla en el ángulo del codo."),
 T("Complicações locais: flebite, infecção, infiltração, embolia.", "Complicaciones locales: flebitis, infecciones, infiltraciones, embolia."),
 T("Infusão diluída: medicação em 50 a 100 ml. Por gotejamento: soluções de 500 ml, contínuas.", "Infusión diluida: medicación en 50 a 100 ml. Por goteo: soluciones de 500 ml, continuas.")
 ]]
 ],
 memo: [[T("garrote", "lazo"), ">", T("dentro → fora", "adentro → afuera"), ">", "30–45°", ">", "15–20°", ">", T("refluxo", "reflujo"), ">", T("solta garrote", "suelta lazo"), ">", T("mandril fora", "mandril afuera"), ">", T("conecta", "conecta"), ">", T("fixa e rotula", "fija y rotula")]],
 mapa: { c: T("Via|periférica", "Vía|periférica"), r: [
 { t: T("Punção", "Punción"), f: ["30–45° → 15–20°", T("Refluxo no canhão", "Reflujo en el cono")] },
 { t: T("Depois", "Después"), f: [T("Mandril comprimindo acima", "Mandril comprimiendo arriba"), T("Testar retorno", "Comprobar retorno")] },
 { t: T("Rótulo", "Rótulo"), f: [T("Data, hora", "Fecha, hora"), T("Nº cateter e equipo", "Nº catéter y tubuladura")] },
 { t: T("Complicações", "Complicaciones"), f: [T("Flebite, infecção", "Flebitis, infección"), T("Infiltração, embolia", "Infiltración, embolia")] }
 ] },
 guiada: { q: T("Apareceu refluxo no canhão. O que você faz até o soro começar a correr?", "Apareció reflujo en el cono. ¿Qué hacés hasta que el suero empieza a correr?"),
 dicas: [T("O que se solta primeiro?", "¿Qué se suelta primero?"), T("Como evitar que saia sangue ao tirar o mandril?", "¿Cómo evitar que salga sangre al sacar el mandril?"), T("Como se confirma que está na veia?", "¿Cómo se confirma que está en la vena?")],
 r: T("Soltar o garrote; tirar o mandril comprimindo a veia acima da ponta e descartá-lo sem reencapar; conectar o equipo rápido; abrir o regulador e baixar a solução para ver o retorno venoso; fixar, regular o gotejamento e rotular.", "Soltar el lazo; retirar el mandril comprimiendo la vena por encima y descartarlo sin encapuchar; conectar la tubuladura rápido; abrir el regulador y bajar la solución para ver el retorno venoso; fijar, regular el goteo y rotular.") },
 quiz: [
 Q("Ângulos da punção com cateter:", "Ángulos de la punción con catéter:", [["30 a 45°, e ao sentir resistência baixar a 15–20°", "30 a 45°, y al sentir resistencia bajar a 15 a 20°"], ["10 a 30° fixo", "10 a 30° fijo"], ["90°"], ["5°"]], "Tabela do caso da guia.", "Tabla del caso de la guía."),
 Q("Depois de ver refluxo no canhão:", "Después de ver el reflujo en el cono:", [["Soltar o garrote e tirar o mandril comprimindo a veia acima", "Soltar el lazo y retirar el mandril comprimiendo la vena por encima"], ["Tirar o cateter", "Retirar el catéter"], ["Fixar antes de soltar o garrote", "Fijar antes de soltar el lazo"], ["Reencapar o mandril", "Encapuchar el mandril"]], "Passo 14.", "Paso 14."),
 Q("Como se testa o retorno venoso?", "¿Cómo se comprueba el retorno venoso?", [["Baixando a solução à altura do braço ou abaixo", "Bajando la solución a la altura del brazo o por debajo"], ["Subindo o frasco acima da cabeça", "Subiendo el frasco por encima de la cabeza"], ["Apertando o local da punção", "Apretando el sitio de punción"], ["Aspirando com seringa", "Aspirando con jeringa"]], "Passo 16.", "Paso 16."),
 Q("O que leva o rótulo do local da punção?", "¿Qué lleva el rótulo del sitio de punción?", [["Data e hora, nº de cateter e de equipo, assinatura", "Fecha y hora, nº de catéter y de tubuladura, firma"], ["Só o nome", "Solo el nombre"], ["Só a medicação", "Solo la medicación"], ["O peso", "El peso"]], "Passo 19.", "Paso 19."),
 Q("O mandril depois de usado:", "El mandril después de usarlo:", [["Ao descartador, sem reencapar", "Al descartador, sin encapuchar"], ["Reencapa e lixo comum", "Se encapucha y va a la basura común"], ["Fica com o paciente", "Queda con el paciente"], ["Reutiliza-se", "Se reutiliza"]], "Passos 14 e 21.", "Pasos 14 y 21."),
 Q("Onde a lista de verificação diz que não se coloca a via?", "¿Dónde dice la lista de cotejo que no se coloca la vía?", [["Na prega do cotovelo", "En el ángulo del codo"], ["No dorso da mão", "En el dorso de la mano"], ["No antebraço", "En el antebrazo"], ["Numa veia palpável", "En una vena palpable"]], "Lista de verificação.", "Lista de cotejo.")
 ],
 termos: [["mandril", "mandril"], ["equipo de soro", "tubuladura / guía"], ["canhão do cateter", "cono del catéter"], ["gotejamento", "goteo"], ["óculos de proteção", "antiparras"]],
 erro: T("Tirar o mandril sem comprimir a veia (sai sangue), ou reencapar o mandril.", "Retirar el mandril sin comprimir la vena (sale sangre), o encapuchar el mandril.")
 }
 ];

 const cartoes = temas.flatMap(t => t.quiz.map(q => [t.id, 0, q.q, q.o[0] + ". " + q.e]));

 return {
 figuras, cartoes,
 unidade: {
 id: "procedimentos",
 nome: T("Oxigênio, ECG, sinais vitais e via periférica", "Oxígeno, ECG, signos vitales y vía periférica"),
 curto: T("Procedimentos", "Procedimientos"),
 fonte: T("Guias do Laboratório de Habilidades Clínicas (IPC 2026), via página de estudo da Raquel", "Guías del Laboratorio de Habilidades Clínicas (IPC 2026), vía la página de estudio de Raquel"),
 temas,
 pendentes: [],
 nota: null
 }
 };
});
