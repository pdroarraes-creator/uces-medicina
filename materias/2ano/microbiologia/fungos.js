/* Microbiologia (2º ano), unidade Fungos. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: o "Atlas de hongos" da Raquel (página paginas/microbiologia/hongos.html, versão de 18/12), temas gen, sup, cut, sub, end, cand, crip, pneu, asp, muc e fus.
 O que o atlas marca como conhecimento geral ou "confirmar" vai com aviso. Final oral: 21/12/2026 às 16:00.
 Cartões: só acrescentar no fim, nunca reordenar. Segundo número do cartão: 0 = revisão. */
window.registrarUnidade("microbiologia", "fungos", 5.4, (T, U, H) => {
 const { tabela, v } = H;
 const B = x => Array.isArray(x) ? T(x[0], x[1]) : x;
 const tb = (tit, cols, linhas, nota) => () => tabela(B(tit), cols.map(B), linhas.map(l => [B(l[0]), ...l.slice(1).map(c => v.tx(B(c)))]),
 T("Cubra tudo e diga cada casa antes de tocar.", "Cubrí todo y decí cada casilla antes de tocar."), nota ? B(nota) : null, T("Do atlas de fungos da Raquel. ", "Del atlas de hongos de Raquel. ") + H.AVISO);
 const ATLAS = T("Do atlas de fungos da Raquel (aulas de 2026). Doses e esquemas: conferir com o livro ou o professor.", "Del atlas de hongos de Raquel (clases 2026). Dosis y esquemas: confirmar con el libro o el profesor.");

 const figuras = {
 fgClass: tb(["Classificação clínica das micoses", "Clasificación clínica de las micosis"], [["Tipo", "Tipo"], ["Onde", "Dónde"], ["Exemplos", "Ejemplos"]], [
 [["Superficiais", "Superficiales"], ["camada córnea e cabelo; sem inflamação", "capa córnea y cabello; sin inflamación"], ["pitiríase versicolor, tinha negra, piedras", "pitiriasis versicolor, tiña negra, piedras"]],
 [["Cutâneas", "Cutáneas"], ["queratina de pele, pelo e unha", "queratina de piel, pelo y uñas"], ["dermatófitos", "dermatofitos"]],
 [["Subcutâneas", "Subcutáneas"], ["derme e subcutâneo, por implantação", "dermis y subcutáneo, por implantación"], ["esporotricose, cromoblastomicose, micetoma", "esporotricosis, cromoblastomicosis, micetoma"]],
 [["Sistêmicas endêmicas", "Sistémicas endémicas"], ["pulmão por inalação; sadios", "pulmón por inhalación; sanos"], ["Histoplasma, Paracoccidioides, Coccidioides", "Histoplasma, Paracoccidioides, Coccidioides"]],
 [["Oportunistas", "Oportunistas"], ["imunocomprometidos", "inmunocomprometidos"], ["Candida, Cryptococcus, Aspergillus, Mucorales, Pneumocystis", "Candida, Cryptococcus, Aspergillus, Mucorales, Pneumocystis"]]
 ]),
 fgBio: tb(["Biomarcadores", "Biomarcadores"], [["Prova", "Prueba"], ["Detecta", "Detecta"], ["Lembrar", "Para recordar"]], [
 [["β-D-glucano", "β-D-glucano"], ["quase todos (Candida, Aspergillus, Pneumocystis)", "casi todos (Candida, Aspergillus, Pneumocystis)"], ["pouco em Cryptococcus e Mucorales; muitos falsos positivos", "poco en Cryptococcus y Mucorales; muchos falsos positivos"]],
 [["Galactomanana", "Galactomanano"], "Aspergillus", ["soro ≥0,5, BAL ≥1; cruza com Fusarium, Histoplasma, Penicillium", "suero ≥0,5, BAL ≥1; cruza con Fusarium, Histoplasma, Penicillium"]],
 [["Antígeno capsular", "Antígeno capsular"], "Cryptococcus", ["soro e LCR; prova rápida (LFA)", "suero y LCR; prueba rápida (LFA)"]],
 ["PCR", ["panfúngica ou específica", "panfúngica o específica"], ["sensível demais: pode detectar colonização", "muy sensible: puede detectar colonización"]]
 ]),
 fgSup: tb(["As quatro superficiais", "Las cuatro superficiales"], [["Micose", "Micosis"], ["Agente", "Agente"], ["Lesão", "Lesión"]], [
 [["Pitiríase versicolor", "Pitiriasis versicolor"], ["Malassezia furfur (lipofílica)", "Malassezia furfur (lipófila)"], ["máculas hipo ou hiper, bem delimitadas, escama fina", "máculas hipo o hiper, bien delimitadas, escama fina"]],
 [["Tinha negra", "Tiña negra"], "Hortaea werneckii", ["mácula marrom-negra em palma ou planta, sem escamas", "mácula marrón-negra en palma o planta, sin escamas"]],
 [["Piedra branca", "Piedra blanca"], "Trichosporon spp.", ["nódulos brancos no fio do cabelo", "nódulos blancos en el tallo del pelo"]],
 [["Piedra negra", "Piedra negra"], "Piedraia hortae", ["nódulos negros no fio", "nódulos negros en el tallo"]]
 ]),
 fgSubc: tb(["As três subcutâneas", "Las tres subcutáneas"], ["", ["Esporotricose", "Esporotricosis"], ["Cromoblastomicose", "Cromoblastomicosis"], ["Eumicetoma", "Eumicetoma"]], [
 [["Agente", "Agente"], ["Sporothrix (dimorfo)", "Sporothrix (dimorfo)"], ["demáceos (Cladophialophora carrionii no caso da aula)", "dematiáceos (Cladophialophora carrionii en el caso de la clase)"], ["Madurella (grãos negros) e outros", "Madurella (granos negros) y otros"]],
 [["Entrada", "Entrada"], ["espinho, farpa, gato", "espina, astilla, gato"], ["farpa, galho", "astilla, rama"], ["ferida em pé descalço", "herida en pie descalzo"]],
 [["Lesão", "Lesión"], ["cancro + nódulos em fila pelo linfático", "chancro + nódulos lineales por el linfático"], ["verrucosa em couve-flor", "verrugosa en coliflor"], ["tumor + fístulas + grãos", "tumoración + fístulas + granos"]],
 [["Direto", "Directo"], ["leveduras em charuto (pouco sensível)", "levaduras en cigarro (poco sensible)"], ["corpos escleróticos (patognomônicos)", "cuerpos escleróticos (patognomónicos)"], ["grãos", "granos"]]
 ]),
 fgEndem: tb(["As endêmicas num quadro", "Las endémicas en un cuadro"], ["", "Histoplasma", "Paracoccidioides", "Coccidioides"], [
 [["Onde (Argentina)", "Dónde (Argentina)"], ["planície do Rio da Prata", "llanura del Río de la Plata"], ["NEA (Misiones, Chaco, Formosa, Corrientes)", "NEA (Misiones, Chaco, Formosa, Corrientes)"], ["pré-cordilheira árida (Catamarca, La Rioja, San Juan)", "precordillera árida (Catamarca, La Rioja, San Juan)"]],
 [["Hábitat", "Hábitat"], ["guano de morcego e aves, cavernas", "guano de murciélagos y aves, cuevas"], ["solo ácido, cultivos (erva-mate, café)", "suelo ácido, cultivos (yerba, café)"], ["solo alcalino, semiárido, cactos", "suelo alcalino, semiárido, cactus"]],
 [["No tecido", "En el tejido"], ["leveduras 2-5 µm dentro do macrófago", "levaduras 2-5 µm dentro de macrófagos"], ["levedura com gemação múltipla (roda de leme)", "levadura con gemación múltiple (rueda de timón)"], ["esférula com endósporos", "esférula con endosporas"]]
 ]),
 fgCripto: tb(["C. neoformans x C. gattii", "C. neoformans vs C. gattii"], ["", "neoformans", "gattii"], [
 [["Onde vive", "Dónde vive"], ["fezes de pombo, madeira; universal", "deyecciones de palomas, madera; universal"], ["árvores; zonas tropicais", "árboles; zonas tropicales"]],
 [["Quem", "A quién"], ["imunocomprometidos (HIV)", "inmunocomprometidos (VIH)"], ["imunocompetentes", "inmunocompetentes"]],
 [["Sorotipos", "Serotipos"], "A, D, AD", "B, C"],
 [["Lesão típica", "Lesión típica"], ["meningite crônica", "meningitis crónica"], ["criptococomas", "criptococomas"]]
 ]),
 fgPcp: tb(["PCP com e sem HIV", "PCP en VIH y sin VIH"], ["", "HIV +", "HIV −"], [
 [["Começo", "Comienzo"], ["subagudo, 3-5 semanas", "subagudo, 3-5 semanas"], ["agudo, 4-5 dias", "agudo, 4-5 días"]],
 [["Hipoxemia", "Hipoxemia"], ["leve", "leve"], ["grave", "severa"]],
 ["BAL", ["muitos cistos, poucos neutrófilos", "muchos quistes, pocos neutrófilos"], ["poucos cistos, muitos neutrófilos", "pocos quistes, muchos neutrófilos"]],
 [["Mortalidade", "Mortalidad"], "17-30 %", "28-53 %"]
 ]),
 fgAspMuc: tb(["Aspergillus x Mucorales no tecido", "Aspergillus vs Mucorales en el tejido"], ["", "Aspergillus", "Mucorales"], [
 [["Hifa", "Hifa"], ["fina, regular", "fina, regular"], ["larga, irregular", "ancha, irregular"]],
 [["Septos", "Tabiques"], ["sim (septada)", "sí (tabicada)"], ["não ou poucos (cenocítica)", "no o muy pocos (cenocítica)"]],
 [["Ramificação", "Ramificación"], ["ângulo agudo (45°)", "ángulo agudo (45°)"], ["ângulo reto (90°)", "ángulo recto (90°)"]],
 [["Remédio", "Tratamiento"], ["voriconazol", "voriconazol"], ["anfotericina B ou posaconazol + cirurgia (voriconazol não)", "anfotericina B o posaconazol + cirugía (voriconazol no)"]]
 ])
 };

 const temas = [
 {
 id: "fgen", n: "5.1",
 nome: T("Generalidades e diagnóstico micológico", "Generalidades y diagnóstico micológico"),
 curto: T("Generalidades", "Generalidades"),
 sub: T("Leveduras, mofos e dimorfos; amostra, direto, cultivo e biomarcadores", "Levaduras, mohos y dimorfos; muestra, directo, cultivo y biomarcadores"),
 figuras: ["fgClass", "fgBio"],
 aviso: ATLAS,
 chave: T("Fungo: eucarioto, parede com quitina e glucanos, membrana com ergosterol. Levedura (gemação), mofo (hifas e conídios), dimorfo (micélio a 25-28 °C, levedura a 37 °C). O cultivo é o padrão-ouro. Hifa larga com poucos septos = Mucorales.", "Hongo: eucariota, pared con quitina y glucanos, membrana con ergosterol. Levadura (gemación), moho (hifas y conidios), dimorfo (micelio a 25-28 °C, levadura a 37 °C). El cultivo es el gold standard. Hifa ancha con pocos tabiques = Mucorales."),
 resumo: [
 [T("O que é e como se classifica", "Qué es y cómo se clasifica"), [
 T("Leveduras: unicelulares, gemação (Candida faz pseudo-hifas). Mofos: hifas, micélio, conídios (Aspergillus, Fusarium). Dimorfos: Sporothrix, Histoplasma, Paracoccidioides, Coccidioides.", "Levaduras: unicelulares, gemación (Candida forma seudohifas). Mohos: hifas, micelio, conidios (Aspergillus, Fusarium). Dimorfos: Sporothrix, Histoplasma, Paracoccidioides, Coccidioides."),
 T("Clínica: superficiais, cutâneas, subcutâneas e profundas (endêmicas e oportunistas).", "Clínica: superficiales, cutáneas, subcutáneas y profundas (endémicas y oportunistas).")
 ]],
 [T("Diagnóstico", "Diagnóstico"), [
 T("Amostra → exame direto → cultivo → identificação → sensibilidade. Direto com KOH (queratina) ou tinta da China (leveduras capsuladas).", "Muestra → examen directo → cultivo → identificación → sensibilidad. Directo con KOH (queratina) o tinta china (levaduras capsuladas)."),
 T("Cultivo: superficiais 21 dias a 28 °C; Candida e Malassezia 1 semana a 35 °C; profundas 1 mês a 28 e 35 °C (Sabouraud + BHI).", "Cultivo: superficiales 21 días a 28 °C; Candida y Malassezia 1 semana a 35 °C; profundas 1 mes a 28 y 35 °C (Sabouraud + BHI)."),
 T("β-D-glucano: panfúngico, pouco em Cryptococcus e Mucorales, muitos falsos positivos, não serve para monitorar. Galactomanana: Aspergillus. Antígeno capsular: Cryptococcus.", "β-D-glucano: panfúngico, poco en Cryptococcus y Mucorales, muchos falsos positivos, no sirve para monitorear. Galactomanano: Aspergillus. Antígeno capsular: Cryptococcus.")
 ]]
 ],
 memo: [
 [T("dimorfo", "dimorfo"), ">", T("micélio 25-28 °C", "micelio 25-28 °C"), ">", T("levedura 37 °C", "levadura 37 °C")],
 [T("hifa larga sem septos", "hifa ancha sin tabiques"), ">", "Mucorales", ">", T("anfotericina", "anfotericina")]
 ],
 mapa: { c: T("Fungos", "Hongos"), r: [
 { t: T("Forma", "Forma"), f: [T("Levedura, mofo", "Levadura, moho"), T("Dimorfo", "Dimorfo")] },
 { t: T("Clínica", "Clínica"), f: [T("Superficial a profunda", "Superficial a profunda"), T("Endêmica x oportunista", "Endémica vs oportunista")] },
 { t: T("Laboratório", "Laboratorio"), f: [T("KOH, tinta da China", "KOH, tinta china"), T("Cultivo padrão-ouro", "Cultivo gold standard")] },
 { t: T("Biomarcadores", "Biomarcadores"), f: [T("β-D-glucano", "β-D-glucano"), T("Galactomanana", "Galactomanano")] }
 ] },
 guiada: {
 q: T("No exame direto aparece uma hifa larga, com poucos septos. O que isso muda no tratamento?", "En el directo aparece una hifa ancha, con pocos tabiques. ¿Qué cambia en el tratamiento?"),
 dicas: [T("Que ordem de fungos tem hifa cenocítica?", "¿Qué orden de hongos tiene hifa cenocítica?"), T("Quais antifúngicos não servem para eles?", "¿Qué antifúngicos no les sirven?")],
 r: T("Pensar em Mucorales: são resistentes a fluconazol, itraconazol, voriconazol e equinocandinas. Usar anfotericina B ou posaconazol (e cirurgia).", "Pensar en Mucorales: son resistentes a fluconazol, itraconazol, voriconazol y equinocandinas. Usar anfotericina B o posaconazol (y cirugía).")
 },
 quiz: [
 { q: T("Padrão-ouro do diagnóstico micológico:", "Gold standard del diagnóstico micológico:"), o: [T("Cultivo", "Cultivo"), "PCR", T("β-D-glucano", "β-D-glucano"), T("Sorologia", "Serología")], c: 0, e: T("Se completa com direto, histologia, biomarcadores e PCR.", "Se completa con directo, histopatología, biomarcadores y PCR.") },
 { q: T("O β-D-glucano detecta mal:", "El β-D-glucano detecta poco:"), o: [T("Cryptococcus e Mucorales", "Cryptococcus y Mucorales"), T("Candida e Aspergillus", "Candida y Aspergillus"), "Pneumocystis", T("Todos igual", "Todos igual")], c: 0, e: T("E tem muitos falsos positivos.", "Y tiene muchos falsos positivos.") }
 ],
 termos: [["levedura", "levadura"], ["hifa", "hifa"], ["dimorfo", "dimorfo"], ["conídio", "conidio"]],
 erro: T("Trocar a temperatura do dimorfo (micélio no ambiente, levedura no corpo) ou usar voriconazol para Mucorales.", "Invertir la temperatura del dimorfo (micelio en el ambiente, levadura en el cuerpo) o usar voriconazol para Mucorales.")
 },
 {
 id: "fsup", n: "5.2",
 nome: T("Micoses superficiais e dermatófitos", "Micosis superficiales y dermatofitos"),
 curto: T("Superficiais e cutâneas", "Superficiales y cutáneas"),
 sub: T("Pitiríase versicolor, tinha negra, piedras e tinhas", "Pitiriasis versicolor, tiña negra, piedras y tiñas"),
 figuras: ["fgSup"],
 aviso: ATLAS,
 chave: T("Superficiais: camada córnea e cabelo, sem inflamação, cosméticas. PV: Malassezia, máculas com escama fina, fita adesiva. Tinha negra: mácula negra palmar sem escama. Dermatófitos (Trichophyton, Microsporum, Epidermophyton) comem queratina: anel com borda ativa.", "Superficiales: capa córnea y cabello, sin inflamación, cosméticas. PV: Malassezia, máculas con escama fina, cinta transparente. Tiña negra: mácula negra palmar sin escama. Dermatofitos (Trichophyton, Microsporum, Epidermophyton) comen queratina: anillo con borde activo."),
 resumo: [
 [T("Superficiais", "Superficiales"), [
 T("Pitiríase versicolor: Malassezia furfur, lipofílica; máculas hipo ou hiper bem delimitadas com escama fina, tronco e ombros. Fita adesiva só para microscopia.", "Pitiriasis versicolor: Malassezia furfur, lipófila; máculas hipo o hiper bien delimitadas con escama fina, tronco y hombros. Cinta transparente solo para microscopía."),
 T("Tinha negra: Hortaea werneckii; mácula marrom-negra única em palma ou planta, sem escama; diferencial com melanoma acral. Piedra branca: Trichosporon. Piedra negra: Piedraia hortae.", "Tiña negra: Hortaea werneckii; mácula marrón-negra solitaria en palma o planta, sin escamas; diferencial con melanoma acral. Piedra blanca: Trichosporon. Piedra negra: Piedraia hortae."),
 T("Tratamento: azóis tópicos, xampu de sulfeto de selênio; nas piedras, cortar o cabelo.", "Tratamiento: azoles tópicos, shampoo de sulfuro de selenio; en piedras, corte del pelo.")
 ]],
 [T("Dermatófitos", "Dermatofitos"), [
 T("Geofílicos (solo), zoofílicos (animais, mais inflamatórios) e antropofílicos (humanos). Trichophyton: pele, pelo e unha; Microsporum: pele e pelo; Epidermophyton: pele e unha.", "Geófilos (suelo), zoófilos (animales, más inflamatorios) y antropófilos (humanos). Trichophyton: piel, pelo y uñas; Microsporum: piel y pelo; Epidermophyton: piel y uñas."),
 T("Unhas: lavar com água e sal 3 vezes por dia nos 3 dias anteriores, não cortar, sem esmalte, sem antimicóticos 15 dias; raspado com sindesmótomo estéril. Tinha capitis: arrancar pelos com pinça.", "Uñas: lavar con agua y sal 3 veces por día los 3 días previos, no cortar, sin esmalte, sin antimicóticos 15 días; raspado con sindesmótomo estéril. Tiña capitis: sacar pelos con pinza."),
 T("Direto com KOH 10-20 % e cultivo 21 dias a 28 °C. Tratamento: azóis e terbinafina; tinha capitis e onicomicose pedem via oral.", "Directo con KOH 10-20 % y cultivo 21 días a 28 °C. Tratamiento: azoles y terbinafina; tiña capitis y onicomicosis piden vía oral.")
 ]]
 ],
 memo: [
 [T("PV", "PV"), ">", "Malassezia", ">", T("fita adesiva", "cinta transparente")],
 [T("anel com borda ativa", "anillo con borde activo"), ">", T("dermatófito", "dermatofito"), ">", "KOH + cultivo"]
 ],
 mapa: { c: T("Pele", "Piel"), r: [
 { t: "PV", f: ["Malassezia", T("Escama fina", "Escama fina")] },
 { t: T("Tinha negra", "Tiña negra"), f: ["Hortaea", T("Palma, sem escama", "Palma, sin escama")] },
 { t: T("Piedras", "Piedras"), f: [T("Branca: Trichosporon", "Blanca: Trichosporon"), T("Negra: Piedraia", "Negra: Piedraia")] },
 { t: T("Dermatófitos", "Dermatofitos"), f: [T("Queratina", "Queratina"), T("Geo, zoo, antropo", "Geo, zoo, antropo")] }
 ] },
 guiada: {
 q: T("Menina de 7 anos com placa cinza descamativa no couro cabeludo, pelos cortados rente, convive com cães e gatos. O que pensa e que amostra tira?", "Niña de 7 años con placa gris escamosa en el cuero cabelludo, pelos cortados a 3 mm, convive con perros y gatos. ¿Qué pensás y qué muestra tomás?"),
 dicas: [T("Que fungo come queratina do pelo?", "¿Qué hongo come la queratina del pelo?"), T("Os animais sugerem que tipo de hábitat?", "¿Los animales sugieren qué hábitat?")],
 r: T("Tinha capitis por dermatófito, provavelmente zoofílico (Microsporum canis é o típico, conhecimento geral). Descamar e arrancar pelos com pinça para direto com KOH e cultivo.", "Tiña capitis por dermatofito, probablemente zoófilo (Microsporum canis es el típico, conocimiento general). Descamar y sacar pelos con pinza para directo con KOH y cultivo.")
 },
 quiz: [
 { q: T("Em que micose se usa a fita adesiva transparente?", "¿En qué micosis se usa la cinta transparente?"), o: [T("Pitiríase versicolor", "Pitiriasis versicolor"), T("Tinha capitis", "Tiña capitis"), T("Onicomicose", "Onicomicosis"), T("Esporotricose", "Esporotricosis")], c: 0, e: T("Só serve para microscopia.", "Solo sirve para microscopía.") },
 { q: T("Mácula negra única na palma, sem escama:", "Mácula negra solitaria en la palma, sin escamas:"), o: [T("Tinha negra (Hortaea werneckii)", "Tiña negra (Hortaea werneckii)"), T("Pitiríase versicolor", "Pitiriasis versicolor"), T("Piedra negra", "Piedra negra"), T("Cromoblastomicose", "Cromoblastomicosis")], c: 0, e: T("Diferencial com melanoma acral.", "Diferencial con melanoma acral.") }
 ],
 termos: [["dermatófito", "dermatofito"], ["onicomicose", "onicomicosis"], ["tinha", "tiña"], ["queratinofílico", "queratinófilo"]],
 erro: T("Cortar as unhas antes da amostra ou usar a fita adesiva para cultivo.", "Cortar las uñas antes de la muestra o usar la cinta transparente para cultivo.")
 },
 {
 id: "fsubc", n: "5.3",
 nome: T("Micoses subcutâneas (de implantação)", "Micosis subcutáneas (de implantación)"),
 curto: T("Subcutâneas", "Subcutáneas"),
 sub: T("Esporotricose, cromoblastomicose e micetoma", "Esporotricosis, cromoblastomicosis y micetoma"),
 figuras: ["fgSubc"],
 aviso: ATLAS,
 chave: T("Entram por trauma (espinho, farpa): lentas, indolores, crônicas, granulomatosas, sempre com lesão na pele. Esporotricose linfocutânea (75-90 %). Cromoblastomicose: corpos escleróticos patognomônicos. Micetoma: tumor + fístulas + grãos; eumicetoma (fungo) x actinomicetoma (bactéria).", "Entran por trauma (espina, astilla): lentas, indoloras, crónicas, granulomatosas, siempre con lesión en piel. Esporotricosis linfocutánea (75-90 %). Cromoblastomicosis: cuerpos escleróticos patognomónicos. Micetoma: tumoración + fístulas + granos; eumicetoma (hongo) vs actinomicetoma (bacteria)."),
 resumo: [
 [T("Esporotricose", "Esporotricosis"), [
 T("Complexo Sporothrix, dimorfo; agricultores, jardineiros, floristas; zoonose felina.", "Complejo Sporothrix, dimorfo; agricultores, jardineros, floristas; zoonosis felina."),
 T("Linfocutânea 75-90 % (cancro + nódulos em fila); cutânea fixa; disseminada em imunossuprimidos. Extracutânea mais comum: osteoarticular.", "Linfocutánea 75-90 % (chancro + nódulos en fila); cutánea fija; diseminada en inmunosuprimidos. Extracutánea más común: osteoarticular."),
 T("Direto: leveduras em charuto (pouco sensível); o cultivo a 28 e 35 °C é o melhor. Tratamento: itraconazol, iodeto de potássio.", "Directo: levaduras en cigarro (poco sensible); el cultivo a 28 y 35 °C es el mejor. Tratamiento: itraconazol, yoduro de potasio.")
 ]],
 [T("Cromoblastomicose e micetoma", "Cromoblastomicosis y micetoma"), [
 T("Cromoblastomicose: fungos demáceos por farpa; lesões verrucosas em couve-flor em pés e pernas; corpos escleróticos (muriformes) no KOH; tratamento longo, com recidivas.", "Cromoblastomicosis: hongos dematiáceos por astillas; lesiones verrugosas en coliflor en pies y piernas; cuerpos escleróticos (muriformes) con KOH; tratamiento largo, con recidivas."),
 T("Micetoma: tumor + nódulos que fistulizam + grãos; avança até o osso, respeita vasos e nervos; 70 % nos membros inferiores ('pé de Madura').", "Micetoma: tumoración + nódulos que fistulizan + granos; avanza hasta hueso, respeta vasos y nervios; 70 % en miembros inferiores ('pie de Madura')."),
 T("Eumicetoma (grãos negros de Madurella): cirurgia ampla + antifúngico. Actinomicetoma (Nocardia, Actinomadura): TMS e outros antibióticos.", "Eumicetoma (granos negros de Madurella): cirugía amplia + antifúngico. Actinomicetoma (Nocardia, Actinomadura): TMS y otros antibióticos.")
 ]]
 ],
 memo: [
 [T("espinho", "espina"), ">", T("cancro", "chancro"), ">", T("nódulos em fila", "nódulos en fila"), ">", T("esporotricose", "esporotricosis")],
 [T("tumor + fístulas + grãos", "tumoración + fístulas + granos"), ">", T("micetoma", "micetoma")]
 ],
 mapa: { c: T("Subcu-|tâneas", "Subcu-|táneas"), r: [
 { t: T("Esporotricose", "Esporotricosis"), f: [T("Linfocutânea", "Linfocutánea"), T("Gato", "Gato")] },
 { t: T("Cromoblasto", "Cromoblasto"), f: [T("Couve-flor", "Coliflor"), T("Corpos escleróticos", "Cuerpos escleróticos")] },
 { t: T("Micetoma", "Micetoma"), f: [T("Grãos", "Granos"), T("Eumi x actino", "Eumi vs actino")] }
 ] },
 guiada: {
 q: T("Qual a tríade do micetoma e por que importa separar eumicetoma de actinomicetoma?", "¿Cuál es la tríada del micetoma y por qué importa separar eumicetoma de actinomicetoma?"),
 dicas: [T("O que sai pelas fístulas?", "¿Qué sale por las fístulas?"), T("Fungo ou bactéria muda o quê?", "¿Hongo o bacteria cambia qué?")],
 r: T("Tumor, fístulas e grãos. O eumicetoma é por fungos (cirurgia + antifúngico); o actinomicetoma é por bactérias (Nocardia, Actinomadura, Streptomyces) e se trata com TMS e outros antibióticos.", "Tumoración, fístulas y granos. El eumicetoma es por hongos (cirugía + antifúngico); el actinomicetoma es por bacterias (Nocardia, Actinomadura, Streptomyces) y se trata con TMS y otros antibióticos.")
 },
 quiz: [
 { q: T("Estrutura patognomônica da cromoblastomicose:", "Estructura patognomónica de la cromoblastomicosis:"), o: [T("Corpos escleróticos", "Cuerpos escleróticos"), T("Leveduras em charuto", "Levaduras en cigarro"), T("Esférulas", "Esférulas"), T("Grãos negros", "Granos negros")], c: 0, e: T("Muriformes ou fumagoides.", "Muriformes o fumagoides.") },
 { q: T("Forma mais frequente da esporotricose:", "Forma más frecuente de esporotricosis:"), o: [T("Linfocutânea", "Linfocutánea"), T("Pulmonar", "Pulmonar"), T("Disseminada", "Diseminada"), T("Meníngea", "Meníngea")], c: 0, e: "75-90 %." }
 ],
 termos: [["implantação", "implantación"], ["micetoma", "micetoma"], ["fístula", "fístula"], ["demáceo", "dematiáceo"]],
 erro: T("Achar que o micetoma é sempre fúngico ou esquecer que a esporotricose sobe pelo linfático.", "Creer que el micetoma es siempre fúngico u olvidar que la esporotricosis sube por el linfático.")
 },
 {
 id: "fend", n: "5.4",
 nome: T("Micoses sistêmicas endêmicas", "Micosis sistémicas endémicas"),
 curto: T("Endêmicas", "Endémicas"),
 sub: T("Histoplasmose, paracoccidioidomicose, coccidioidomicose e blastomicose", "Histoplasmosis, paracoccidioidomicosis, coccidioidomicosis y blastomicosis"),
 figuras: ["fgEndem"],
 aviso: ATLAS,
 chave: T("Dimorfos primários que se inalam numa região: primoinfecção quase sempre assintomática. Histoplasma: levedura pequena dentro do macrófago. Paracoccidioides: roda de leme, quase só homens (estradiol). Coccidioides: esférula com endósporos, o mais virulento. Leves: itraconazol; graves: anfotericina.", "Dimorfos primarios que se inhalan en una zona: primoinfección casi siempre asintomática. Histoplasma: levadura pequeña dentro del macrófago. Paracoccidioides: rueda de timón, casi solo hombres (estradiol). Coccidioides: esférula con endosporas, el más virulento. Leves: itraconazol; graves: anfotericina."),
 resumo: [
 [T("Histoplasmose", "Histoplasmosis"), [
 T("Micose respiratória mais frequente; guano, cavernas. 95 % assintomática; pulmonar crônica cavitária (homens >50 com EPOC); disseminada em crianças e imunossuprimidos (úlceras orofaríngeas).", "Micosis respiratoria más frecuente; guano, cuevas. 95 % asintomática; pulmonar crónica cavitaria (varones >50 con EPOC); diseminada en niños e inmunosuprimidos (úlceras orofaríngeas)."),
 T("Giemsa: leveduras intracelulares de 2-5 µm; hemocultivo por lise-centrifugação; cultivo em BSL2 (conídio muito infectante).", "Giemsa: levaduras intracelulares de 2-5 µm; hemocultivo por lisis-centrifugación; cultivo en BSL2 (conidio muy infectivo).")
 ]],
 [T("Paracoccidioidomicose", "Paracoccidioidomicosis"), [
 T("Só América Latina; rurais, homens (o estradiol bloqueia micélio → levedura); não passa entre pessoas.", "Solo Latinoamérica; rurales, hombres (el estradiol bloquea micelio → levadura); no se contagia entre personas."),
 T("Aguda juvenil (<30 anos: adenopatias que fistulizam) e crônica do adulto (pulmonar bilateral, boca de anta). KOH: levedura de dupla parede com gemação múltipla (roda de leme); biópsia rende mais.", "Aguda juvenil (<30 años: adenopatías que fistulizan) y crónica del adulto (pulmonar bilateral, boca de tapir). KOH: levadura de doble pared con gemación múltiple (rueda de timón); la biopsia rinde más.")
 ]],
 [T("Coccidioides e Blastomyces", "Coccidioides y Blastomyces"), [
 T("Coccidioidomicose: semiárido, solo alcalino; o fungo mais virulento; esférulas de dupla parede com endósporos confirmam; cultivo em cabine de risco máximo; sem fase levedura.", "Coccidioidomicosis: semiárido, suelo alcalino; el hongo más virulento; esférulas de doble pared con endosporas confirman; cultivo en cabina de máximo riesgo; sin fase levaduriforme."),
 T("Blastomicose: América do Norte; levedura com um broto de base larga.", "Blastomicosis: Norteamérica; levadura con un solo brote de base ancha.")
 ]]
 ],
 memo: [
 ["Histoplasma", ">", T("dentro do macrófago", "dentro del macrófago")],
 ["Paracoccidioides", ">", T("roda de leme", "rueda de timón")],
 ["Coccidioides", ">", T("esférula com endósporos", "esférula con endosporas")]
 ],
 mapa: { c: T("Endêmicas", "Endémicas"), r: [
 { t: "Histoplasma", f: [T("Guano, cavernas", "Guano, cuevas"), T("Rio da Prata", "Río de la Plata")] },
 { t: "Paracoccidioides", f: [T("Homens, NEA", "Hombres, NEA"), T("Roda de leme", "Rueda de timón")] },
 { t: "Coccidioides", f: [T("Semiárido, oeste", "Semiárido, oeste"), T("Esférulas", "Esférulas")] },
 { t: "Blastomyces", f: [T("Norte-América", "Norteamérica"), T("Broto base larga", "Brote base ancha")] }
 ] },
 guiada: {
 q: T("Por que a paracoccidioidomicose quase não aparece em mulheres?", "¿Por qué la paracoccidioidomicosis casi no se ve en mujeres?"),
 dicas: [T("O fungo precisa virar o quê no corpo?", "¿En qué tiene que transformarse el hongo en el cuerpo?"), T("Que hormônio atrapalha essa troca?", "¿Qué hormona frena ese cambio?")],
 r: T("O estradiol bloqueia a transformação de micélio em levedura, a forma que invade o tecido.", "El estradiol bloquea la transformación de micelio a levadura, la forma que invade el tejido.")
 },
 quiz: [
 { q: T("Levedura de dupla parede com gemação múltipla em roda de leme:", "Levadura de doble pared con gemación múltiple en rueda de timón:"), o: ["Paracoccidioides", "Histoplasma", "Coccidioides", "Blastomyces"], c: 0, e: T("Histoplasma: pequena, intracelular. Coccidioides: esférulas.", "Histoplasma: pequeña, intracelular. Coccidioides: esférulas.") },
 { q: T("Endêmica da pré-cordilheira árida da Argentina:", "Endémica de la precordillera árida de Argentina:"), o: [T("Coccidioidomicose", "Coccidioidomicosis"), T("Paracoccidioidomicose", "Paracoccidioidomicosis"), T("Histoplasmose", "Histoplasmosis"), T("Blastomicose", "Blastomicosis")], c: 0, e: T("Histoplasma: planície do Rio da Prata; Paracoccidioides: nordeste.", "Histoplasma: llanura del Río de la Plata; Paracoccidioides: noreste.") }
 ],
 termos: [["dimorfo", "dimorfo"], ["primoinfecção", "primoinfección"], ["esférula", "esférula"], ["roda de leme", "rueda de timón"]],
 erro: T("Trocar onde cada endêmica está na Argentina ou o que se vê no tecido.", "Confundir dónde está cada endémica en Argentina o lo que se ve en el tejido.")
 },
 {
 id: "fcand", n: "5.5",
 nome: T("Candidíase invasiva", "Candidiasis invasora"),
 curto: T("Candida", "Candida"),
 sub: T("Candidemia, fatores de risco, sítios a distância e tratamento", "Candidemia, factores de riesgo, sitios a distancia y tratamiento"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Reservatório: tubo digestivo. Risco: CVC, NPT, antibiótico amplo, cirurgia, internação longa. Buscar fundo de olho e imagem abdominorrenal. Candida no escarro = colonização. Glabrata e krusei respondem pior aos azóis.", "Reservorio: tubo digestivo. Riesgo: CVC, NPT, ATB amplio espectro, cirugía, internación larga. Buscar fondo de ojo e imagen abdominorrenal. Candida en esputo = colonización. Glabrata y krusei responden peor a los azoles."),
 resumo: [
 [T("Quem e onde", "Quién y dónde"), [
 T("Mais de 15 espécies; não albicans ~50 %. Coloniza o tubo digestivo (principal), vagina, pele e unhas.", "Más de 15 especies; no albicans ~50 %. Coloniza tubo digestivo (principal), vagina, piel y uñas."),
 T("Três cenários: candidemia só, candidemia com impacto a distância e foco profundo sem candidemia.", "Tres escenarios: candidemia sola, candidemia con impacto a distancia y foco profundo sin candidemia."),
 T("Impacto: olho (endoftalmite → fundo de olho) e abdome-rim (imagem abdominorrenal); também fígado e baço, coração, osso.", "Impacto: ojo (endoftalmitis → fondo de ojo) y abdomen-riñón (imagen abdominorrenal); también hígado y bazo, corazón, hueso.")
 ]],
 [T("Diagnóstico e tratamento", "Diagnóstico y tratamiento"), [
 T("Hemocultivos (S ~50 %), cultivo do pus, β-D-glucano. Histologia: PAS, prata.", "Hemocultivos (S ~50 %), cultivo de material purulento, β-D-glucano. Histología: PAS, plata."),
 T("Polienos (anfotericina), triazóis (menos ativos contra glabrata e krusei), equinocandinas, flucitosina. Retirar o CVC.", "Polienos (anfotericina), triazoles (menos activos contra glabrata y krusei), equinocandinas, flucitosina. Retirar el CVC."),
 T("Vulvovaginite não complicada: fluconazol oral dose única.", "Vulvovaginitis no complicada: fluconazol oral monodosis.")
 ]]
 ],
 memo: [
 ["CVC + NPT + ATB", ">", T("candidemia", "candidemia"), ">", T("fundo de olho + imagem", "fondo de ojo + imagen")]
 ],
 mapa: { c: "Candida", r: [
 { t: T("Risco", "Riesgo"), f: ["CVC, NPT", T("ATB amplo, cirurgia", "ATB amplio, cirugía")] },
 { t: T("Buscar", "Buscar"), f: [T("Fundo de olho", "Fondo de ojo"), T("Abdome-rim", "Abdomen-riñón")] },
 { t: T("Tratar", "Tratar"), f: [T("Equinocandina, anfo", "Equinocandina, anfo"), T("Tirar o CVC", "Retirar el CVC")] }
 ] },
 guiada: {
 q: T("Cresce Candida num aspirado traqueal de um paciente ventilado. É pneumonia por Candida?", "Crece Candida en un aspirado traqueal de un paciente ventilado. ¿Es neumonía por Candida?"),
 dicas: [T("Onde a Candida vive normalmente?", "¿Dónde vive normalmente Candida?"), T("O que a aula diz de amostras respiratórias?", "¿Qué dice la clase de las muestras respiratorias?")],
 r: T("Não. Candida em amostra respiratória é colonização, não indica pneumonia.", "No. Candida en muestras respiratorias es colonización; no indica neumonía.")
 },
 quiz: [
 { q: T("Espécies que respondem pior aos triazóis:", "Especies que responden peor a los triazoles:"), o: [T("C. glabrata e C. krusei", "C. glabrata y C. krusei"), T("C. albicans e C. tropicalis", "C. albicans y C. tropicalis"), "C. parapsilosis", T("Todas igual", "Todas igual")], c: 0, e: T("Pensar nelas ao escolher o antifúngico.", "Pensar en ellas al elegir el antifúngico.") },
 { q: T("Na candidemia, que exames buscam o impacto a distância?", "En la candidemia, ¿qué exámenes buscan el impacto a distancia?"), o: [T("Fundo de olho e imagem abdominorrenal", "Fondo de ojo e imagen abdominorrenal"), T("Punção lombar e EEG", "Punción lumbar y EEG"), T("Espirometria", "Espirometría"), T("Biópsia de pele", "Biopsia de piel")], c: 0, e: T("Olho e abdome-rim são os sítios mais frequentes.", "Ojo y abdomen-riñón son los sitios más frecuentes.") }
 ],
 termos: [["candidemia", "candidemia"], ["colonização", "colonización"], ["endoftalmite", "endoftalmitis"], ["equinocandina", "equinocandina"]],
 erro: T("Tratar Candida do escarro como pneumonia ou esquecer o fundo de olho.", "Tratar Candida del esputo como neumonía u olvidar el fondo de ojo.")
 },
 {
 id: "fcrip", n: "5.6",
 nome: T("Criptococose", "Criptococosis"),
 curto: T("Criptococo", "Criptococo"),
 sub: T("Levedura capsulada que vai ao SNC: meningite crônica", "Levadura capsulada que va al SNC: meningitis crónica"),
 figuras: ["fgCripto"],
 aviso: ATLAS,
 chave: T("Levedura com cápsula (glucuronoxilomanana), inalada, neurotrópica. Neoformans: pombos, HIV. Gattii: árvores, sadios, criptococomas. LCR: tinta da China, cultivo e antígeno capsular (diluir 1:2 pelo efeito prozona). Anfotericina + flucitosina, depois fluconazol. Resistente às equinocandinas.", "Levadura con cápsula (glucuronoxilomanano), inhalada, neurotrópica. Neoformans: palomas, VIH. Gattii: árboles, sanos, criptococomas. LCR: tinta china, cultivo y antígeno capsular (diluir 1:2 por efecto prozona). Anfotericina + flucitosina, luego fluconazol. Resistente a equinocandinas."),
 resumo: [
 [T("Quem e como", "Quién y cómo"), [
 T("Fatores de risco: HIV, transplante, linfoma, corticoide em dose alta, LES. Não passa entre pessoas pelo ar (sim por transplante).", "Factores de riesgo: VIH, trasplante, linfoma, corticoides en dosis altas, LES. No hay contagio aéreo entre personas (sí por trasplante)."),
 T("Meningite crônica: sobem pressão, proteínas e células; glicose normal ou baixa. Criptococomas (gattii) no cérebro ou pulmão.", "Meningitis crónica: suben presión, proteínas y células; glucosa normal o baja. Criptococomas (gattii) en cerebro o pulmón."),
 T("Virulência: cápsula (impede a fagocitose), melanina (fenoloxidase), urease.", "Virulencia: cápsula (impide la fagocitosis), melanina (fenoloxidasa), ureasa.")
 ]],
 [T("Diagnóstico e tratamento", "Diagnóstico y tratamiento"), [
 T("LCR com pressão de abertura, tinta da China, cultivo sem cicloheximida, antígeno capsular no LCR (>90 %) e soro (>70 %); hemocultivos.", "LCR con presión de apertura, tinta china, cultivo sin cicloheximida, antígeno capsular en LCR (>90 %) y suero (>70 %); hemocultivos."),
 T("Efeito prozona: com muito antígeno a prova dá falso negativo; diluir 1:2.", "Efecto prozona: con muchísimo antígeno la prueba da falso negativo; diluir 1:2."),
 T("Indução com anfotericina B + 5-fluorocitosina; da 2ª semana em diante fluconazol oral. Controle: cultivo de LCR negativo (o antígeno cai muito devagar).", "Inducción con anfotericina B + 5-fluorocitosina; desde la 2.ª semana fluconazol oral. Control: cultivo de LCR negativo (el antígeno baja muy lento).")
 ]]
 ],
 memo: [
 [T("HIV + cefaleia crônica", "VIH + cefalea crónica"), ">", T("tinta da China", "tinta china"), ">", T("antígeno capsular", "antígeno capsular")],
 [T("anfotericina + flucitosina", "anfotericina + flucitosina"), ">", T("fluconazol", "fluconazol")]
 ],
 mapa: { c: T("Cripto-|coco", "Cripto-|coco"), r: [
 { t: "neoformans", f: [T("Pombos", "Palomas"), "HIV"] },
 { t: "gattii", f: [T("Árvores", "Árboles"), T("Sadios", "Sanos")] },
 { t: T("LCR", "LCR"), f: [T("Tinta da China", "Tinta china"), T("Antígeno (prozona)", "Antígeno (prozona)")] },
 { t: T("Tratar", "Tratar"), f: ["Anfo + 5FC", T("Fluconazol", "Fluconazol")] }
 ] },
 guiada: {
 q: T("Paciente com HIV e meningite subaguda: o antígeno capsular no LCR sem diluir deu negativo. Está descartado?", "Paciente con VIH y meningitis subaguda: el antígeno capsular en LCR sin diluir dio negativo. ¿Está descartado?"),
 dicas: [T("O que acontece quando há antígeno demais?", "¿Qué pasa cuando hay demasiado antígeno?"), T("Como se corrige?", "¿Cómo se corrige?")],
 r: T("Não. Pode ser efeito prozona: com muitíssimo antígeno a prova dá falso negativo. Diluindo 1:2 fica positiva. Também tinta da China e cultivo.", "No. Puede ser efecto prozona: con muchísimo antígeno la prueba da falso negativo. Diluyendo 1:2 se vuelve positiva. También tinta china y cultivo.")
 },
 quiz: [
 { q: T("Principal fator de virulência do Cryptococcus:", "Principal factor de virulencia de Cryptococcus:"), o: [T("Cápsula de polissacarídeos", "Cápsula de polisacáridos"), T("Toxina A", "Toxina A"), T("Biofilm", "Biofilm"), T("Flagelo", "Flagelo")], c: 0, e: T("Impede a fagocitose.", "Impide la fagocitosis.") },
 { q: T("Família de antifúngico que NÃO serve para Cryptococcus:", "Familia de antifúngicos que NO sirve para Cryptococcus:"), o: [T("Equinocandinas", "Equinocandinas"), T("Polienos", "Polienos"), T("Triazóis", "Triazoles"), T("Flucitosina", "Flucitosina")], c: 0, e: T("É resistente às equinocandinas.", "Es resistente a las equinocandinas.") }
 ],
 termos: [["cápsula", "cápsula"], ["tinta da China", "tinta china"], ["efeito prozona", "efecto prozona"], ["meningoencefalite", "meningoencefalitis"]],
 erro: T("Confiar num antígeno negativo sem diluir, ou usar equinocandina no criptococo.", "Confiar en un antígeno negativo sin diluir, o usar equinocandinas en el criptococo.")
 },
 {
 id: "fpneu", n: "5.7",
 nome: T("Pneumocistose (Pneumocystis jirovecii)", "Neumocistosis (Pneumocystis jirovecii)"),
 curto: "Pneumocystis",
 sub: T("Fungo sem ergosterol, que não cresce em cultivo; pneumonia em HIV e imunossuprimidos", "Hongo sin ergosterol que no crece en cultivo; neumonía en VIH e inmunosuprimidos"),
 figuras: ["fgPcp"],
 aviso: ATLAS,
 chave: T("Fungo atípico, sem ergosterol (tem colesterol): não serve azol nem anfotericina; trata-se com TMP-SMX. Não cultiva: BAL com prata ou IF, ou PCR. LDH alta, vidro fosco. Profilaxia: HIV com CD4 <200, corticoide >20 mg/dia ≥1 mês, transplantes.", "Hongo atípico, sin ergosterol (tiene colesterol): no sirven azoles ni anfotericina; se trata con TMP-SMX. No se cultiva: BAL con plata o IF, o PCR. LDH alta, vidrio esmerilado. Profilaxis: VIH con CD4 <200, corticoides >20 mg/día ≥1 mes, trasplantes."),
 resumo: [
 [T("O fungo", "El hongo"), [
 T("Extracelular, não cultivável, só humano. Formas trófica e cisto (infectante, com β-D-glucano na parede).", "Extracelular, no cultivable, solo humano. Formas trófica y quiste (infectante, con β-D-glucano en la pared)."),
 T("Transmissão aérea entre pessoas (também hospitalar): internar o paciente em quarto individual.", "Transmisión aérea entre personas (también nosocomial): internar al paciente en habitación individual.")
 ]],
 [T("Clínica e diagnóstico", "Clínica y diagnóstico"), [
 T("HIV: subaguda, hipoxemia leve, muitos cistos. Sem HIV: aguda, grave, poucos cistos, mais mortalidade.", "VIH: subaguda, hipoxemia leve, muchos quistes. Sin VIH: aguda, grave, pocos quistes, más mortalidad."),
 T("LDH alta, hipoxemia ao esforço, raio X intersticial perihilar, TC em vidro fosco.", "LDH alta, hipoxemia con el ejercicio, Rx intersticial perihiliar, TC en vidrio esmerilado."),
 T("BAL (padrão-ouro) com metenamina de prata (cora o cisto), IF; qPCR ajuda a separar colonização de pneumonia; β-D-glucano muito sensível e pouco específico.", "BAL (gold standard) con metenamina de plata (tiñe el quiste), IF; qPCR ayuda a diferenciar colonización de neumonía; β-D-glucano muy sensible y poco específico.")
 ]],
 [T("Tratamento", "Tratamiento"), [
 T("Começar na suspeita: TMP-SMX 21 dias; corticoide no HIV com doença moderada a grave. Doses: conferir.", "Empezar ante la sospecha: TMP-SMX 21 días; corticoides en VIH con enfermedad moderada a grave. Dosis: confirmar.")
 ]]
 ],
 memo: [
 [T("sem ergosterol", "sin ergosterol"), ">", T("nada de azol ou anfo", "nada de azol ni anfo"), ">", "TMP-SMX"]
 ],
 mapa: { c: "PCP", r: [
 { t: T("Fungo", "Hongo"), f: [T("Sem ergosterol", "Sin ergosterol"), T("Não cultiva", "No se cultiva")] },
 { t: T("Clínica", "Clínica"), f: [T("LDH alta", "LDH alta"), T("Vidro fosco", "Vidrio esmerilado")] },
 { t: T("Diagnóstico", "Diagnóstico"), f: [T("BAL + prata", "BAL + plata"), "PCR"] },
 { t: T("Tratar", "Tratar"), f: ["TMP-SMX", T("Profilaxia CD4 <200", "Profilaxis CD4 <200")] }
 ] },
 guiada: {
 q: T("Por que Pneumocystis não se trata com azóis nem anfotericina?", "¿Por qué Pneumocystis no se trata con azoles ni anfotericina?"),
 dicas: [T("Onde agem os azóis e a anfotericina?", "¿Dónde actúan los azoles y la anfotericina?"), T("Que lipídio Pneumocystis tem na membrana?", "¿Qué lípido tiene Pneumocystis en la membrana?")],
 r: T("Os dois agem no ergosterol, e a membrana do Pneumocystis tem colesterol, não ergosterol. Trata-se com TMP-SMX.", "Los dos actúan sobre el ergosterol, y la membrana de Pneumocystis tiene colesterol, no ergosterol. Se trata con TMP-SMX.")
 },
 quiz: [
 { q: T("Padrão-ouro para diagnosticar PCP:", "Gold standard para diagnosticar PCP:"), o: [T("BAL com coloração de prata ou IF", "BAL con tinción de plata o IF"), T("Cultivo em Sabouraud", "Cultivo en Sabouraud"), T("Hemocultivo", "Hemocultivo"), T("Sorologia", "Serología")], c: 0, e: T("Não se cultiva.", "No se cultiva.") },
 { q: T("PCP mais aguda e grave, com poucos cistos:", "PCP más aguda y grave, con pocos quistes:"), o: [T("Sem HIV", "Sin VIH"), T("Com HIV", "Con VIH"), T("Igual nas duas", "Igual en las dos"), T("Só em criança", "Solo en niños")], c: 0, e: T("No HIV é subaguda com muitos cistos.", "En VIH es subaguda con muchos quistes.") }
 ],
 termos: [["cisto", "quiste"], ["vidro fosco", "vidrio esmerilado"], ["profilaxia", "profilaxis"], ["ergosterol", "ergosterol"]],
 erro: T("Esperar a confirmação para tratar ou tentar cultivar o Pneumocystis.", "Esperar la confirmación para tratar o intentar cultivar Pneumocystis.")
 },
 {
 id: "fasp", n: "5.8",
 nome: T("Aspergilose", "Aspergilosis"),
 curto: "Aspergillus",
 sub: T("Alérgica, aspergiloma e invasiva; galactomanana; IFI provada, provável, possível", "Alérgica, aspergiloma e invasora; galactomanano; IFI probada, probable, posible"),
 figuras: ["fgAspMuc"],
 aviso: ATLAS,
 chave: T("Mofo do ambiente (ar, obras, água). Hifas septadas em ângulo agudo, angioinvasivas. Quadro depende do hospedeiro: ABPA no asmático, aspergiloma em cavidade, invasiva no neutropênico (mortalidade >70 %). Galactomanana soro ≥0,5, BAL ≥1. Voriconazol.", "Moho del ambiente (aire, obras, agua). Hifas tabicadas en ángulo agudo, angioinvasoras. El cuadro depende del huésped: ABPA en el asmático, aspergiloma en cavidad, invasora en el neutropénico (mortalidad >70 %). Galactomanano suero ≥0,5, BAL ≥1. Voriconazol."),
 resumo: [
 [T("Espectro", "Espectro"), [
 T("A. fumigatus (o principal), flavus, niger, terreus. Fontes no hospital: ar, obras, chuveiros, água, plantas (filtros, sem plantas para alto risco).", "A. fumigatus (el principal), flavus, niger, terreus. Fuentes en el hospital: aire, obras, duchas, agua, plantas (filtros, sin plantas para alto riesgo)."),
 T("Alérgicas (ABPA, sinusite alérgica), aspergiloma em cavidade prévia (TB) e invasiva angioinvasiva em neutropênicos, transplantados e corticoides.", "Alérgicas (ABPA, sinusitis alérgica), aspergiloma en cavidad previa (TBC) e invasora angioinvasora en neutropénicos, trasplantados y corticoides.")
 ]],
 [T("Diagnóstico", "Diagnóstico"), [
 T("Direto e cultivo de BAL ou biópsia, histologia (angioinvasão), galactomanana em soro e BAL; TC com sinal do halo.", "Directo y cultivo de BAL o biopsia, histopatología (angioinvasión), galactomanano en suero y BAL; TC con signo del halo."),
 T("IFI provada: fungo em tecido estéril. Provável: hospedeiro + clínica + critério micológico (GM, BDG). Possível: hospedeiro + clínica sem critério micológico.", "IFI probada: hongo en tejido estéril. Probable: huésped + clínica + criterio micológico (GM, BDG). Posible: huésped + clínica sin criterio micológico."),
 T("Tratamento: voriconazol ou anfotericina B; controlar o foco e recuperar neutrófilos.", "Tratamiento: voriconazol o anfotericina B; control del foco y recuperar neutrófilos.")
 ]]
 ],
 memo: [
 [T("neutropênico", "neutropénico"), ">", T("aspergilose invasiva", "aspergilosis invasora"), ">", T("galactomanana", "galactomanano"), ">", T("voriconazol", "voriconazol")]
 ],
 mapa: { c: "Aspergillus", r: [
 { t: T("Alérgica", "Alérgica"), f: [T("ABPA", "ABPA"), T("Asma, FQ", "Asma, FQ")] },
 { t: T("Aspergiloma", "Aspergiloma"), f: [T("Cavidade prévia", "Cavidad previa"), T("Bola fúngica", "Bola fúngica")] },
 { t: T("Invasiva", "Invasora"), f: [T("Neutropênico", "Neutropénico"), T("Angioinvasão", "Angioinvasión")] },
 { t: T("Diagnóstico", "Diagnóstico"), f: [T("Galactomanana", "Galactomanano"), T("Sinal do halo", "Signo del halo")] }
 ] },
 guiada: {
 q: T("Qual a diferença entre IFI provada, provável e possível?", "¿Qué diferencia hay entre IFI probada, probable y posible?"),
 dicas: [T("Onde se vê o fungo na provada?", "¿Dónde se ve el hongo en la probada?"), T("O que a provável tem que a possível não tem?", "¿Qué tiene la probable que no tiene la posible?")],
 r: T("Provada: fungo demonstrado em tecido estéril (histologia ou cultivo). Provável: hospedeiro de risco + clínica + critério micológico (galactomanana, β-D-glucano). Possível: hospedeiro + clínica, sem evidência micológica.", "Probada: hongo demostrado en tejido estéril (histología o cultivo). Probable: huésped de riesgo + clínica + criterio micológico (galactomanano, β-D-glucano). Posible: huésped + clínica, sin evidencia micológica.")
 },
 quiz: [
 { q: T("Como se vê Aspergillus no tecido?", "¿Cómo se ve Aspergillus en el tejido?"), o: [T("Hifas septadas em ângulo agudo", "Hifas tabicadas en ángulo agudo"), T("Hifas largas sem septos em ângulo reto", "Hifas anchas sin tabiques en ángulo recto"), T("Leveduras em charuto", "Levaduras en cigarro"), T("Esférulas", "Esférulas")], c: 0, e: T("Ângulo reto e sem septos é Mucorales.", "Ángulo recto y sin tabiques es Mucorales.") },
 { q: T("Paciente com cavidade de TB antiga e bola fúngica:", "Paciente con cavidad de TBC antigua y bola fúngica:"), o: [T("Aspergiloma", "Aspergiloma"), "ABPA", T("Aspergilose invasiva", "Aspergilosis invasora"), T("Mucormicose", "Mucormicosis")], c: 0, e: T("Coloniza a cavidade prévia.", "Coloniza la cavidad previa.") }
 ],
 termos: [["galactomanana", "galactomanano"], ["angioinvasão", "angioinvasión"], ["aspergiloma", "aspergiloma"], ["neutropenia", "neutropenia"]],
 erro: T("Achar que galactomanana é para Candida, ou trocar o ângulo das hifas com Mucorales.", "Creer que el galactomanano es para Candida, o confundir el ángulo de las hifas con Mucorales.")
 },
 {
 id: "fmuc", n: "5.9",
 nome: T("Mucormicose, Fusarium, hialo e feo-hifomicoses", "Mucormicosis, Fusarium, hialo y feohifomicosis"),
 curto: T("Mucor e outros mofos", "Mucor y otros mohos"),
 sub: T("Mofos angioinvasivos e necrosantes; Fusarium no neutropênico", "Mohos angioinvasores y necrosantes; Fusarium en el neutropénico"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Mucorales (Rhizopus o mais frequente): hifas largas cenocíticas em ângulo reto, crescem em horas, invadem vasos e necrosam. Rinocerebral (escara negra), pulmonar, digestiva, cutânea; mortalidade 70-100 %. Anfotericina ou posaconazol + cirurgia. Fusarium: neutropênico com nódulos de pele (~80 %), mortalidade ~90 %.", "Mucorales (Rhizopus el más frecuente): hifas anchas cenocíticas en ángulo recto, crecen en horas, invaden vasos y necrosan. Rinocerebral (escara negra), pulmonar, digestiva, cutánea; mortalidad 70-100 %. Anfotericina o posaconazol + cirugía. Fusarium: neutropénico con nódulos de piel (~80 %), mortalidad ~90 %."),
 resumo: [
 [T("Mucormicose", "Mucormicosis"), [
 T("Rhizopus arrhizus, Mucor, Lichtheimia, Rhizomucor. Colônias lanosas em 12-18 h; hifas largas, cenocíticas, em ângulo reto.", "Rhizopus arrhizus, Mucor, Lichtheimia, Rhizomucor. Colonias lanosas en 12-18 h; hifas anchas, cenocíticas, en ángulo recto."),
 T("Risco: corticoides, neoplasias hematológicas, mielossupressão, obras; diabetes com cetoacidose e ferro (conhecimento geral).", "Riesgo: corticoides, neoplasias hematológicas, mielosupresión, obras; diabetes con cetoacidosis y hierro (conocimiento general)."),
 T("Diagnóstico por direto e anatomia patológica (o cultivo rende pouco). Anfotericina B ou posaconazol + desbridamento; o voriconazol não serve.", "Diagnóstico por directo y AP (el cultivo rinde poco). Anfotericina B o posaconazol + desbridamiento; el voriconazol no sirve.")
 ]],
 [T("Fusarium e o resto", "Fusarium y el resto"), [
 T("Fusarium: água e solo; macroconídios curvos em banana e clamidósporos. Onicomicose, ceratite (lentes de contato), cateter e disseminada no neutropênico com lesões de pele.", "Fusarium: agua y suelo; macroconidios curvos en banana y clamidosporos. Onicomicosis, queratitis (lentes de contacto), catéter y diseminada en el neutropénico con lesiones de piel."),
 T("Hialo-hifomicose: hifas claras (Aspergillus, Fusarium, Penicillium). Feo-hifomicose: fungos demáceos de hifas escuras (Alternaria, Exophiala).", "Hialohifomicosis: hifas claras (Aspergillus, Fusarium, Penicillium). Feohifomicosis: hongos dematiáceos de hifas oscuras (Alternaria, Exophiala).")
 ]]
 ],
 memo: [
 [T("hifa larga, ângulo reto", "hifa ancha, ángulo recto"), ">", "Mucorales", ">", T("anfo + cirurgia", "anfo + cirugía")],
 [T("neutropênico + nódulos de pele", "neutropénico + nódulos de piel"), ">", "Fusarium"]
 ],
 mapa: { c: T("Mofos", "Mohos"), r: [
 { t: "Mucorales", f: [T("Rinocerebral", "Rinocerebral"), T("Anfo + cirurgia", "Anfo + cirugía")] },
 { t: "Fusarium", f: [T("Neutropênico", "Neutropénico"), T("Pele ~80 %", "Piel ~80 %")] },
 { t: T("Hialo", "Hialo"), f: [T("Hifas claras", "Hifas claras")] },
 { t: T("Feo", "Feo"), f: [T("Hifas escuras", "Hifas oscuras")] }
 ] },
 guiada: {
 q: T("Por que só antifúngico não basta na mucormicose?", "¿Por qué no alcanza con antifúngicos en la mucormicosis?"),
 dicas: [T("O que o fungo faz com os vasos?", "¿Qué hace el hongo con los vasos?"), T("O remédio chega ao tecido morto?", "¿El remedio llega al tejido muerto?")],
 r: T("É angioinvasiva e necrosante: o antifúngico não chega ao tecido necrótico. Precisa de cirurgia (desbridamento) + anfotericina B ou posaconazol.", "Es angioinvasora y necrosante: el antifúngico no llega al tejido muerto. Hace falta cirugía (desbridamiento) + anfotericina B o posaconazol.")
 },
 quiz: [
 { q: T("Neutropênico febril com nódulos cutâneos disseminados e hemocultivo com mofo:", "Neutropénico febril con nódulos cutáneos diseminados y hemocultivo con moho:"), o: [T("Fusariose disseminada", "Fusariosis diseminada"), T("Aspergiloma", "Aspergiloma"), T("Candidemia", "Candidemia"), T("Criptococose", "Criptococosis")], c: 0, e: T("Lesões de pele ~80 %, mortalidade ~90 %.", "Lesiones de piel ~80 %, mortalidad ~90 %.") },
 { q: T("Antifúngico que NÃO serve na mucormicose:", "Antifúngico que NO sirve en la mucormicosis:"), o: [T("Voriconazol", "Voriconazol"), T("Anfotericina B", "Anfotericina B"), T("Posaconazol", "Posaconazol"), T("Isavuconazol", "Isavuconazol")], c: 0, d: 1, e: T("Voriconazol serve para Aspergillus, não para Mucorales.", "El voriconazol sirve para Aspergillus, no para Mucorales.") }
 ],
 termos: [["cenocítica", "cenocítica"], ["desbridamento", "desbridamiento"], ["demáceo", "dematiáceo"], ["hialino", "hialino"]],
 erro: T("Dar voriconazol na mucormicose ou esquecer a cirurgia.", "Dar voriconazol en la mucormicosis u olvidar la cirugía.")
 }
 ];
 temas.forEach(t => { t.estudado = "2026-12-18"; });

 const C = (id, pq, eq, pr, er) => [id, 0, T(pq, eq), T(pr, er)];
 const cartoes = [
 C("fgen", "Como se classificam os fungos pela forma?", "¿Cómo se clasifican los hongos por su forma?", "Leveduras (unicelulares, gemação), mofos (hifas, micélio, conídios) e dimorfos (micélio a 25-28 °C, levedura a 37 °C).", "Levaduras (unicelulares, gemación), mohos (hifas, micelio, conidios) y dimorfos (micelio a 25-28 °C, levadura a 37 °C)."),
 C("fgen", "Hifa larga com poucos septos no direto: o que significa?", "Hifa ancha con pocos tabiques en el directo: ¿qué significa?", "Mucorales: resistentes a fluconazol, itraconazol, voriconazol e equinocandinas; usar anfotericina ou posaconazol.", "Mucorales: resistentes a fluconazol, itraconazol, voriconazol y equinocandinas; usar anfotericina o posaconazol."),
 C("fgen", "Padrão-ouro do diagnóstico micológico?", "¿Gold standard del diagnóstico micológico?", "O cultivo; completa-se com direto, histologia, biomarcadores e PCR.", "El cultivo; se completa con directo, histopatología, biomarcadores y PCR."),
 C("fgen", "β-D-glucano: o que é e limites?", "β-D-glucano: ¿qué es y qué límites tiene?", "Componente da parede de quase todos os fungos; pouco em Cryptococcus e Mucorales, muitos falsos positivos, não serve para monitorar.", "Componente de la pared de casi todos los hongos; poco en Cryptococcus y Mucorales, falsos positivos, no sirve para monitorear."),
 C("fsup", "Tinha negra x pitiríase versicolor.", "Tiña negra vs pitiriasis versicolor.", "Tinha negra: uma mácula marrom-negra palmar ou plantar sem escama (Hortaea). PV: muitas máculas com escama fina em zonas oleosas (Malassezia).", "Tiña negra: una mácula marrón-negra palmar o plantar sin escamas (Hortaea). PV: muchas máculas con escama fina en zonas grasas (Malassezia)."),
 C("fsup", "Em que micose se usa fita adesiva transparente?", "¿En qué micosis se usa la cinta transparente?", "Pitiríase versicolor; só microscopia, não cultivo.", "Pitiriasis versicolor; solo microscopía, no cultivo."),
 C("fsup", "Dermatófitos: quais são e como se classificam pelo hábitat?", "Dermatofitos: ¿cuáles son y cómo se clasifican por hábitat?", "Trichophyton, Microsporum, Epidermophyton (queratinofílicos); geofílicos, zoofílicos e antropofílicos.", "Trichophyton, Microsporum, Epidermophyton (queratinófilos); geófilos, zoófilos y antropófilos."),
 C("fsup", "Como preparar o paciente para amostra de unha?", "¿Cómo se prepara al paciente para muestra de uñas?", "Lavar com água e sal 3 vezes por dia nos 3 dias anteriores, não cortar, sem esmalte, sem antimicóticos 15 dias.", "Lavar con agua y sal 3 veces por día los 3 días previos, no cortar, sin esmalte, sin antimicóticos 15 días."),
 C("fsubc", "O que é uma micose de implantação?", "¿Qué es una micosis de implantación?", "Subcutânea por inoculação traumática de fungo do solo ou plantas; lenta, indolor, crônica, granulomatosa, sempre com lesão na pele.", "Subcutánea por inoculación traumática de un hongo del suelo o las plantas; lenta, indolora, crónica, granulomatosa, siempre con lesión en piel."),
 C("fsubc", "Forma mais frequente da esporotricose e como é?", "¿Forma más frecuente de esporotricosis y cómo se ve?", "Linfocutânea (75-90 %): cancro na inoculação e nódulos em fila pelo linfático.", "Linfocutánea (75-90 %): chancro en la inoculación y nódulos en fila por el linfático."),
 C("fsubc", "O que é patognomônico da cromoblastomicose?", "¿Qué es patognomónico de la cromoblastomicosis?", "Corpos escleróticos (muriformes ou fumagoides) no KOH ou na biópsia.", "Cuerpos escleróticos (muriformes o fumagoides) en el KOH o la biopsia."),
 C("fsubc", "Tríade do micetoma; eumicetoma x actinomicetoma.", "Tríada del micetoma; eumicetoma vs actinomicetoma.", "Tumor, fístulas e grãos. Eumicetoma: fungos (cirurgia + antifúngico). Actinomicetoma: bactérias (TMS e outros antibióticos).", "Tumoración, fístulas y granos. Eumicetoma: hongos (cirugía + antifúngico). Actinomicetoma: bacterias (TMS y otros ATB)."),
 C("fend", "O que é um dimorfo e por que importa no laboratório?", "¿Qué es un dimorfo y por qué importa en el laboratorio?", "Micélio a 25-28 °C, levedura a 37 °C. Cultiva-se nas duas; a forma micelial é a infectante: biossegurança.", "Micelio a 25-28 °C, levadura a 37 °C. Se cultiva a las dos; la forma micelial es la infectante: bioseguridad."),
 C("fend", "Por que a paracoccidioidomicose quase não aparece em mulheres?", "¿Por qué la paracoccidioidomicosis casi no se ve en mujeres?", "O estradiol bloqueia a passagem de micélio para levedura.", "El estradiol bloquea la transformación de micelio a levadura."),
 C("fend", "O que se vê no tecido em cada endêmica?", "¿Qué se ve en el tejido en cada endémica?", "Histoplasma: leveduras pequenas no macrófago. Paracoccidioides: roda de leme. Coccidioides: esférulas com endósporos. Blastomyces: um broto de base larga.", "Histoplasma: levaduras pequeñas en macrófagos. Paracoccidioides: rueda de timón. Coccidioides: esférulas con endosporas. Blastomyces: un brote de base ancha."),
 C("fend", "Onde cada endêmica está na Argentina?", "¿Dónde es endémica cada una en Argentina?", "Histoplasma: planície do Rio da Prata. Paracoccidioides: nordeste. Coccidioides: pré-cordilheira árida do oeste.", "Histoplasma: llanura del Río de la Plata. Paracoccidioides: noreste. Coccidioides: precordillera árida del oeste."),
 C("fcand", "Sítios de impacto mais frequentes da candidíase invasiva?", "¿Sitios de impacto más frecuentes de la candidiasis invasiva?", "Olho (fundo de olho) e abdome-rim (imagem abdominorrenal); também fígado e baço, coração, osso.", "Ojo (fondo de ojo) y abdomen-riñón (imagen abdominorrenal); también hígado y bazo, corazón, hueso."),
 C("fcand", "5 fatores de risco de candidemia.", "5 factores de riesgo de candidemia.", "CVC, nutrição parenteral, antibiótico amplo prolongado, cirurgia recente, internação longa.", "CVC, nutrición parenteral, ATB de amplio espectro prolongado, cirugía reciente, internación prolongada."),
 C("fcand", "Candida no escarro ou aspirado traqueal significa?", "¿Candida en esputo o aspirado traqueal significa?", "Colonização; não indica pneumonia por Candida.", "Colonización; no indica neumonía por Candida."),
 C("fcand", "Espécies de Candida que respondem pior aos triazóis?", "¿Especies de Candida que responden peor a los triazoles?", "C. glabrata e C. krusei.", "C. glabrata y C. krusei."),
 C("fcrip", "Como se diagnostica a meningite por criptococo?", "¿Cómo se diagnostica la meningitis por criptococo?", "LCR com pressão de abertura, tinta da China, cultivo sem cicloheximida e antígeno capsular no LCR e soro; hemocultivos.", "LCR con presión de apertura, tinta china, cultivo sin cicloheximida y antígeno capsular en LCR y suero; hemocultivos."),
 C("fcrip", "Efeito prozona no antígeno de criptococo?", "¿Efecto prozona en el antígeno de criptococo?", "Com muitíssimo antígeno a prova dá falso negativo; diluindo 1:2 fica positiva.", "Con muchísimo antígeno la prueba da falso negativo; diluyendo 1:2 se vuelve positiva."),
 C("fcrip", "Principal fator de virulência do Cryptococcus?", "¿Principal factor de virulencia de Cryptococcus?", "Cápsula de polissacarídeos (glucuronoxilomanana): impede a fagocitose. Também melanina e urease.", "Cápsula de polisacáridos (glucuronoxilomanano): impide la fagocitosis. También melanina y ureasa."),
 C("fcrip", "Tratamento da meningite criptocócica.", "Tratamiento de la meningitis criptocócica.", "Indução com anfotericina B + flucitosina, depois fluconazol oral; controle com cultivo de LCR negativo.", "Inducción con anfotericina B + flucitosina, luego fluconazol oral; control con cultivo de LCR negativo."),
 C("fpneu", "Por que Pneumocystis não se trata com azóis nem anfotericina?", "¿Por qué Pneumocystis no se trata con azoles ni anfotericina?", "A membrana não tem ergosterol (tem colesterol). Trata-se com TMP-SMX.", "Su membrana no tiene ergosterol (tiene colesterol). Se trata con TMP-SMX."),
 C("fpneu", "Como se diagnostica a PCP?", "¿Cómo se diagnostica la PCP?", "Clínica + LDH alta + vidro fosco e BAL com prata (cistos), IF ou PCR; não se cultiva.", "Clínica + LDH alta + vidrio esmerilado y BAL con plata (quistes), IF o PCR; no se cultiva."),
 C("fpneu", "PCP com HIV x sem HIV.", "PCP con VIH vs sin VIH.", "HIV: subaguda, hipoxemia leve, muitos cistos. Sem HIV: aguda, mais grave, poucos cistos, mais mortalidade.", "VIH: subaguda, hipoxemia leve, muchos quistes. Sin VIH: aguda, más grave, pocos quistes, más mortalidad."),
 C("fpneu", "A quem se indica profilaxia de PCP e com quê?", "¿A quién se indica profilaxis de PCP y con qué?", "HIV com CD4 <200, corticoide >20 mg/dia ≥1 mês com neoplasia, mielossupressão, transplantes; TMP-SMX.", "VIH con CD4 <200, corticoides >20 mg/día ≥1 mes con neoplasia, mielosupresión, trasplantes; TMP-SMX."),
 C("fasp", "O que são as galactomananas?", "¿Qué son los galactomananos?", "Polissacarídeos da parede do Aspergillus liberados quando cresce; ELISA em soro e BAL para diagnóstico e seguimento.", "Polisacáridos de la pared de Aspergillus liberados al crecer; ELISA en suero y BAL para diagnóstico y seguimiento."),
 C("fasp", "IFI provada x possível.", "IFI probada vs posible.", "Provada: fungo em tecido estéril. Possível: hospedeiro de risco + clínica, sem evidência micológica.", "Probada: hongo en tejido estéril. Posible: huésped de riesgo + clínica, sin evidencia micológica."),
 C("fasp", "4 formas clínicas de aspergilose.", "4 formas clínicas de aspergilosis.", "ABPA, sinusite alérgica, aspergiloma e aspergilose invasiva.", "ABPA, sinusitis alérgica, aspergiloma y aspergilosis invasora."),
 C("fasp", "Como se vê Aspergillus no tecido?", "¿Cómo se ve Aspergillus en el tejido?", "Hifas hialinas, septadas, ramificadas em ângulo agudo, que invadem vasos.", "Hifas hialinas, tabicadas, ramificadas en ángulo agudo, que invaden vasos."),
 C("fmuc", "Aspergillus x Mucorales no tecido.", "Aspergillus vs Mucorales en el tejido.", "Aspergillus: hifas finas, septadas, ângulo agudo. Mucorales: hifas largas, cenocíticas, ângulo reto.", "Aspergillus: hifas finas, tabicadas, ángulo agudo. Mucorales: hifas anchas, cenocíticas, ángulo recto."),
 C("fmuc", "Formas clínicas da mucormicose.", "Formas clínicas de la mucormicosis.", "Rinocerebral, pulmonar, digestiva e cutânea.", "Rinocerebral, pulmonar, digestiva y cutánea."),
 C("fmuc", "Por que não basta antifúngico na mucormicose?", "¿Por qué no alcanza con antifúngicos en la mucormicosis?", "É angioinvasiva e necrosante: o remédio não chega ao tecido morto; cirurgia + anfotericina B ou posaconazol.", "Es angioinvasora y necrosante: el remedio no llega al tejido muerto; cirugía + anfotericina B o posaconazol."),
 C("fmuc", "Neutropênico febril com nódulos de pele disseminados e mofo no hemocultivo.", "Neutropénico febril con nódulos de piel diseminados y moho en el hemocultivo.", "Fusariose disseminada (pele ~80 %, mortalidade ~90 %).", "Fusariosis diseminada (piel ~80 %, mortalidad ~90 %)."),
 C("fmuc", "Hialo-hifomicose x feo-hifomicose.", "Hialohifomicosis vs feohifomicosis.", "Hialo: hifas claras. Feo: fungos demáceos de hifas pigmentadas escuras.", "Hialo: hifas claras. Feo: hongos dematiáceos de hifas pigmentadas oscuras."),
 C("fmuc", "Como se reconhece Fusarium no cultivo?", "¿Cómo se reconoce Fusarium en el cultivo?", "Macroconídios curvos em banana ou canoa, septados, e clamidósporos.", "Macroconidios curvos en banana o canoa, tabicados, y clamidosporos.")
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "fungos",
 nome: T("Fungos", "Hongos"),
 curto: T("Fungos", "Hongos"),
 fonte: T("Atlas de fungos da Raquel (18/12/2026)", "Atlas de hongos de Raquel (18/12/2026)"),
 temas,
 pendentes: [
 T("O atlas marca para conferir: tratamento oral da tinha capitis e da onicomicose, impacto da Candida fora de olho e rim, retirada do CVC, punções de alívio no criptococo, doses de TMP-SMX e corticoide na PCP, cortes da galactomanana, fatores de risco e escara da mucormicose, sensibilidade do Fusarium e o tratamento das endêmicas.", "El atlas marca para confirmar: tratamiento oral de tiña capitis y onicomicosis, impacto de Candida fuera de ojo y riñón, retiro del CVC, punciones evacuadoras en criptococo, dosis de TMP-SMX y corticoides en PCP, cortes del galactomanano, factores de riesgo y escara de la mucormicosis, sensibilidad de Fusarium y el tratamiento de las endémicas.")
 ],
 nota: null
 }
 };
});
