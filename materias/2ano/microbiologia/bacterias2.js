/* Microbiologia (2º ano), unidade Bactérias II: bacilos, exigentes, ITS, micobactérias, antimicrobianos e hemocultivos. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: o "Atlas de bacterias" da Raquel (página paginas/microbiologia/bacterias.html, versão de 16/12), temas bgp, clos, entb, nf, exig, atip, its, mico, atb e dx.
 Os cocos Gram + estão na unidade Bactérias I (bacterias.js). O que o atlas marca como conhecimento geral ou "confirmar" vai com aviso.
 Final oral: 21/12/2026 às 16:00. Cartões: só acrescentar no fim, nunca reordenar. Segundo número do cartão: 0 = revisão. */
window.registrarUnidade("microbiologia", "bacterias2", 5.2, (T, U, H) => {
 const { tabela, v } = H;
 const B = x => Array.isArray(x) ? T(x[0], x[1]) : x;
 /* tabela com modo Testar; linhas: [rótulo, célula, célula...], cada item texto igual nas duas línguas ou [pt, es] */
 const tb = (tit, cols, linhas, nota) => () => tabela(B(tit), cols.map(B), linhas.map(l => [B(l[0]), ...l.slice(1).map(c => v.tx(B(c)))]),
 T("Cubra tudo e diga cada casa antes de tocar.", "Cubrí todo y decí cada casilla antes de tocar."), nota ? B(nota) : null, T("Do atlas de bactérias da Raquel. ", "Del atlas de bacterias de Raquel. ") + H.AVISO);
 const ATLAS = T("Do atlas de bactérias da Raquel (aulas de 2026). Doses e esquemas: conferir com o livro ou o professor.", "Del atlas de bacterias de Raquel (clases 2026). Dosis y esquemas: confirmar con el libro o el profesor.");

 const figuras = {
 b2Antraz: tb(["Antraz: formas clínicas", "Ántrax: formas clínicas"], [["Forma", "Forma"], "%", ["Pista", "Clave"]], [
 [["Cutânea", "Cutánea"], "95 %", ["escara negra indolor com edema", "escara negra indolora con edema"]],
 [["Inalatória", "Inhalatoria"], "5 %", ["tosquiadores: mediastino alargado, choque", "esquiladores: ensanchamiento mediastínico, shock"]],
 [["Gastrointestinal", "Gastrointestinal"], "<1 %", ["carne contaminada, hematêmese", "carne contaminada, hematemesis"]],
 [["Injetável", "Inyectable"], "—", ["drogas: partes moles sem escara", "drogas: partes blandas sin escara"]]
 ]),
 b2TetBot: tb(["Tétano x botulismo", "Tétanos vs botulismo"], ["", "C. tetani", "C. botulinum"], [
 [["Paralisia", "Parálisis"], ["espástica", "espástica"], ["flácida, simétrica, descendente", "flácida, simétrica, descendente"]],
 [["Toxina", "Toxina"], ["tetanospasmina: retrógrada ao SNC, bloqueia glicina e GABA", "tetanospasmina: retrógrada al SNC, bloquea glicina y GABA"], ["bloqueia a liberação de acetilcolina (SNARE)", "bloquea la liberación de acetilcolina (SNARE)"]],
 [["Entrada", "Entrada"], ["feridas, mordidas, fraturas expostas, queimaduras", "heridas, mordeduras, fracturas expuestas, quemaduras"], ["toxina pronta no alimento, esporos no intestino do lactente, feridas", "toxina preformada en alimentos, esporas en el intestino del lactante, heridas"]],
 [["Sinais", "Signos"], ["trismo, riso sardônico, opistótono", "trismo, risa sardónica, opistótonos"], ["começa nos pares cranianos", "empieza en pares craneales"]],
 [["Diagnóstico", "Diagnóstico"], ["clínico (cultivo 16 % sensível)", "clínico (cultivo 16 % sensible)"], ["toxina no alimento, fezes ou soro; bioensaio", "toxina en alimento, heces o suero; bioensayo"]]
 ]),
 b2Difficile: tb(["Provas para C. difficile", "Pruebas para C. difficile"], [["Prova", "Prueba"], ["Vantagem", "Ventaja"], ["Limite", "Límite"]], [
 ["GDH (EIA)", ["muito sensível, barata", "muy sensible, barata"], ["não separa toxigênicas", "no distingue toxigénicas"]],
 [["Toxinas A/B (EIA)", "Toxinas A/B (EIA)"], ["muito específica", "muy específica"], ["pouco sensível", "poco sensible"]],
 ["NAAT (tcdB)", ["muito sensível, ~2 h", "muy sensible, ~2 h"], ["não separa colonização", "no distingue colonización"]],
 [["Cultivo toxigênico", "Cultivo toxigénico"], ["referência", "referencia"], ["lento, 24-72 h", "lento, 24-72 h"]]
 ], ["Algoritmo: GDH −: pouco provável. GDH +: toxinas A/B; + = ICD provável; − = NAAT ou cultivo toxigênico.", "Algoritmo: GDH −: poco probable. GDH +: toxinas A/B; + = ICD probable; − = NAAT o cultivo toxigénico."]),
 b2Patotipos: tb(["Patotipos diarreicos de E. coli", "Patotipos diarreicos de E. coli"], [["Patotipo", "Patotipo"], ["Mecanismo", "Mecanismo"], ["Quadro", "Cuadro"]], [
 ["EPEC", ["aderência e apagamento", "adherencia y borrado"], ["menores de 1 ano, aquosa com muco sem sangue", "menores de 1 año, acuosa con moco sin sangre"]],
 ["ETEC", ["toxinas LT e ST", "toxinas LT y ST"], ["diarreia do viajante", "diarrea del viajero"]],
 ["EIEC", ["invasão (plasmídeo Ipa)", "invasión (plásmido Ipa)"], ["disenteria como Shigella", "disentería como Shigella"]],
 ["EAEC", ["tijolos empilhados", "ladrillos apilados"], ["diarreia >14 dias, desnutrição", "diarrea >14 días, desnutrición"]],
 ["STEC O157:H7", ["toxinas Shiga Stx1/Stx2", "toxinas Shiga Stx1/Stx2"], ["colite hemorrágica → SHU", "colitis hemorrágica → SUH"]],
 ["DAEC", ["aderência difusa", "adherencia difusa"], ["4-5 anos, aquosa sem sangue", "4-5 años, acuosa sin sangre"]]
 ]),
 b2Tsi: tb(["E. coli, Shigella e Salmonella no TSI", "E. coli, Shigella y Salmonella en TSI"], ["", "TSI", "Gas", ["Mobilidade", "Movilidad"]], [
 ["E. coli", ["ácido / ácido", "ácido / ácido"], "+", ["móvel", "móvil"]],
 ["Shigella", ["alcalino / ácido", "alcalino / ácido"], "−", ["imóvel", "inmóvil"]],
 ["Salmonella", ["alcalino / ácido, H₂S +", "alcalino / ácido, H₂S +"], "+", ["móvel", "móvil"]]
 ]),
 b2NaoFerm: tb(["Os quatro não fermentadores", "Los cuatro no fermentadores"], ["", ["Oxidase", "Oxidasa"], ["Mobilidade", "Movilidad"], ["Pista", "Clave"]], [
 ["P. aeruginosa", "+", ["móvel", "móvil"], ["pigmento verde, cresce a 42 °C", "pigmento verde, crece a 42 °C"]],
 ["A. baumannii", "−", ["imóvel", "inmóvil"], ["cocobacilo, sobrevive no seco", "cocobacilo, sobrevive en seco"]],
 ["S. maltophilia", "−", ["móvel", "móvil"], ["DNAse +; L1 + L2: R a carbapenêmicos", "DNAsa +; L1 + L2: R a carbapenemes"]],
 ["B. cepacia", ["variável", "variable"], "—", ["FQ, síndrome cepacia", "FQ, síndrome cepacia"]]
 ]),
 b2Hacek: tb(["HACEK de relance", "HACEK de un vistazo"], [["Gênero", "Género"], ["Forma", "Forma"], ["O que o denuncia", "Lo que lo delata"]], [
 ["Aggregatibacter", ["cocobacilo pequeno", "cocobacilo pequeño"], ["periodontite; o HACEK com mais endocardite", "periodontitis; el HACEK con más endocarditis"]],
 ["Cardiobacterium", ["lágrima, haltere, pirulito, rosetas", "lágrima, pesa, chupetín, rosetas"], ["endocardite aórtica, embolias", "endocarditis aórtica, embolias"]],
 ["Eikenella", ["corrói o ágar", "corroe el agar"], ["cheiro de água sanitária, mordida humana, soco, DIU", "olor a lavandina, mordedura humana, puñetazo, DIU"]],
 ["Kingella", ["extremos quadrados, β", "extremos cuadrados, β"], ["osteoarticular em criança pequena", "osteoarticular en niños pequeños"]]
 ]),
 b2Profilaxia: tb(["Quimioprofilaxia em meningite", "Quimioprofilaxis en meningitis"], [["Germe", "Germen"], ["Profilaxia?", "¿Profilaxis?"], ["Esquema", "Esquema"]], [
 [["Pneumococo", "Neumococo"], ["não", "no"], "—"],
 ["H. influenzae b", ["sim, segundo idade e vacina", "sí, según edad y vacunación"], ["rifampicina 4 dias", "rifampicina 4 días"]],
 [["Meningococo", "Meningococo"], ["sim, contatos próximos", "sí, contactos estrechos"], ["rifampicina 2 dias; cipro dose única ou ceftriaxona IM (gestante)", "rifampicina 2 días; cipro dosis única o ceftriaxona IM (embarazo)"]]
 ]),
 b2Ulcera: tb(["Úlcera genital: dói?", "Úlcera genital: ¿duele?"], [["Agente", "Agente"], ["Úlcera", "Úlcera"], ["Gânglio", "Ganglio"]], [
 [["T. pallidum (sífilis)", "T. pallidum (sífilis)"], ["dura, indolor", "dura, indolora"], ["adenopatia regional", "adenopatía regional"]],
 [["HSV (herpes)", "HSV (herpes)"], ["vesículas em cacho, dolorosas", "vesículas en ramillete, dolorosas"], ["adenopatia", "adenopatía"]],
 [["H. ducreyi (cancro mole)", "H. ducreyi (chancro blando)"], ["mole, bordas escavadas, MUITO dolorosa", "blanda, bordes socavados, MUY dolorosa"], ["bubão doloroso que fistuliza", "bubón doloroso que fistuliza"]],
 [["K. granulomatis (donovanose)", "K. granulomatis (donovanosis)"], ["vermelha vegetante, indolor", "roja vegetante, indolora"], ["sem adenopatia", "sin adenopatía"]],
 [["C. trachomatis L1-L3 (LGV)", "C. trachomatis L1-L3 (LGV)"], ["pápula que passa despercebida", "pápula que pasa inadvertida"], ["adenite supurativa, sinal da ranhura", "adenitis supurativa, signo de la ranura"]]
 ]),
 b2SifSoro: tb(["Sorologia da sífilis", "Serología de sífilis"], [["Não treponêmica", "No treponémica"], ["Treponêmica", "Treponémica"], ["Leitura", "Interpretación"]], [
 ["+", "+", ["sífilis atual ou passada", "sífilis actual o pasada"]],
 ["+", "−", ["falso positivo inespecífico", "falso positivo inespecífico"]],
 ["−", "+", ["tratada, primária muito recente, tardia ou prozona", "tratada, primaria muy reciente, tardía o prozona"]],
 ["−", "−", ["sem infecção ou em incubação", "sin infección o en incubación"]]
 ]),
 b2Vagina: tb(["Vulvovaginites no laboratório", "Vulvovaginitis en el laboratorio"], [["Quadro", "Cuadro"], "pH", ["Pista", "Pista"]], [
 [["Vaginose bacteriana", "Vaginosis bacteriana"], ">4,5", ["clue cells, cheiro de peixe, sem inflamação", "clue cells, olor a pescado, sin inflamación"]],
 ["Trichomonas", ">4,5", ["fluxo espumoso amarelo-esverdeado, leucócitos", "flujo espumoso amarillo-verdoso, leucocitos"]],
 ["Candida", "≤4,5", ["grumos tipo leite coalhado, prurido", "grumos tipo leche cortada, prurito"]]
 ]),
 b2Runyon: tb(["Micobactérias não tuberculosas (Runyon)", "Micobacterias no tuberculosas (Runyon)"], [["Grupo", "Grupo"], ["Exemplos", "Ejemplos"]], [
 [["I fotocromógenas lentas", "I fotocromógenas lentas"], "M. kansasii, M. marinum"],
 [["II escotocromógenas lentas", "II escotocromógenas lentas"], "M. scrofulaceum, M. gordonae, M. xenopi"],
 [["III não cromógenas lentas", "III no cromógenas lentas"], "MAC, M. ulcerans, M. haemophilum"],
 [["IV rápidas (<7 dias)", "IV rápidas (<7 días)"], "M. fortuitum, M. chelonae, M. abscessus"]
 ]),
 b2Betalact: tb(["β-lactamases que caem", "β-lactamasas que se preguntan"], [["Enzima", "Enzima"], ["O que hidrolisa", "Qué hidroliza"], ["Inibição / pista", "Inhibición / pista"]], [
 [["BLEE (classe A: CTX-M, TEM, SHV)", "BLEE (clase A: CTX-M, TEM, SHV)"], ["cefalosporinas 1ª a 4ª e aztreonam", "cefalosporinas 1.ª a 4.ª y aztreonam"], ["clavulânico inibe; respeita cefoxitina e carbapenêmicos", "clavulánico inhibe; respeta cefoxitina y carbapenemes"]],
 [["AmpC (classe C)", "AmpC (clase C)"], ["penicilinas, AMC, C1G; desreprimida: C3G", "penicilinas, AMC, C1G; desreprimida: C3G"], ["resiste ao clavulânico; cromossômica em Enterobacter, Citrobacter, Serratia", "resiste al clavulánico; cromosómica en Enterobacter, Citrobacter, Serratia"]],
 [["KPC (classe A)", "KPC (clase A)"], ["carbapenêmicos", "carbapenemes"], ["inibida por avibactam, relebactam, vaborbactam", "inhibida por avibactam, relebactam, vaborbactam"]],
 [["Metalo (classe B: NDM, VIM, IMP)", "Metalo (clase B: NDM, VIM, IMP)"], ["carbapenêmicos, respeitam aztreonam", "carbapenemes, respetan aztreonam"], ["zinco: inibe EDTA", "zinc: inhibe EDTA"]],
 [["OXA (classe D)", "OXA (clase D)"], ["OXA-48 fraca; OXA-163 (Argentina) C3G, C4G, aztreonam", "OXA-48 débil; OXA-163 (Argentina) C3G, C4G, aztreonam"], ["—", "—"]]
 ]),
 b2Hemo: tb(["Germe no hemocultivo: valorizar?", "Germen en el hemocultivo: ¿jerarquizar?"], [["Grupo", "Grupo"], ["Exemplos", "Ejemplos"]], [
 [["A: nunca contaminante", "A: nunca contaminante"], ["Brucella, M. tuberculosis, pneumococo, meningococo, gonococo, HACEK, H. influenzae, Listeria, criptococo", "Brucella, M. tuberculosis, neumococo, meningococo, gonococo, HACEK, H. influenzae, Listeria, criptococo"]],
 [["B: raramente", "B: raramente"], ["S. aureus, S. pyogenes, S. agalactiae, BGN", "S. aureus, S. pyogenes, S. agalactiae, BGN"]],
 [["C: possível", "C: posible"], ["estreptococos α, Clostridium, enterococo, leveduras", "estreptococos α, Clostridium, enterococo, levaduras"]],
 [["D: contaminante frequente", "D: contaminante frecuente"], ["SCN, difteroides, micrococos, Bacillus não anthracis, Propionibacterium", "SCN, difteroides, micrococos, Bacillus no anthracis, Propionibacterium"]]
 ])
 };

 const temas = [
 {
 id: "b2bgp", n: "4.1",
 nome: T("Bacilos Gram + aeróbios", "Bacilos Gram positivos aerobios"),
 curto: T("Bacilos Gram +", "Bacilos Gram +"),
 sub: T("Bacillus, Listeria, difteria, Nocardia e companhia", "Bacillus, Listeria, difteria, Nocardia y compañía"),
 figuras: ["b2Antraz"],
 aviso: ATLAS,
 chave: T("Listeria: gestante + queijo mole, cresce a 4 °C, listeriolisina O. Difteria: toxina inativa o EF-2, pseudomembrana; o pilar é a antitoxina e o Elek prova a toxina. Antraz cutâneo = escara negra indolor. B. cereus emético = arroz requentado.", "Listeria: embarazada + queso blando, crece a 4 °C, listeriolisina O. Difteria: la toxina inactiva el EF-2, pseudomembrana; el pilar es la antitoxina y la Elek prueba la toxina. Ántrax cutáneo = escara negra indolora. B. cereus emético = arroz recalentado."),
 resumo: [
 [T("Classificar", "Clasificar"), [
 T("Esporulados aeróbios: Bacillus. Esporulados anaeróbios: Clostridium. Não esporulados: Listeria, Corynebacterium, Nocardia, Erysipelothrix, Gardnerella, Arcanobacterium.", "Esporulados aerobios: Bacillus. Esporulados anaerobios: Clostridium. No esporulados: Listeria, Corynebacterium, Nocardia, Erysipelothrix, Gardnerella, Arcanobacterium."),
 T("Catalase +: Corynebacterium, Listeria, Nocardia. Catalase −: Erysipelothrix, Arcanobacterium, Gardnerella.", "Catalasa +: Corynebacterium, Listeria, Nocardia. Catalasa −: Erysipelothrix, Arcanobacterium, Gardnerella."),
 T("Sempre se valorizam, mesmo isolados uma vez: B. anthracis, Listeria, Erysipelothrix e Nocardia.", "Siempre se jerarquizan, aun aislados una vez: B. anthracis, Listeria, Erysipelothrix y Nocardia.")
 ]],
 [T("Bacillus", "Bacillus"), [
 T("B. anthracis: cápsula (pXO2) e toxina de três partes (pXO1: PA, EF, LF). Cutâneo 95 % com escara negra indolor; inalatório 5 % com mediastino alargado.", "B. anthracis: cápsula (pXO2) y toxina de tres partes (pXO1: PA, EF, LF). Cutáneo 95 % con escara negra indolora; inhalatorio 5 % con ensanchamiento mediastínico."),
 T("B. cereus: emético pela cereulida pré-formada (arroz) e diarreico. Também endoftalmite pós-traumática.", "B. cereus: emético por cereulida preformada (arroz) y diarreico. También endoftalmitis postraumática.")
 ]],
 [T("Listeria e difteria", "Listeria y difteria"), [
 T("Listeria: intracelular, cresce a 4 °C (queijos moles, frios). Gestante no 3º trimestre com quadro gripal: aborto, morte fetal; neonato: granulomatose infantisséptica ou meningite. Fator principal: listeriolisina O.", "Listeria: intracelular, crece a 4 °C (quesos blandos, fiambres). Embarazada del 3.er trimestre con cuadro gripal: aborto, muerte fetal; neonato: granulomatosis infantiséptica o meningitis. Factor principal: listeriolisina O."),
 T("C. diphtheriae: só humano; a toxina (gene tox de um fago β) inativa o EF-2. Pseudomembrana acinzentada aderente; o dano é à distância (coração, nervos). Telurito: colônias negras. Toxina: prova de Elek ou PCR tox.", "C. diphtheriae: solo humano; la toxina (gen tox de un fago β) inactiva el EF-2. Pseudomembrana grisácea adherente; el daño es a distancia (corazón, nervios). Telurito: colonias negras. Toxina: prueba de Elek o PCR tox."),
 T("Difteria: antitoxina (pilar) + antibiótico. Vacina DPT 2, 4, 6 meses, reforços 15-18 meses e 5 anos.", "Difteria: antitoxina (pilar) + antibiótico. Vacuna DPT 2, 4, 6 meses, refuerzos 15-18 meses y 5 años.")
 ]],
 [T("Outros", "Otros"), [
 T("Nocardia: filamentos ramificados, Kinyoun modificado; pulmão, pele, cérebro, actinomicetoma.", "Nocardia: filamentos ramificados, Kinyoun modificado; pulmón, piel, cerebro, actinomicetoma."),
 T("Erysipelothrix: porco, ocupacional; erisipeloide violáceo de bordas nítidas na mão. Arcanobacterium: faringite com exantema escarlatiniforme em 15-18 anos.", "Erysipelothrix: cerdo, ocupacional; erisipeloide violáceo de bordes netos en la mano. Arcanobacterium: faringitis con exantema escarlatiniforme en 15-18 años.")
 ]]
 ],
 memo: [
 [T("gestante + queijo mole", "embarazada + queso blando"), ">", "Listeria", ">", T("listeriolisina O", "listeriolisina O")],
 [T("difteria", "difteria"), ">", T("EF-2", "EF-2"), ">", T("antitoxina", "antitoxina"), ">", T("Elek prova a toxina", "Elek prueba la toxina")]
 ],
 mapa: { c: T("Bacilos|Gram +", "Bacilos|Gram +"), r: [
 { t: "Bacillus", f: [T("Antraz: escara negra", "Ántrax: escara negra"), T("Cereus: arroz", "Cereus: arroz")] },
 { t: "Listeria", f: [T("4 °C, gestante", "4 °C, embarazada"), T("Meningite neonatal", "Meningitis neonatal")] },
 { t: T("Difteria", "Difteria"), f: [T("Toxina → EF-2", "Toxina → EF-2"), T("Antitoxina", "Antitoxina")] },
 { t: T("Outros", "Otros"), f: [T("Nocardia: Kinyoun", "Nocardia: Kinyoun"), T("Erysipelothrix: porco", "Erysipelothrix: cerdo")] }
 ] },
 guiada: {
 q: T("O laboratório isolou C. diphtheriae por MALDI-TOF. Isso basta para dizer que a cepa produz toxina?", "El laboratorio identificó C. diphtheriae por MALDI-TOF. ¿Alcanza para decir que la cepa produce toxina?"),
 dicas: [T("De onde vem o gene da toxina?", "¿De dónde viene el gen de la toxina?"), T("Que prova de imunodifusão se usa?", "¿Qué prueba de inmunodifusión se usa?")],
 r: T("Não. MALDI-TOF e bioquímica identificam a espécie, mas não a toxina (o gene tox vem de um fago). A toxigenicidade se prova com a prova de Elek ou a PCR do gene tox.", "No. MALDI-TOF y bioquímica identifican la especie pero no la toxina (el gen tox viene de un fago). La toxigenicidad se prueba con la prueba de Elek o la PCR del gen tox.")
 },
 quiz: [
 { q: T("Qual é o pilar do tratamento da difteria?", "¿Cuál es el pilar del tratamiento de la difteria?"), o: [T("Antitoxina diftérica", "Antitoxina diftérica"), T("Penicilina sozinha", "Penicilina sola"), T("Vacina DPT", "Vacuna DPT"), T("Corticoide", "Corticoide")], c: 0, e: T("A antitoxina é o pilar; o antibiótico é complementar.", "La antitoxina es el pilar; el antibiótico es complementario.") },
 { q: T("Principal fator de virulência de Listeria:", "Principal factor de virulencia de Listeria:"), o: [T("Listeriolisina O", "Listeriolisina O"), T("Proteína A", "Proteína A"), T("Toxina Shiga", "Toxina Shiga"), T("Cápsula", "Cápsula")], c: 0, e: T("Forma poros e deixa a bactéria escapar do vacúolo.", "Forma poros y le permite escapar de la vacuola.") },
 { q: T("Vômitos 1 a 6 h depois de comer arroz requentado:", "Vómitos 1 a 6 h después de comer arroz recalentado:"), o: ["B. cereus", "Listeria", "C. perfringens", "Salmonella"], c: 0, d: 1, e: T("B. cereus emético, pela cereulida pré-formada.", "B. cereus emético, por cereulida preformada.") }
 ],
 termos: [["listeriolisina", "listeriolisina"], ["pseudomembrana", "pseudomembrana"], ["escara", "escara"], ["antitoxina", "antitoxina"]],
 erro: T("Achar que a identificação da espécie prova a toxina diftérica, ou que o antibiótico é o pilar da difteria.", "Creer que identificar la especie prueba la toxina diftérica, o que el antibiótico es el pilar de la difteria.")
 },
 {
 id: "b2clos", n: "4.2",
 nome: T("Clostrídios", "Clostridios"),
 curto: T("Clostrídios", "Clostridios"),
 sub: T("C. difficile, perfringens, tetani e botulinum", "C. difficile, perfringens, tetani y botulinum"),
 figuras: ["b2TetBot", "b2Difficile"],
 aviso: ATLAS,
 chave: T("Bacilos Gram + anaeróbios esporulados, catalase −. C. difficile: diarreia por antibiótico, algoritmo GDH → toxinas → NAAT. Perfringens: gangrena gasosa (toxina alfa). Tétano: espástico (glicina e GABA). Botulismo: flácido descendente (acetilcolina).", "Bacilos Gram + anaerobios esporulados, catalasa −. C. difficile: diarrea por antibióticos, algoritmo GDH → toxinas → NAAT. Perfringens: gangrena gaseosa (toxina alfa). Tétanos: espástico (glicina y GABA). Botulismo: flácido descendente (acetilcolina)."),
 resumo: [
 [T("C. difficile", "C. difficile"), [
 T("Principal causa de diarreia associada a cuidados de saúde; recorrência 20-30 %. Risco: antibióticos, internação, idade, imunossupressão, IBP.", "Principal causa de diarrea asociada a cuidados de la salud; recurrencia 20-30 %. Riesgo: antibióticos, internación, edad, inmunosupresión, IBP."),
 T("TcdA e TcdB (mais potente) inativam Rho, Rac e Cdc42 → pseudomembranas. Amostra: fezes líquidas.", "TcdA y TcdB (más potente) inactivan Rho, Rac y Cdc42 → pseudomembranas. Muestra: heces líquidas."),
 T("Suspender o antibiótico. Não grave: metronidazol ou vancomicina VO. Grave: vancomicina + metronidazol. Recorrente: fidaxomicina.", "Suspender el antibiótico. No severa: metronidazol o vancomicina VO. Severa: vancomicina + metronidazol. Recurrente: fidaxomicina.")
 ]],
 [T("Os outros três", "Los otros tres"), [
 T("C. perfringens: gangrena gasosa em ferida suja (toxina alfa, fosfolipase C); intoxicação alimentar (tipo A, CPE). Dupla zona de β-hemólise.", "C. perfringens: gangrena gaseosa en herida sucia (toxina alfa, fosfolipasa C); intoxicación alimentaria (tipo A, CPE). Doble zona de β-hemólisis."),
 T("C. tetani: tetanospasmina sobe retrógrada ao SNC e bloqueia glicina e GABA → trismo, riso sardônico, opistótono. Diagnóstico clínico. Esporo terminal em baqueta.", "C. tetani: tetanospasmina sube retrógrada al SNC y bloquea glicina y GABA → trismo, risa sardónica, opistótonos. Diagnóstico clínico. Espora terminal en palillo de tambor."),
 T("C. botulinum: bloqueia a acetilcolina (SNARE) → paralisia flácida descendente desde os pares cranianos. Alimentar, infantil e de feridas; demonstrar a toxina.", "C. botulinum: bloquea la acetilcolina (SNARE) → parálisis flácida descendente desde pares craneales. Alimentario, infantil y de heridas; demostrar la toxina.")
 ]]
 ],
 memo: [
 ["GDH", ">", T("toxinas A/B", "toxinas A/B"), ">", T("NAAT se discordar", "NAAT si discordantes")],
 [T("tétano", "tétanos"), ">", T("espástico", "espástico"), ">", T("botulismo", "botulismo"), ">", T("flácido", "flácido")]
 ],
 mapa: { c: T("Clostrídios", "Clostridios"), r: [
 { t: "difficile", f: [T("Diarreia por ATB", "Diarrea por ATB"), T("GDH → toxinas", "GDH → toxinas")] },
 { t: "perfringens", f: [T("Gangrena gasosa", "Gangrena gaseosa"), T("Toxina alfa", "Toxina alfa")] },
 { t: "tetani", f: [T("Espástico", "Espástico"), T("Glicina e GABA", "Glicina y GABA")] },
 { t: "botulinum", f: [T("Flácido descendente", "Flácido descendente"), T("Acetilcolina", "Acetilcolina")] }
 ] },
 guiada: {
 q: T("Paciente internado com diarreia: GDH positiva e toxinas A/B negativas. E agora?", "Paciente internado con diarrea: GDH positiva y toxinas A/B negativas. ¿Y ahora?"),
 dicas: [T("A GDH separa cepas toxigênicas?", "¿La GDH distingue cepas toxigénicas?"), T("O que desempata?", "¿Qué desempata?")],
 r: T("Resultado discordante: fazer NAAT do gene tcdB ou cultivo toxigênico. Lembrar que a NAAT positiva não separa infecção de colonização.", "Resultado discordante: hacer NAAT del gen tcdB o cultivo toxigénico. Recordar que la NAAT positiva no distingue infección de colonización.")
 },
 quiz: [
 { q: T("Paralisia flácida simétrica descendente começando nos pares cranianos:", "Parálisis flácida simétrica descendente que empieza en pares craneales:"), o: [T("Botulismo", "Botulismo"), T("Tétano", "Tétanos"), T("Gangrena gasosa", "Gangrena gaseosa"), T("Difteria", "Difteria")], c: 0, e: T("O tétano é espástico.", "El tétanos es espástico.") },
 { q: T("Ferida suja com crepitação e necrose muscular. Toxina principal?", "Herida sucia con crepitación y necrosis muscular. ¿Toxina principal?"), o: [T("Toxina alfa de C. perfringens", "Toxina alfa de C. perfringens"), T("Tetanospasmina", "Tetanospasmina"), "TcdB", T("Cereulida", "Cereulida")], c: 0, e: T("Fosfolipase C: hemólise, necrose e trombose.", "Fosfolipasa C: hemólisis, necrosis y trombosis.") },
 { q: T("Tratamento de escolha no C. difficile recorrente:", "Tratamiento de elección en C. difficile recurrente:"), o: [T("Fidaxomicina VO", "Fidaxomicina VO"), T("Clindamicina", "Clindamicina"), T("Ceftriaxona", "Ceftriaxona"), T("Loperamida", "Loperamida")], c: 0, e: T("E evitar antiperistálticos.", "Y evitar antiperistálticos.") }
 ],
 termos: [["esporo", "espora"], ["pseudomembrana", "pseudomembrana"], ["trismo", "trismo"], ["opistótono", "opistótonos"]],
 erro: T("Trocar tétano (espástico) com botulismo (flácido), ou achar que uma PCR positiva confirma infecção por C. difficile.", "Confundir tétanos (espástico) con botulismo (flácido), o creer que una PCR positiva confirma infección por C. difficile.")
 },
 {
 id: "b2entb", n: "4.3",
 nome: T("Enterobactérias", "Enterobacterias"),
 curto: T("Enterobactérias", "Enterobacterias"),
 sub: T("E. coli, Shigella, Salmonella, Klebsiella, Proteus, Yersinia", "E. coli, Shigella, Salmonella, Klebsiella, Proteus, Yersinia"),
 figuras: ["b2Patotipos", "b2Tsi"],
 aviso: ATLAS,
 chave: T("Fermentam glicose, oxidase − (exceto Plesiomonas), reduzem nitratos. Sempre patológicos: S. Typhi, Shigella, Y. pestis. STEC O157:H7 → SHU, sem antibiótico. Shigella: dose infectante 10-100, sempre antibiótico. Proteus: urease → cálculos.", "Fermentan glucosa, oxidasa − (salvo Plesiomonas), reducen nitratos. Siempre patológicos: S. Typhi, Shigella, Y. pestis. STEC O157:H7 → SUH, sin antibiótico. Shigella: dosis infectante 10-100, siempre antibiótico. Proteus: ureasa → cálculos."),
 resumo: [
 [T("Gerais", "Generales"), [
 T("Antígenos O (LPS), K (cápsula), H (flagelo); Vi na S. Typhi.", "Antígenos O (LPS), K (cápsula), H (flagelo); Vi en S. Typhi."),
 T("E. coli extraintestinal: ITU (a mais frequente), intra-abdominal, bacteriemia e meningite neonatal (K1).", "E. coli extraintestinal: ITU (la más frecuente), intraabdominal, bacteriemia y meningitis neonatal (K1).")
 ]],
 [T("Diarreias", "Diarreas"), [
 T("STEC: gado, hambúrguer; colite hemorrágica → SHU (anemia hemolítica, plaquetopenia, dano renal). Não se trata com antibiótico.", "STEC: ganado vacuno, hamburguesa; colitis hemorrágica → SUH (anemia hemolítica, plaquetopenia, daño renal). No se trata con antibióticos."),
 T("Shigella: só humanos e primatas; flexneri a mais frequente na Argentina; disenteria com tenesmo; sempre antibiótico.", "Shigella: solo humanos y primates; flexneri la más frecuente en Argentina; disentería con tenesmo; siempre antibiótico."),
 T("Salmonella não tifoide: aves, ovos, tartarugas; gastroenterite autolimitada; antibiótico só às vezes. Febre entérica (Typhi, Paratyphi): reservatório humano, febre alta e hepatoesplenomegalia.", "Salmonella no tifoidea: aves, huevos, tortugas; gastroenteritis autolimitada; antibiótico solo a veces. Fiebre entérica (Typhi, Paratyphi): reservorio humano, fiebre alta y hepatoesplenomegalia.")
 ]],
 [T("Hospital e outros", "Hospital y otros"), [
 T("Klebsiella: cápsula mucosa; pneumonia necrótica em alcoólatras e diabéticos; nosocomial.", "Klebsiella: cápsula mucosa; neumonía necrótica en alcohólicos y diabéticos; nosocomial."),
 T("Proteus, Morganella, Providencia: resistência natural a colistina e nitrofurantoína; urease → urina alcalina e cálculos. Serratia: pigmento vermelho, surtos.", "Proteus, Morganella, Providencia: resistencia natural a colistina y nitrofurantoína; ureasa → orina alcalina y cálculos. Serratia: pigmento rojo, brotes."),
 T("Yersinia: pestis (peste, pulga do rato); enterocolitica (porco, 4 °C, pseudoapendicite).", "Yersinia: pestis (peste, pulga de roedores); enterocolitica (cerdo, 4 °C, pseudoapendicular).")
 ]]
 ],
 memo: [
 [T("hambúrguer", "hamburguesa"), ">", "STEC O157:H7", ">", T("SHU", "SUH"), ">", T("sem ATB", "sin ATB")],
 ["Proteus", ">", T("urease", "ureasa"), ">", T("cálculos", "cálculos")]
 ],
 mapa: { c: T("Entero-|bactérias", "Entero-|bacterias"), r: [
 { t: "E. coli", f: [T("ITU, K1 neonatal", "ITU, K1 neonatal"), T("6 patotipos", "6 patotipos")] },
 { t: "Shigella", f: [T("Dose 10-100", "Dosis 10-100"), T("Sempre ATB", "Siempre ATB")] },
 { t: "Salmonella", f: [T("Ovos, tartarugas", "Huevos, tortugas"), T("Typhi: febre entérica", "Typhi: fiebre entérica")] },
 { t: T("Hospital", "Hospital"), f: ["Klebsiella, Enterobacter", T("Serratia, Proteus", "Serratia, Proteus")] }
 ] },
 guiada: {
 q: T("Criança com diarreia com sangue após comer hambúrguer, depois anemia, plaquetas baixas e falha renal. Germe, toxina e conduta com antibiótico?", "Niño con diarrea con sangre después de comer hamburguesa, luego anemia, plaquetas bajas y falla renal. ¿Germen, toxina y conducta con antibiótico?"),
 dicas: [T("Qual patotipo tem toxina Shiga?", "¿Qué patotipo tiene toxina Shiga?"), T("Qual o reservatório?", "¿Cuál es el reservorio?")],
 r: T("STEC O157:H7 (toxinas Shiga Stx1/Stx2), reservatório bovino, com síndrome hemolítico-urêmica. Não se dá antibiótico.", "STEC O157:H7 (toxinas Shiga Stx1/Stx2), reservorio vacuno, con síndrome urémico hemolítico. No se da antibiótico.")
 },
 quiz: [
 { q: T("Shigella mais frequente na Argentina:", "Shigella más frecuente en Argentina:"), o: ["S. flexneri", "S. sonnei", "S. dysenteriae", "S. boydii"], c: 0, e: T("Seguida de S. sonnei.", "Seguida de S. sonnei.") },
 { q: T("Enterobactéria de meningite neonatal e seu antígeno:", "Enterobacteria de meningitis neonatal y su antígeno:"), o: [T("E. coli K1", "E. coli K1"), T("Salmonella Vi", "Salmonella Vi"), T("Klebsiella K2", "Klebsiella K2"), "Proteus H"], c: 0, e: T("Também Citrobacter koseri e Cronobacter.", "También Citrobacter koseri y Cronobacter.") },
 { q: T("Em qual diarreia NÃO se dá antibiótico?", "¿En qué diarrea NO se da antibiótico?"), o: ["STEC", "Shigella", "EIEC", T("Cólera", "Cólera")], c: 0, d: 1, e: T("Na STEC o antibiótico não está indicado.", "En STEC el antibiótico no está indicado.") }
 ],
 termos: [["síndrome hemolítico-urêmica", "síndrome urémico hemolítico"], ["disenteria", "disentería"], ["urease", "ureasa"], ["tenesmo", "tenesmo"]],
 erro: T("Dar antibiótico na STEC ou esquecer que Shigella sempre se trata.", "Dar antibiótico en STEC u olvidar que Shigella siempre se trata.")
 },
 {
 id: "b2nf", n: "4.4",
 nome: T("Não fermentadores e Bordetella", "No fermentadores y Bordetella"),
 curto: T("Não fermentadores", "No fermentadores"),
 sub: T("Pseudomonas, Acinetobacter, Stenotrophomonas, B. cepacia e coqueluche", "Pseudomonas, Acinetobacter, Stenotrophomonas, B. cepacia y tos convulsa"),
 figuras: ["b2NaoFerm"],
 aviso: ATLAS,
 chave: T("Oportunistas do hospital, resistentes por natureza. P. aeruginosa: oxidase +, pigmento verde, 42 °C, otite externa maligna. S. maltophilia: L1 + L2, resistente a carbapenêmicos. B. pertussis: Bordet-Gengou, PCR, azitromicina; dTpa em cada gravidez.", "Oportunistas del hospital, resistentes por naturaleza. P. aeruginosa: oxidasa +, pigmento verde, 42 °C, otitis externa maligna. S. maltophilia: L1 + L2, resistente a carbapenemes. B. pertussis: Bordet-Gengou, PCR, azitromicina; dTpa en cada embarazo."),
 resumo: [
 [T("Os quatro", "Los cuatro"), [
 T("O TSI separa fermentadores de não fermentadores; depois oxidase, mobilidade, DNAse e MALDI-TOF.", "El TSI separa fermentadores de no fermentadores; después oxidasa, movilidad, DNAsa y MALDI-TOF."),
 T("P. aeruginosa: piocianina e pioverdina, alginato (mucoide na FQ = mau prognóstico), exotoxina A. Queimaduras, PAV, otite externa maligna, ectima gangrenoso.", "P. aeruginosa: piocianina y pioverdina, alginato (mucoide en FQ = mal pronóstico), exotoxina A. Quemaduras, NAV, otitis externa maligna, ectima gangrenoso."),
 T("A. baumannii: cocobacilo, sobrevive em superfícies secas, MDR/XDR, surtos em UTI. S. maltophilia: L1 (metalo) e L2. B. cepacia: síndrome cepacia na FQ.", "A. baumannii: cocobacilo, sobrevive en superficies secas, MDR/XDR, brotes en UTI. S. maltophilia: L1 (metalo) y L2. B. cepacia: síndrome cepacia en FQ.")
 ]],
 [T("Coqueluche", "Tos convulsa"), [
 T("B. pertussis: transmissão aérea, ataque de 90 % em não vacinados. Fases catarral (7-14 dias), paroxística (3-6 semanas: acessos, guincho inspiratório, vômito) e convalescença.", "B. pertussis: transmisión aérea, ataque de 90 % en no inmunizados. Fases catarral (7-14 días), paroxística (3-6 semanas: accesos, estridor inspiratorio, vómito) y convalecencia."),
 T("Diagnóstico: aspirado nasofaríngeo, meio CAS, ágar Bordet-Gengou (gotas de mercúrio); a PCR é a mais sensível. Tratamento: azitromicina.", "Diagnóstico: aspirado nasofaríngeo, medio CAS, agar Bordet-Gengou (gotas de mercurio); la PCR es la más sensible. Tratamiento: azitromicina.")
 ]]
 ],
 memo: [
 [T("oxidase +", "oxidasa +"), ">", T("verde, 42 °C", "verde, 42 °C"), ">", "P. aeruginosa"],
 ["B. pertussis", ">", "Bordet-Gengou", ">", "PCR", ">", T("azitromicina", "azitromicina")]
 ],
 mapa: { c: T("Não|fermentadores", "No|fermentadores"), r: [
 { t: "Pseudomonas", f: [T("Pigmento verde", "Pigmento verde"), T("Otite maligna", "Otitis maligna")] },
 { t: "Acinetobacter", f: [T("Seco, UTI", "Seco, UTI"), "MDR/XDR"] },
 { t: "Stenotrophomonas", f: ["L1 + L2", T("R carbapenêmicos", "R carbapenemes")] },
 { t: "Bordetella", f: [T("Coqueluche", "Tos convulsa"), T("PCR, azitro", "PCR, azitro")] }
 ] },
 guiada: {
 q: T("Por que S. maltophilia não responde a carbapenêmicos?", "¿Por qué S. maltophilia no responde a carbapenemes?"),
 dicas: [T("Que β-lactamases cromossômicas ela tem?", "¿Qué β-lactamasas cromosómicas tiene?"), T("De que classe é a L1?", "¿De qué clase es la L1?")],
 r: T("Tem L1, uma metalo-β-lactamase (classe B) que hidrolisa carbapenêmicos, e L2, cefalosporinase. É resistência natural.", "Tiene L1, una metalo-β-lactamasa (clase B) que hidroliza carbapenemes, y L2, cefalosporinasa. Es resistencia natural.")
 },
 quiz: [
 { q: T("Diabético com otite externa que chega ao osso e aos pares cranianos:", "Diabético con otitis externa que llega a hueso y pares craneales:"), o: ["P. aeruginosa", "S. aureus", "A. baumannii", "H. influenzae"], c: 0, e: T("Otite externa maligna.", "Otitis externa maligna.") },
 { q: T("Método mais sensível para B. pertussis:", "Método más sensible para B. pertussis:"), o: ["PCR", T("Cultivo em Bordet-Gengou", "Cultivo en Bordet-Gengou"), T("Ágar sangue", "Agar sangre"), T("Hemocultivo", "Hemocultivo")], c: 0, e: T("O cultivo é 100 % específico, mas só 50-60 % sensível.", "El cultivo es 100 % específico pero solo 50-60 % sensible.") },
 { q: T("O morfotipo mucoide de P. aeruginosa na FQ indica:", "El morfotipo mucoide de P. aeruginosa en FQ indica:"), o: [T("Alginato e biofilm, mau prognóstico", "Alginato y biofilm, mal pronóstico"), T("Cura próxima", "Curación próxima"), T("Contaminação", "Contaminación"), T("Outra espécie", "Otra especie")], c: 0, e: T("Produção de alginato.", "Producción de alginato.") }
 ],
 termos: [["não fermentador", "no fermentador"], ["piocianina", "piocianina"], ["coqueluche", "tos convulsa"], ["alginato", "alginato"]],
 erro: T("Esquecer que esses germes já nascem resistentes (resistência natural) ou trocar o meio da Bordetella.", "Olvidar que estos gérmenes ya nacen resistentes (resistencia natural) o confundir el medio de Bordetella.")
 },
 {
 id: "b2exig", n: "4.5",
 nome: T("Exigentes: Haemophilus, meningococo, Moraxella e HACEK", "Exigentes: Haemophilus, meningococo, Moraxella y HACEK"),
 curto: T("Exigentes", "Exigentes"),
 sub: T("Fatores X e V, meningite e profilaxia, endocardite com hemocultivo lento", "Factores X y V, meningitis y profilaxis, endocarditis con hemocultivo lento"),
 figuras: ["b2Profilaxia", "b2Hacek"],
 aviso: ATLAS,
 chave: T("H. influenzae precisa de X e V: ágar chocolate ou satelitismo com S. aureus. Meningococo: diplococo Gram − com cápsula; meningococcemia com petéquias e choque. Profilaxia: Hib rifampicina 4 dias; meningococo rifampicina 2 dias; pneumococo não. HACEK: endocardite com hemocultivo lento.", "H. influenzae necesita X y V: agar chocolate o satelitismo con S. aureus. Meningococo: diplococo Gram − con cápsula; meningococcemia con petequias y shock. Profilaxis: Hib rifampicina 4 días; meningococo rifampicina 2 días; neumococo no. HACEK: endocarditis con hemocultivo lento."),
 resumo: [
 [T("Haemophilus", "Haemophilus"), [
 T("Cocobacilos Gram − pleomórficos; H. influenzae exige X (hemina) e V (NAD), CO₂. Cápsula (a-f) é o principal fator.", "Cocobacilos Gram − pleomórficos; H. influenzae exige X (hemina) y V (NAD), CO₂. La cápsula (a-f) es el factor principal."),
 T("Invasivas (Hib, Hia): meningite, epiglotite, bacteriemia. Não tipáveis: OMA, sinusite, EPOC. Vacina anti-Hib desde 1998: subiram NTHi e sorotipos a e f.", "Invasivas (Hib, Hia): meningitis, epiglotitis, bacteriemia. No tipificables: OMA, sinusitis, EPOC. Vacuna anti-Hib desde 1998: subieron NTHi y serotipos a y f."),
 T("H. ducreyi: cancro mole. H. aegyptius: conjuntivite.", "H. ducreyi: chancro blando. H. aegyptius: conjuntivitis.")
 ]],
 [T("Meningococo e Moraxella", "Meningococo y Moraxella"), [
 T("N. meningitidis: diplococo Gram −, 12 sorogrupos pela cápsula; portação >30 % em adolescentes. Meningite (letalidade 10 %) e meningococcemia (40 %: petéquias, choque, CID).", "N. meningitidis: diplococo Gram −, 12 serogrupos por la cápsula; portación >30 % en adolescentes. Meningitis (letalidad 10 %) y meningococcemia (40 %: petequias, shock, CID)."),
 T("Vacina ACYW 3, 5 e 15 meses e 11 anos; B recombinante. Tratamento: cefalosporina de 3ª, 7 dias.", "Vacuna ACYW 3, 5 y 15 meses y 11 años; B recombinante. Tratamiento: cefalosporina de 3.ª, 7 días."),
 T("Moraxella catarrhalis: OMA (com pneumococo e H. influenzae) e exacerbação de EPOC.", "Moraxella catarrhalis: OMA (con neumococo y H. influenzae) y exacerbación de EPOC.")
 ]],
 [T("HACEK", "HACEK"), [
 T("Gram − exigentes da flora oral, crescimento lento: endocardite subaguda. Eikenella: mordida humana, soco; o HACEK mais isolado na Argentina. Kingella: osteoarticular em criança pequena.", "Gram − exigentes de la flora oral, crecimiento lento: endocarditis subaguda. Eikenella: mordedura humana, puñetazo; el HACEK más aislado en Argentina. Kingella: osteoarticular en niños pequeños.")
 ]]
 ],
 memo: [
 ["H. influenzae", ">", T("X + V", "X + V"), ">", T("chocolate ou satelitismo", "chocolate o satelitismo")],
 [T("meningococo", "meningococo"), ">", T("rifampicina 2 dias", "rifampicina 2 días"), ">", T("Hib", "Hib"), ">", T("4 dias", "4 días")]
 ],
 mapa: { c: T("Exigentes", "Exigentes"), r: [
 { t: "Haemophilus", f: [T("X e V", "X y V"), T("Cápsula b", "Cápsula b")] },
 { t: T("Meningococo", "Meningococo"), f: [T("Petéquias, choque", "Petequias, shock"), T("Rifampicina 2 d", "Rifampicina 2 d")] },
 { t: "Moraxella", f: ["OMA", "EPOC"] },
 { t: "HACEK", f: [T("Endocardite", "Endocarditis"), T("Eikenella: soco", "Eikenella: puñetazo")] }
 ] },
 guiada: {
 q: T("Por que H. influenzae cresce no ágar chocolate e no ágar sangue só perto de S. aureus?", "¿Por qué H. influenzae crece en agar chocolate y en agar sangre solo junto a S. aureus?"),
 dicas: [T("Que dois fatores ele exige?", "¿Qué dos factores exige?"), T("Qual deles o S. aureus libera?", "¿Cuál de ellos libera S. aureus?")],
 r: T("Precisa de fator X (hemina) e V (NAD). O chocolate libera os dois ao aquecer o sangue; o S. aureus libera V (satelitismo).", "Necesita factor X (hemina) y V (NAD). El chocolate los libera al calentar la sangre; S. aureus libera V (satelitismo).")
 },
 quiz: [
 { q: T("Adolescente com febre, petéquias e choque em horas:", "Adolescente con fiebre, petequias y shock en horas:"), o: [T("Meningococcemia", "Meningococcemia"), T("Epiglotite por Hib", "Epiglotitis por Hib"), T("Endocardite HACEK", "Endocarditis HACEK"), T("Pneumonia por Moraxella", "Neumonía por Moraxella")], c: 0, e: T("Letalidade 40 %, CID.", "Letalidad 40 %, CID.") },
 { q: T("Qual meningite NÃO precisa de profilaxia nos contatos?", "¿Qué meningitis NO requiere profilaxis en los contactos?"), o: [T("Pneumocócica", "Neumocócica"), T("Meningocócica", "Meningocócica"), T("Por Hib", "Por Hib"), T("Todas precisam", "Todas requieren")], c: 0, e: T("Pneumococo não tem profilaxia de contatos.", "El neumococo no tiene profilaxis de contactos.") },
 { q: T("Celulite na mão após um soco na boca. Qual HACEK?", "Celulitis en la mano después de una trompada en la boca. ¿Qué HACEK?"), o: ["Eikenella corrodens", "Kingella kingae", "Cardiobacterium", "Aggregatibacter"], c: 0, e: T("Flora mista de mordida humana.", "Flora mixta de mordedura humana.") }
 ],
 termos: [["satelitismo", "satelitismo"], ["meningococcemia", "meningococcemia"], ["quimioprofilaxia", "quimioprofilaxis"], ["exigente", "exigente"]],
 erro: T("Dar profilaxia para pneumococo ou trocar os dias de rifampicina (meningococo 2, Hib 4).", "Dar profilaxis para neumococo o confundir los días de rifampicina (meningococo 2, Hib 4).")
 },
 {
 id: "b2atip", n: "4.6",
 nome: T("Pneumonias atípicas: Legionella, Mycoplasma e Chlamydophila", "Neumonías atípicas: Legionella, Mycoplasma y Chlamydophila"),
 curto: T("Atípicos", "Atípicos"),
 sub: T("Dissociação clínico-radiológica; diagnóstico por antígeno, PCR ou sorologia", "Disociación clínico-radiológica; diagnóstico por antígeno, PCR o serología"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Começo lento e raio X pior que a ausculta. Legionella: água e ar-condicionado, não passa entre pessoas, antígeno urinário (sorogrupo 1), BCYE. M. pneumoniae: ~20 % das NAC, jovens, PCR com swab de dácron. β-lactâmicos não servem; macrolídeos sim.", "Comienzo lento y Rx peor que la auscultación. Legionella: agua y aire acondicionado, no se contagia entre personas, antígeno urinario (serogrupo 1), BCYE. M. pneumoniae: ~20 % de las NAC, jóvenes, PCR con hisopo de dacrón. β-lactámicos no sirven; macrólidos sí."),
 resumo: [
 [T("Legionella", "Legionella"), [
 T("Bacilo Gram − da água doce; sistemas de água de hotéis, hospitais, cruzeiros; aerossóis de ar-condicionado e chuveiros. Sem contágio entre pessoas.", "Bacilo Gram − de aguas dulces; sistemas de agua de hoteles, hospitales, cruceros; aerosoles de aire acondicionado y duchas. Sin contagio entre personas."),
 T("Doença dos legionários: pneumonia grave com febre alta (letalidade 39 % sem tratamento). Febre de Pontiac: quadro gripal sem letalidade.", "Enfermedad del legionario: neumonía grave con fiebre alta (letalidad 39 % sin tratamiento). Fiebre de Pontiac: cuadro gripal sin letalidad."),
 T("Antígeno urinário (rápido, sorogrupo 1); cultivo em BCYE (padrão-ouro).", "Antígeno urinario (rápido, serogrupo 1); cultivo en BCYE (gold standard).")
 ]],
 [T("Mycoplasma e Chlamydophila", "Mycoplasma y Chlamydophila"), [
 T("M. pneumoniae: ~20 % das NAC, 5-15 anos e adultos jovens, benigna; manifestações extrapulmonares. PCR de escolha com swab de dácron (não algodão nem madeira).", "M. pneumoniae: ~20 % de las NAC, 5-15 años y adultos jóvenes, benigna; manifestaciones extrapulmonares. PCR de elección con hisopo de dacrón (no algodón ni madera)."),
 T("C. pneumoniae: PCR; sorologia IgM/IgG como alternativa. Sem parede ou intracelulares: β-lactâmicos não servem.", "C. pneumoniae: PCR; serología IgM/IgG como alternativa. Sin pared o intracelulares: β-lactámicos no sirven.")
 ]]
 ],
 memo: [
 [T("hotel + ar-condicionado", "hotel + aire acondicionado"), ">", "Legionella", ">", T("antígeno urinário", "antígeno urinario")],
 ["Mycoplasma", ">", T("PCR com dácron", "PCR con dacrón")]
 ],
 mapa: { c: T("Atípicos", "Atípicos"), r: [
 { t: "Legionella", f: [T("Água, aerossol", "Agua, aerosol"), T("Antígeno urinário", "Antígeno urinario")] },
 { t: "Mycoplasma", f: [T("Jovens, ~20 % NAC", "Jóvenes, ~20 % NAC"), "PCR"] },
 { t: "Chlamydophila", f: ["PCR", T("Sorologia", "Serología")] }
 ] },
 guiada: {
 q: T("Pneumonia grave em hóspede de hotel com ar-condicionado central. O que pedir, e é preciso isolar o paciente?", "Neumonía grave en un huésped de hotel con aire acondicionado central. ¿Qué pedís y hace falta aislar al paciente?"),
 dicas: [T("Que germe vive em sistemas de água?", "¿Qué germen vive en sistemas de agua?"), T("Ele passa de pessoa a pessoa?", "¿Se contagia de persona a persona?")],
 r: T("Antígeno urinário de Legionella (sorogrupo 1) e cultivo em BCYE. Não passa entre pessoas: o contágio é por aerossol de água; um caso se investiga como surto.", "Antígeno urinario de Legionella (serogrupo 1) y cultivo en BCYE. No se contagia entre personas: es por aerosoles de agua; un caso se estudia como brote.")
 },
 quiz: [
 { q: T("Dissociação clínico-radiológica é:", "La disociación clínico-radiológica es:"), o: [T("Raio X com infiltrados maiores que a ausculta", "Rx con infiltrados mayores que lo que se ausculta"), T("Ausculta pior que o raio X", "Auscultación peor que la Rx"), T("Febre sem tosse", "Fiebre sin tos"), T("Derrame sem febre", "Derrame sin fiebre")], c: 0, e: T("Típico das atípicas.", "Típico de las atípicas.") },
 { q: T("Por que β-lactâmicos não servem contra Mycoplasma?", "¿Por qué los β-lactámicos no sirven contra Mycoplasma?"), o: [T("Não tem parede", "No tiene pared"), T("Tem cápsula", "Tiene cápsula"), T("Produz BLEE", "Produce BLEE"), T("É Gram +", "Es Gram +")], c: 0, e: T("Sem parede não há alvo.", "Sin pared no hay blanco.") }
 ],
 termos: [["atípica", "atípica"], ["antígeno urinário", "antígeno urinario"], ["aerossol", "aerosol"], ["swab", "hisopo"]],
 erro: T("Achar que Legionella passa de pessoa a pessoa ou usar swab de algodão para Mycoplasma.", "Creer que Legionella se contagia entre personas o usar hisopo de algodón para Mycoplasma.")
 },
 {
 id: "b2its", n: "4.7",
 nome: T("ITS bacterianas e vaginose", "ITS bacterianas y vaginosis"),
 curto: T("ITS", "ITS"),
 sub: T("Gonococo, Chlamydia, sífilis, cancro mole, LGV e vaginose bacteriana", "Gonococo, Chlamydia, sífilis, chancro blando, LGV y vaginosis bacteriana"),
 figuras: ["b2Ulcera", "b2SifSoro", "b2Vagina"],
 aviso: ATLAS,
 chave: T("Uretrite: Gram com diplococos Gram − intracelulares = gonococo; tratar também Chlamydia se não descartar; contatos de 60 dias. Sífilis: VDRL/RPR para seguimento, treponêmicas ficam positivas; penicilina benzatina. Cancro mole: úlcera MUITO dolorosa. Vaginose: Amsel 3 de 4.", "Uretritis: Gram con diplococos Gram − intracelulares = gonococo; tratar también Chlamydia si no se descarta; contactos de 60 días. Sífilis: VDRL/RPR para seguimiento, treponémicas quedan positivas; penicilina benzatínica. Chancro blando: úlcera MUY dolorosa. Vaginosis: Amsel 3 de 4."),
 resumo: [
 [T("Uretrite", "Uretritis"), [
 T("Gonocócica: N. gonorrhoeae, purulenta, 2-7 dias. Não gonocócica: C. trachomatis D-K (50-70 %), T. vaginalis, M. genitalium.", "Gonocócica: N. gonorrhoeae, purulenta, 2-7 días. No gonocócica: C. trachomatis D-K (50-70 %), T. vaginalis, M. genitalium."),
 T("Gonococo: swab de dácron (algodão inibe), sem geladeira; ágar chocolate e Thayer-Martin. Em criança fora do período neonatal = indicador de abuso. Tratamento: ceftriaxona dose única (+ azitromicina se não descartar Chlamydia).", "Gonococo: hisopo de dacrón (el algodón inhibe), sin heladera; agar chocolate y Thayer-Martin. En niños fuera del período neonatal = indicador de abuso. Tratamiento: ceftriaxona dosis única (+ azitromicina si no se descarta Chlamydia)."),
 T("C. trachomatis: intracelular obrigatória (corpo elementar e reticulado); A-C tracoma, D-K urogenital, L1-L3 LGV. Assintomática em 75-80 % das mulheres. PCR de escolha; azitromicina dose única ou doxiciclina 7 dias.", "C. trachomatis: intracelular obligada (cuerpo elemental y reticulado); A-C tracoma, D-K urogenital, L1-L3 LGV. Asintomática en 75-80 % de las mujeres. PCR de elección; azitromicina dosis única o doxiciclina 7 días.")
 ]],
 [T("Sífilis", "Sífilis"), [
 T("Primária: cancro duro indolor; secundária: roséola, pápulas palmoplantares, condilomas planos; terciária: aortite, neurossífilis, gomas.", "Primaria: chancro duro indoloro; secundaria: roséola, pápulas palmoplantares, condilomas planos; terciaria: aortitis, neurosífilis, gomas."),
 T("Não treponêmicas (VDRL, RPR) com título: seguimento (cair 4 vezes = sucesso). Treponêmicas (FTA-abs, TP-PA) ficam reativas.", "No treponémicas (VDRL, RPR) con título: seguimiento (caer 4 veces = éxito). Treponémicas (FTA-abs, TP-PA) quedan reactivas."),
 T("Primária, secundária e latente precoce: penicilina G benzatina 2.400.000 UI IM dose única; latente tardia: semanal por 3 semanas.", "Primaria, secundaria y latente temprana: penicilina G benzatínica 2.400.000 UI IM dosis única; latente tardía: semanal por 3 semanas.")
 ]],
 [T("Vaginose bacteriana", "Vaginosis bacteriana"), [
 T("Não é ITS nem inflamatória: faltam Lactobacillus, crescem Gardnerella e anaeróbios. Amsel 3 de 4: fluxo cinza, pH >4,5, cheiro de peixe com KOH, clue cells. Nugent 7-10.", "No es ITS ni inflamatoria: faltan Lactobacillus, crecen Gardnerella y anaerobios. Amsel 3 de 4: flujo gris, pH >4,5, olor a pescado con KOH, clue cells. Nugent 7-10.")
 ]]
 ],
 memo: [
 [T("diplococos Gram − intracelulares", "diplococos Gram − intracelulares"), ">", T("gonococo", "gonococo"), ">", T("ceftriaxona + cobrir Chlamydia", "ceftriaxona + cubrir Chlamydia")],
 ["VDRL", ">", T("seguimento", "seguimiento"), ">", "FTA-abs", ">", T("fica positiva", "queda positiva")]
 ],
 mapa: { c: "ITS", r: [
 { t: T("Gonococo", "Gonococo"), f: [T("Purulenta", "Purulenta"), T("Ceftriaxona", "Ceftriaxona")] },
 { t: "Chlamydia", f: [T("Assintomática", "Asintomática"), "PCR"] },
 { t: T("Sífilis", "Sífilis"), f: [T("Cancro duro", "Chancro duro"), T("Benzatina", "Benzatínica")] },
 { t: T("Vaginose", "Vaginosis"), f: ["Amsel", "Clue cells"] }
 ] },
 guiada: {
 q: T("Homem de 24 anos, disúria e secreção uretral amarela há 3 dias, sem preservativo. Qual o passo a passo?", "Varón de 24 años, disuria intensa y secreción uretral amarilla de 3 días, sin preservativo. ¿Qué hacés paso a paso?"),
 dicas: [T("Que exame direto do swab?", "¿Qué examen directo del hisopado?"), T("O que mais se cobre e a quem mais se avalia?", "¿Qué más se cubre y a quién más se evalúa?")],
 r: T("Gram do swab uretral (diplococos Gram − intracelulares), cultivo e sensibilidade; tratar gonococo e também Chlamydia se não puder descartar; sorologias de HIV, sífilis e hepatites B e C; avaliar os contatos dos últimos 60 dias.", "Gram del hisopado uretral (diplococos Gram − intracelulares), cultivo y sensibilidad; tratar gonococo y también Chlamydia si no se descarta; serologías de VIH, sífilis y hepatitis B y C; evaluar contactos de los últimos 60 días.")
 },
 quiz: [
 { q: T("Qual prova serve para seguir o tratamento da sífilis?", "¿Qué prueba sirve para seguir el tratamiento de la sífilis?"), o: [T("VDRL/RPR com título", "VDRL/RPR cuantificada"), "FTA-abs", "TP-PA", T("Campo escuro", "Campo oscuro")], c: 0, e: T("As treponêmicas ficam reativas por anos.", "Las treponémicas quedan reactivas años.") },
 { q: T("Úlcera genital mole, MUITO dolorosa, com bubão que fistuliza:", "Úlcera genital blanda, MUY dolorosa, con bubón que fistuliza:"), o: [T("Cancro mole (H. ducreyi)", "Chancro blando (H. ducreyi)"), T("Sífilis primária", "Sífilis primaria"), T("Donovanose", "Donovanosis"), "LGV"], c: 0, e: T("O cancro sifilítico é duro e indolor.", "El chancro sifilítico es duro e indoloro.") },
 { q: T("Por que não usar swab de algodão para gonococo?", "¿Por qué no usar hisopo de algodón para gonococo?"), o: [T("Ácidos graxos inibem Neisseria", "Los ácidos grasos inhiben Neisseria"), T("É caro", "Es caro"), T("Não absorve", "No absorbe"), T("Contamina com fungos", "Contamina con hongos")], c: 0, e: T("E o frio a mata: transporte em temperatura ambiente.", "Y el frío la mata: transporte a temperatura ambiente.") }
 ],
 termos: [["uretrite", "uretritis"], ["cancro", "chancro"], ["vaginose", "vaginosis"], ["bubão", "bubón"]],
 erro: T("Seguir a sífilis com prova treponêmica, ou esquecer de cobrir Chlamydia e avaliar os contatos.", "Seguir la sífilis con prueba treponémica, u olvidar cubrir Chlamydia y evaluar a los contactos.")
 },
 {
 id: "b2mico", n: "4.8",
 nome: T("Micobactérias: tuberculose, hanseníase e atípicas", "Micobacterias: tuberculosis, lepra y atípicas"),
 curto: T("Micobactérias", "Micobacterias"),
 sub: T("BAAR, PPD, ITBL x TB, cultivo, GeneXpert, esquema HRZE", "BAAR, PPD, ITBL vs TB, cultivo, GeneXpert, esquema HRZE"),
 figuras: ["b2Runyon"],
 aviso: ATLAS,
 chave: T("Parede com ácidos micólicos: não cora no Gram; Ziehl-Neelsen (BAAR). ITBL: PPD +, sem sintomas, não contagia, só isoniazida. Löwenstein-Jensen 3-6 semanas; GeneXpert detecta TB e resistência à rifampicina em 2 h. Esquema: 2 HRZE + 4 HR.", "Pared con ácidos micólicos: no se tiñe con Gram; Ziehl-Neelsen (BAAR). ITBL: PPD +, sin síntomas, no contagia, solo isoniacida. Löwenstein-Jensen 3-6 semanas; GeneXpert detecta TB y resistencia a rifampicina en 2 h. Esquema: 2 HRZE + 4 HR."),
 resumo: [
 [T("Tuberculose", "Tuberculosis"), [
 T("Bacilo de Koch, notificação obrigatória; pulmonar 85 % (só pulmonar e laríngea contagiam); extrapulmonar mais comum: ganglionar.", "Bacilo de Koch, notificación obligatoria; pulmonar 85 % (solo pulmonar y laríngea contagian); extrapulmonar más común: ganglionar."),
 T("Sobrevive no macrófago: sulfatídeos (impedem a fusão fagolisossomal), urease, LAM; fator corda. Granuloma caseoso.", "Sobrevive en el macrófago: sulfátidos (impiden la fusión fagolisosomal), ureasa, LAM; factor cuerda. Granuloma caseificante."),
 T("Clínica: febre, suor noturno, perda de peso, tosse >15 dias, hemoptise. Cavitação em lobos superiores; no HIV, lobos inferiores ou raio X normal.", "Clínica: fiebre, sudoración nocturna, pérdida de peso, tos >15 días, hemoptisis. Cavitación en lóbulos superiores; en VIH, lóbulos inferiores o Rx normal.")
 ]],
 [T("Diagnóstico e tratamento", "Diagnóstico y tratamiento"), [
 T("Escarro: 3 amostras (uma da manhã). Baciloscopia ZN 30-80 % sensível. Cultivo Löwenstein-Jensen 3-6 semanas, MGIT mais rápido. GeneXpert: TB + resistência à rifampicina.", "Esputo: 3 muestras (una de la mañana). Baciloscopía ZN 30-80 % sensible. Cultivo Löwenstein-Jensen 3-6 semanas, MGIT más rápido. GeneXpert: TB + resistencia a rifampicina."),
 T("PPD lida em 48-72 h: positiva = infectado, não necessariamente doente. Viragem em menos de 2 anos = infecção recente.", "PPD leída a las 48-72 h: positiva = infectado, no necesariamente enfermo. Viraje en menos de 2 años = infección reciente."),
 T("2 meses HRZE + 4 meses HR = 6 meses; meníngea, miliar, osteoarticular: continuação 7-10 meses. BCG protege das formas miliar e meníngea.", "2 meses HRZE + 4 meses HR = 6 meses; meníngea, miliar, osteoarticular: continuación 7-10 meses. BCG protege de formas miliar y meníngea.")
 ]],
 [T("Hanseníase e atípicas", "Lepra y atípicas"), [
 T("M. leprae: não cultivável, cresce a 27-33 °C (pele, nervos), vive na célula de Schwann. Tuberculoide (Th1, poucas lesões, Mitsuda +) x lepromatosa (Th2, células de Virchow, Mitsuda −).", "M. leprae: no cultivable, crece a 27-33 °C (piel, nervios), vive en la célula de Schwann. Tuberculoide (Th1, pocas lesiones, Mitsuda +) vs lepromatosa (Th2, células de Virchow, Mitsuda −)."),
 T("MNT: ambientais, não passam entre pessoas; MAC pulmonar e disseminada no SIDA; M. marinum na pele.", "MNT: ambientales, no se transmiten entre personas; MAC pulmonar y diseminada en SIDA; M. marinum en piel.")
 ]]
 ],
 memo: [
 [T("ácidos micólicos", "ácidos micólicos"), ">", T("não cora no Gram", "no se tiñe con Gram"), ">", "Ziehl-Neelsen"],
 ["2 HRZE", ">", "4 HR", ">", T("6 meses", "6 meses")]
 ],
 mapa: { c: T("Mico-|bactérias", "Mico-|bacterias"), r: [
 { t: "TB", f: ["ZN, LJ, GeneXpert", "2 HRZE + 4 HR"] },
 { t: "ITBL", f: [T("PPD +, sem sintomas", "PPD +, sin síntomas"), T("Isoniazida", "Isoniacida")] },
 { t: T("Hanseníase", "Lepra"), f: ["27-33 °C", T("Tuberculoide x lepromatosa", "Tuberculoide vs lepromatosa")] },
 { t: "MNT", f: ["Runyon I-IV", T("Ambientais", "Ambientales")] }
 ] },
 guiada: {
 q: T("Adolescente de 15 anos com derrame pleural que não responde à ceftriaxona: líquido com 98 % de mononucleares, PPD 10 mm. O que pensar e como confirmar?", "Adolescente de 15 años con derrame pleural que no responde a ceftriaxona: líquido con 98 % de mononucleares, PPD 10 mm. ¿Qué pensás y cómo confirmás?"),
 dicas: [T("Exsudato linfocitário lembra o quê?", "¿Un exudado linfocitario qué te recuerda?"), T("Que prova molecular dá a resposta em 2 h?", "¿Qué prueba molecular da la respuesta en 2 h?")],
 r: T("TB pleural. ADA alta no líquido, biópsia com granulomas caseosos, cultivo e GeneXpert (TB + resistência à rifampicina). É o caso do taller de TBC.", "TB pleural. ADA alta en el líquido, biopsia con granulomas caseificantes, cultivo y GeneXpert (TB + resistencia a rifampicina). Es el caso del taller de TBC.")
 },
 quiz: [
 { q: T("Paciente com PPD +, sem sintomas, baciloscopia e cultivo negativos:", "Paciente con PPD +, sin síntomas, baciloscopía y cultivo negativos:"), o: [T("Infecção latente (ITBL)", "Infección latente (ITBL)"), T("TB ativa", "TB activa"), T("Micobactéria atípica", "Micobacteria atípica"), T("Hanseníase", "Lepra")], c: 0, e: T("Não contagia e se trata só com isoniazida.", "No contagia y se trata solo con isoniacida.") },
 { q: T("O que detecta o GeneXpert?", "¿Qué detecta el GeneXpert?"), o: [T("M. tuberculosis e resistência à rifampicina", "M. tuberculosis y resistencia a rifampicina"), T("Resistência à isoniazida só", "Solo resistencia a isoniacida"), T("Todas as MNT", "Todas las MNT"), "M. leprae"], c: 0, e: T("Em 1,5-2 h.", "En 1,5-2 h.") },
 { q: T("Duração total do esquema padrão de TB:", "Duración total del esquema estándar de TB:"), o: [T("6 meses", "6 meses"), T("2 meses", "2 meses"), T("9 meses", "9 meses"), T("12 meses", "12 meses")], c: 0, e: "2 HRZE + 4 HR." }
 ],
 termos: [["BAAR", "BAAR"], ["baciloscopia", "baciloscopía"], ["infecção latente", "infección latente"], ["granuloma caseoso", "granuloma caseificante"]],
 erro: T("Achar que PPD positiva é doença, ou que as micobactérias atípicas passam entre pessoas.", "Creer que PPD positiva es enfermedad, o que las micobacterias atípicas se contagian entre personas.")
 },
 {
 id: "b2atb", n: "4.9",
 nome: T("Antimicrobianos, antibiograma e resistência", "Antimicrobianos, antibiograma y resistencia"),
 curto: T("Antibióticos", "Antibióticos"),
 sub: T("Alvos, CIM, Kirby-Bauer, E-test, MRSA, BLEE, AmpC e carbapenemases", "Blancos, CIM, Kirby-Bauer, E-test, SAMR, BLEE, AmpC y carbapenemasas"),
 figuras: ["b2Betalact"],
 aviso: ATLAS,
 chave: T("CIM inibe, CBM mata. Kirby-Bauer dá halo (S, I, R), o E-test dá a CIM. Quatro mecanismos: enzima, alvo, porinas, efluxo. MRSA = mecA/PBP2a (cefoxitina). BLEE: clavulânico inibe; AmpC: não. Metalo respeita aztreonam e se inibe com EDTA.", "CIM inhibe, CBM mata. Kirby-Bauer da halo (S, I, R), el E-test da la CIM. Cuatro mecanismos: enzima, blanco, porinas, eflujo. SAMR = mecA/PBP2a (cefoxitina). BLEE: clavulánico inhibe; AmpC: no. Metalo respeta aztreonam y se inhibe con EDTA."),
 resumo: [
 [T("Alvos", "Blancos"), [
 T("Parede: β-lactâmicos, glicopeptídeos (só Gram +), fosfomicina. Membrana: polimixina/colistina (Gram −, exceto Proteae e Burkholderia), daptomicina.", "Pared: β-lactámicos, glicopéptidos (solo Gram +), fosfomicina. Membrana: polimixina/colistina (Gram −, salvo Proteae y Burkholderia), daptomicina."),
 T("Ribossomo 30S: aminoglicosídeos e tetraciclinas; 50S: macrolídeos, clindamicina, linezolida. Enterococo: resistente às cefalosporinas.", "Ribosoma 30S: aminoglucósidos y tetraciclinas; 50S: macrólidos, clindamicina, linezolid. Enterococo: resistente a cefalosporinas.")
 ]],
 [T("Antibiograma", "Antibiograma"), [
 T("S: inibido na concentração habitual; R: alta chance de falha; I: serve onde a droga se concentra ou com dose alta. CIM: menor concentração que inibe o crescimento visível; CBM: a que mata.", "S: inhibido a la concentración habitual; R: alta probabilidad de fracaso; I: sirve donde la droga se concentra o con dosis altas. CIM: menor concentración que inhibe el crecimiento visible; CBM: la que mata."),
 T("Kirby-Bauer: discos em Mueller-Hinton, halo em 18-24 h, lido com CLSI ou EUCAST. E-test: tira com gradiente, dá a CIM direta.", "Kirby-Bauer: discos en Mueller-Hinton, halo a las 18-24 h, interpretado con CLSI o EUCAST. E-test: tira con gradiente, da la CIM directa.")
 ]],
 [T("Resistência", "Resistencia"), [
 T("S. aureus: MRSA (mecA, PBP2a, triagem com cefoxitina); VRSA (vanA, alto nível) x VISA (parede grossa, intermediário). MLSB induzível pelo gene erm.", "S. aureus: SAMR (mecA, PBP2a, tamizaje con cefoxitina); VRSA (vanA, alto nivel) vs VISA (pared gruesa, intermedio). MLSB inducible por gen erm."),
 T("Enterococo: sinergia β-lactâmico ou glicopeptídeo + aminoglicosídeo.", "Enterococo: sinergia β-lactámico o glicopéptido + aminoglucósido."),
 T("Colistina: resistência por mudança no LPS ou plasmídeo mcr-1.", "Colistina: resistencia por cambios en el LPS o plásmido mcr-1.")
 ]]
 ],
 memo: [
 [T("CIM", "CIM"), ">", T("inibe", "inhibe"), ">", T("CBM", "CBM"), ">", T("mata", "mata")],
 ["BLEE", ">", T("clavulânico inibe", "clavulánico inhibe"), ">", "AmpC", ">", T("não", "no")]
 ],
 mapa: { c: T("Antimicro-|bianos", "Antimicro-|bianos"), r: [
 { t: T("Alvos", "Blancos"), f: [T("Parede, membrana", "Pared, membrana"), T("Ribossomo 30S/50S", "Ribosoma 30S/50S")] },
 { t: T("Medir", "Medir"), f: ["Kirby-Bauer", T("E-test = CIM", "E-test = CIM")] },
 { t: "Gram +", f: ["MRSA mecA", "VRSA x VISA"] },
 { t: "Gram −", f: ["BLEE, AmpC", T("KPC, metalo, OXA", "KPC, metalo, OXA")] }
 ] },
 guiada: {
 q: T("Por que se combina um β-lactâmico com um aminoglicosídeo contra Enterococcus?", "¿Por qué se combina un β-lactámico con un aminoglucósido contra Enterococcus?"),
 dicas: [T("Como é a resistência do enterococo ao aminoglicosídeo sozinho?", "¿Cómo es la resistencia del enterococo al aminoglucósido solo?"), T("O que o agente de parede facilita?", "¿Qué facilita el agente de pared?")],
 r: T("O enterococo tem resistência de baixo nível ao aminoglicosídeo por baixa permeabilidade. O agente de parede deixa o aminoglicosídeo entrar e chegar ao ribossomo: a combinação fica bactericida (sinergia).", "El enterococo tiene resistencia de bajo nivel al aminoglucósido por baja permeabilidad. El agente de pared deja entrar al aminoglucósido hasta el ribosoma: la combinación es bactericida (sinergia).")
 },
 quiz: [
 { q: T("Qual método dá a CIM direta?", "¿Qué método da la CIM directa?"), o: ["E-test", "Kirby-Bauer", "Gram", T("Prova de Elek", "Prueba de Elek")], c: 0, e: T("O Kirby-Bauer dá um halo interpretado como S, I ou R.", "Kirby-Bauer da un halo que se interpreta como S, I o R.") },
 { q: T("Carbapenemase que respeita o aztreonam e se inibe com EDTA:", "Carbapenemasa que respeta el aztreonam y se inhibe con EDTA:"), o: [T("Metalo (NDM, VIM, IMP)", "Metalo (NDM, VIM, IMP)"), "KPC", "OXA-48", "CTX-M"], c: 0, d: 1, e: T("São de zinco, classe B.", "Son de zinc, clase B.") },
 { q: T("Gene da resistência à meticilina no S. aureus:", "Gen de la resistencia a meticilina en S. aureus:"), o: ["mecA", "vanA", "erm", "mcr-1"], c: 0, e: T("Codifica a PBP2a; se detecta com cefoxitina.", "Codifica la PBP2a; se detecta con cefoxitina.") }
 ],
 termos: [["CIM", "CIM"], ["antibiograma", "antibiograma"], ["efluxo", "eflujo"], ["carbapenemase", "carbapenemasa"]],
 erro: T("Trocar CIM com CBM, ou achar que o Kirby-Bauer dá a CIM.", "Confundir CIM con CBM, o creer que Kirby-Bauer da la CIM.")
 },
 {
 id: "b2dx", n: "4.10",
 nome: T("Hemocultivos, cateter, endocardite e sepse", "Hemocultivos, catéteres, endocarditis y sepsis"),
 curto: T("Hemocultivos e sepse", "Hemocultivos y sepsis"),
 sub: T("Como tirar e valorizar o hemocultivo; bacteriemia por cateter; endocardite; sepse", "Cómo tomar y jerarquizar el hemocultivo; bacteriemia por catéter; endocarditis; sepsis"),
 figuras: ["b2Hemo"],
 aviso: ATLAS,
 chave: T("O volume (≥10 ml no adulto) é o que mais importa. SCN em 1 de 2 frascos sem foco: provável contaminação. Cateter: DTP ≥2 h ou relação ≥3:1. Endocardite: S. aureus 30 %, bacteriemia contínua. Sepse: disfunção orgânica, SOFA ≥2.", "El volumen (≥10 ml en adultos) es lo que más importa. SCN en 1 de 2 frascos sin foco: probable contaminación. Catéter: DTP ≥2 h o relación ≥3:1. Endocarditis: S. aureus 30 %, bacteriemia continua. Sepsis: disfunción orgánica, SOFA ≥2."),
 resumo: [
 [T("Hemocultivo", "Hemocultivo"), [
 T("Antes do antibiótico; álcool 70 % ≥1 min + iodopovidona ou clorexidina alcoólica; ≥10 ml no adulto; não refrigerar; menos de 2 h ao laboratório. Incubação até 5 dias.", "Antes del ATB; alcohol 70 % ≥1 min + iodopovidona o clorhexidina alcohólica; ≥10 ml en adultos; no refrigerar; menos de 2 h al laboratorio. Incubación hasta 5 días."),
 T("Bacteriemia contínua (endocardite), intermitente (abscessos), transitória (extração dentária).", "Bacteriemia continua (endocarditis), intermitente (abscesos), transitoria (extracción dentaria).")
 ]],
 [T("Cateter", "Catéter"), [
 T("Menos de 7 dias: infecta por fora (pele); mais de 7 dias: por dentro (conexões). Estafilococos ~60 % (S. epidermidis).", "Menos de 7 días: se infecta por fuera (piel); más de 7 días: por dentro (conexiones). Estafilococos ~60 % (S. epidermidis)."),
 T("BRC: hemocultivo periférico + e um de: mesmo germe na ponta (Maki ≥15 UFC), relação cateter:periférico ≥3:1 ou DTP ≥2 h. Leveduras, S. aureus e S. lugdunensis sempre se valorizam.", "BRC: hemocultivo periférico + y uno de: mismo germen en la punta (Maki ≥15 UFC), relación catéter:periférico ≥3:1 o DTP ≥2 h. Levaduras, S. aureus y S. lugdunensis siempre se jerarquizan.")
 ]],
 [T("Endocardite e sepse", "Endocarditis y sepsis"), [
 T("Endocardite: S. aureus 30 % (o mais frequente em UDIV), viridans 20-30 %, enterococo 10 %, HACEK. Febre 90 %, sopro 85 %. 3 hemocultivos e ecocardiograma (ETE mais sensível).", "Endocarditis: S. aureus 30 % (el más frecuente en UDIV), viridans 20-30 %, enterococo 10 %, HACEK. Fiebre 90 %, soplo 85 %. 3 hemocultivos y ecocardiograma (ETE más sensible)."),
 T("Sepse: disfunção orgânica com risco de vida por resposta desregulada à infecção (SOFA ≥2). Choque séptico: mortalidade >40 %. Foco mais comum: pulmão.", "Sepsis: disfunción orgánica potencialmente mortal por respuesta desregulada a la infección (SOFA ≥2). Shock séptico: mortalidad >40 %. Foco más común: pulmón.")
 ]]
 ],
 memo: [
 [T("volume ≥10 ml", "volumen ≥10 ml"), ">", T("o que mais importa", "lo que más importa")],
 [T("cateter", "catéter"), ">", T("DTP ≥2 h", "DTP ≥2 h"), ">", T("ou ≥3:1", "o ≥3:1")]
 ],
 mapa: { c: T("Hemo-|cultivos", "Hemo-|cultivos"), r: [
 { t: T("Tirar", "Tomar"), f: [T("Antes do ATB", "Antes del ATB"), "≥10 ml"] },
 { t: T("Valorizar", "Jerarquizar"), f: [T("Grupo A nunca contamina", "Grupo A nunca contamina"), T("SCN 1 frasco: contaminante", "SCN 1 frasco: contaminante")] },
 { t: T("Cateter", "Catéter"), f: ["DTP ≥2 h", "≥3:1"] },
 { t: T("Endocardite", "Endocarditis"), f: ["S. aureus 30 %", T("Bacteriemia contínua", "Bacteriemia continua")] }
 ] },
 guiada: {
 q: T("Cresceu SCN em 1 de 2 hemocultivos de um paciente sem cateter e sem foco. É infecção?", "Creció SCN en 1 de 2 hemocultivos de un paciente sin catéter y sin foco. ¿Es infección?"),
 dicas: [T("Em que grupo de valorização está o SCN?", "¿En qué grupo de jerarquización está el SCN?"), T("Quantos frascos e que clínica?", "¿Cuántos frascos y qué clínica?")],
 r: T("Provável contaminação: o SCN é do grupo D (contaminante frequente) e cresceu em um só frasco, sem cateter e sem clínica compatível.", "Probable contaminación: el SCN es del grupo D (contaminante frecuente) y creció en un solo frasco, sin catéter y sin clínica compatible.")
 },
 quiz: [
 { q: T("A variável mais importante para um hemocultivo dar positivo:", "La variable más importante para que un hemocultivo sea positivo:"), o: [T("Volume de sangue", "Volumen de sangre"), T("Hora do dia", "Hora del día"), T("Tipo de agulha", "Tipo de aguja"), T("Temperatura do paciente", "Temperatura del paciente")], c: 0, e: T("≥10 ml no adulto.", "≥10 ml en adultos.") },
 { q: T("Critério de bacteriemia por cateter sem retirá-lo:", "Criterio de bacteriemia por catéter sin retirarlo:"), o: [T("DTP ≥2 h a favor do cateter", "DTP ≥2 h a favor del catéter"), T("Febre >38 °C", "Fiebre >38 °C"), T("Leucocitose", "Leucocitosis"), T("PCR elevada", "PCR elevada")], c: 0, e: T("Ou relação de UFC cateter:periférico ≥3:1.", "O relación de UFC catéter:periférico ≥3:1.") },
 { q: T("Germe mais frequente de endocardite em usuários de drogas IV:", "Germen más frecuente de endocarditis en UDIV:"), o: ["S. aureus", "S. viridans", "Enterococcus", "HACEK"], c: 0, e: T("S. aureus, 30 % do total.", "S. aureus, 30 % del total.") }
 ],
 termos: [["hemocultivo", "hemocultivo"], ["bacteriemia", "bacteriemia"], ["contaminante", "contaminante"], ["sepse", "sepsis"]],
 erro: T("Valorizar um SCN de um só frasco, ou tirar pouco volume de sangue.", "Jerarquizar un SCN de un solo frasco, o tomar poco volumen de sangre.")
 }
 ];
 temas.forEach(t => { t.estudado = "2026-12-16"; });

 const C = (id, pq, eq, pr, er) => [id, 0, T(pq, eq), T(pr, er)];
 const cartoes = [
 C("b2bgp", "Que prova confirma que uma cepa de C. diphtheriae produz toxina?", "¿Qué prueba confirma que una cepa de C. diphtheriae produce toxina?", "Prova de Elek (imunodifusão) ou PCR do gene tox. MALDI-TOF e bioquímica não distinguem.", "Prueba de Elek (inmunodifusión) o PCR del gen tox. MALDI-TOF y bioquímica no lo distinguen."),
 C("b2bgp", "Pilar do tratamento da difteria?", "¿Pilar del tratamiento de la difteria?", "A antitoxina diftérica; o antibiótico é complementar.", "La antitoxina diftérica; el antibiótico es complementario."),
 C("b2bgp", "Gestante com quadro gripal depois de comer queijo mole: germe e risco?", "Embarazada con cuadro gripal después de comer queso blando: ¿germen y riesgo?", "Listeria monocytogenes; cruza a placenta: aborto, morte fetal, granulomatose infantisséptica.", "Listeria monocytogenes; cruza la placenta: aborto, muerte fetal, granulomatosis infantiséptica."),
 C("b2bgp", "Principal fator de virulência de Listeria?", "¿Principal factor de virulencia de Listeria?", "Listeriolisina O: forma poros e deixa escapar do vacúolo.", "Listeriolisina O: forma poros y permite escapar de la vacuola."),
 C("b2bgp", "Quais bacilos Gram + sempre se valorizam, mesmo uma vez?", "¿Qué bacilos Gram + se jerarquizan siempre, aunque aparezcan una vez?", "B. anthracis, Listeria, Erysipelothrix e Nocardia.", "B. anthracis, Listeria, Erysipelothrix y Nocardia."),
 C("b2bgp", "Escara negra indolor na mão de quem trabalha com couro.", "Escara negra indolora en la mano de un trabajador de cueros.", "Antraz cutâneo por B. anthracis (95 % dos casos).", "Ántrax cutáneo por B. anthracis (95 % de los casos)."),
 C("b2clos", "Algoritmo de C. difficile.", "Algoritmo de C. difficile.", "GDH −: pouco provável. GDH +: toxinas A/B; + = provável; − = NAAT ou cultivo toxigênico.", "GDH −: poco probable. GDH +: toxinas A/B; + = probable; − = NAAT o cultivo toxigénico."),
 C("b2clos", "Por que uma PCR positiva para C. difficile não confirma infecção?", "¿Por qué una PCR positiva para C. difficile no confirma infección?", "Detecta o gene da toxina, não a toxina ativa: não separa infecção de colonização.", "Detecta el gen de la toxina, no la toxina activa: no diferencia infección de colonización."),
 C("b2clos", "Tratamento de C. difficile não grave e recorrente.", "Tratamiento de C. difficile no severa y recurrente.", "Não grave: metronidazol ou vancomicina VO. Recorrente: fidaxomicina VO. Suspender o antibiótico causador.", "No severa: metronidazol o vancomicina VO. Recurrente: fidaxomicina VO. Suspender el antibiótico causante."),
 C("b2clos", "Tétano x botulismo em uma frase.", "Tétanos vs botulismo en una frase.", "Tétano: espástico, bloqueia glicina e GABA. Botulismo: flácido descendente, bloqueia acetilcolina.", "Tétanos: espástico, bloquea glicina y GABA. Botulismo: flácido descendente, bloquea acetilcolina."),
 C("b2clos", "Como se diagnostica o tétano?", "¿Cómo se diagnostica el tétanos?", "Pela clínica (trismo, riso sardônico, espasticidade); o cultivo da ferida é pouco sensível.", "Por la clínica (trismo, risa sardónica, parálisis espástica); el cultivo de la herida es poco sensible."),
 C("b2clos", "O que se busca para diagnosticar botulismo?", "¿Qué se busca para diagnosticar botulismo?", "A toxina no alimento, fezes ou soro; bioensaio de neutralização.", "La toxina en alimento, heces o suero; bioensayo de neutralización."),
 C("b2clos", "Ferida suja com crepitação e necrose muscular: agente e toxina?", "Herida sucia con crepitación y necrosis muscular: ¿agente y toxina?", "C. perfringens, toxina alfa (fosfolipase C).", "C. perfringens, toxina alfa (fosfolipasa C)."),
 C("b2entb", "Diarreia com sangue após hambúrguer, depois anemia, plaquetopenia e falha renal.", "Diarrea con sangre después de hamburguesa, luego anemia, plaquetopenia y falla renal.", "STEC O157:H7 (toxina Shiga) com SHU. Reservatório bovino. Sem antibiótico.", "STEC O157:H7 (toxina Shiga) con SUH. Reservorio vacuno. Sin antibiótico."),
 C("b2entb", "Shigella mais frequente na Argentina?", "¿Shigella más frecuente en Argentina?", "S. flexneri, seguida de S. sonnei.", "S. flexneri, seguida de S. sonnei."),
 C("b2entb", "Por que Shigella contagia tão fácil em creches?", "¿Por qué Shigella contagia tan fácil en jardines?", "Dose infectante muito baixa (10-100) e transmissão fecal-oral pessoa a pessoa.", "Dosis infectante muy baja (10-100) y transmisión fecal-oral persona a persona."),
 C("b2entb", "Enterobactéria de meningite neonatal e antígeno?", "¿Enterobacteria de meningitis neonatal y antígeno?", "E. coli K1 (também Citrobacter koseri e Cronobacter).", "E. coli K1 (también Citrobacter koseri y Cronobacter)."),
 C("b2entb", "Por que Proteus favorece cálculos renais?", "¿Por qué Proteus favorece cálculos renales?", "A urease produz amônia, alcaliniza a urina e precipitam sais.", "La ureasa produce amoníaco, alcaliniza la orina y precipitan sales."),
 C("b2entb", "Em quais diarreias bacterianas sempre se dá antibiótico?", "¿En qué diarreas bacterianas se da antibiótico siempre?", "Shigella, EIEC, V. cholerae. STEC não.", "Shigella, EIEC, V. cholerae. STEC no."),
 C("b2entb", "Febre alta, hepatoesplenomegalia e dor abdominal após uma viagem.", "Fiebre alta, hepatoesplenomegalia y dolor abdominal después de un viaje.", "Febre entérica por S. Typhi ou Paratyphi; reservatório humano único.", "Fiebre entérica por S. Typhi o Paratyphi; reservorio humano único."),
 C("b2nf", "Bacilo Gram −, oxidase +, não fermenta lactose, cresce a 42 °C, pigmento verde.", "Bacilo Gram −, oxidasa +, no fermenta lactosa, crece a 42 °C, pigmento verde fluorescente.", "Pseudomonas aeruginosa.", "Pseudomonas aeruginosa."),
 C("b2nf", "Diabético com otite externa que chega ao osso e aos pares cranianos.", "Diabético con otitis externa que progresa a hueso y pares craneales.", "Otite externa maligna por P. aeruginosa.", "Otitis externa maligna por P. aeruginosa."),
 C("b2nf", "Por que S. maltophilia não responde a carbapenêmicos?", "¿Por qué S. maltophilia no responde a carbapenemes?", "β-lactamases L1 (metalo, classe B) e L2 (cefalosporinase).", "β-lactamasas L1 (metalo, clase B) y L2 (cefalosporinasa)."),
 C("b2nf", "Amostra e meio para B. pertussis?", "¿Muestra y medio para B. pertussis?", "Aspirado ou swab nasofaríngeo, meio CAS; ágar Bordet-Gengou (gotas de mercúrio). A PCR é mais sensível.", "Aspirado o hisopado nasofaríngeo, medio CAS; agar Bordet-Gengou (gotas de mercurio). La PCR es más sensible."),
 C("b2nf", "Morfotipo mucoide de P. aeruginosa na FQ: o que significa?", "Morfotipo mucoide de P. aeruginosa en FQ: ¿qué significa?", "Alginato e biofilm: mau prognóstico.", "Alginato y biofilm: mal pronóstico."),
 C("b2nf", "Por que A. baumannii dá surtos em UTI?", "¿Por qué A. baumannii da brotes en terapia intensiva?", "Sobrevive em superfícies secas, coloniza ventilados e acumula resistências (MDR/XDR).", "Sobrevive en superficies secas, coloniza a los ventilados y acumula resistencias (MDR/XDR)."),
 C("b2exig", "Por que H. influenzae cresce no chocolate e no ágar sangue só junto ao S. aureus?", "¿Por qué H. influenzae crece en chocolate y en agar sangre solo junto a S. aureus?", "Precisa de X (hemina) e V (NAD); o chocolate libera os dois; o S. aureus libera V (satelitismo).", "Necesita X (hemina) y V (NAD); el chocolate los libera; S. aureus libera V (satelitismo)."),
 C("b2exig", "O que mudou com a vacina anti-Hib?", "¿Qué cambió con la vacuna anti-Hib?", "Hib quase sumiu e aumentaram os não tipáveis e os sorotipos a e f.", "Hib casi desapareció y aumentaron los NTHi y los serotipos a y f."),
 C("b2exig", "Adolescente com febre, petéquias e choque em horas.", "Adolescente con fiebre, petequias y shock en horas.", "Meningococcemia (letalidade 40 %, CID).", "Meningococcemia (letalidad 40 %, CID)."),
 C("b2exig", "Profilaxia dos contatos de meningococo?", "¿Profilaxis de los convivientes de meningococo?", "Rifampicina 2 dias (ou cipro dose única no adulto, ceftriaxona IM na gestante). Pneumococo não precisa.", "Rifampicina 2 días (o cipro dosis única en adultos, ceftriaxona IM en embarazo). Neumococo no requiere."),
 C("b2exig", "Endocardite com hemocultivos lentos em paciente com dentes ruins.", "Endocarditis con hemocultivos que tardan, en un paciente con mala dentadura.", "Grupo HACEK (flora oral, exigentes, lentos).", "Grupo HACEK (flora oral, exigentes y lentos)."),
 C("b2exig", "Celulite na mão após soco na boca: qual HACEK?", "Celulitis en la mano después de una trompada en la boca: ¿qué HACEK?", "Eikenella corrodens.", "Eikenella corrodens."),
 C("b2atip", "O que é a dissociação clínico-radiológica?", "¿Qué es la disociación clínico-radiológica?", "Raio X com infiltrados intersticiais maiores do que se ausculta; típico das atípicas.", "Rx con infiltrados intersticiales más llamativos que lo que se ausculta; típico de las atípicas."),
 C("b2atip", "Pneumonia grave em hóspede de hotel com ar-condicionado: o que pedir?", "Neumonía grave en huésped de hotel con aire acondicionado: ¿qué pedís?", "Antígeno urinário de Legionella (sorogrupo 1); cultivo em BCYE.", "Antígeno urinario de Legionella (serogrupo 1); cultivo en BCYE."),
 C("b2atip", "Legionella passa entre pessoas?", "¿Legionella se contagia entre personas?", "Não: por aerossóis de água contaminada. Um caso se investiga como surto.", "No: por aerosoles de agua contaminada. Un caso se trata como un brote."),
 C("b2atip", "Método de escolha para M. pneumoniae.", "Método de elección para M. pneumoniae.", "PCR com swab de dácron (não algodão nem madeira); a sorologia confirma.", "PCR con hisopo de dacrón (no algodón ni madera); la serología confirma."),
 C("b2its", "Por que não algodão nem geladeira para gonococo?", "¿Por qué no algodón ni heladera para gonococo?", "O algodão tem ácidos graxos que inibem Neisseria e o frio a mata; transporte em temperatura ambiente.", "El algodón tiene ácidos grasos que inhiben Neisseria y el frío la mata; transporte a temperatura ambiente."),
 C("b2its", "Gonococo em criança fora do período neonatal significa?", "¿Gonococo en un niño fuera del período neonatal significa?", "Indicador de abuso sexual.", "Indicador de abuso sexual."),
 C("b2its", "Ciclo de C. trachomatis.", "Ciclo de C. trachomatis.", "Bifásico: corpo elementar extracelular infectante e corpo reticulado intracelular que se divide.", "Bifásico: cuerpo elemental extracelular infectivo y cuerpo reticulado intracelular que se divide."),
 C("b2its", "Que prova segue o tratamento da sífilis?", "¿Qué prueba sigue el tratamiento de la sífilis?", "VDRL/RPR com título: sucesso se cair ≥4 vezes; as treponêmicas ficam reativas.", "VDRL/RPR cuantificada: éxito si cae ≥4 veces; las treponémicas quedan reactivas."),
 C("b2its", "Úlcera genital mole, muito dolorosa, com bubão que fistuliza.", "Úlcera genital blanda, muy dolorosa, con bubón que fistuliza.", "Cancro mole por H. ducreyi.", "Chancro blando por H. ducreyi."),
 C("b2its", "Critérios de Amsel.", "Criterios de Amsel.", "3 de 4: fluxo cinza homogêneo, pH >4,5, cheiro de peixe com KOH, clue cells.", "3 de 4: flujo gris homogéneo, pH >4,5, olor a pescado con KOH, clue cells."),
 C("b2its", "Quem mais avaliar numa uretrite?", "¿A quién más evaluar en una uretritis?", "Todos os contatos sexuais dos 60 dias anteriores; e pedir HIV, sífilis, hepatites B e C.", "Todos los contactos sexuales de los 60 días previos; y pedir VIH, sífilis, hepatitis B y C."),
 C("b2mico", "Por que as micobactérias não coram no Gram e qual técnica se usa?", "¿Por qué las micobacterias no se tiñen con Gram y qué técnica se usa?", "Parede com ácidos micólicos; Ziehl-Neelsen: BAAR vermelhos em fundo azul. Não separa TB de atípicas.", "Pared con ácidos micólicos; Ziehl-Neelsen: BAAR rojos sobre fondo azul. No distingue TB de atípicas."),
 C("b2mico", "Como M. tuberculosis sobrevive no macrófago?", "¿Cómo sobrevive M. tuberculosis dentro del macrófago?", "Sulfatídeos impedem a fusão fagolisossomal, urease alcaliniza, LAM inibe a ativação.", "Sulfátidos impiden la fusión fagolisosomal, ureasa alcaliniza, LAM inhibe la activación."),
 C("b2mico", "ITBL x TB ativa.", "ITBL vs TB activa.", "ITBL: sem sintomas, não contagia, bacteriologia −, PPD +, só isoniazida. TB: sintomas, contagia, bacteriologia +, várias drogas.", "ITBL: sin síntomas, no contagia, bacteriología −, PPD +, solo isoniacida. TB: síntomas, contagia, bacteriología +, varias drogas."),
 C("b2mico", "Meio de cultivo da TB e quanto demora?", "¿Medio de cultivo de TB y cuánto tarda?", "Löwenstein-Jensen, 3-6 semanas (até 8); MGIT líquido é mais rápido.", "Löwenstein-Jensen, 3-6 semanas (hasta 8); MGIT líquido es más rápido."),
 C("b2mico", "Esquema padrão de TB.", "Esquema estándar de TB.", "2 meses HRZE + 4 meses HR = 6 meses; 7-10 meses de continuação em meníngea, miliar, osteoarticular.", "2 meses HRZE + 4 meses HR = 6 meses; 7-10 meses de continuación en meníngea, miliar, osteoarticular."),
 C("b2mico", "O que detecta o GeneXpert?", "¿Qué detecta el GeneXpert?", "M. tuberculosis e resistência à rifampicina, em 1,5-2 h.", "M. tuberculosis y resistencia a rifampicina, en 1,5-2 h."),
 C("b2mico", "Por que a hanseníase pega orelhas, nariz e nervos?", "¿Por qué la lepra afecta orejas, nariz y nervios?", "M. leprae cresce a 27-33 °C (zonas frias) e vive nas células de Schwann.", "M. leprae crece a 27-33 °C (zonas frías) y vive en células de Schwann."),
 C("b2mico", "Micobactérias atípicas passam entre pessoas?", "¿Las micobacterias atípicas se contagian entre personas?", "Não: vêm do ambiente (água, solo, instrumental).", "No: vienen del ambiente (agua, suelo, instrumental)."),
 C("b2atb", "CIM x CBM.", "CIM vs CBM.", "CIM: menor concentração que inibe o crescimento visível; CBM: menor que mata.", "CIM: menor concentración que inhibe el crecimiento visible; CBM: menor que mata."),
 C("b2atb", "O Kirby-Bauer dá a CIM?", "¿Kirby-Bauer da la CIM?", "Não: dá um halo lido como S, I ou R; o E-test dá a CIM direta.", "No: da un halo que se interpreta como S, I o R; el E-test da la CIM directa."),
 C("b2atb", "Quatro mecanismos de resistência.", "Cuatro mecanismos de resistencia.", "Inativação enzimática, mudança do alvo, impermeabilidade (porinas) e efluxo.", "Inactivación enzimática, modificación del blanco, impermeabilidad (porinas) y eflujo."),
 C("b2atb", "BLEE x AmpC.", "BLEE vs AmpC.", "BLEE (A): cefalosporinas até 4ª e aztreonam, clavulânico inibe, respeita cefoxitina. AmpC (C): resiste ao clavulânico; cromossômica em Enterobacter, Citrobacter, Serratia.", "BLEE (A): cefalosporinas hasta 4.ª y aztreonam, clavulánico inhibe, respeta cefoxitina. AmpC (C): resiste al clavulánico; cromosómica en Enterobacter, Citrobacter, Serratia."),
 C("b2atb", "VRSA x VISA.", "VRSA vs VISA.", "VRSA: vanA do enterococo, D-Ala-D-Lac, alto nível. VISA: parede espessada, intermediário.", "VRSA: vanA de Enterococcus, D-Ala-D-Lac, alto nivel. VISA: pared engrosada, intermedio."),
 C("b2atb", "Carbapenemase que respeita aztreonam e seu inibidor?", "¿Carbapenemasa que respeta el aztreonam y su inhibidor?", "As metalo (classe B: NDM, VIM, IMP); inibidas por EDTA.", "Las metalo (clase B: NDM, VIM, IMP); se inhiben con EDTA."),
 C("b2atb", "Por que β-lactâmico + aminoglicosídeo contra Enterococcus?", "¿Por qué β-lactámico + aminoglucósido contra Enterococcus?", "Sinergia: o agente de parede deixa o aminoglicosídeo entrar até o ribossomo e fica bactericida.", "Sinergia: el agente de pared deja entrar al aminoglucósido hasta el ribosoma y es bactericida."),
 C("b2dx", "Variável mais importante para um hemocultivo dar positivo?", "¿Variable más importante para que un hemocultivo sea positivo?", "O volume de sangue (≥10 ml no adulto).", "El volumen de sangre (≥10 ml en adultos)."),
 C("b2dx", "SCN em 1 de 2 hemocultivos sem foco.", "SCN en 1 de 2 hemocultivos sin foco.", "Provável contaminação (grupo D em um só frasco).", "Probable contaminación (grupo D en un solo frasco)."),
 C("b2dx", "Bacteriemia por cateter sem retirá-lo: critérios.", "Bacteriemia relacionada a catéter sin retirarlo: criterios.", "DTP ≥2 h a favor do cateter ou relação de UFC cateter:periférico ≥3:1.", "DTP ≥2 h a favor del catéter o relación de UFC catéter:periférico ≥3:1."),
 C("b2dx", "Exame que dá o diagnóstico microbiológico da endocardite?", "¿Examen que da el diagnóstico microbiológico de endocarditis?", "O hemocultivo (positivo em 85-95 %); bacteriemia contínua.", "El hemocultivo (positivo en 85-95 %); bacteriemia continua."),
 C("b2dx", "Definição atual de sepse.", "Definición actual de sepsis.", "Disfunção orgânica com risco de vida por resposta desregulada à infecção; SOFA ≥2.", "Disfunción orgánica potencialmente mortal por respuesta desregulada del huésped a la infección; SOFA ≥2.")
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "bacterias2",
 nome: T("Bactérias II: bacilos e o resto das bactérias", "Bacterias II: bacilos y el resto de las bacterias"),
 curto: T("Bacilos e mais", "Bacilos y más"),
 fonte: T("Atlas de bactérias da Raquel (16/12/2026)", "Atlas de bacterias de Raquel (16/12/2026)"),
 temas,
 pendentes: [
 T("O atlas marca para conferir: lista de resistências do B. cepacia, idade da Kingella (menores de 2 ou de 4), semana da dTpa na gravidez e as tabelas de endocardite por estreptococo e enterococo (estavam em imagem).", "El atlas marca para confirmar: lista de resistencias de B. cepacia, edad de Kingella (menores de 2 o de 4), semana de la dTpa en el embarazo y las tablas de endocarditis por estreptococo y enterococo (estaban en imagen).")
 ],
 nota: null
 }
 };
});
