/* Microbiologia (2º ano), unidade Isolamento e biossegurança. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: a página "Aislamiento y bioseguridad" da Raquel (paginas/microbiologia/aislamiento-bioseguridad/, versão de 17/12), da aula de Bioseguridad
 e da Tabla de Precauciones de Aislamiento (Epidemiología HNRG 2025). O EPP de cada tipo e o porquê de cada doença são conhecimento geral na página dela.
 Final oral: 21/12/2026 às 16:00. Cartões: só acrescentar no fim, nunca reordenar. Segundo número do cartão: 0 = revisão. */
window.registrarUnidade("microbiologia", "isolamento", 5.8, (T, U, H) => {
 const { tabela, v } = H;
 const B = x => Array.isArray(x) ? T(x[0], x[1]) : x;
 const tb = (tit, cols, linhas, nota) => () => tabela(B(tit), cols.map(B), linhas.map(l => [B(l[0]), ...l.slice(1).map(c => v.tx(B(c)))]),
 T("Cubra tudo e diga cada casa antes de tocar.", "Cubrí todo y decí cada casilla antes de tocar."), nota ? B(nota) : null, T("Da página de isolamento da Raquel. ", "De la página de aislamiento de Raquel. ") + H.AVISO);
 const ATLAS = T("Da aula de Biossegurança e da tabela de isolamento (HNRG 2025), pela página da Raquel. EPP de cada tipo e tempos de isolamento: conferir com a professora.", "De la clase de Bioseguridad y la tabla de aislamiento (HNRG 2025), por la página de Raquel. EPP de cada tipo y tiempos de aislamiento: confirmar con la profesora.");

 const figuras = {
 isTipos: tb(["Os 4 tipos de precaução", "Los 4 tipos de precaución"], [["Tipo", "Tipo"], ["Mecanismo", "Mecanismo"], ["Quarto e EPP", "Habitación y EPP"]], [
 [["Padrão", "Estándar"], ["todos os pacientes, sempre", "todos los pacientes, siempre"], ["5 momentos, luvas e proteção se respingar, não reencapar agulha", "5 momentos, guantes y protección si salpica, no reencapuchar agujas"]],
 [["Contato", "Contacto"], ["mãos, pele, superfícies", "manos, piel, superficies"], ["individual ou coorte; luvas e avental; desinfetar com cloro ou peróxido", "individual o cohorte; guantes y camisolín; desinfectar con cloro o peróxido"]],
 [["Gota", "Gota"], ["partículas >5 µm, caem a <1 m", "partículas >5 µm, caen a <1 m"], ["individual ou coorte, >1 m entre pacientes; máscara cirúrgica", "individual o cohorte, >1 m entre pacientes; barbijo quirúrgico"]],
 [["Respiratória (aérea)", "Respiratorias (aérea)"], ["partículas <5 µm, ficam suspensas", "partículas <5 µm, quedan suspendidas"], ["individual com pressão negativa ou HEPA, porta fechada; N95", "individual con presión negativa o HEPA, puerta cerrada; N95"]]
 ]),
 isTabela: tb(["A tabela da aula, por coluna", "La tabla de la clase, por columna"], [["Coluna", "Columna"], ["Doenças", "Enfermedades"]], [
 [["Contato", "Contacto"], ["multirresistentes (EVR, KPC, SAMR), VSR, metapneumovírus, parainfluenza, entéricos, herpes simples grave, C. difficile, sarna e piolhos, estrepto A cutâneo", "multirresistentes (EVR, KPC, SAMR), VSR, metapneumovirus, parainfluenza, entéricos, herpes simplex severo, C. difficile, escabiosis y pediculosis, estrepto A cutáneo"]],
 [["Gota", "Gota"], ["Hib, meningococo, Mycoplasma, coqueluche, influenza, rinovírus, SARS-CoV-2 sem aerossol, caxumba, parvovírus B19, rubéola, estrepto A respiratório", "Hib, meningococo, Mycoplasma, coqueluche, influenza, rinovirus, SARS-CoV-2 sin aerosolización, parotiditis, parvovirus B19, rubéola, estrepto A respiratorio"]],
 [["Respiratória", "Respiratorias"], ["TB pulmonar, sarampo, varicela, SARS-CoV-2 com aerossol, hantavírus Andes", "TBC pulmonar, sarampión, varicela, SARS-CoV-2 con aerosolización, hantavirus Andes"]],
 [["Duas colunas", "Dos columnas"], ["varicela (resp. + contato), zóster disseminado (contato + resp.), adenovírus (gota + contato)", "varicela (resp. + contacto), zóster diseminado (contacto + resp.), adenovirus (gota + contacto)"]]
 ], ["O asterisco da tabela quer dizer: somar a outra precaução. A padrão vale sempre.", "El asterisco de la tabla significa: sumar la otra precaución. La estándar va siempre."]),
 isEpp: tb(["EPP: a ordem importa (OPS)", "EPP: el orden importa (OPS)"], ["", ["Colocar", "Colocación"], ["Retirar", "Retiro"]], [
 ["1", ["avental", "bata"], ["luvas (luva com luva, pele com pele)", "guantes (guante con guante, piel con piel)"]],
 ["2", ["máscara ou respirador", "mascarilla o respirador"], ["avental, virando do avesso", "bata, dándola vuelta"]],
 ["3", ["óculos", "gafas"], ["higiene de mãos", "higiene de manos"]],
 ["4", ["luvas por cima do punho", "guantes sobre la muñeca"], ["óculos, de trás para a frente", "gafas, de atrás hacia adelante"]],
 ["5", "—", ["máscara, de trás para a frente; higiene de mãos", "mascarilla, de atrás hacia adelante; higiene de manos"]]
 ], ["O maior risco de contágio é ao retirar.", "El mayor riesgo de transmisión es durante el retiro."])
 };

 const temas = [
 {
 id: "iprec", n: "7.1",
 nome: T("Precauções de isolamento", "Precauciones de aislamiento"),
 curto: T("Isolamento", "Aislamiento"),
 sub: T("Padrão, contato, gota e respiratória; a tabela da aula", "Estándar, contacto, gota y respiratorias; la tabla de la clase"),
 figuras: ["isTipos", "isTabela"],
 aviso: ATLAS,
 chave: T("Tudo depende do tamanho da partícula: gota >5 µm cai antes de 1 metro; aérea <5 µm fica suspensa e vai além. Padrão sempre, com todos. Contato: mãos e superfícies. Gota: Hib, meningococo, coqueluche, influenza. Respiratória: TB, sarampo, varicela; pressão negativa, porta fechada, N95.", "Todo depende del tamaño de la partícula: gota >5 µm cae antes del metro; aérea <5 µm queda suspendida y viaja más allá. Estándar siempre, con todos. Contacto: manos y superficies. Gota: Hib, meningococo, coqueluche, influenza. Respiratorias: TBC, sarampión, varicela; presión negativa, puerta cerrada, N95."),
 resumo: [
 [T("Os 4 tipos", "Los 4 tipos"), [
 T("Padrão: com todos os pacientes, tenham ou não infecção; as outras três se somam a ela.", "Estándar: con todos los pacientes, tengan o no un estado infeccioso; las otras tres se suman a esta."),
 T("Contato: direto (pele, lesões, fezes) ou indireto (objetos). A aula: desinfetar com cloro ou peróxido de hidrogênio.", "Contacto: directo (piel, lesiones, heces) o indirecto (objetos). La clase: desinfectar con cloro o peróxido de hidrógeno."),
 T("Gota: >5 µm (gotas de Flügge), caem a menos de 1 m; quarto individual ou coorte com mais de 1 m entre pacientes.", "Gota: >5 µm (gotas de Flügge), caen a menos de 1 m; habitación individual o cohorte con más de un metro entre pacientes."),
 T("Respiratória: <5 µm, a nuvem enche o quarto e segue contagiosa; pressão negativa ou HEPA e porta sempre fechada.", "Respiratorias: <5 µm, la nube llena la habitación y sigue contagiosa; presión negativa o HEPA y puerta siempre cerrada.")
 ]],
 [T("Pegadinhas da tabela", "Trampas de la tabla"), [
 T("Estrepto A: contato se cutâneo; gota se respiratório, invasivo ou escarlatina.", "Estrepto A: contacto si es cutáneo; gota si es respiratorio, invasivo o escarlatina."),
 T("SARS-CoV-2: gota sem aerossol; respiratória com aerossol.", "SARS-CoV-2: gota sin aerosolización; respiratorias con aerosolización."),
 T("Zóster disseminado e varicela: contato + respiratória. Adenovírus: gota + contato.", "Zóster diseminado y varicela: contacto + respiratorias. Adenovirus: gota + contacto."),
 T("C. difficile vai em contato e se limpa com cloro: o álcool e a desinfecção de baixo nível não matam esporos.", "C. difficile va en contacto y se limpia con cloro: el alcohol y la desinfección de bajo nivel no matan esporas.")
 ]]
 ],
 memo: [
 [T("gota >5 µm", "gota >5 µm"), ">", T("cai antes de 1 m", "cae antes del metro"), ">", T("máscara cirúrgica", "barbijo quirúrgico")],
 [T("aérea <5 µm", "aérea <5 µm"), ">", T("fica suspensa", "queda suspendida"), ">", "N95"]
 ],
 mapa: { c: T("Isola-|mento", "Aisla-|miento"), r: [
 { t: T("Padrão", "Estándar"), f: [T("Todos, sempre", "Todos, siempre"), T("5 momentos", "5 momentos")] },
 { t: T("Contato", "Contacto"), f: ["C. difficile, KPC", T("Cloro", "Cloro")] },
 { t: T("Gota", "Gota"), f: [T("Meningococo, Hib", "Meningococo, Hib"), T("Coqueluche", "Coqueluche")] },
 { t: T("Respiratória", "Respiratorias"), f: [T("TB, sarampo", "TBC, sarampión"), T("N95, pressão −", "N95, presión −")] }
 ] },
 guiada: {
 q: T("Que precauções somar para um paciente com varicela?", "¿Qué precauciones sumás para un paciente con varicela?"),
 dicas: [T("Por onde sai o vírus da varicela?", "¿Por dónde sale el virus de la varicela?"), T("E as vesículas?", "¿Y las vesículas?")],
 r: T("Padrão (sempre) + respiratória (aérea) + contato pelas vesículas: o asterisco da tabela manda somar contato.", "Estándar (siempre) + respiratorias (aérea) + contacto por las vesículas: el asterisco de la tabla indica sumar contacto.")
 },
 quiz: [
 { q: T("Tamanho que separa gota de aérea:", "Tamaño que separa gota de aérea:"), o: ["5 µm", "1 µm", "10 µm", "50 µm"], c: 0, e: T("Gota >5 µm; aérea <5 µm.", "Gota >5 µm; aérea <5 µm.") },
 { q: T("Meningococo vai em:", "Meningococo va en:"), o: [T("Gota", "Gota"), T("Contato", "Contacto"), T("Respiratória", "Respiratorias"), T("Só padrão", "Solo estándar")], c: 0, e: T("Gotas da nasofaringe em contato próximo.", "Gotas de la nasofaringe en contacto cercano.") },
 { q: T("TB pulmonar precisa de:", "TBC pulmonar requiere:"), o: [T("Quarto com pressão negativa e N95", "Habitación con presión negativa y N95"), T("Máscara cirúrgica e porta aberta", "Barbijo quirúrgico y puerta abierta"), T("Só luvas", "Solo guantes"), T("Nada além da padrão", "Nada más que la estándar")], c: 0, e: T("O quirúrgico não basta.", "El quirúrgico no alcanza.") }
 ],
 termos: [["precaução de contato", "precaución de contacto"], ["gotas de Flügge", "gotas de Flügge"], ["pressão negativa", "presión negativa"], ["coorte", "cohorte"]],
 erro: T("Pôr estrepto A cutâneo em gota, ou varicela só em respiratória sem somar contato.", "Poner estrepto A cutáneo en gota, o varicela solo en respiratorias sin sumar contacto.")
 },
 {
 id: "iepp", n: "7.2",
 nome: T("EPP, higiene de mãos e esterilização", "EPP, higiene de manos y esterilización"),
 curto: T("EPP e esterilização", "EPP y esterilización"),
 sub: T("Ordem de colocar e retirar, 5 momentos, transporte de amostras, níveis de desinfecção", "Orden de colocación y retiro, 5 momentos, transporte de muestras, niveles de desinfección"),
 figuras: ["isEpp"],
 aviso: ATLAS,
 chave: T("Colocar: avental, máscara, óculos, luvas. Retirar: luvas, avental, mãos, óculos, máscara, mãos; o maior risco é ao retirar. 5 momentos da OMS; lavar 40-60 s. Amostras: fecho hermético, triplo envase, rótulo. Só a esterilização mata esporos.", "Colocación: bata, mascarilla, gafas, guantes. Retiro: guantes, bata, manos, gafas, mascarilla, manos; el mayor riesgo es en el retiro. 5 momentos OMS; lavado 40-60 s. Muestras: cierre hermético, triple envase, rótulo. Solo la esterilización mata esporas."),
 resumo: [
 [T("EPP e mãos", "EPP y manos"), [
 T("Antes: tirar joias, prender o cabelo, higiene com álcool, verificar o EPP.", "Antes: retirar joyas, pelo recogido, higiene con alcohol, verificar el EPP."),
 T("5 momentos: antes de tocar o paciente; antes de tarefa limpa ou asséptica; depois do risco com líquidos corporais; depois de tocar o paciente; depois de tocar o entorno.", "5 momentos: antes de tocar al paciente; antes de una tarea limpia o aséptica; después del riesgo con líquidos corporales; después de tocar al paciente; después del contacto con el entorno."),
 T("Água e sabão: 40 a 60 segundos.", "Agua y jabón: 40 a 60 segundos.")
 ]],
 [T("Amostras e esterilização", "Muestras y esterilización"), [
 T("Transporte de amostras: fecho hermético, triplo envase, rótulo.", "Transporte de muestras: cierre hermético, triple envase, rotulado."),
 T("Esterilização: mata tudo, inclusive esporos (autoclave 121-134 °C com vapor saturado; peróxido de hidrogênio). Alto nível: formas vegetativas, sem garantir esporos. Baixo nível: vegetativas, alguns fungos e vírus lipídicos; não micobactérias nem esporos.", "Esterilización: elimina toda forma de vida, incluidas esporas (autoclave 121-134 °C con vapor saturado; peróxido de hidrógeno). Alto nivel: formas vegetativas, sin asegurar esporas. Bajo nivel: vegetativas, algunos hongos y virus lipídicos; no micobacterias ni esporas.")
 ]]
 ],
 memo: [
 [T("colocar", "colocación"), ">", T("avental, máscara, óculos, luvas", "bata, mascarilla, gafas, guantes")],
 [T("retirar", "retiro"), ">", T("luvas, avental, mãos, óculos, máscara, mãos", "guantes, bata, manos, gafas, mascarilla, manos")]
 ],
 mapa: { c: "EPP", r: [
 { t: T("Colocar", "Colocar"), f: [T("Avental primeiro", "Bata primero"), T("Luvas por último", "Guantes al final")] },
 { t: T("Retirar", "Retirar"), f: [T("Luvas primeiro", "Guantes primero"), T("Maior risco", "Mayor riesgo")] },
 { t: T("Mãos", "Manos"), f: [T("5 momentos", "5 momentos"), "40-60 s"] },
 { t: T("Esterilizar", "Esterilizar"), f: [T("Mata esporos", "Mata esporas"), "Autoclave"] }
 ] },
 guiada: {
 q: T("Por que C. difficile se limpa com cloro e não com álcool?", "¿Por qué C. difficile se limpia con cloro y no con alcohol?"),
 dicas: [T("Que forma de resistência ele tem?", "¿Qué forma de resistencia tiene?"), T("Que nível de desinfecção mata esporos?", "¿Qué nivel de desinfección mata esporas?")],
 r: T("Porque forma esporos, que duram meses no ambiente e não morrem com álcool; a desinfecção de baixo nível não os afeta e só a esterilização garante matá-los. Por isso água e sabão e cloro.", "Porque forma esporas, que duran meses en el ambiente y no mueren con alcohol; la desinfección de bajo nivel no las afecta y solo la esterilización asegura eliminarlas. Por eso agua y jabón y cloro.")
 },
 quiz: [
 { q: T("Primeiro item a retirar do EPP:", "Primer elemento a retirar del EPP:"), o: [T("Luvas", "Guantes"), T("Máscara", "Mascarilla"), T("Óculos", "Gafas"), T("Avental", "Bata")], c: 0, e: T("Luva com luva, pele com pele.", "Guante con guante, piel con piel.") },
 { q: T("O que mata esporos com segurança?", "¿Qué mata esporas con seguridad?"), o: [T("Esterilização", "Esterilización"), T("Desinfecção de alto nível", "Desinfección de alto nivel"), T("Desinfecção de baixo nível", "Desinfección de bajo nivel"), T("Álcool 70 %", "Alcohol 70 %")], c: 0, e: T("O alto nível não garante esporos.", "El alto nivel no asegura esporas.") }
 ],
 termos: [["EPP", "EPP"], ["esterilização", "esterilización"], ["esporo", "espora"], ["triplo envase", "triple envase"]],
 erro: T("Tirar a máscara antes das luvas ou achar que desinfecção de alto nível garante matar esporos.", "Sacarse la mascarilla antes que los guantes o creer que la desinfección de alto nivel asegura matar esporas.")
 }
 ];
 temas.forEach(t => { t.estudado = "2026-12-17"; });

 const C = (id, pq, eq, pr, er) => [id, 0, T(pq, eq), T(pr, er)];
 const cartoes = [
 C("iprec", "Gota x aérea: qual o corte de tamanho e a distância?", "Gota vs aérea: ¿cuál es el corte de tamaño y la distancia?", "Gota >5 µm, cai antes de 1 m. Aérea <5 µm, fica suspensa e vai além de 1 m.", "Gota >5 µm, cae antes del metro. Aérea <5 µm, queda suspendida y viaja más allá del metro."),
 C("iprec", "A quem se aplicam as precauções padrão?", "¿A quién se aplican las precauciones estándar?", "A todos os pacientes, sempre; as outras se somam a ela.", "A todos los pacientes, siempre; las otras se suman a esta."),
 C("iprec", "Quarto e EPP na precaução respiratória.", "Habitación y EPP en precauciones respiratorias.", "Individual com pressão negativa ou HEPA, porta fechada; pessoal com N95; paciente com máscara cirúrgica se sair.", "Individual con presión negativa o HEPA, puerta cerrada; personal con N95; paciente con barbijo quirúrgico si sale."),
 C("iprec", "Estrepto A: contato ou gota?", "Estrepto A: ¿contacto o gota?", "Contato se cutâneo; gota se respiratório, invasivo ou escarlatina.", "Contacto si es cutáneo; gota si es respiratorio, invasivo o escarlatina."),
 C("iprec", "SARS-CoV-2 na tabela.", "SARS-CoV-2 en la tabla.", "Gota sem aerossolização; respiratória com aerossolização.", "Gota sin aerosolización; respiratorias con aerosolización."),
 C("iprec", "Quais doenças vão em duas colunas?", "¿Qué enfermedades van en dos columnas?", "Varicela e zóster disseminado (respiratória + contato); adenovírus (gota + contato).", "Varicela y zóster diseminado (respiratorias + contacto); adenovirus (gota + contacto)."),
 C("iprec", "Três exemplos de cada: contato, gota, respiratória.", "Tres ejemplos de cada: contacto, gota, respiratorias.", "Contato: multirresistentes, C. difficile, sarna. Gota: Hib, meningococo, coqueluche. Respiratória: TB, sarampo, varicela.", "Contacto: multirresistentes, C. difficile, escabiosis. Gota: Hib, meningococo, coqueluche. Respiratorias: TBC, sarampión, varicela."),
 C("iepp", "Ordem de colocar o EPP.", "Orden de colocación del EPP.", "Avental, máscara ou respirador, óculos, luvas.", "Bata, mascarilla o respirador, gafas, guantes."),
 C("iepp", "Ordem de retirar o EPP.", "Orden de retiro del EPP.", "Luvas, avental, mãos, óculos, máscara, mãos. É o momento de maior risco.", "Guantes, bata, manos, gafas, mascarilla, manos. Es el momento de mayor riesgo."),
 C("iepp", "Os 5 momentos da higiene de mãos.", "Los 5 momentos de la higiene de manos.", "Antes de tocar o paciente; antes de tarefa asséptica; depois de risco com fluidos; depois de tocar o paciente; depois de tocar o entorno.", "Antes de tocar al paciente; antes de tarea aséptica; después del riesgo con fluidos; después de tocar al paciente; después del entorno."),
 C("iepp", "Transporte de amostras: 3 requisitos.", "Transporte de muestras: 3 requisitos.", "Fecho hermético, triplo envase e rótulo.", "Cierre hermético, triple envase y rotulado."),
 C("iepp", "Esterilização x alto nível x baixo nível.", "Esterilización vs alto nivel vs bajo nivel.", "Esterilização mata esporos. Alto nível: vegetativas, sem garantir esporos. Baixo nível: não mata micobactérias nem esporos.", "Esterilización mata esporas. Alto nivel: vegetativas, sin asegurar esporas. Bajo nivel: no mata micobacterias ni esporas.")
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "isolamento",
 nome: T("Isolamento e biossegurança", "Aislamiento y bioseguridad"),
 curto: T("Isolamento", "Aislamiento"),
 fonte: T("Página de isolamento da Raquel (17/12/2026), aula de Biossegurança e tabela HNRG 2025", "Página de aislamiento de Raquel (17/12/2026), clase de Bioseguridad y tabla HNRG 2025"),
 temas,
 pendentes: [
 T("A página marca para conferir: o EPP exato de cada tipo, os tempos de isolamento (Hib e meningococo 24 h, coqueluche 5 dias), se VSR soma gota e se influenza pede N95 em procedimentos com aerossol.", "La página marca para confirmar: el EPP exacto de cada tipo, los tiempos de aislamiento (Hib y meningococo 24 h, coqueluche 5 días), si VSR suma gota y si influenza pide N95 en procedimientos con aerosoles.")
 ],
 nota: null
 }
 };
});
