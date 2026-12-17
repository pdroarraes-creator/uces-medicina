/* IPC (2º ano), unidade 1: lavado de manos, sangre venosa, sangre arterial y toma de muestras. Criado em 16/12/2026 pelo Claude do Pedro.
 Fonte: página de estudo "IPC: paso a paso de las guías" que a Raquel fez com o Claude dela para a final de 11/12, tirada das guias da pasta GUÍAS (IPC 2026),
 das INFOGRAFÍAS e do resumo da guia da OMS. O que é conhecimento geral vai marcado. Cartões: gerados das perguntas do quiz, só acrescentar no fim. */
window.registrarUnidade("ipc", "extracoes", 1, (T, U, H) => {
 const { tx, g, svg, passos, fixa, tabela, v } = H;
 const AV = H.AVISO;
 const GEN = T(" (conhecimento geral, não está na guia)", " (conocimiento general, no está en la guía)");
 const Q = (pt, es, ops, ept, ees, d) => ({ q: T(pt, es), o: ops.map(x => T(x[0], x[1] == null ? x[0] : x[1])), c: 0, e: T(ept, ees), d });
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}.sv .t-rd{fill:var(--rd)}.sv .t-gr{fill:var(--gr)}</style>`;

 /* agulha entrando na pele com um ou dois ângulos (on = estado em que cada ângulo acende) */
 const angulo = (lista, rot) => {
 const px = 196, py = 78, L = 150;
 let s = ESTILO + `<rect x="10" y="100" width="340" height="24" rx="12" class="f-rs" opacity=".45"/>` + `<line x1="10" y1="${py}" x2="350" y2="${py}" stroke="var(--ink)" stroke-width="2"/>` +
 tx(346, py - 7, T("pele", "piel"), { a: "end", c: "mut" }) + tx(346, 117, rot || T("vaso", "vaso"), { a: "end", c: "mut" });
 lista.forEach(([a, on, cor]) => {
 const r = a * Math.PI / 180, ex = px - L * Math.cos(r), ey = py - L * Math.sin(r), ar = 58, ax = px - ar * Math.cos(r), ay = py - ar * Math.sin(r), m = r / 2;
 s += g(on, `<line x1="${px + 14 * Math.cos(r)}" y1="${py + 14 * Math.sin(r)}" x2="${ex}" y2="${ey}" stroke="var(--${cor})" stroke-width="5" stroke-linecap="round"/>` +
 `<path d="M${px - ar} ${py} A${ar} ${ar} 0 0 1 ${ax} ${ay}" fill="none" stroke="var(--${cor})" stroke-width="2"/>` + tx(px - (ar + 36) * Math.cos(m), py - (ar + 36) * Math.sin(m) + 6, a + "°", { a: "middle", c: "t-" + cor }));
 });
 return s;
 };

 const figuras = {
 /* 1 lavado de manos */
 lavadoPassos: () => passos(T("Lavado com água e sabão", "Lavado con agua y jabón"), [
 T("Tirar anéis, pulseiras e relógio (unhas curtas e sem esmalte)", "Retirar anillos, pulseras y reloj (uñas cortas y sin esmalte)"),
 T("Molhar as mãos", "Mojarse las manos"),
 T("Sabão suficiente para cobrir toda a palma e as duas mãos", "Jabón suficiente para cubrir toda la palma y ambas manos"),
 T("Esfregar palma contra palma", "Frotar palma contra palma"),
 T("Palma direita sobre o dorso esquerdo com os dedos entrelaçados, e vice-versa", "Palma derecha sobre dorso izquierdo con los dedos entrelazados, y viceversa"),
 T("Palma com palma, dedos entrelaçados", "Palma con palma, dedos entrelazados"),
 T("Dorso dos dedos contra a palma oposta, dedos unidos; esfregar as unhas", "Dorso de los dedos contra la palma opuesta, dedos unidos; frotar las uñas"),
 T("Polegar: fricção rotatória na palma oposta, e vice-versa", "Pulgar: fricción rotatoria en la palma opuesta, y viceversa"),
 T("Pontas dos dedos na palma, em círculos, para trás e para frente", "Yemas de los dedos en la palma, en círculos, hacia atrás y adelante"),
 T("Enxaguar com bastante água", "Enjuagar con abundante agua"),
 T("Secar com toalha descartável", "Secar con toalla descartable"),
 T("Fechar a torneira com a mesma toalha", "Cerrar la canilla con la misma toalla")
 ], T("Guia da OMS (figuras 0 a 11) e lista de verificação do laboratório.", "Guía de la OMS (figuras 0 a 11) y lista de cotejo del laboratorio.")),
 lavadoTempo: () => {
 const barra = (y, w, cor, l, d, on) => g(on, `<rect x="20" y="${y}" width="${w}" height="34" rx="8" class="f-${cor}"/>` + tx(30, y + 22, l, {}) + tx(20, y + 52, d, { c: "mut" }));
 const esc = [0, 20, 40, 60].map(s => `<line x1="${20 + s * 5}" y1="30" x2="${20 + s * 5}" y2="168" stroke="var(--line)"/>` + tx(20 + s * 5, 24, s + " s", { a: "middle", c: "mut" })).join("");
 const corpo = esc + barra(40, 300, "bl", T("água e sabão: 40 a 60 s", "agua y jabón: 40 a 60 s"), T("mão visivelmente suja (sangue, fluidos)", "mano visiblemente sucia (sangre, fluidos)"), "agua") +
 `<rect x="220" y="40" width="100" height="34" rx="8" fill="var(--bl)" opacity=".25" data-on="agua"/>` +
 barra(112, 150, "gr", T("álcool: 20 a 30 s", "alcohol: 20 a 30 s"), T("mão sem sujeira visível; até secar", "mano sin suciedad visible; hasta que se seque"), "alc") +
 `<rect x="120" y="112" width="50" height="34" rx="8" fill="var(--gr)" opacity=".25" data-on="alc"/>`;
 return U.estados(T("Quanto tempo e quando cada um", "Cuánto tiempo y cuándo cada uno"), svg(176, T("O lavado com água e sabão dura de 40 a 60 segundos; a fricção com álcool dura de 20 a 30 segundos", "El lavado con agua y jabón dura de 40 a 60 segundos; la fricción con alcohol dura de 20 a 30 segundos"), corpo), [
 { id: "agua", r: T("Água e sabão", "Agua y jabón"), d: T("<b>40 a 60 segundos</b> no total. Obrigatório com a mão <b>visivelmente suja</b> (sangue, fluidos, fezes, urina). Não usar sabão e álcool ao mesmo tempo.", "<b>40 a 60 segundos</b> en total. Obligatorio con la mano <b>visiblemente sucia</b> (sangre, fluidos, materia fecal, orina). No usar jabón y alcohol en forma concomitante.") },
 { id: "alc", r: T("Álcool em gel", "Alcohol en gel"), d: T("<b>20 a 30 segundos</b>: uma dose na mão em concha, mesmos movimentos, esfregar <b>até secar</b>, sem água nem toalha.", "<b>20 a 30 segundos</b>: una dosis en la mano en forma de hueco, los mismos movimientos, frotar <b>hasta que se seque</b>, sin agua ni toalla.") }
 ], { cap: T("Tempos da guia da OMS. ", "Tiempos de la guía de la OMS. ") + AV });
 },
 /* 2 sangre venosa */
 venosaPassos: () => passos(T("Extração de sangue venoso", "Extracción de sangre venosa"), [
 T("Lavado de mãos", "Lavado de manos"), T("Identificar o paciente", "Identificar al paciente"), T("Informar e explicar o procedimento", "Informar y explicar el procedimiento"),
 T("Antebraço em supinação, apoiado, abaixo do nível do coração", "Antebrazo supinado, apoyado, por debajo del nivel del corazón"),
 T("Inspecionar a zona para identificar a veia", "Inspeccionar la zona para identificar la vena"), T("Preparar o material", "Preparar el material"), T("Proteger a roupa de cama ou a zona de trabalho", "Proteger la ropa de cama o la zona de trabajo"),
 T("Garrote 15 a 20 cm acima do ponto de punção", "Lazo 15 a 20 cm por encima del punto de punción"), T("Calçar as luvas", "Colocarse los guantes"),
 T("Limpar em círculos, do centro para fora", "Limpiar en forma circular, del centro hacia afuera"),
 T("Fixar a veia esticando a pele com o polegar da mão não dominante (agulha a 45°, bisel para cima)", "Fijar la vena estirando la piel con el pulgar de la mano no dominante (aguja a 45°, bisel hacia arriba)"),
 T("Inserir a agulha em direção proximal, bisel para cima, na linha média da veia, a 10–30° com a pele", "Insertar la aguja en dirección proximal, bisel hacia arriba, en la línea media de la vena, a 10–30° con la piel"),
 T("Ao entrar na luz da veia: parar, baixar a agulha e avançar mais 1 a 4 mm", "Al entrar en la luz de la vena: dejar de avanzar, bajar la aguja y avanzar 1 a 4 mm más"),
 T("Quando o sangue flui: soltar o garrote", "Cuando fluye la sangre: retirar el lazo"),
 T("Algodão com a mão não dominante, tirar a agulha num só movimento e pressionar", "Algodón con la mano no dominante, retirar la aguja en un solo movimiento y presionar"),
 T("Comprimir e cobrir com fita e algodão limpo", "Comprimir y cubrir con cinta y algodón limpio"), T("Descartar a agulha", "Descartar la aguja"),
 T("Encher os tubos devagar pela parede (evita hemólise), mas sem deixar coagular", "Llenar los tubos despacio por la pared (evita la hemólisis), pero sin que se coagule"),
 T("Rotular cada tubo e enviar com a ordem", "Rotular cada tubo y enviar con la orden"), T("Arrumar a unidade do paciente", "Acomodar la unidad del paciente"),
 T("Tirar as luvas", "Retirar los guantes"), T("Lavado de mãos", "Lavado de manos"), T("Registrar", "Registrar")
 ], T("Guia \"Extração de sangue venoso para laboratório\".", "Guía \"Extracción de sangre venosa para laboratorio\".")),
 venosaAngulo: () => U.estados(T("O ângulo da agulha", "El ángulo de la aguja"), svg(130, T("Agulha com bisel para cima entrando na pele em direção à veia", "Aguja con bisel hacia arriba entrando en la piel hacia la vena"), angulo([[20, "p12", "gr"], [45, "p11", "am"]], T("veia", "vena"))), [
 { id: "p12", r: T("Passo 12: 10–30°", "Paso 12: 10–30°"), d: T("Agulha em direção proximal, <b>bisel para cima</b>, na linha média da veia, a <b>10 a 30°</b> com a pele.", "Aguja en dirección proximal, <b>bisel hacia arriba</b>, en la línea media de la vena, a <b>10 a 30°</b> con la piel.") },
 { id: "p11", r: T("Passo 11: 45°", "Paso 11: 45°"), d: T("A mesma guia fala em <b>45°</b> no passo 11. Como os dois números não batem, confirme com o professor qual ângulo ele pede.", "La misma guía dice <b>45°</b> en el paso 11. Como los dos números no coinciden, confirmá con el profesor qué ángulo pide.") }
 ], { cap: AV }),
 tubos: () => {
 const tubo = (x, cor1, cor2, n, l1, l2, on) => g(on, `<rect x="${x}" y="30" width="58" height="22" rx="5" fill="${cor1}"/>` + (cor2 ? `<rect x="${x + 29}" y="30" width="29" height="22" rx="5" fill="${cor2}"/>` : "") +
 `<path d="M${x + 4} 52V140a25 25 0 0 0 50 0V52" fill="none" stroke="var(--ink)" stroke-width="2"/>` + `<path d="M${x + 6} 110V140a23 23 0 0 0 46 0V110Z" fill="var(--rd)" opacity=".55"/>` +
 tx(x + 29, 22, n, { a: "middle" }) + tx(x + 29, 184, l1, { a: "middle" }) + tx(x + 29, 199, l2, { a: "middle", c: "mut" }));
 const corpo = tubo(14, "#3a6f3a", "#7a3b8f", "1º", T("hemocultivo", "hemocultivo"), T("micro", "micro"), "t1 tudo") + tubo(102, "#58b6e8", null, "2º", T("celeste", "celeste"), T("citrato", "citrato"), "t2 tudo") +
 tubo(190, "#d7263d", "#f2c014", "3º", T("vermelho", "rojo"), T("ou amarelo", "o amarillo"), "t3 tudo") + tubo(278, "#2e9b4f", "#9b6fd1", "4º", T("verde", "verde"), T("ou lilás", "o lila"), "t4 tudo");
 return U.estados(T("Ordem de enchimento dos tubos", "Orden de llenado de los tubos"), svg(208, T("Ordem dos tubos: primeiro hemocultivo, depois celeste, depois vermelho ou amarelo, por último verde ou lilás", "Orden de los tubos: primero hemocultivo, después celeste, después rojo o amarillo, por último verde o lila"), corpo), [
 { id: "t1", r: "1º", d: T("<b>Frascos de hemocultivo</b>: microbiologia (aeróbios e anaeróbios). Vão primeiro para não se contaminarem.", "<b>Frascos de hemocultivo</b>: microbiología (aerobios y anaerobios). Van primero para no contaminarse.") },
 { id: "t2", r: "2º", d: T("<b>Celeste</b>, citrato de sódio: provas de <b>coagulação</b>.", "<b>Celeste</b>, citrato de sodio: pruebas de <b>coagulación</b>.") },
 { id: "t3", r: "3º", d: T("<b>Vermelho ou amarelo</b>, sem aditivo ou com gel: química clínica e sorologia.", "<b>Rojo o amarillo</b>, sin aditivo o con gel: química clínica y serología.") },
 { id: "t4", r: "4º", d: T("<b>Verde ou lilás</b>, heparina ou EDTA: química e hematologia (hemograma no lilás). Inverter suavemente 3 a 10 vezes os tubos com aditivo.", "<b>Verde o lila</b>, heparina o EDTA: química y hematología (hemograma en el lila). Invertir suavemente 3 a 10 veces los tubos con aditivo.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Hemocultivo → celeste → vermelho/amarelo → verde/lilás.", "Hemocultivo → celeste → rojo/amarillo → verde/lila.") }
 ], { cap: T("Da infografia \"Sangre venosa\" (a ordem na guia está numa imagem). ", "De la infografía \"Sangre venosa\" (el orden en la guía está en una imagen). ") + AV });
 },
 /* 3 sangre arterial */
 arterialPassos: () => passos(T("Gasometria arterial (26 passos)", "Gasometría arterial (26 pasos)"), [
 T("Lavado de mãos", "Lavado de manos"),
 T("Heparinizar a seringa: aspirar 0,1 ml de heparina sódica, cobrir as paredes, trocar a agulha e descartar o excesso", "Heparinizar la jeringa: aspirar 0,1 ml de heparina sódica, cubrir las paredes, cambiar la aguja y descartar el sobrante"),
 T("Apresentar-se", "Presentarse"), T("Identificar o paciente", "Identificar al paciente"), T("Explicar o procedimento (diminui medo e ansiedade)", "Explicar el procedimiento (disminuye el miedo y la ansiedad)"),
 T("Posição Fowler ou semi-Fowler", "Posición fowler o semifowler"),
 T("Palpar o pulso e escolher a zona: radial de eleição, punho em hiperextensão (rolo de lençol ou gaze)", "Palpar el pulso y elegir la zona: radial de elección, muñeca en hiperextensión (sábana enrollada o gasas)"),
 T("Teste de Allen", "Test de Allen"), T("Lavado de mãos ou álcool 70%", "Lavado de manos o alcohol 70%"), T("Luvas não estéreis", "Guantes no estériles"), T("Antisséptico na zona (algodão com álcool 70%)", "Antiséptico en la zona (algodón con alcohol 70%)"),
 T("Mão não dominante: indicador e médio no pulso radial; dominante: seringa como caneta, apoiada na região tenar do paciente", "Mano no dominante: índice y medio sobre el pulso radial; dominante: jeringa como lapicera, apoyada en el talón de la mano del paciente"),
 T("Bisel para cima, 30 a 45°, 2 a 3 cm proximal à prega do punho", "Bisel hacia arriba, 30 a 45°, 2 a 3 cm proximal al pliegue de la muñeca"),
 T("Puncionar suave mas firme; se não vem sangue, recuar sem sair da pele e reorientar em leque", "Punzar suave pero seguro; si no sale sangre, retirar sin salir de la piel y reorientar en abanico"),
 T("Aspirar", "Aspirar"), T("Retirar e comprimir uns 5 min (femoral uns 10 min)", "Retirar y comprimir ~5 min (femoral ~10 min)"), T("Descartar a agulha", "Descartar la aguja"),
 T("Seringa vertical: tirar as bolhas de ar", "Jeringa vertical: retirar las burbujas de aire"), T("Colocar a tampa obturadora", "Colocar el tapón obturador"), T("Rotular a amostra", "Rotular la muestra"),
 T("Levar ao laboratório logo, em temperatura ambiente; analisar em no máximo 30 min", "Trasladar al laboratorio lo antes posible, a temperatura ambiente; analizar en máximo 30 min"),
 T("Oxigenoterapia se necessário", "Oxigenoterapia según necesidad"), T("Tirar as luvas", "Retirar los guantes"), T("Arrumar a unidade", "Acomodar la unidad"), T("Lavado de mãos", "Lavado de manos"), T("Registrar na história clínica", "Registrar en la historia clínica")
 ], T("Guia \"Extração de sangue arterial para gasometria\".", "Guía \"Extracción de sangre arterial para gasometría\".")),
 arterialAngulo: () => U.estados(T("Punção da artéria radial", "Punción de la arteria radial"), svg(130, T("Agulha a 30 a 45 graus com bisel para cima, 2 a 3 centímetros acima da prega do punho", "Aguja a 30 a 45 grados con bisel hacia arriba, 2 a 3 centímetros por encima del pliegue de la muñeca"), angulo([[40, "", "rd"]], T("artéria radial", "arteria radial"))), [
 { id: "ang", r: T("Ângulo e lugar", "Ángulo y lugar"), d: T("<b>Bisel para cima, 30 a 45°</b>, <b>2 a 3 cm proximal</b> à prega do punho, abaixo dos dedos que palpam o pulso. Reparos: apófise estiloide do rádio e tendão do flexor radial do carpo.", "<b>Bisel hacia arriba, 30 a 45°</b>, <b>2 a 3 cm proximal</b> al pliegue de la muñeca, por debajo de los dedos que palpan el pulso. Reparos: apófisis estiloides del radio y tendón del flexor radial del carpo.") },
 { id: "dep", r: T("Depois", "Después"), d: T("Comprimir <b>~5 min</b> (femoral ~10). Seringa vertical para tirar bolhas, tampa, rótulo e laboratório em <b>até 30 min</b>, em temperatura ambiente.", "Comprimir <b>~5 min</b> (femoral ~10). Jeringa vertical para sacar burbujas, tapón, rótulo y laboratorio en <b>hasta 30 min</b>, a temperatura ambiente.") }
 ], { cap: AV }),
 allen: () => {
 const mao = (x, cor, rad, cub, l1, l2, on) => {
 const X = x; x = 0;
 let s = `<rect x="${x + 36}" y="112" width="34" height="40" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 [[38, 14, 40], [52, 8, 46], [66, 10, 44], [80, 20, 36]].forEach(([fx, fy, h]) => { s += `<rect x="${x + fx - 6}" y="${fy + 30}" width="12" height="${h}" rx="6" fill="${cor}" stroke="var(--ink)" stroke-width="2"/>`; });
 s += `<rect x="${x + 22}" y="70" width="12" height="34" rx="6" transform="rotate(-35 ${x + 28} 87)" fill="${cor}" stroke="var(--ink)" stroke-width="2"/>` + `<rect x="${x + 30}" y="62" width="58" height="54" rx="14" fill="${cor}" stroke="var(--ink)" stroke-width="2"/>` +
 `<line x1="${x + 42}" y1="116" x2="${x + 42}" y2="152" stroke="var(--rd)" stroke-width="3"/><line x1="${x + 64}" y1="116" x2="${x + 64}" y2="152" stroke="var(--rd)" stroke-width="3"/>`;
 if (rad) s += `<circle cx="${x + 42}" cy="134" r="7" fill="#4b5563" stroke="#fff" stroke-width="1.5"/>`;
 if (cub) s += `<circle cx="${x + 64}" cy="134" r="7" fill="#4b5563" stroke="#fff" stroke-width="1.5"/>`;
 s += tx(40, 166, T("rad.", "rad."), { a: "end", c: "mut" }) + tx(66, 166, T("uln.", "cub."), { c: "mut" });
 return g(on, `<g transform="translate(${X - 8} -40) scale(1.25)">${s}</g>` + tx(X + 60, 196, l1, { a: "middle" }) + tx(X + 60, 211, l2, { a: "middle", c: "mut" }));
 };
 const corpo = mao(0, "#e6e1dc", 1, 1, T("1. Comprimir", "1. Comprimir"), T("palma pálida", "palma pálida"), "comp tudo") +
 mao(120, "#f3a69c", 1, 0, T("2. Soltar ulnar", "2. Soltar cubital"), T("cora: pode", "se colorea: sí"), "ok tudo") +
 mao(240, "#e6e1dc", 1, 0, T("2. Soltar ulnar", "2. Soltar cubital"), T("pálida: não", "pálida: no"), "no tudo");
 return U.estados(T("Teste de Allen modificado", "Test de Allen modificado"), svg(218, T("Teste de Allen em três momentos: comprimir as duas artérias com a palma pálida; soltar a ulnar e a palma cora; ou a palma continua pálida", "Test de Allen en tres momentos: comprimir las dos arterias con la palma pálida; soltar la cubital y la palma se colorea; o la palma sigue pálida"), corpo), [
 { id: "comp", r: T("Comprimir", "Comprimir"), d: T("Explicar; pedir que <b>feche o punho com força</b> (ou abra e feche várias vezes) para esvaziar a palma; <b>comprimir ao mesmo tempo radial e ulnar</b> no punho; pedir que abra a mão: a palma fica <b>pálida</b>.", "Explicar; pedir que <b>cierre el puño con fuerza</b> (o abra y cierre varias veces) para vaciar la palma; <b>comprimir a la vez radial y cubital</b> en la muñeca; pedir que abra la mano: la palma queda <b>pálida</b>.") },
 { id: "ok", r: T("Cora", "Se colorea"), d: T("<b>Soltar só a ulnar</b> (a radial segue comprimida). Se a palma <b>volta a ficar rosada</b> em poucos segundos (costuma-se usar menos de 10 a 15 s), a ulnar irriga o arco palmar: <b>pode puncionar a radial</b>.", "<b>Soltar solo la cubital</b> (la radial sigue comprimida). Si la palma <b>vuelve a ponerse rosada</b> en pocos segundos (se suele tomar menos de 10 a 15 s), la cubital irriga el arco palmar: <b>se puede punzar la radial</b>.") },
 { id: "no", r: T("Segue pálida", "Sigue pálida"), d: T("<b>Não puncionar essa radial</b>: risco de isquemia da mão. Buscar outro local.", "<b>No punzar esa radial</b>: riesgo de isquemia de la mano. Buscar otro sitio.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("A guia pede o teste (passo 8) para avaliar a <b>circulação colateral da ulnar ao arco palmar</b>, mas não explica como se faz: o passo a passo é conhecimento geral. Confirme o tempo com o professor.", "La guía pide el test (paso 8) para evaluar la <b>circulación colateral de la cubital al arco palmar</b>, pero no explica cómo se hace: el paso a paso es conocimiento general. Confirmá el tiempo con el profesor.") }
 ], { cap: T("Círculos cinza: os dedos que comprimem. Desenho de conhecimento geral. ", "Círculos grises: los dedos que comprimen. Dibujo de conocimiento general. ") + AV });
 },
 /* 4 toma de muestras */
 hemocultivo: () => passos(T("Hemocultivo", "Hemocultivo"), [
 T("Lavado de mãos", "Lavado de manos"), T("Luvas comuns", "Guantes comunes"), T("Palpar a veia e antissepsia da pele (iodo 2%, iodopovidona 10% ou álcool 70%)", "Palpar la vena y asepsia de la piel (iodo 2%, iodopovidona 10% o alcohol 70%)"),
 T("Garrote", "Lazo"), T("Compressa fenestrada", "Compresa fenestrada"), T("Abrir o pacote e calçar luvas estéreis", "Abrir el paquete y colocarse guantes estériles"), T("Repetir a antissepsia com gaze estéril", "Volver a hacer la asepsia con gasa estéril"),
 T("Deixar agir um minuto", "Dejar actuar un minuto"), T("Conectar agulha e seringa de forma estéril", "Conectar la aguja a la jeringa en forma estéril"),
 T("Extrair sem voltar a palpar a zona: adulto 8 a 10 ml, criança 1 a 3 ml", "Extraer sin volver a palpar la zona: adultos 8 a 10 ml, niños 1 a 3 ml"), T("Soltar o garrote", "Retirar el lazo"),
 T("Passar o sangue ao frasco sem entrar ar (deixar um pouco na seringa)", "Transferir la sangre al frasco sin que entre aire (dejar un poco en la jeringa)"), T("Cobrir com algodão e fita", "Cubrir con algodón y cinta"), T("Descartar a agulha", "Descartar la aguja"),
 T("Etiqueta de código de barras na ordem", "Sticker de código de barras en la orden"), T("2º hemocultivo: outro acesso venoso; se não houver, mesmo local com 20 min de diferença", "2º hemocultivo: otro acceso venoso; si no hay, mismo sitio con 20 min de diferencia"),
 T("Enviar os frascos; lavado de mãos, arrumar a unidade e registrar", "Enviar los frascos; lavado de manos, acomodar la unidad y registrar")
 ], T("Guia \"Toma de muestras\". Os últimos passos estão só na lista de verificação.", "Guía \"Toma de muestras\". Los últimos pasos están solo en la lista de cotejo.")),
 outrasAmostras: () => tabela(T("Urocultivo, ponta de cateter e escarro", "Urocultivo, punta de catéter y esputo"), [T("Como se colhe", "Cómo se toma"), T("Cuidado-chave", "Cuidado clave")], [
 [T("Urocultivo (jato médio)", "Urocultivo (chorro medio)"), v.tx(T("Higiene; desprezar o 1º jato (~10 ml); colher o jato médio no frasco estéril; desprezar o final", "Higiene; despreciar el 1er chorro (~10 ml); recolectar el chorro medio en frasco estéril; desechar el final")), v.tx(T("Não mandar da bolsa coletora; sem laboratório: geladeira a 4–8 °C", "No enviar de la bolsa colectora; sin laboratorio: heladera a 4–8 °C"))],
 [T("Com sonda vesical", "Con sonda vesical"), v.tx(T("Clampear 15 min, desinfetar e puncionar a sonda a 10 cm do meato", "Clampear 15 min, desinfectar y punzar la sonda a 10 cm del meato")), v.tx(T("Seringa e agulha estéreis; nunca a ponta da sonda", "Jeringa y aguja estériles; nunca la punta de la sonda"))],
 [T("Ponta de cateter", "Punta de catéter"), v.tx(T("Desinfetar ao redor e cortar só os 4–5 cm da ponta", "Desinfectar alrededor y cortar solo 4–5 cm de la punta")), v.tx(T("Frasco seco estéril; com pus, cultivar o pus com seringa", "Frasco seco estéril; con pus, cultivarlo con jeringa"))],
 [T("Escarro", "Esputo"), v.tx(T("Higiene bucal (escovar, gargarejo com água bicarbonatada); recipiente estéril de boca larga, de manhã", "Higiene bucal (cepillado, gárgaras con agua bicarbonatada); recipiente estéril de boca ancha, a la mañana")), v.tx(T("Expectoração profunda: com aspecto de saliva não serve; seriado = 3 dias", "Expectoración profunda: con aspecto de saliva no sirve; seriado = 3 días"))]
 ], T("Cubra e diga como colher e o cuidado de cada amostra.", "Cubrí y decí cómo se toma y el cuidado de cada muestra."), null, T("Guia \"Toma de muestras\". ", "Guía \"Toma de muestras\". ") + AV)
 };

 const temas = [
 {
 id: "lavado", n: "1.1", estudado: "2026-12-10",
 nome: T("Lavado de mãos", "Lavado de manos"), curto: T("Lavado de mãos", "Lavado de manos"),
 sub: T("Técnica da OMS, tempos, quando lavar", "Técnica de la OMS, tiempos, cuándo lavarse"),
 figuras: ["lavadoPassos", "lavadoTempo"],
 aviso: T("Da página de IPC que a Raquel montou com as guias do laboratório e o resumo da OMS. Os 5 momentos da OMS são conhecimento geral (na guia estão numa imagem que não foi lida).", "De la página de IPC que Raquel armó con las guías del laboratorio y el resumen de la OMS. Los 5 momentos de la OMS son conocimiento general (en la guía están en una imagen que no se pudo leer)."),
 chave: T("Água e sabão 40 a 60 s (obrigatório com sujeira visível); álcool 20 a 30 s, até secar. Tirar adornos antes, fechar a torneira com a toalha.", "Agua y jabón 40 a 60 s (obligatorio con suciedad visible); alcohol 20 a 30 s, hasta que se seque. Sacar adornos antes, cerrar la canilla con la toalla."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Torneira com água corrente, sabão neutro ou levemente ácido, toalha descartável, solução alcoólica, creme hidratante se necessário.", "Canilla con agua corriente, jabón neutro o ligeramente ácido, toalla descartable, solución alcohólica, crema hidratante según necesidad.")]],
 [T("Quando lavar (guia do laboratório)", "Cuándo lavarse (guía del laboratorio)"), [
 T("Antes e depois do contato direto com pacientes; depois de tirar as luvas.", "Antes y después del contacto directo con pacientes; después de quitarse los guantes."),
 T("Antes de manipular um dispositivo invasivo (com ou sem luvas).", "Antes de manipular un dispositivo invasivo (con o sin guantes)."),
 T("Depois de contato com líquidos, excreções, mucosas, pele não íntegra ou curativos; ao passar de uma área contaminada a uma limpa; depois de tocar objetos (cama, mesa de cabeceira).", "Después del contacto con líquidos o excreciones, mucosas, piel no intacta o vendajes; al pasar de un área contaminada a una limpia; después del contacto con objetos (cama, mesa de luz).")
 ]],
 [T("Para lembrar", "Para recordar"), [
 T("5 momentos da OMS: antes do contato com o paciente, antes de tarefa limpa/asséptica, depois do risco de exposição a fluidos, depois do contato com o paciente, depois do contato com o entorno" + GEN, "5 momentos de la OMS: antes del contacto con el paciente, antes de una tarea limpia/aséptica, después del riesgo de exposición a fluidos, después del contacto con el paciente, después del contacto con el entorno" + GEN),
 T("Antissepsia de mãos: reduz a flora transitória sem afetar a residente.", "Antisepsia de manos: reduce la flora transitoria sin afectar la flora residente.")
 ]]
 ],
 memo: [[T("adornos fora", "sin adornos"), ">", T("molhar", "mojar"), ">", T("sabão", "jabón"), ">", T("7 fricções", "7 fricciones"), ">", T("enxaguar", "enjuagar"), ">", T("secar", "secar"), ">", T("fechar com a toalha", "cerrar con la toalla")],
 [T("água e sabão", "agua y jabón"), ">", "40–60 s", "·", T("álcool", "alcohol"), ">", "20–30 s"]],
 mapa: { c: T("Lavado|de mãos", "Lavado|de manos"), r: [
 { t: T("Água e sabão", "Agua y jabón"), f: ["40–60 s", T("Sujeira visível", "Suciedad visible")] },
 { t: T("Álcool", "Alcohol"), f: ["20–30 s", T("Até secar", "Hasta que se seque")] },
 { t: T("Quando", "Cuándo"), f: [T("Antes e depois do paciente", "Antes y después del paciente"), T("Depois das luvas", "Después de los guantes")] },
 { t: T("Detalhes", "Detalles"), f: [T("Sem adornos", "Sin adornos"), T("Torneira com a toalha", "Canilla con la toalla")] }
 ] },
 guiada: { q: T("Você acabou de tirar as luvas depois de colher sangue e há uma gota de sangue no punho. O que faz e quanto tempo leva?", "Acabás de sacarte los guantes después de una extracción y hay una gota de sangre en la muñeca. ¿Qué hacés y cuánto tarda?"),
 dicas: [T("Com sujeira visível, álcool serve?", "Con suciedad visible, ¿sirve el alcohol?"), T("Qual o tempo do lavado com água e sabão?", "¿Cuánto dura el lavado con agua y jabón?"), T("Como fecha a torneira?", "¿Cómo cerrás la canilla?")],
 r: T("Lavado com água e sabão (sujeira visível), 40 a 60 segundos, com a técnica da OMS; secar com toalha descartável e fechar a torneira com a mesma toalha.", "Lavado con agua y jabón (suciedad visible), 40 a 60 segundos, con la técnica de la OMS; secar con toalla descartable y cerrar la canilla con la misma toalla.") },
 quiz: [
 Q("Quanto dura o lavado de mãos com água e sabão?", "¿Cuánto dura el lavado de manos con agua y jabón?", [["40 a 60 segundos"], ["20 a 30 segundos"], ["10 segundos"], ["2 minutos"]], "Guia da OMS. Com álcool: 20 a 30 segundos.", "Guía OMS. Con alcohol: 20 a 30 segundos."),
 Q("Quanto dura a higiene de mãos com álcool em gel?", "¿Cuánto dura la higiene de manos con alcohol en gel?", [["20 a 30 segundos"], ["40 a 60 segundos"], ["5 segundos"], ["1 a 2 minutos"]], "Guia da OMS: esfregar até secar.", "Guía OMS: frotar hasta que se sequen."),
 Q("O que se faz antes de molhar as mãos?", "¿Qué se hace antes de mojarse las manos?", [["Tirar anéis, pulseiras e relógio", "Retirar anillos, pulseras y reloj"], ["Calçar luvas", "Ponerse guantes"], ["Aplicar álcool", "Aplicar alcohol"], ["Secar com toalha", "Secarse con toalla"]], "Lista de verificação: também unhas curtas e sem esmalte.", "Lista de cotejo: también uñas cortas y sin esmalte."),
 Q("Com o que se fecha a torneira?", "¿Con qué se cierra la canilla?", [["Com a mesma toalha descartável", "Con la misma toalla descartable"], ["Com a mão limpa", "Con la mano limpia"], ["Com o cotovelo molhado", "Con el codo mojado"], ["Fica aberta", "Se deja abierta"]], "Guia da OMS, passo 10.", "Guía OMS, paso 10."),
 Q("Mãos visivelmente sujas de sangue. O que corresponde?", "Manos visiblemente sucias con sangre. ¿Qué corresponde?", [["Lavado com água e sabão", "Lavado con agua y jabón"], ["Só álcool em gel", "Solo alcohol en gel"], ["Só secar", "Solo secarlas"], ["Sabão e álcool juntos", "Jabón y alcohol juntos"]], "Guia da OMS. Não usar sabão e álcool ao mesmo tempo.", "Guía OMS. No usar jabón y alcohol en forma concomitante."),
 Q("Que passo vem logo depois de \"palma contra palma\"?", "¿Qué paso va justo después de \"palma contra palma\"?", [["Palma direita sobre o dorso esquerdo, dedos entrelaçados", "Palma derecha sobre dorso izquierdo con dedos entrelazados"], ["Enxaguar", "Enjuagar"], ["Esfregar os polegares", "Frotar los pulgares"], ["Secar", "Secar"]], "Guia da OMS, passo 3.", "Guía OMS, paso 3."),
 Q("Segundo a guia do laboratório, quando lavar as mãos?", "Según la guía del laboratorio, ¿cuándo hay que lavarse las manos?", [["Depois de tirar as luvas", "Después de quitarse los guantes"], ["Só se estiverem sujas", "Solo si se ven sucias"], ["Só ao começar o plantão", "Solo al empezar la guardia"], ["Só antes de comer", "Solo antes de comer"]], "Guia \"Lavado de manos\": quando lavar.", "Guía \"Lavado de Manos\": ¿cuándo lavarse las manos?"),
 Q("A antissepsia de mãos:", "La antisepsia de manos:", [["Reduz a flora transitória sem afetar a residente", "Reduce la flora transitoria sin afectar la residente"], ["Elimina toda a flora residente", "Elimina toda la flora residente"], ["Só funciona com água quente", "Solo sirve con agua caliente"], ["Esteriliza as mãos", "Esteriliza las manos"]], "Guia \"Lavado de manos\", definições.", "Guía \"Lavado de Manos\", definiciones.")
 ],
 termos: [["torneira", "canilla"], ["toalha descartável", "toalla descartable"], ["flora transitória", "flora transitoria"], ["fricção", "fricción"]],
 erro: T("Usar só álcool com a mão visivelmente suja, ou fechar a torneira com a mão já limpa.", "Usar solo alcohol con la mano visiblemente sucia, o cerrar la canilla con la mano ya limpia.")
 },
 {
 id: "venosa", n: "1.2", estudado: "2026-12-10",
 nome: T("Extração de sangue venoso", "Extracción de sangre venosa"), curto: T("Sangue venoso", "Sangre venosa"),
 sub: T("23 passos, ângulo, ordem dos tubos", "23 pasos, ángulo, orden de los tubos"),
 figuras: ["venosaPassos", "venosaAngulo", "tubos"],
 aviso: T("Guia \"Extração de sangue venoso para laboratório\". A ordem dos tubos vem da infografia \"Sangre venosa\". A guia dá 45° num passo e 10–30° em outro: confirme com o professor.", "Guía \"Extracción de sangre venosa para laboratorio\". El orden de los tubos viene de la infografía \"Sangre venosa\". La guía da 45° en un paso y 10–30° en otro: confirmá con el profesor."),
 chave: T("Garrote 15–20 cm acima, limpar do centro para fora, bisel para cima, soltar o garrote quando o sangue flui, encher os tubos devagar: hemocultivo → celeste → vermelho/amarelo → verde/lilás.", "Lazo 15–20 cm por encima, limpiar del centro hacia afuera, bisel hacia arriba, retirar el lazo cuando fluye la sangre, llenar los tubos despacio: hemocultivo → celeste → rojo/amarillo → verde/lila."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Álcool 70%, algodão, garrote, luvas não estéreis, agulhas, seringas de 10 ml, descartador, tubos, fita, caneta.", "Alcohol 70%, algodón, liga o lazo, guantes no estériles, agujas E/V, jeringas de 10 ml, descartador, tubos, cinta, lapicera.")]],
 [T("Veias e cuidados", "Venas y cuidados"), [
 T("Veias de eleição: antecubitais. Cefálica na face lateral (radial), basílica na medial (ulnar).", "Venas de elección: antecubitales. Cefálica en la cara lateral (radial), basílica en la medial (cubital)."),
 T("A artéria braquial fica abaixo da basílica: cuidado com a punção arterial.", "La arteria braquial está por debajo de la basílica: cuidado con la punción arterial."),
 T("Se não der no membro superior: veias das pernas ou jugulares externas.", "Si no se puede en el miembro superior: venas de las piernas o yugulares externas."),
 T("Não puncionar braço com hematoma, edema, veia trombosada, fístula arteriovenosa ou do lado de uma mastectomia.", "No punzar un brazo con hematoma, edema, vena trombosada, fístula arteriovenosa o del lado de una mastectomía."),
 T("Inverter suavemente 3 a 10 vezes os tubos com aditivo (infografia).", "Invertir suavemente 3 a 10 veces los tubos con aditivo (infografía).")
 ]]
 ],
 memo: [[T("garrote 15–20 cm", "lazo 15–20 cm"), ">", T("luvas", "guantes"), ">", T("limpar do centro para fora", "limpiar del centro afuera"), ">", T("bisel ↑", "bisel ↑"), ">", T("flui: solta garrote", "fluye: saca lazo"), ">", T("algodão e tira", "algodón y retira"), ">", T("descarta", "descarta"), ">", T("tubos", "tubos")],
 [T("hemocultivo", "hemocultivo"), ">", T("celeste", "celeste"), ">", T("vermelho/amarelo", "rojo/amarillo"), ">", T("verde/lilás", "verde/lila")]],
 mapa: { c: T("Sangue|venoso", "Sangre|venosa"), r: [
 { t: T("Preparo", "Preparación"), f: [T("Antebraço supinado", "Antebrazo supinado"), T("Garrote 15–20 cm", "Lazo 15–20 cm")] },
 { t: T("Punção", "Punción"), f: [T("Bisel para cima", "Bisel hacia arriba"), T("10–30° (guia: 45°)", "10–30° (guía: 45°)")] },
 { t: T("Tubos", "Tubos"), f: [T("Hemocultivo primeiro", "Hemocultivo primero"), T("Devagar pela parede", "Despacio por la pared")] },
 { t: T("Não puncionar", "No punzar"), f: [T("Fístula AV, edema", "Fístula AV, edema"), T("Lado da mastectomia", "Lado de la mastectomía")] }
 ] },
 guiada: { q: T("Você entrou na veia e o sangue começou a fluir. Quais são os próximos passos até encher os tubos?", "Entraste en la vena y la sangre empezó a fluir. ¿Cuáles son los pasos siguientes hasta llenar los tubos?"),
 dicas: [T("O que se tira primeiro, o garrote ou a agulha?", "¿Qué se saca primero, el lazo o la aguja?"), T("O que se faz com a agulha antes dos tubos?", "¿Qué se hace con la aguja antes de los tubos?"), T("Como se enche o tubo e em que ordem?", "¿Cómo se llena el tubo y en qué orden?")],
 r: T("Soltar o garrote; algodão, tirar a agulha num só movimento e comprimir; cobrir; descartar a agulha; encher os tubos devagar pela parede, na ordem hemocultivo, celeste, vermelho/amarelo, verde/lilás; rotular e enviar.", "Retirar el lazo; algodón, retirar la aguja en un solo movimiento y presionar; cubrir; descartar la aguja; llenar los tubos despacio por la pared, en el orden hemocultivo, celeste, rojo/amarillo, verde/lila; rotular y enviar.") },
 quiz: [
 Q("Na extração venosa, onde vai o garrote?", "En la extracción venosa, ¿dónde va el lazo?", [["15 a 20 cm acima do ponto de punção", "15 a 20 cm por encima del punto de punción"], ["2 cm acima da prega do cotovelo", "2 cm por encima del pliegue del codo"], ["5 cm abaixo do ponto de punção", "5 cm por debajo del punto de punción"], ["No punho", "En la muñeca"]], "Passo 8.", "Paso 8."),
 Q("Que passo vem logo quando o sangue começa a fluir?", "¿Qué paso viene justo cuando empieza a fluir la sangre?", [["Soltar o garrote", "Retirar el lazo"], ["Tirar a agulha", "Retirar la aguja"], ["Encher os tubos", "Llenar los tubos"], ["Descartar a agulha", "Descartar la aguja"]], "Passo 14.", "Paso 14."),
 Q("Em que momento se enchem os tubos?", "¿En qué momento se llenan los tubos?", [["Depois de descartar a agulha", "Después de descartar la aguja"], ["Antes de soltar o garrote", "Antes de retirar el lazo"], ["Assim que se entra na veia", "Apenas se entra en la vena"], ["Antes de comprimir", "Antes de comprimir"]], "Passos 17 e 18.", "Pasos 17 y 18."),
 Q("Por que encher os tubos devagar, pela parede?", "¿Por qué llenar los tubos despacio, por la pared?", [["Para evitar a hemólise", "Para evitar la hemólisis"], ["Para não entrar ar na gasometria", "Para que no entre aire en la gasometría"], ["Para ativar o anticoagulante", "Para activar el anticoagulante"], ["Para o tubo não quebrar", "Para que no se rompa el tubo"]], "Passo 18: mas não tão devagar a ponto de coagular.", "Paso 18: pero no tan lento que se coagule."),
 Q("Que tubo se enche primeiro?", "¿Qué tubo se llena primero?", [["Frascos de hemocultivo", "Frascos de hemocultivo"], ["Celeste (citrato)", "Celeste (citrato)"], ["Vermelho/amarelo", "Rojo/amarillo"], ["Verde/lilás", "Verde/lila"]], "Infografia: 1º hemocultivo, 2º celeste, 3º vermelho/amarelo, 4º verde/lilás.", "Infografía: 1º hemocultivo, 2º celeste, 3º rojo/amarillo, 4º verde/lila."),
 Q("O tubo celeste tem citrato de sódio. Serve para:", "El tubo celeste tiene citrato de sodio. Sirve para:", [["Provas de coagulação", "Pruebas de coagulación"], ["Hemograma", "Hemograma"], ["Química com gel", "Química con gel"], ["Hemocultivo", "Hemocultivo"]], "Infografia \"Sangre venosa\".", "Infografía \"Sangre venosa\"."),
 Q("Posição do braço na extração venosa:", "Posición del brazo en la extracción venosa:", [["Antebraço supinado, apoiado, abaixo do coração", "Antebrazo supinado, apoyado, por debajo del corazón"], ["Antebraço em pronação, acima do coração", "Antebrazo en pronación, por encima del corazón"], ["Braço pendurado, sem apoio", "Brazo colgando, sin apoyo"], ["Punho em hiperextensão", "Muñeca en hiperextensión"]], "Passo 4.", "Paso 4."),
 Q("Como se limpa a zona?", "¿Cómo se limpia la zona?", [["Em círculos, do centro para fora", "En círculos, del centro hacia afuera"], ["De fora para o centro", "De afuera hacia el centro"], ["Em linhas de cima para baixo", "En líneas de arriba abajo"], ["Com luvas não precisa", "No hace falta con guantes"]], "Passo 10.", "Paso 10."),
 Q("Ao entrar na luz da veia:", "Al entrar en la luz de la vena:", [["Parar, baixar a agulha e avançar 1 a 4 mm", "Dejar de avanzar, bajar la aguja y avanzar 1 a 4 mm"], ["Aspirar com força", "Aspirar con fuerza"], ["Tirar garrote e agulha juntos", "Retirar lazo y aguja juntos"], ["Reorientar em leque", "Reorientar en abanico"]], "Passo 13.", "Paso 13."),
 Q("Em que braço não se punciona?", "¿En qué brazo no se punza?", [["Do lado de uma fístula arteriovenosa", "Del lado de una fístula arteriovenosa"], ["O braço dominante", "El brazo dominante"], ["O braço esquerdo", "El brazo izquierdo"], ["Qualquer um com relógio", "Cualquiera con reloj"]], "Considerações gerais.", "Consideraciones generales.")
 ],
 termos: [["garrote", "lazo / liga"], ["bisel", "bisel"], ["hemólise", "hemólisis"], ["descartador", "descartador"], ["veia basílica", "vena basílica"]],
 erro: T("Soltar o garrote depois de tirar a agulha (é antes: assim que o sangue flui), ou encher os tubos fora de ordem.", "Retirar el lazo después de sacar la aguja (es antes: apenas fluye la sangre), o llenar los tubos fuera de orden.")
 },
 {
 id: "arterial", n: "1.3", estudado: "2026-12-10",
 nome: T("Extração de sangue arterial (gasometria)", "Extracción de sangre arterial (gasometría)"), curto: T("Sangue arterial", "Sangre arterial"),
 sub: T("Heparina, radial, teste de Allen, 30 min", "Heparina, radial, test de Allen, 30 min"),
 figuras: ["arterialPassos", "arterialAngulo", "allen"],
 aviso: T("Guia \"Extração de sangue arterial para gasometria\". Como se faz o teste de Allen é conhecimento geral: a guia pede o teste mas não explica.", "Guía \"Extracción de sangre arterial para gasometría\". Cómo se hace el test de Allen es conocimiento general: la guía pide el test pero no lo explica."),
 chave: T("Seringa com 0,1 ml de heparina; radial de eleição com teste de Allen antes; bisel para cima a 30–45°, 2–3 cm acima da prega; comprimir 5 min; sem bolhas, tampa e laboratório em até 30 min.", "Jeringa con 0,1 ml de heparina; radial de elección con test de Allen antes; bisel hacia arriba a 30–45°, 2–3 cm sobre el pliegue; comprimir 5 min; sin burbujas, tapón y laboratorio en hasta 30 min."),
 resumo: [
 [T("Materiais", "Materiales"), [T("Luvas não estéreis, seringa de 1 ml com tampa obturadora, 2 agulhas, heparina sódica, álcool 70°, gaze, algodão, fita, descartador, estetoscópio, oxímetro.", "Guantes no estériles, jeringa de 1 ml con tapón obturador, 2 agujas E/V, heparina sódica, alcohol 70°, gasa, torunda de algodón, cinta, descartador, estetoscopio, oxímetro.")]],
 [T("Cuidados", "Cuidados"), [
 T("Mede PaO2, PaCO2, pH, saturação de O2, HCO3 ou excesso de base.", "Mide PaO2, PaCO2, pH, saturación de O2, HCO3 o exceso de base."),
 T("Com O2: tirar pelo menos 20 min antes, se o estado permitir e com oximetria; se não der, anotar a FiO2 no pedido.", "Con O2: retirarlo al menos 20 min antes, si el estado lo permite y con oximetría; si no, anotar la FiO2 en el volante."),
 T("Buscar outra artéria se houver trombose, infecção local, alteração anatômica, cirurgia prévia, fístula AV ou Raynaud ativo.", "Buscar otra arteria si hay trombosis, infección local, alteraciones anatómicas, cirugía previa, fístula AV o Raynaud activo."),
 T("Suspender com dor intensa, espasmo arterial, reação vagal ou hematoma.", "Suspender ante dolor intenso, espasmo arterial, reacción vagal o hematoma.")
 ]]
 ],
 memo: [[T("heparina 0,1 ml", "heparina 0,1 ml"), ">", T("Fowler", "fowler"), ">", T("radial + Allen", "radial + Allen"), ">", "30–45°", ">", T("comprimir 5 min", "comprimir 5 min"), ">", T("sem bolhas", "sin burbujas"), ">", T("tampa", "tapón"), ">", T("lab ≤ 30 min", "lab ≤ 30 min")]],
 mapa: { c: T("Sangue|arterial", "Sangre|arterial"), r: [
 { t: T("Antes", "Antes"), f: [T("Heparina 0,1 ml", "Heparina 0,1 ml"), T("Teste de Allen", "Test de Allen")] },
 { t: T("Punção", "Punción"), f: [T("Radial, 30–45°", "Radial, 30–45°"), T("2–3 cm da prega", "2–3 cm del pliegue")] },
 { t: T("Depois", "Después"), f: [T("Comprimir 5 min", "Comprimir 5 min"), T("Sem bolhas, ≤ 30 min", "Sin burbujas, ≤ 30 min")] },
 { t: T("Suspender", "Suspender"), f: [T("Dor, espasmo", "Dolor, espasmo"), T("Reação vagal, hematoma", "Reacción vagal, hematoma")] }
 ] },
 guiada: { q: T("Antes de puncionar a radial, você faz o teste de Allen. Conte como se faz e o que decide.", "Antes de punzar la radial hacés el test de Allen. Contá cómo se hace y qué decide."),
 dicas: [T("Quais artérias se comprimem?", "¿Qué arterias se comprimen?"), T("Qual se solta e qual fica comprimida?", "¿Cuál se suelta y cuál queda comprimida?"), T("E se a palma não cora?", "¿Y si la palma no se colorea?")],
 r: T("Punho fechado para esvaziar a palma, comprimir radial e ulnar, abrir a mão (pálida), soltar só a ulnar. Se cora em poucos segundos, a colateral funciona e pode puncionar a radial; se segue pálida, não puncionar essa radial.", "Puño cerrado para vaciar la palma, comprimir radial y cubital, abrir la mano (pálida), soltar solo la cubital. Si se colorea en pocos segundos, la colateral funciona y se puede punzar la radial; si sigue pálida, no punzar esa radial.") },
 quiz: [
 Q("Quanta heparina sódica leva a seringa?", "¿Cuánta heparina sódica lleva la jeringa?", [["0,1 ml"], ["1 ml"], ["0,5 ml"], ["2 ml"]], "Passo 2.", "Paso 2."),
 Q("Artéria de eleição para gasometria:", "Arteria de elección para gasometría:", [["Radial"], ["Braquial"], ["Femoral"], ["Pediosa", "Pedia"]], "Passo 7.", "Paso 7."),
 Q("Que prova se faz antes de puncionar a radial?", "¿Qué prueba se hace antes de punzar la radial?", [["Teste de Allen", "Test de Allen"], ["Prova do laço", "Prueba del lazo"], ["Sinal da prega", "Signo del pliegue"], ["Prova de Rinne", "Prueba de Rinne"]], "Passo 8.", "Paso 8."),
 Q("Para que serve o teste de Allen?", "¿Para qué sirve el test de Allen?", [["Avaliar a circulação colateral da ulnar ao arco palmar", "Valorar la circulación colateral de la arteria cubital al arco palmar"], ["Ver se a veia está cheia", "Ver si la vena está llena"], ["Medir a pressão arterial", "Medir la presión arterial"], ["Escolher o ângulo da agulha", "Elegir el ángulo de la aguja"]], "Passo 8 da guia.", "Paso 8 de la guía."),
 Q("Ângulo e local da punção radial:", "Ángulo y sitio de la punción radial:", [["30 a 45°, 2 a 3 cm proximal à prega do punho", "30 a 45°, 2 a 3 cm proximal al pliegue de la muñeca"], ["10 a 30° na fossa antecubital", "10 a 30° en la fosa antecubital"], ["90° na tabaqueira anatômica", "90° en la tabaquera anatómica"], ["15° a 5 cm do cotovelo", "15° a 5 cm del codo"]], "Passo 13.", "Paso 13."),
 Q("Quanto tempo se comprime depois da punção radial?", "¿Cuánto tiempo se comprime después de la punción radial?", [["Uns 5 minutos", "Unos 5 minutos"], ["30 segundos"], ["1 minuto"], ["15 minutos"]], "Passo 16: femoral uns 10 min.", "Paso 16: femoral ~10 min."),
 Q("Em quanto tempo a amostra deve ser analisada?", "¿En cuánto tiempo hay que analizar la muestra?", [["No máximo 30 minutos, em temperatura ambiente", "Máximo 30 minutos, a temperatura ambiente"], ["Até 2 horas, na geladeira", "Hasta 2 horas, en heladera"], ["Até 24 horas", "Hasta 24 horas"], ["Não tem prazo", "No tiene plazo"]], "Passo 21.", "Paso 21."),
 Q("Paciente com O2. O que indica a guia antes da extração?", "Paciente con O2. ¿Qué indica la guía antes de la extracción?", [["Tirar pelo menos 20 min antes se possível; se não, anotar a FiO2", "Retirarlo al menos 20 min antes si se puede; si no, anotar la FiO2"], ["Aumentar o fluxo", "Aumentar el flujo"], ["Tirar 5 min antes", "Retirarlo 5 min antes"], ["Nada", "Nada"]], "Considerações gerais.", "Consideraciones generales.", 1),
 Q("Se não sai sangue na punção arterial:", "Si no sale sangre en la punción arterial:", [["Recuar sem sair da pele e reorientar em leque", "Retirar sin salir de la piel y reorientar en abanico"], ["Tirar e puncionar o outro braço", "Sacar y punzar el otro brazo"], ["Aspirar com força", "Aspirar con fuerza"], ["Trocar a agulha", "Cambiar la aguja"]], "Passo 14.", "Paso 14."),
 Q("Depois de descartar a agulha, com a seringa vertical:", "Después de descartar la aguja, con la jeringa vertical:", [["Tirar as bolhas de ar", "Retirar las burbujas de aire"], ["Agitar a seringa", "Agitar la jeringa"], ["Passar o sangue a um tubo", "Pasar la sangre a un tubo"], ["Pôr na geladeira", "Ponerla en la heladera"]], "Passo 18. Depois: tampa e rótulo.", "Paso 18. Después: tapón obturador y rótulo."),
 Q("No teste de Allen, depois de comprimir as duas artérias e abrir a mão, qual se solta?", "En el test de Allen, después de comprimir las dos arterias y abrir la mano, ¿cuál se suelta?", [["Só a ulnar", "Solo la cubital"], ["Só a radial", "Solo la radial"], ["As duas", "Las dos a la vez"], ["Nenhuma", "Ninguna"]], "Conhecimento geral: a radial segue comprimida.", "Conocimiento general: la radial sigue comprimida."),
 Q("No teste de Allen, ao comprimir as duas artérias e abrir a mão, a palma fica:", "En el test de Allen, al comprimir las dos arterias y abrir la mano, la palma queda:", [["Pálida"], ["Vermelha", "Roja"], ["Roxa", "Morada"], ["Igual a antes", "Igual que antes"]], "Conhecimento geral.", "Conocimiento general."),
 Q("Teste de Allen: ao soltar a ulnar a palma segue pálida. O que fazer?", "Test de Allen: al soltar la cubital la palma sigue pálida. ¿Qué se hace?", [["Não puncionar essa radial e buscar outro local", "No punzar esa radial y buscar otro sitio"], ["Puncionar a radial assim mesmo", "Punzar igual la radial"], ["Puncionar a artéria ulnar", "Punzar la arteria cubital"], ["Repetir com garrote", "Repetir con el lazo"]], "Conhecimento geral: risco de isquemia da mão.", "Conocimiento general: riesgo de isquemia de la mano.", 1),
 Q("Quando se suspende a punção arterial?", "¿Cuándo se suspende la punción arterial?", [["Dor intensa, espasmo arterial, reação vagal ou hematoma", "Dolor intenso, espasmo arterial, reacción vagal o hematoma"], ["Quando o paciente fala", "Cuando el paciente habla"], ["Se o pulso é forte", "Si el pulso es fuerte"], ["Nunca", "Nunca"]], "Considerações gerais.", "Consideraciones generales.")
 ],
 termos: [["artéria ulnar", "arteria cubital"], ["teste de Allen", "test de Allen"], ["tampa obturadora", "tapón obturador"], ["gasometria", "gasometría"], ["em leque", "en abanico"]],
 erro: T("Soltar a radial no teste de Allen (é a ulnar que se solta), ou deixar bolhas e demorar mais de 30 min para levar a amostra.", "Soltar la radial en el test de Allen (se suelta la cubital), o dejar burbujas y tardar más de 30 min en llevar la muestra.")
 },
 {
 id: "amostras", n: "1.4", estudado: "2026-12-10",
 nome: T("Coleta de amostras", "Toma de muestras"), curto: T("Coleta de amostras", "Toma de muestras"),
 sub: T("Hemocultivo, urocultivo, ponta de cateter, escarro", "Hemocultivo, urocultivo, punta de catéter, esputo"),
 figuras: ["hemocultivo", "outrasAmostras"],
 aviso: T("Guia \"Toma de muestras: hemocultivo, ponta de cateter, swabs, urocultivo, cultivo de escarro\".", "Guía \"Toma de muestras: Hemocultivo, punta de catéter, hisopados, urocultivo, cultivo de esputo\"."),
 chave: T("Hemocultivo: antissepsia duas vezes, esperar 1 min, não voltar a palpar, adulto 8–10 ml, 2º de outro acesso ou 20 min depois. Urina: jato médio, nunca da bolsa. Ponta de cateter: 4–5 cm. Escarro: profundo, não saliva.", "Hemocultivo: asepsia dos veces, esperar 1 min, no volver a palpar, adulto 8–10 ml, 2º de otro acceso o 20 min después. Orina: chorro medio, nunca de la bolsa. Punta de catéter: 4–5 cm. Esputo: profundo, no saliva."),
 resumo: [
 [T("Rótulo e pedido", "Rótulo y orden"), [
 T("Rótulo: nome do paciente, quarto, local do cultivo, hora e dia da coleta.", "Rótulo: nombre del paciente, habitación, sitio de cultivo, hora y día de recolección."),
 T("Pedido: nome, idade, sexo e quarto; médico; local anatômico; diagnóstico e dados clínicos; procedimentos; antibióticos atuais ou recentes; internações e cultivos prévios.", "Orden: nombre, edad, sexo y habitación; médico solicitante; sitio anatómico; diagnóstico y datos clínicos; procedimientos especiales; antibióticos actuales o recientes; internaciones y cultivos previos."),
 T("Colher do foco ativo da lesão. O swab costuma ser escasso, contamina e resseca.", "Tomar la muestra del foco activo de la lesión. El hisopado suele ser escaso, se contamina y se deseca.")
 ]],
 [T("Detalhes", "Detalles"), [
 T("Hemocultivo: cada amostra é um set; um conjunto de sets é uma série. Sangue venoso ou arterial recupera germes igual.", "Hemocultivo: cada muestra (set) es un hemocultivo; un conjunto de sets es una serie. No hay diferencia entre sangre venosa y arterial."),
 T("Urina: preferir a 1ª da manhã ou 3 h de retenção. Micobactérias: 3 amostras em dias seguidos. Lactentes: nunca bolsa coletora.", "Orina: preferir la 1ª de la mañana o 3 h de retención. Micobacterias: 3 muestras en días sucesivos. Lactantes: nunca bolsas colectoras."),
 T("Escarro seriado: 3 amostras em 3 dias, em temperatura ambiente, levadas em até 24 h.", "Esputo seriado: 3 muestras en 3 días consecutivos, a temperatura ambiente, no más de 24 h antes de llevarlas."),
 T("COVID-19: 2 swabs de dácron (nasal e orofaríngeo) no mesmo tubo cônico com até 2 ml de soro ou meio viral.", "COVID-19: 2 hisopos de dacrón (nasal y orofaríngeo) en el mismo tubo cónico con hasta 2 ml de solución fisiológica o medio viral.")
 ]]
 ],
 memo: [[T("antissepsia", "asepsia"), ">", T("luva estéril", "guante estéril"), ">", T("antissepsia de novo", "asepsia otra vez"), ">", "1 min", ">", T("sem palpar", "sin palpar"), ">", "8–10 ml", ">", T("frasco sem ar", "frasco sin aire")],
 [T("urina", "orina"), ">", T("jato médio", "chorro medio"), "·", T("cateter", "catéter"), ">", "4–5 cm", "·", T("escarro", "esputo"), ">", T("profundo", "profundo")]],
 mapa: { c: T("Coleta de|amostras", "Toma de|muestras"), r: [
 { t: T("Hemocultivo", "Hemocultivo"), f: [T("1 min de antisséptico", "1 min de antiséptico"), T("8–10 ml adulto", "8–10 ml adulto")] },
 { t: T("Urocultivo", "Urocultivo"), f: [T("Jato médio", "Chorro medio"), T("Nunca da bolsa", "Nunca de la bolsa")] },
 { t: T("Ponta de cateter", "Punta de catéter"), f: [T("4–5 cm", "4–5 cm"), T("Frasco seco estéril", "Frasco seco estéril")] },
 { t: T("Escarro", "Esputo"), f: [T("Higiene bucal", "Higiene bucal"), T("Não saliva", "No saliva")] }
 ] },
 guiada: { q: T("Paciente com sonda vesical e pedido de urocultivo. Como você colhe?", "Paciente con sonda vesical y pedido de urocultivo. ¿Cómo tomás la muestra?"),
 dicas: [T("Pode tirar da bolsa?", "¿Se puede sacar de la bolsa?"), T("Quanto tempo se clampeia?", "¿Cuánto tiempo se clampea?"), T("Onde se punciona?", "¿Dónde se punza?")],
 r: T("Nunca da bolsa nem da ponta da sonda: clampear 15 min, desinfetar e puncionar a sonda a 10 cm do meato com seringa e agulha estéreis.", "Nunca de la bolsa ni de la punta de la sonda: clampear 15 min, desinfectar y punzar la sonda a 10 cm del meato con jeringa y aguja estériles.") },
 quiz: [
 Q("No hemocultivo, quanto se deixa o antisséptico agir?", "En el hemocultivo, ¿cuánto se deja actuar el antiséptico?", [["Um minuto", "Un minuto"], ["10 segundos"], ["5 minutos"], ["Não se espera", "No se espera"]], "Hemocultivo, passo 8.", "Técnica del hemocultivo, paso 8."),
 Q("Volume de sangue para hemocultivo no adulto:", "Volumen de sangre para hemocultivo en un adulto:", [["8 a 10 ml"], ["1 a 3 ml"], ["20 a 30 ml"], ["0,5 ml"]], "Crianças: 1 a 3 ml.", "Niños: 1 a 3 ml."),
 Q("Se não há outro acesso venoso para o 2º hemocultivo:", "Si no hay otro acceso venoso para el segundo hemocultivo:", [["Mesmo local, 20 minutos depois", "Mismo sitio, con 20 minutos de diferencia"], ["Mesmo local, na hora", "Mismo sitio, enseguida"], ["Da via periférica", "Se toma de la vía periférica"], ["Suspende", "Se suspende"]], "Passo 16.", "Paso 16."),
 Q("Ao extrair o sangue do hemocultivo, o que não se faz?", "Al extraer la sangre del hemocultivo, ¿qué no se debe hacer?", [["Voltar a palpar a zona preparada", "Volver a palpar la zona preparada"], ["Colocar o garrote", "Colocar el lazo"], ["Fazer a antissepsia", "Hacer la asepsia"], ["Calçar luvas estéreis", "Ponerse guantes estériles"]], "Passo 10.", "Paso 10."),
 Q("Que dados leva o rótulo de toda amostra?", "¿Qué datos lleva el rótulo de toda muestra?", [["Nome, quarto, local do cultivo, hora e dia", "Nombre, habitación, sitio de cultivo, hora y día"], ["Só o nome", "Solo el nombre"], ["Nome e diagnóstico", "Nombre y diagnóstico"], ["Nome e antibiótico", "Nombre y antibiótico"]], "Considerações gerais.", "Consideraciones generales."),
 Q("Urocultivo de jato médio. O que se faz com o primeiro jato?", "Urocultivo de chorro medio. ¿Qué se hace con el primer chorro?", [["Despreza-se", "Se desprecia"], ["Colhe-se", "Se recolecta"], ["Manda-se à parte", "Se manda aparte"], ["Mistura-se com o resto", "Se mezcla con el resto"]], "Uns 10 ml.", "Unos 10 ml."),
 Q("De onde não se deve mandar urina para cultivo?", "¿De dónde no se debe enviar orina para cultivo?", [["Da bolsa coletora", "De la bolsa colectora"], ["Do jato médio", "Del chorro medio"], ["Da punção da sonda", "De la punción de la sonda"], ["Da punção suprapúbica", "De punción suprapúbica"]], "Nem a ponta da sonda vesical.", "Tampoco la punta de la sonda vesical."),
 Q("Paciente com sonda vesical: como se colhe o urocultivo?", "Paciente con sonda vesical: ¿cómo se toma el urocultivo?", [["Clampear 15 min e puncionar a sonda a 10 cm do meato", "Clampear 15 min y punzar la sonda a 10 cm del meato"], ["Da bolsa coletora", "De la bolsa colectora"], ["Cortando a ponta da sonda", "Cortando la punta de la sonda"], ["Desconectando a bolsa", "Desconectando la bolsa"]], "Com seringa e agulha estéreis.", "Con jeringa y aguja estériles.", 1),
 Q("Ponta de cateter: quanto se corta?", "Punta de catéter: ¿cuánto se corta?", [["4 a 5 cm da ponta", "4 a 5 cm de la punta"], ["O cateter todo", "Todo el catéter"], ["1 cm"], ["10 cm"]], "Em frasco seco estéril.", "En frasco seco estéril."),
 Q("Cultivo de escarro: o que se faz antes?", "Cultivo de esputo: ¿qué se hace antes?", [["Higiene bucal: escovar, gargarejo e bochecho com água bicarbonatada", "Higiene bucal: cepillado, gárgaras y buches con agua bicarbonatada"], ["Jejum de 12 horas", "Ayuno de 12 horas"], ["Bochecho com álcool", "Enjuague con alcohol"], ["Nada", "Nada"]], "A amostra deve ser expectoração profunda, não saliva.", "La muestra debe ser expectoración profunda, no saliva.")
 ],
 termos: [["swab", "hisopo / hisopado"], ["jato médio", "chorro medio"], ["escarro", "esputo"], ["clampear", "clampear"], ["geladeira", "heladera"]],
 erro: T("Mandar urina da bolsa coletora, ou voltar a palpar a veia depois da antissepsia no hemocultivo.", "Enviar orina de la bolsa colectora, o volver a palpar la vena después de la asepsia en el hemocultivo.")
 }
 ];

 const cartoes = temas.flatMap(t => t.quiz.map(q => [t.id, 0, q.q, q.o[0] + ". " + q.e]));

 return {
 figuras, cartoes,
 unidade: {
 id: "extracoes",
 nome: T("Lavado de mãos, extrações e amostras", "Lavado de manos, extracciones y muestras"),
 curto: T("Extrações", "Extracciones"),
 fonte: T("Guias do Laboratório de Habilidades Clínicas (IPC 2026), via página de estudo da Raquel", "Guías del Laboratorio de Habilidades Clínicas (IPC 2026), vía la página de estudio de Raquel"),
 temas,
 pendentes: [],
 nota: null
 }
 };
});
