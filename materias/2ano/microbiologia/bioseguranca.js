/* Microbiologia (2º ano), unidade Isolamento e biossegurança. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: a página "Aislamiento y bioseguridad" que a Raquel estudou com o Claude dela (versão de 17/12, entregue em 20/12), feita da aula de
 Bioseguridad (Dra. Antonelli Sanz) e da Tabla de Precauciones de Aislamiento 2025 (Epidemiología HNRG). O porquê de cada doença e o EPP de cada tipo
 ela marcou como conhecimento geral: continua marcado. A lâmina original da tabela está na página completa. Cartões: só acrescentar no fim. */
window.registrarUnidade("microbiologia", "bioseguranca", 9, (T, U, H) => {
 const { tx, g, caixa, seta, svg, tabela, v } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const FONTE = T("Da página de isolamento e biossegurança da Raquel (17/12), feita da aula de Bioseguridad e da tabela HNRG 2025. ", "De la página de aislamiento y bioseguridad de Raquel (17/12), hecha de la clase de Bioseguridad y de la tabla HNRG 2025. ");
 const LEIA = T("Toque em Testar e diga cada casa antes de abrir.", "Toca Probar y di cada casilla antes de abrir.");
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}.sv .t-vi{fill:var(--vi)}.sv .t-rs{fill:var(--rs)}</style>`;
 const pessoa = (x, cor) => `<circle cx="${x}" cy="60" r="16" class="f-${cor}"/><rect x="${x - 18}" y="80" width="36" height="74" rx="14" class="f-${cor}"/>`;

 const figuras = {
 gotaAer: () => {
  let gotas = "", aer = "";
  [[70, 74, 6], [84, 92, 5.5], [96, 112, 5], [104, 134, 5], [110, 150, 4.5]].forEach(([x, y, r]) => gotas += `<circle cx="${x}" cy="${y}" r="${r}" class="f-bl"/>`);
  for (let i = 0; i < 26; i++) aer += `<circle cx="${214 + (i * 47) % 132}" cy="${70 + (i * 29) % 84}" r="2" class="f-gr"/>`;
  const corpo = ESTILO + pessoa(40, "sur") + `<path d="M24 160H350" class="ln k-mut"/>` +
   `<path d="M40 176H160" class="ln k-ink"/><path d="M40 170v12M160 170v12" class="ln k-ink"/>` + tx(100, 196, T("1 metro", "1 metro"), { a: "middle", c: "mut" }) +
   g("gota tudo", gotas + tx(130, 112, T("GOTA > 5 µm", "GOTA > 5 µm"), { c: "t-bl" }) + tx(130, 128, T("cai antes de 1 m", "cae antes de 1 m"), { c: "mut" })) +
   g("aer tudo", aer + tx(346, 40, T("AÉREA < 5 µm", "AÉREA < 5 µm"), { a: "end", c: "t-gr" }) + tx(346, 56, T("flutua e passa de 1 m", "flota y pasa el metro"), { a: "end", c: "mut" }));
  return U.estados(T("Gota ou ar: o tamanho da partícula", "Gota o aire: el tamaño de la partícula"), svg(204, T("Gotas maiores que 5 micras caem antes de 1 metro; partículas menores que 5 micras ficam no ar e passam de 1 metro", "Gotas mayores de 5 micras caen antes del metro; partículas menores de 5 micras quedan en el aire y pasan el metro"), corpo), [
   { id: "tudo", r: T("Os dois", "Los dos"), d: T("Tudo depende do <b>tamanho da partícula</b> (slide da aula sobre mecanismo de transmissão e fluxo de aerossolização).", "Todo depende del <b>tamaño de la partícula</b> (diapositiva de la clase sobre mecanismo de transmisión y flujo de aerosolización).") },
   { id: "gota", r: T("Gota", "Gota"), d: T("<b>> 5 µm</b> (gotas de Flügge): caem a <b>menos de 1 m</b>. Pega quem está perto quando o paciente tosse, espirra ou fala. Quarto individual ou coorte, >1 m entre pacientes; máscara cirúrgica para chegar a <1 m.", "<b>> 5 µm</b> (gotas de Flügge): caen a <b>menos de 1 m</b>. Contagia a quien está cerca cuando el paciente tose, estornuda o habla. Habitación individual o cohorte, >1 m entre pacientes; barbijo quirúrgico para acercarse a <1 m.") },
   { id: "aer", r: T("Aérea", "Aérea"), d: T("<b>< 5 µm</b>: ficam suspensas e passam de 1 m. Quarto individual com <b>pressão negativa ou filtro HEPA</b> e <b>porta sempre fechada</b>; o pessoal usa <b>N95</b> (a cirúrgica não basta; conhecimento geral).", "<b>< 5 µm</b>: quedan suspendidas y pasan el metro. Habitación individual con <b>presión negativa o filtros HEPA</b> y <b>puerta siempre cerrada</b>; el personal usa <b>N95</b> (el quirúrgico no alcanza; conocimiento general).") }
  ], { cap: CAPF });
 },
 tabela4: () => tabela(T("As quatro precauções (tabela HNRG 2025)", "Las cuatro precauciones (tabla HNRG 2025)"), [T("Para quem", "A quién"), T("Exemplos da tabela", "Ejemplos de la tabla")], [
  [T("Padrão", "Estándar"), v.tx(T("todos, sempre", "todos, siempre")), v.tx(T("mãos, salpicos: óculos/máscara/avental + luvas; não reencapar agulhas", "manos, salpicaduras: antiparras/barbijo/camisolín + guantes; no reencapuchar"))],
  [T("Contato", "Contacto"), v.tx(T("mãos, pele, superfícies", "manos, piel, superficies")), v.tx(T("multirresistentes, VSR, entéricos, C. difficile, sarna, piolho, EGA cutâneo", "multirresistentes, VSR, entéricos, C. difficile, sarna, piojos, EGA cutáneo"))],
  [T("Gota", "Gota"), v.tx("> 5 µm, < 1 m"), v.tx(T("Hib, meningococo, coqueluche, influenza, caxumba, rubéola, parvovírus, EGA faríngeo", "Hib, meningococo, coqueluche, influenza, parotiditis, rubéola, parvovirus, EGA faríngeo"))],
  [T("Respiratória (aérea)", "Respiratorias (aérea)"), v.tx("< 5 µm, > 1 m"), v.tx(T("TB pulmonar, sarampo, varicela, hantavírus Andes, SARS-CoV-2 com aerossol", "TBC pulmonar, sarampión, varicela, hantavirus Andes, SARS-CoV-2 con aerosoles"))]
 ], T("A padrão vale sempre; as outras se somam a ela.", "La estándar va siempre; las otras se suman a ella."), null, FONTE + H.AVISO),
 armadilhas: () => tabela(T("Pegadinhas: em duas colunas", "Trampas: en dos columnas"), [T("Precauções", "Precauciones"), T("Por quê", "Por qué")], [
  [T("EGA (S. pyogenes)", "EGA (S. pyogenes)"), v.tx(T("contato se cutâneo; gota se faríngeo, invasivo, escarlatina", "contacto si es cutáneo; gota si es respiratorio, invasivo, escarlatina")), v.tx(T("depende de onde está", "depende de dónde está"))],
  ["SARS-CoV-2", v.tx(T("gota sem aerossol; aérea com aerossol", "gota sin aerosoles; aérea con aerosoles")), v.tx(T("intubação, aspiração, nebulização [g]", "intubación, aspiración, nebulización [g]"))],
  [T("Zóster disseminado", "Zóster diseminado"), v.tx(T("contato + aérea", "contacto + aérea")), v.tx(T("vesículas e ar", "vesículas y aire"))],
  [T("Varicela", "Varicela"), v.tx(T("aérea + contato", "aérea + contacto")), v.tx(T("ar e vesículas", "aire y vesículas"))],
  [T("Adenovírus", "Adenovirus"), v.tx(T("gota + contato", "gota + contacto")), v.tx(T("sem envelope, resiste em superfícies", "sin envoltura, resiste en superficies"))]
 ], T("O asterisco da tabela quer dizer \"somar\" a outra precaução.", "El asterisco de la tabla significa \"sumar\" la otra precaución."), null, FONTE + H.AVISO),
 /* 12.2 EPP: ordem */
 epp: () => {
  const passo = (y, n, cor, s) => `<circle cx="22" cy="${y}" r="12" class="f-${cor}"/>` + tx(22, y + 4.5, String(n), { a: "middle" }) + tx(42, y + 4.5, s);
  const corpo = ESTILO +
   g("pon tudo", tx(10, 20, T("COLOCAR (OPS)", "COLOCAR (OPS)"), { c: "t-bl" }) + passo(46, 1, "bl", T("avental", "bata")) + passo(76, 2, "bl", T("máscara ou N95", "barbijo o N95")) +
    passo(106, 3, "bl", T("óculos", "gafas")) + passo(136, 4, "bl", T("luvas (sobre o punho)", "guantes (sobre la muñeca)"))) +
   g("tir tudo", `<g transform="translate(180 0)">` + tx(10, 20, T("TIRAR (OPS)", "RETIRAR (OPS)"), { c: "t-rd" }) + passo(46, 1, "rd", T("luvas", "guantes")) + passo(76, 2, "rd", T("avental (do avesso)", "bata (al revés)")) +
    passo(106, 3, "gr", T("mãos", "manos")) + passo(136, 4, "rd", T("óculos", "gafas")) + passo(166, 5, "rd", T("máscara", "barbijo")) + passo(196, 6, "gr", T("mãos", "manos")) + `</g>`) +
   g("tudo", tx(10, 176, T("antes: tirar joias,", "antes: sacar joyas,"), { c: "mut" }) + tx(10, 192, T("prender cabelo, álcool", "pelo recogido, alcohol"), { c: "mut" }));
  return U.estados(T("EPP: a ordem importa", "EPP: el orden importa"), svg(210, T("Ordem de colocação do EPP: avental, máscara, óculos, luvas; ordem de retirada: luvas, avental, mãos, óculos, máscara, mãos", "Orden de colocación del EPP: bata, barbijo, gafas, guantes; orden de retiro: guantes, bata, manos, gafas, barbijo, manos"), corpo), [
   { id: "tudo", r: T("Ordem", "Orden"), d: T("Colocar de dentro para fora; tirar começando pelo mais sujo. O <b>maior risco está na retirada</b>.", "Colocar de adentro hacia afuera; retirar empezando por lo más sucio. El <b>mayor riesgo está en el retiro</b>.") },
   { id: "pon", r: T("Colocar", "Colocar"), d: T("Avental (amarrar pescoço e cintura) → máscara ou respirador → óculos → luvas por cima do punho. Antes: sem joias, cabelo preso, mãos com álcool, EPP íntegro.", "Bata (ajustar cuello y cintura) → barbijo o respirador → gafas → guantes sobre la muñeca. Antes: sin joyas, pelo recogido, manos con alcohol, EPP íntegro.") },
   { id: "tir", r: T("Tirar", "Retirar"), d: T("Luvas (\"luva com luva, pele com pele\") → avental do avesso → <b>mãos</b> → óculos e máscara de trás para frente → <b>mãos</b>. Descartar em contêiner de biossegurança.", "Guantes (\"guante con guante, piel con piel\") → bata al revés → <b>manos</b> → gafas y barbijo de atrás hacia adelante → <b>manos</b>. Descartar en contenedores de bioseguridad.") }
  ], { cap: CAPF });
 },
 esteril: () => tabela(T("Esterilização e desinfecção", "Esterilización y desinfección"), [T("O que mata", "Qué mata"), T("Esporos?", "¿Esporas?")], [
  [T("Esterilização", "Esterilización"), v.tx(T("toda forma de vida (autoclave 121–134 °C, peróxido)", "toda forma de vida (autoclave 121–134 °C, peróxido)")), v.up(T("sim", "sí"))],
  [T("Alto nível", "Alto nivel"), v.tx(T("formas vegetativas", "formas vegetativas")), v.eq(T("não garante", "no asegura"))],
  [T("Baixo nível", "Bajo nivel"), v.tx(T("vegetativas, alguns fungos e vírus lipídicos", "vegetativas, algunos hongos y virus lipídicos")), v.dn(T("não (nem micobactérias)", "no (ni micobacterias)"))]
 ], T("Por isso o C. difficile (esporos) vai em contato e se limpa com cloro.", "Por eso C. difficile (esporas) va en contacto y se limpia con cloro."), null, FONTE + H.AVISO)
 };

 const Q = (q, o, e, d) => ({ q, o, c: 0, e, d });
 const C = (t, p, r) => [t, 0, p, r];
 const temas = [
 { id: "isola", n: "12.1", nome: T("Precauções de isolamento", "Precauciones de aislamiento"), curto: T("Isolamento", "Aislamiento"),
  sub: T("padrão, contato, gota e aérea; a tabela HNRG 2025", "estándar, contacto, gota y aérea; la tabla HNRG 2025"), estudado: "2026-12-17", figuras: ["gotaAer", "tabela4", "armadilhas"],
  aviso: FONTE + T("Tempos de isolamento e EPP exato: confirmar com o livro ou a professora. VSR só em contato na tabela; algumas guias somam gota [c].", "Tiempos de aislamiento y EPP exacto: confirmar con el libro o la profesora. VSR solo en contacto en la tabla; algunas guías suman gota [c]."),
  chave: T("A padrão vale para todos, sempre. Por cima: contato (mãos e superfícies), gota (>5 µm, cai antes de 1 m) ou aérea (<5 µm, flutua: pressão negativa, porta fechada, N95). O asterisco da tabela quer dizer somar a outra.", "La estándar va para todos, siempre. Encima: contacto (manos y superficies), gota (>5 µm, cae antes del metro) o aérea (<5 µm, flota: presión negativa, puerta cerrada, N95). El asterisco de la tabla significa sumar la otra."),
  resumo: [
   [T("Padrão", "Estándar"), [T("Todos os pacientes, com ou sem diagnóstico. Higiene de mãos (5 momentos), óculos/máscara/avental e luvas se houver risco de salpico, perfurocortantes no descarte certo, <b>não reencapar agulhas</b>, etiqueta da tosse, limpeza de superfícies.", "Todos los pacientes, con o sin diagnóstico. Higiene de manos (5 momentos), antiparras/barbijo/camisolín y guantes si hay riesgo de salpicaduras, cortopunzantes en su descarte, <b>no reencapuchar agujas</b>, etiqueta de tos, limpieza de superficies.")]],
   [T("Contato", "Contacto"), [T("Direto (pele, lesões, fezes, secreções) ou indireto (objetos). A aula: desinfetar com <b>cloro ou peróxido de hidrogênio</b>. Quarto individual ou coorte; luvas e avental ao entrar; equipamentos exclusivos (conhecimento geral).", "Directo (piel, lesiones, heces, secreciones) o indirecto (objetos). La clase: desinfectar con <b>cloro o peróxido de hidrógeno</b>. Habitación individual o cohorte; guantes y camisolín al entrar; equipos exclusivos (conocimiento general).")]],
   [T("Por que cada um", "Por qué cada uno"), [T("Norovírus e C. difficile resistem ao álcool: água e sabão + cloro. Meningococo e Hib: gota (costuma manter até 24 h de tratamento, a conferir). TB: só a pulmonar ou laríngea contagia pelo ar (grupo de risco 3). Hantavírus Andes: único com contágio entre pessoas (Epuyén 2018–2019).", "Norovirus y C. difficile resisten el alcohol: agua y jabón + cloro. Meningococo y Hib: gota (suele mantenerse hasta 24 h de tratamiento, confirmar). TBC: solo la pulmonar o laríngea contagia por aire (grupo de riesgo 3). Hantavirus Andes: único con contagio entre personas (Epuyén 2018–2019).")]]
  ],
  memo: [["> 5 µm", ">", T("gota", "gota"), ">", T("máscara cirúrgica", "barbijo quirúrgico")], ["< 5 µm", ">", T("aérea", "aérea"), ">", "N95 + " + T("porta fechada", "puerta cerrada")], ["*", ">", T("somar", "sumar")]],
  mapa: { c: T("Isolamento", "Aislamiento"), r: [{ t: T("Contato", "Contacto"), f: ["C. difficile", T("multirresistentes", "multirresistentes"), T("sarna", "sarna")] }, { t: T("Gota", "Gota"), f: [T("meningococo", "meningococo"), T("coqueluche", "coqueluche"), "influenza"] }, { t: T("Aérea", "Aérea"), f: ["TB", T("sarampo", "sarampión"), T("varicela", "varicela")] }] },
  guiada: { q: T("Criança com varicela internada. Que precauções e por quê?", "Niño con varicela internado. ¿Qué precauciones y por qué?"), dicas: [T("O vírus viaja no ar?", "¿El virus viaja por el aire?"), T("E nas vesículas?", "¿Y en las vesículas?"), T("O que o asterisco da tabela significa?", "¿Qué significa el asterisco de la tabla?")],
   r: T("Padrão + aérea (quarto com pressão negativa, porta fechada, N95) + contato (vesículas): na tabela está em respiratórias com asterisco = somar contato.", "Estándar + aérea (habitación con presión negativa, puerta cerrada, N95) + contacto (vesículas): en la tabla está en respiratorias con asterisco = sumar contacto.") },
  quiz: [Q(T("Paciente com C. difficile: que precaução e como limpar?", "Paciente con C. difficile: ¿qué precaución y cómo limpiar?"), [T("Contato; água e sabão + cloro", "Contacto; agua y jabón + cloro"), T("Gota; álcool", "Gota; alcohol"), T("Aérea; N95", "Aérea; N95"), T("Só padrão", "Solo estándar")], T("Os esporos resistem ao álcool.", "Las esporas resisten el alcohol.")),
   Q(T("Partículas que ficam no ar e passam de 1 metro:", "Partículas que quedan en el aire y pasan el metro:"), ["< 5 µm", "> 5 µm", "> 50 µm", T("Qualquer tamanho", "Cualquier tamaño")], T("Precaução aérea.", "Precaución aérea.")),
   Q(T("Meningococo vai em:", "Meningococo va en:"), [T("Gota", "Gota"), T("Aérea", "Aérea"), T("Contato", "Contacto"), T("Só padrão", "Solo estándar")], T("Nasofaringe, contato próximo.", "Nasofaringe, contacto cercano.")),
   Q(T("Quarto com pressão negativa e porta sempre fechada é para:", "Habitación con presión negativa y puerta siempre cerrada es para:"), [T("Precaução aérea (TB, sarampo, varicela)", "Precaución aérea (TBC, sarampión, varicela)"), T("Gota", "Gota"), T("Contato", "Contacto"), T("Padrão", "Estándar")], T("Filtro HEPA.", "Filtros HEPA.")),
   Q(T("S. pyogenes numa ferida de pele vai em:", "S. pyogenes en una herida de piel va en:"), [T("Contato", "Contacto"), T("Gota", "Gota"), T("Aérea", "Aérea"), T("Nenhuma", "Ninguna")], T("Faríngeo ou escarlatina: gota.", "Faríngeo o escarlatina: gota."), 1),
   Q(T("SARS-CoV-2 durante uma intubação:", "SARS-CoV-2 durante una intubación:"), [T("Aérea (há aerossol)", "Aérea (hay aerosoles)"), T("Gota", "Gota"), T("Contato", "Contacto"), T("Padrão", "Estándar")], T("Sem aerossol: gota.", "Sin aerosoles: gota."), 1)],
  termos: [[T("precaução padrão", "precaución estándar"), "precaución estándar"], [T("gotas de Flügge", "gotas de Flügge"), "gotas de Flügge"], [T("pressão negativa", "presión negativa"), "presión negativa"], ["N95", "N95"]],
  erro: T("Achar que a precaução de gota substitui a padrão, ou deixar a porta aberta no isolamento aéreo.", "Creer que la precaución de gota reemplaza a la estándar, o dejar la puerta abierta en el aislamiento aéreo.") },
 { id: "eppmaos", n: "12.2", nome: T("EPP, higiene de mãos e esterilização", "EPP, higiene de manos y esterilización"), curto: T("EPP e mãos", "EPP y manos"),
  sub: T("ordem de colocar e tirar, 5 momentos, alto x baixo nível", "orden de colocar y retirar, 5 momentos, alto vs bajo nivel"), estudado: "2026-12-17", figuras: ["epp", "esteril"],
  aviso: FONTE,
  chave: T("Colocar: avental, máscara, óculos, luvas. Tirar: luvas, avental, mãos, óculos, máscara, mãos (o maior risco está na retirada). Mãos: 5 momentos da OMS, água e sabão 40–60 s. Só a esterilização mata esporos.", "Colocar: bata, barbijo, gafas, guantes. Retirar: guantes, bata, manos, gafas, barbijo, manos (el mayor riesgo está en el retiro). Manos: 5 momentos de la OMS, agua y jabón 40–60 s. Solo la esterilización mata esporas."),
  resumo: [
   [T("Higiene de mãos (OMS)", "Higiene de manos (OMS)"), [T("1 antes de tocar o paciente; 2 antes de tarefa limpa ou asséptica; 3 depois de risco de exposição a líquidos corporais; 4 depois de tocar o paciente; 5 depois de tocar o entorno do paciente. Água e sabão: <b>40 a 60 segundos</b>.", "1 antes de tocar al paciente; 2 antes de una tarea limpia o aséptica; 3 después del riesgo de exposición a líquidos corporales; 4 después de tocar al paciente; 5 después del contacto con el entorno del paciente. Agua y jabón: <b>40 a 60 segundos</b>.")]],
   [T("Transporte de amostras", "Transporte de muestras"), [T("Fechamento hermético, <b>embalagem tripla</b>, amostra rotulada.", "Cierre hermético, <b>triple envase</b>, muestra rotulada.")]]
  ],
  memo: [[T("colocar", "colocar"), ">", T("avental, máscara, óculos, luvas", "bata, barbijo, gafas, guantes")], [T("tirar", "retirar"), ">", T("luvas primeiro", "guantes primero")], [T("esporo", "espora"), ">", T("só esterilização", "solo esterilización")]],
  mapa: { c: T("Biossegurança", "Bioseguridad"), r: [{ t: "EPP", f: [T("colocar", "colocar"), T("tirar", "retirar")] }, { t: T("Mãos", "Manos"), f: [T("5 momentos", "5 momentos"), "40–60 s"] }, { t: T("Esterilização", "Esterilización"), f: [T("alto nível", "alto nivel"), T("baixo nível", "bajo nivel")] }] },
  guiada: { q: T("Em que momento do EPP há mais risco de se contaminar, e como se tiram as luvas?", "¿En qué momento del EPP hay más riesgo de contaminarse y cómo se sacan los guantes?"), dicas: [T("Quando o EPP já está sujo?", "¿Cuándo el EPP ya está sucio?")],
   r: T("Na retirada. Luvas primeiro, \"luva com luva, pele com pele\"; depois avental do avesso, mãos, óculos e máscara de trás para frente, mãos.", "En el retiro. Guantes primero, \"guante con guante, piel con piel\"; después bata al revés, manos, gafas y barbijo de atrás hacia adelante, manos.") },
  quiz: [Q(T("Primeiro item a tirar do EPP:", "Primer elemento a retirar del EPP:"), [T("Luvas", "Guantes"), T("Máscara", "Barbijo"), T("Óculos", "Gafas"), T("Avental", "Bata")], T("São o mais sujo.", "Son lo más sucio.")),
   Q(T("Último item a colocar:", "Último elemento a colocar:"), [T("Luvas", "Guantes"), T("Avental", "Bata"), T("Máscara", "Barbijo"), T("Óculos", "Gafas")], T("Por cima do punho do avental.", "Sobre la muñeca de la bata.")),
   Q(T("Duração da lavagem de mãos com água e sabão:", "Duración del lavado de manos con agua y jabón:"), [T("40 a 60 segundos", "40 a 60 segundos"), T("10 segundos", "10 segundos"), T("5 minutos", "5 minutos"), T("20 a 30 segundos", "20 a 30 segundos")], T("Da aula (OMS).", "De la clase (OMS).")),
   Q(T("Que processo garante matar esporos?", "¿Qué proceso asegura matar esporas?"), [T("Esterilização", "Esterilización"), T("Desinfecção de alto nível", "Desinfección de alto nivel"), T("Baixo nível", "Bajo nivel"), T("Álcool 70%", "Alcohol 70%")], T("Autoclave 121–134 °C.", "Autoclave 121–134 °C.")),
   Q(T("Transporte de amostras biológicas:", "Transporte de muestras biológicas:"), [T("Fechamento hermético, embalagem tripla, rótulo", "Cierre hermético, triple envase, rotulado"), T("Saco plástico simples", "Bolsa plástica simple"), T("Geladeira sempre", "Heladera siempre"), T("Sem rótulo", "Sin rótulo")], T("Da aula.", "De la clase."), 1)],
  termos: ["EPP", [T("5 momentos", "5 momentos"), "5 momentos"], [T("embalagem tripla", "triple envase"), "triple envase"], [T("esterilização", "esterilización"), "esterilización"]].map(x => Array.isArray(x) ? x : [x, x]),
  erro: T("Tirar a máscara antes das luvas, ou achar que desinfecção de alto nível mata esporos.", "Sacar el barbijo antes que los guantes, o creer que la desinfección de alto nivel mata esporas.") }
 ];

 const cartoes = [
  C("isola", T("Gota x aérea:", "Gota vs aérea:"), T("Gota: >5 µm, cai antes de 1 m, máscara cirúrgica. Aérea: <5 µm, flutua, pressão negativa, porta fechada, N95.", "Gota: >5 µm, cae antes del metro, barbijo quirúrgico. Aérea: <5 µm, flota, presión negativa, puerta cerrada, N95.")),
  C("isola", T("Três exemplos de cada precaução da tabela:", "Tres ejemplos de cada precaución de la tabla:"), T("Contato: multirresistentes, C. difficile, sarna. Gota: meningococo, coqueluche, influenza. Aérea: TB pulmonar, sarampo, varicela.", "Contacto: multirresistentes, C. difficile, sarna. Gota: meningococo, coqueluche, influenza. Aérea: TBC pulmonar, sarampión, varicela.")),
  C("isola", T("O que o asterisco da tabela significa?", "¿Qué significa el asterisco de la tabla?"), T("Somar a outra precaução (ex.: varicela = aérea + contato; adenovírus = gota + contato).", "Sumar la otra precaución (ej.: varicela = aérea + contacto; adenovirus = gota + contacto).")),
  C("isola", T("Por que C. difficile e norovírus se limpam com cloro?", "¿Por qué C. difficile y norovirus se limpian con cloro?"), T("Resistem ao álcool (esporos; vírus sem envelope).", "Resisten el alcohol (esporas; virus sin envoltura).")),
  C("eppmaos", T("Ordem de colocar e tirar o EPP:", "Orden de colocar y retirar el EPP:"), T("Colocar: avental, máscara, óculos, luvas. Tirar: luvas, avental, mãos, óculos, máscara, mãos.", "Colocar: bata, barbijo, gafas, guantes. Retirar: guantes, bata, manos, gafas, barbijo, manos.")),
  C("eppmaos", T("Os 5 momentos da higiene de mãos:", "Los 5 momentos de la higiene de manos:"), T("Antes de tocar o paciente, antes de tarefa asséptica, depois de exposição a fluidos, depois de tocar o paciente, depois de tocar o entorno.", "Antes de tocar al paciente, antes de una tarea aséptica, después de exposición a fluidos, después de tocar al paciente, después del entorno."))
 ];

 return { figuras, cartoes, unidade: {
  id: "bioseguranca", nome: T("Isolamento e biossegurança", "Aislamiento y bioseguridad"), curto: T("Biossegurança", "Bioseguridad"),
  fonte: T("Página de isolamento e biossegurança da Raquel (17/12), entregue em 20/12/2026", "Página de aislamiento y bioseguridad de Raquel (17/12), entregada el 20/12/2026"),
  temas, pendentes: [], nota: T("A lâmina original da tabela de isolamento está na página completa dela (bloco \"Atlas completos\").", "La lámina original de la tabla de aislamiento está en su página completa (bloque \"Atlas completos\").") } };
});
