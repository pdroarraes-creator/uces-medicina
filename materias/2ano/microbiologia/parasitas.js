/* Microbiologia (2º ano), unidade Parasitas e helmintos. Criado em 20/12/2026 pelo Claude do Pedro.
 Fonte: o "Atlas de parásitos y helmintos" da Raquel (página paginas/microbiologia/parasitos-helmintos.html, versão de 18/12), temas gen, pin, tri, mal, cha, tox, lei, nem, ces, tre e art.
 Tratamentos que o atlas diz que não estão nas aulas vão como conhecimento geral. Leishmaniose inteira é conhecimento geral.
 Final oral: 21/12/2026 às 16:00. Cartões: só acrescentar no fim, nunca reordenar. Segundo número do cartão: 0 = revisão. */
window.registrarUnidade("microbiologia", "parasitas", 5.6, (T, U, H) => {
 const { tabela, v } = H;
 const B = x => Array.isArray(x) ? T(x[0], x[1]) : x;
 const tb = (tit, cols, linhas, nota) => () => tabela(B(tit), cols.map(B), linhas.map(l => [B(l[0]), ...l.slice(1).map(c => v.tx(B(c)))]),
 T("Cubra tudo e diga cada casa antes de tocar.", "Cubrí todo y decí cada casilla antes de tocar."), nota ? B(nota) : null, T("Do atlas de parasitas da Raquel. ", "Del atlas de parásitos de Raquel. ") + H.AVISO);
 const ATLAS = T("Do atlas de parasitas da Raquel (aulas de 2026). Tratamentos que não estão nas aulas são conhecimento geral: conferir com o livro ou a professora.", "Del atlas de parásitos de Raquel (clases 2026). Los tratamientos que no están en las clases son conocimiento general: confirmar con el libro o la profesora.");

 const figuras = {
 paClass: tb(["Os parasitas em três grupos", "Los parásitos en tres grupos"], [["Grupo", "Grupo"], ["Subgrupos", "Subgrupos"], ["Exemplo", "Ejemplo"]], [
 [["Protozoários", "Protozoos"], ["amebas, flagelados, ciliados, esporozoários", "amebas, flagelados, ciliados, esporozoarios"], "E. histolytica, Giardia, Balantidium, Plasmodium"],
 [["Helmintos", "Helmintos"], ["nematódeos, cestódeos, trematódeos", "nematodos, cestodes, trematodes"], "Ascaris, Taenia, Fasciola"],
 [["Artrópodes", "Artrópodos"], ["ácaros, insetos", "ácaros, insectos"], "Sarcoptes scabiei, Pediculus"]
 ]),
 paIntest: tb(["Protozoários intestinais", "Protozoos intestinales"], [["Agente", "Agente"], ["Quadro", "Cuadro"], ["Pista do laboratório", "Pista del laboratorio"]], [
 ["E. histolytica", ["colite, disenteria, abscesso hepático", "colitis, disentería, absceso hepático"], ["quiste de 4 núcleos = histolytica/dispar; antígeno ou PCR separa", "quiste de 4 núcleos = histolytica/dispar; antígeno o PCR separa"]],
 ["Giardia", ["diarreia aquosa fétida, esteatorreia, má absorção", "diarrea acuosa fétida, esteatorrea, malabsorción"], ["3 a 6 amostras; Lugol; antígeno; Entero-Test", "3 a 6 muestras; Lugol; antígeno; Entero-Test"]],
 ["Balantidium coli", ["disenteria como a amebiana; porco", "disentería como la amebiana; cerdo"], ["o maior protozoário, único ciliado patogênico", "el protozoo más grande, único ciliado patógeno"]],
 [["Coccídios", "Coccidios"], ["diarreia autolimitada; grave no imunocomprometido", "diarrea autolimitada; grave en inmunocomprometidos"], ["Kinyoun (álcool-ácido resistentes)", "Kinyoun (ácido-alcohol resistentes)"]]
 ]),
 paMalTx: tb(["Malária: tratamento por espécie", "Paludismo: tratamiento por especie"], [["Situação", "Situación"], ["Tratamento", "Tratamiento"]], [
 [["Falciparum não complicada", "Falciparum no complicado"], ["arteméter-lumefantrina (6 doses em 3 dias)", "artemeter-lumefantrina (6 dosis en 3 días)"]],
 [["Vivax e ovale", "Vivax y ovale"], ["cloroquina 3 dias + primaquina 14 dias (hipnozoítos; ver G6PD)", "cloroquina 3 días + primaquina 14 días (hipnozoítos; ver G6PD)"]],
 [["Malariae e knowlesi", "Malariae y knowlesi"], ["só cloroquina", "solo cloroquina"]],
 [["Grave (parasitemia >2,5 %)", "Grave (parasitemia >2,5 %)"], ["artesunato IV em UTI", "artesunato IV en UCI"]]
 ]),
 paToxo: tb(["Toxoplasmose na gestante: IgG e IgM no mesmo soro", "Toxoplasmosis en la gestante: IgG e IgM en el mismo suero"], ["IgG", "IgM", ["Conduta", "Conducta"]], [
 ["−", "−", ["suscetível: IgM mensal e prevenção", "susceptible: IgM mensual y prevención"]],
 ["+", "−", ["infecção anterior", "infección anterior"]],
 ["+", "+", ["antes da semana 16: avidez (baixa = recente, espiramicina); depois: amniocentese, eco e espiramicina", "antes de la semana 16: avidez (baja = reciente, espiramicina); después: amniocentesis, eco y espiramicina"]]
 ]),
 paNem: tb(["Nematódeos intestinais", "Nematodos intestinales"], [["Verme", "Gusano"], ["Entrada", "Entrada"], ["Marca", "Marca"]], [
 ["Enterobius", ["boca (ânus-mão-boca)", "boca (ano-mano-boca)"], ["prurido anal noturno; fita de Graham", "prurito anal nocturno; test de Graham"]],
 ["Ascaris", ["boca (ovo)", "boca (huevo)"], ["ciclo de Loos, síndrome de Löffler, obstrução", "ciclo de Loos, síndrome de Löffler, obstrucción"]],
 [["Ancilostomídeos", "Uncinarias"], ["pele (larva L3)", "piel (larva L3)"], ["anemia ferropriva", "anemia ferropénica"]],
 ["Strongyloides", ["pele (larva L3)", "piel (larva L3)"], ["autoinfecção; hiperinfecção com corticoide; Baermann", "autoinfección; hiperinfección con corticoides; Baermann"]],
 ["Trichuris", ["boca (ovo em barril)", "boca (huevo en barril)"], ["disenteria, prolapso retal", "disentería, prolapso rectal"]]
 ]),
 paCest: tb(["Cestódeos", "Cestodes"], [["Verme", "Gusano"], ["Como pega", "Cómo se adquiere"], ["Marca", "Marca"]], [
 ["T. saginata", ["carne de vaca crua com cisticercos", "carne vacuna cruda con cisticercos"], ["proglotes saem sozinhas, >12 ramas", "proglótides salen solas, >12 ramas"]],
 ["T. solium", ["carne de porco crua (tênia) ou ovos (cisticercose)", "carne de cerdo cruda (tenia) o huevos (cisticercosis)"], ["neurocisticercose: epilepsia", "neurocisticercosis: epilepsia"]],
 ["H. nana", ["ovos, autoinfecção", "huevos, autoinfección"], ["o cestódeo mais comum, crianças", "el cestode más común, niños"]],
 ["E. granulosus", ["ovos do cão", "huevos del perro"], ["cisto hidático; NUNCA puncionar", "quiste hidatídico; NUNCA punzar"]],
 ["D. latum", ["peixe de lago cru (Patagônia)", "pescado de lago crudo (Patagonia)"], ["déficit de B12", "déficit de B12"]]
 ])
 };

 const temas = [
 {
 id: "pgen", n: "6.1",
 nome: T("Generalidades e diagnóstico parasitológico", "Generalidades y diagnóstico parasitológico"),
 curto: T("Generalidades", "Generalidades"),
 sub: T("Classificação, hospedeiros, vias de transmissão e coproparasitológico", "Clasificación, hospederos, vías de transmisión y coproparasitológico"),
 figuras: ["paClass"],
 aviso: ATLAS,
 chave: T("Protozoários, helmintos e artrópodes. Definitivo = adulto ou reprodução sexuada; intermediário = larva ou assexuada. Coproparasitológico seriado porque a eliminação é intermitente; Ritchie é o método de concentração de referência. Eosinofilia = helminto com fase tecidual (Th2).", "Protozoos, helmintos y artrópodos. Definitivo = adulto o reproducción sexual; intermediario = larva o asexual. Coproparasitológico seriado porque la eliminación es intermitente; Ritchie es el método de concentración de referencia. Eosinofilia = helminto con fase tisular (Th2)."),
 resumo: [
 [T("Classificar", "Clasificar"), [
 T("Protozoários: amebas (Entamoeba), flagelados (Giardia, Trichomonas), ciliados (Balantidium) e esporozoários (Plasmodium, Toxoplasma, Cryptosporidium).", "Protozoos: amebas (Entamoeba), flagelados (Giardia, Trichomonas), ciliados (Balantidium) y esporozoarios (Plasmodium, Toxoplasma, Cryptosporidium)."),
 T("Helmintos: nematódeos (cilíndricos, sexos separados), cestódeos (segmentados, hermafroditas, sem tubo digestivo) e trematódeos (folha, exceto Schistosoma).", "Helmintos: nematodos (cilíndricos, sexos separados), cestodes (segmentados, hermafroditas, sin tubo digestivo) y trematodes (foliáceos, salvo Schistosoma)."),
 T("Hospedeiros: definitivo, intermediário, acidental, paratênico (leva a larva sem desenvolver) e vicariante (humano na hidatidose).", "Hospederos: definitivo, intermediario, accidental, paraténico (lleva la larva sin desarrollarse) y vicariante (humano en la hidatidosis).")
 ]],
 [T("Diagnóstico", "Diagnóstico"), [
 T("Fezes seriadas em dias diferentes, em frasco com formol (amebas: 3 amostras em ~10 dias; Giardia: 3 a 6). Exceção: Enterobius (Graham).", "Heces seriadas en días distintos, en frasco con formol (amebas: 3 muestras en ~10 días; Giardia: 3 a 6). Excepción: Enterobius (Graham)."),
 T("Ritchie (formol-éter), Kato-Katz (conta ovos), Baermann e ágar (Strongyloides), colorações (tricrômica, Kinyoun), antígenos, sorologia, PCR.", "Ritchie (formol-éter), Kato-Katz (cuenta huevos), Baermann y agar (Strongyloides), coloraciones (tricrómica, Kinyoun), antígenos, serología, PCR.")
 ]]
 ],
 memo: [
 [T("eliminação intermitente", "eliminación intermitente"), ">", T("coproparasitológico seriado", "coproparasitológico seriado")],
 [T("eosinofilia", "eosinofilia"), ">", T("helminto em migração", "helminto en migración"), ">", "Th2, IL-5"]
 ],
 mapa: { c: T("Parasitas", "Parásitos"), r: [
 { t: T("Protozoários", "Protozoos"), f: [T("Amebas, flagelados", "Amebas, flagelados"), T("Ciliados, esporozoários", "Ciliados, esporozoarios")] },
 { t: T("Helmintos", "Helmintos"), f: [T("Nematódeos", "Nematodos"), T("Cestódeos, trematódeos", "Cestodes, trematodes")] },
 { t: T("Artrópodes", "Artrópodos"), f: [T("Sarna, piolhos", "Sarna, piojos")] },
 { t: T("Laboratório", "Laboratorio"), f: [T("Seriado, Ritchie", "Seriado, Ritchie"), "Graham"] }
 ] },
 guiada: {
 q: T("Por que o coproparasitológico se pede seriado e não uma amostra só?", "¿Por qué el coproparasitológico se pide seriado y no una sola muestra?"),
 dicas: [T("Os parasitas saem nas fezes todo dia igual?", "¿Los parásitos salen en las heces todos los días igual?"), T("O que acontece se a única amostra cai num dia sem eliminação?", "¿Qué pasa si la única muestra cae en un día sin eliminación?")],
 r: T("Porque muitos parasitas se eliminam de forma intermitente; uma amostra só pode dar falso negativo. Por isso várias amostras em dias diferentes, em frasco com formol.", "Porque muchos parásitos se eliminan de forma intermitente; una muestra sola puede dar falso negativo. Por eso varias muestras en días distintos, en frasco con formol.")
 },
 quiz: [
 { q: T("Hospedeiro definitivo é o que alberga:", "El hospedero definitivo es el que alberga:"), o: [T("O adulto ou a reprodução sexuada", "El adulto o la reproducción sexual"), T("A larva", "La larva"), T("Só os ovos", "Solo los huevos"), T("Nenhuma forma", "Ninguna forma")], c: 0, e: T("O intermediário alberga larvas ou a reprodução assexuada.", "El intermediario alberga larvas o la reproducción asexual.") },
 { q: T("Único ciliado patogênico:", "Único ciliado patógeno:"), o: ["Balantidium coli", "Giardia", "Trichomonas", "Entamoeba coli"], c: 0, e: T("Também o maior protozoário.", "También el protozoo más grande.") }
 ],
 termos: [["hospedeiro", "hospedero"], ["coproparasitológico", "coproparasitológico"], ["helminto", "helminto"], ["eosinofilia", "eosinofilia"]],
 erro: T("Trocar definitivo com intermediário ou pedir uma amostra só de fezes.", "Confundir definitivo con intermediario o pedir una sola muestra de heces.")
 },
 {
 id: "pint", n: "6.2",
 nome: T("Protozoários intestinais", "Protozoos intestinales"),
 curto: T("Protozoários intestinais", "Protozoos intestinales"),
 sub: T("Amebíase, giardíase, balantidíase e coccídios", "Amebiasis, giardiasis, balantidiasis y coccidios"),
 figuras: ["paIntest"],
 aviso: ATLAS,
 chave: T("Todos por fecalismo, diagnóstico com fezes seriadas. E. histolytica é a única ameba patogênica; o microscópio não a separa de E. dispar. Metade dos abscessos hepáticos não tem diarreia prévia. Giardia: má absorção (B12, folato). Cryptosporidium: Kinyoun.", "Todos por fecalismo, diagnóstico con heces seriadas. E. histolytica es la única ameba patógena; el microscopio no la separa de E. dispar. La mitad de los abscesos hepáticos no tiene diarrea previa. Giardia: malabsorción (B12, fólico). Cryptosporidium: Kinyoun."),
 resumo: [
 [T("Amebíase", "Amebiasis"), [
 T("Cisto maduro de 4 núcleos. Formas: luminal (portador), invasiva intestinal (colite, úlceras em botão de camisa) e extraintestinal (abscesso hepático; 50 % sem antecedente intestinal).", "Quiste maduro de 4 núcleos. Formas: luminal (portador), invasiva intestinal (colitis, úlceras en botella) y extraintestinal (absceso hepático; 50 % sin antecedente intestinal)."),
 T("Informe: 'cisto compatível com E. histolytica/E. dispar'. Antígeno (ELISA >95 %) ou PCR separa; sorologia ~99 % no abscesso.", "Informe: 'quiste compatible con E. histolytica/E. dispar'. Antígeno (ELISA >95 %) o PCR separa; serología ~99 % en el absceso.")
 ]],
 [T("Giardia, Balantidium, coccídios", "Giardia, Balantidium, coccidios"), [
 T("Giardia: trofozoíto em pera com 2 núcleos e disco ventral; 40-60 % assintomáticos; aguda aquosa fétida sem sangue; crônica com esteatorreia e má absorção.", "Giardia: trofozoíto piriforme con 2 núcleos y disco ventral; 40-60 % asintomáticos; aguda acuosa fétida sin sangre; crónica con esteatorrea y malabsorción."),
 T("Balantidium: porco; disenteria como a amebiana; cuidado com células ciliadas respiratórias (falso positivo).", "Balantidium: cerdo; disentería como la amebiana; ojo con células ciliadas respiratorias (falso positivo)."),
 T("Cryptosporidium (marcador de SIDA), Cyclospora (framboesas, coentro) e Cystoisospora: autolimitada em sadios, grave no imunocomprometido; Kinyoun.", "Cryptosporidium (marcador de SIDA), Cyclospora (frambuesas, cilantro) y Cystoisospora: autolimitada en sanos, grave en inmunocomprometidos; Kinyoun.")
 ]]
 ],
 memo: [
 [T("cisto de 4 núcleos", "quiste de 4 núcleos"), ">", T("histolytica/dispar", "histolytica/dispar"), ">", T("antígeno ou PCR separa", "antígeno o PCR separa")],
 ["Cryptosporidium", ">", "Kinyoun"]
 ],
 mapa: { c: T("Intestino", "Intestino"), r: [
 { t: T("Ameba", "Ameba"), f: [T("Colite, abscesso", "Colitis, absceso"), T("Antígeno separa", "Antígeno separa")] },
 { t: "Giardia", f: [T("Má absorção", "Malabsorción"), T("3 a 6 amostras", "3 a 6 muestras")] },
 { t: "Balantidium", f: [T("Porco", "Cerdo"), T("Disenteria", "Disentería")] },
 { t: T("Coccídios", "Coccidios"), f: [T("SIDA", "SIDA"), "Kinyoun"] }
 ] },
 guiada: {
 q: T("Paciente com abscesso hepático e sem diarreia prévia. Dá para descartar amebíase?", "Paciente con absceso hepático y sin diarrea previa. ¿Descartás amebiasis?"),
 dicas: [T("Quantos abscessos têm antecedente intestinal?", "¿Cuántos abscesos tienen antecedente intestinal?"), T("Que exame tem ~99 % no abscesso?", "¿Qué examen rinde ~99 % en el absceso?")],
 r: T("Não: metade dos abscessos não tem antecedente intestinal. Pedir sorologia (~99 %) e imagem.", "No: la mitad de los abscesos no tiene antecedente intestinal. Se pide serología (~99 %) e imagen.")
 },
 quiz: [
 { q: T("Por que a giardíase crônica dá anemia?", "¿Por qué la giardiasis crónica da anemia?"), o: [T("Má absorção de B12 e ácido fólico", "Malabsorción de B12 y ácido fólico"), T("Sangramento intestinal", "Sangrado intestinal"), T("Hemólise", "Hemólisis"), T("Toxina medular", "Toxina medular")], c: 0, e: T("Além das vitaminas lipossolúveis.", "Además de las vitaminas liposolubles.") },
 { q: T("Coloração para Cryptosporidium:", "Tinción para Cryptosporidium:"), o: [T("Kinyoun (Ziehl-Neelsen modificada)", "Kinyoun (Ziehl-Neelsen modificada)"), "Gram", T("Tinta da China", "Tinta china"), "Lugol"], c: 0, e: T("Oocistos álcool-ácido resistentes.", "Ooquistes ácido-alcohol resistentes.") }
 ],
 termos: [["cisto", "quiste"], ["trofozoíto", "trofozoíto"], ["disenteria", "disentería"], ["má absorção", "malabsorción"]],
 erro: T("Informar E. histolytica só pelo microscópio ou descartar amebíase por falta de diarreia.", "Informar E. histolytica solo por microscopía o descartar amebiasis por falta de diarrea.")
 },
 {
 id: "ptri", n: "6.3",
 nome: T("Trichomonas vaginalis", "Trichomonas vaginalis"),
 curto: "Trichomonas",
 sub: T("A ITS não viral curável mais frequente; só existe como trofozoíto", "La ITS no viral curable más frecuente; solo existe como trofozoíto"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Flagelado sem cisto: não refrigerar, olhar em menos de 1 hora (motilidade aos saltos). Fluxo espumoso amarelo-esverdeado, pH >4,5, colo em morango. Cultivo é o padrão-ouro, PCR a mais sensível. Metronidazol e tratar o parceiro, sem álcool.", "Flagelado sin quiste: no refrigerar, mirar en menos de 1 hora (motilidad a saltos). Flujo espumoso amarillo-verdoso, pH >4,5, cuello en fresa. Cultivo estándar de oro, PCR la más sensible. Metronidazol y tratar a la pareja, sin alcohol."),
 resumo: [
 [T("Doença", "Enfermedad"), [
 T("Vive em vagina, uretra e próstata; só humano. Consome glicogênio, caem os lactobacilos e o pH sobe para 5-7,5.", "Vive en vagina, uretra y próstata; solo humano. Consume glucógeno, caen los lactobacilos y el pH sube a 5-7,5."),
 T("Mulher: fluxo abundante, espumoso, fétido, prurido, colo em morango. Complicações: ruptura prematura de membranas, parto prematuro, cofator de HIV. Homem: quase sempre assintomático (reservatório).", "Mujer: flujo copioso, espumoso, fétido, prurito, cuello en fresa. Complicaciones: rotura prematura de membranas, parto prematuro, cofactor de VIH. Varón: casi siempre asintomático (reservorio).")
 ]],
 [T("Laboratório e tratamento", "Laboratorio y tratamiento"), [
 T("48 h de abstinência, sem duchas nem óvulos; espéculo sem lubrificante; soro fisiológico a 37 °C; nunca refrigerar; olhar em <1 h.", "48 h de abstinencia, sin higiene interna ni óvulos; espéculo sin lubricante; solución fisiológica a 37 °C; nunca refrigerar; mirar en <1 h."),
 T("Fresco 50-70 %, cultivo >80 % (padrão-ouro), antígeno 82-95 %, PCR 85-100 %.", "Fresco 50-70 %, cultivo >80 % (estándar de oro), antígeno 82-95 %, PCR 85-100 %."),
 T("Metronidazol 500 mg a cada 12 h por 7 dias ou 2 g dose única; sem álcool; tratar o parceiro.", "Metronidazol 500 mg cada 12 h por 7 días o 2 g dosis única; sin alcohol; tratar a la pareja.")
 ]]
 ],
 memo: [
 [T("sem cisto", "sin quiste"), ">", T("não refrigerar", "no refrigerar"), ">", T("olhar em <1 h", "mirar en <1 h")]
 ],
 mapa: { c: "Trichomonas", r: [
 { t: T("Clínica", "Clínica"), f: [T("Fluxo espumoso", "Flujo espumoso"), T("Colo em morango", "Cuello en fresa")] },
 { t: T("Amostra", "Muestra"), f: [T("Sem geladeira", "Sin heladera"), "<1 h"] },
 { t: T("Tratar", "Tratar"), f: [T("Metronidazol", "Metronidazol"), T("Parceiro", "Pareja")] }
 ] },
 guiada: {
 q: T("Por que a amostra para Trichomonas não vai para a geladeira?", "¿Por qué la muestra de Trichomonas no va a la heladera?"),
 dicas: [T("O que se vê no exame a fresco?", "¿Qué se ve en el examen en fresco?"), T("Ela tem forma de resistência?", "¿Tiene forma de resistencia?")],
 r: T("O diagnóstico a fresco se baseia na motilidade do trofozoíto; com frio ele para de se mexer e não sobrevive fora (não tem cisto).", "El diagnóstico en fresco se basa en ver la motilidad del trofozoíto; con el frío deja de moverse y no sobrevive afuera (no tiene quiste).")
 },
 quiz: [
 { q: T("Sinal muito específico de tricomoníase:", "Signo muy específico de tricomoniasis:"), o: [T("Colo em morango", "Cuello en fresa"), T("Clue cells", "Clue cells"), T("Grumos de leite coalhado", "Grumos de leche cortada"), T("Cancro duro", "Chancro duro")], c: 0, e: T("Colpite macular.", "Colpitis macular.") },
 { q: T("Método mais sensível para Trichomonas:", "Método más sensible para Trichomonas:"), o: ["PCR", T("Exame a fresco", "Fresco"), "Giemsa", "Gram"], c: 0, e: T("PCR 85-100 %; o cultivo é o padrão-ouro clássico.", "PCR 85-100 %; el cultivo es el estándar de oro clásico.") }
 ],
 termos: [["trofozoíto", "trofozoíto"], ["colpite", "colpitis"], ["flagelado", "flagelado"]],
 erro: T("Refrigerar a amostra ou esquecer de tratar o parceiro.", "Refrigerar la muestra u olvidar tratar a la pareja.")
 },
 {
 id: "pmal", n: "6.4",
 nome: T("Malária (Plasmodium)", "Paludismo (Plasmodium)"),
 curto: T("Malária", "Paludismo"),
 sub: T("Anopheles fêmea, ciclo, falciparum grave, gota espessa e tratamento", "Anopheles hembra, ciclo, falciparum grave, gota gruesa y tratamiento"),
 figuras: ["paMalTx"],
 aviso: ATLAS,
 chave: T("Anopheles fêmea (hospedeiro definitivo). Gota espessa + esfregaço com Giemsa = padrão-ouro; se negativo, repetir a cada 8-12 h, 3 vezes. Falciparum: citoaderência (PfEMP1) → malária cerebral. Vivax e ovale: hipnozoítos → primaquina. Argentina livre desde 2019.", "Anopheles hembra (hospedero definitivo). Gota gruesa + frotis con Giemsa = estándar de oro; si es negativa, repetir cada 8-12 h, 3 veces. Falciparum: citoadherencia (PfEMP1) → malaria cerebral. Vivax y ovale: hipnozoítos → primaquina. Argentina libre desde 2019."),
 resumo: [
 [T("Agente e ciclo", "Agente y ciclo"), [
 T("P. falciparum, vivax, ovale, malariae e knowlesi. 90 % das mortes na África; Argentina sem casos autóctones desde 2010, certificada livre em 2019.", "P. falciparum, vivax, ovale, malariae y knowlesi. 90 % de las muertes en África; Argentina sin casos autóctonos desde 2010, certificada libre en 2019."),
 T("Esporozoítos → fígado (hipnozoítos em vivax e ovale) → merozoítos → ciclo eritrocítico → gametócitos que o mosquito leva.", "Esporozoítos → hígado (hipnozoítos en vivax y ovale) → merozoítos → ciclo eritrocítico → gametocitos que toma el mosquito."),
 T("Falciparum: knobs com PfEMP1, sequestro e rosetas → malária cerebral. Duffy negativo protege do vivax.", "Falciparum: knobs con PfEMP1, secuestro y rosetas → malaria cerebral. Duffy negativo protege de vivax.")
 ]],
 [T("Clínica e diagnóstico", "Clínica y diagnóstico"), [
 T("Febre em paroxismos (calafrio, calor, suor), anemia, plaquetopenia. Complicações: cerebral, anemia grave, falha renal, febre de águas negras.", "Fiebre en paroxismos (escalofrío, calor, sudoración), anemia, trombocitopenia. Complicaciones: cerebral, anemia grave, insuficiencia renal, fiebre de aguas negras."),
 T("Gota espessa (a mais sensível) e esfregaço (espécie e % de parasitemia). Testes rápidos não servem para seguimento. Sorologia não serve no agudo.", "Gota gruesa (la más sensible) y frotis (especie y % de parasitemia). Los TDR no sirven para seguimiento. La serología no sirve en el agudo."),
 T("Prevenção: mosquiteiros com inseticida, fumigação; quimioprofilaxia com doxiciclina (não em <8 anos, gravidez, lactação).", "Prevención: mosquiteros con insecticida, fumigación; quimioprofilaxis con doxiciclina (no en <8 años, embarazo, lactancia).")
 ]]
 ],
 memo: [
 [T("viajante febril", "viajero febril"), ">", T("gota espessa", "gota gruesa"), ">", T("negativa: repetir 8-12 h ×3", "negativa: repetir 8-12 h ×3")],
 ["vivax/ovale", ">", T("hipnozoítos", "hipnozoítos"), ">", T("primaquina", "primaquina")]
 ],
 mapa: { c: T("Malária", "Paludismo"), r: [
 { t: T("Vetor", "Vector"), f: [T("Anopheles fêmea", "Anopheles hembra")] },
 { t: "Falciparum", f: ["PfEMP1", T("Cerebral", "Cerebral")] },
 { t: "Vivax/ovale", f: [T("Hipnozoítos", "Hipnozoítos"), T("Primaquina", "Primaquina")] },
 { t: T("Diagnóstico", "Diagnóstico"), f: [T("Gota espessa", "Gota gruesa"), T("Esfregaço", "Frotis")] }
 ] },
 guiada: {
 q: T("Viajante que voltou da África com febre: a gota espessa deu negativa. Descarta malária?", "Viajero que volvió de África con fiebre: la gota gruesa dio negativa. ¿Descarta paludismo?"),
 dicas: [T("A parasitemia é constante?", "¿La parasitemia es constante?"), T("Quantas vezes e com que intervalo se repete?", "¿Cuántas veces y cada cuánto se repite?")],
 r: T("Não. Com suspeita alta, repetir gota espessa e esfregaço a cada 8-12 h, até 3 vezes.", "No. Con sospecha alta, repetir gota gruesa y frotis cada 8-12 h, hasta 3 veces.")
 },
 quiz: [
 { q: T("Por que vivax e ovale levam primaquina?", "¿Por qué vivax y ovale llevan primaquina?"), o: [T("Eliminar hipnozoítos hepáticos", "Eliminar hipnozoítos hepáticos"), T("Baixar a febre", "Bajar la fiebre"), T("Tratar a anemia", "Tratar la anemia"), T("Prevenir a cerebral", "Prevenir la cerebral")], c: 0, e: T("Os hipnozoítos dão recaídas; ver G6PD antes.", "Los hipnozoítos dan recaídas; descartar déficit de G6PD.") },
 { q: T("No ciclo da malária, o mosquito é:", "En el ciclo del paludismo, el mosquito es:"), o: [T("Hospedeiro definitivo", "Hospedero definitivo"), T("Hospedeiro intermediário", "Hospedero intermediario"), T("Paratênico", "Paraténico"), T("Acidental", "Accidental")], c: 0, d: 1, e: T("No mosquito ocorre a reprodução sexuada; o humano é intermediário.", "En el mosquito ocurre la reproducción sexual; el humano es intermediario.") }
 ],
 termos: [["gota espessa", "gota gruesa"], ["hipnozoíto", "hipnozoíto"], ["paroxismo", "paroxismo"], ["parasitemia", "parasitemia"]],
 erro: T("Descartar malária com uma gota espessa negativa ou esquecer a primaquina no vivax.", "Descartar paludismo con una gota gruesa negativa u olvidar la primaquina en vivax.")
 },
 {
 id: "pcha", n: "6.5",
 nome: T("Doença de Chagas (Trypanosoma cruzi)", "Enfermedad de Chagas (Trypanosoma cruzi)"),
 curto: "Chagas",
 sub: T("Vias de contágio, fases aguda e crônica, Chagas congênito", "Vías de contagio, fases aguda y crónica, Chagas congénito"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Triatoma infestans (vinchuca). Hoje a via principal é a transplacentária. Aguda: alta parasitemia, chagoma e sinal de Romaña. Crônica: cardiopatia (até um terço) e megas. Filho de mãe com Chagas: <8 meses parasitemia ou PCR; ≥8 meses duas sorologias. Benznidazol ou nifurtimox 60 dias.", "Triatoma infestans (vinchuca). Hoy la vía principal es la transplacentaria. Aguda: alta parasitemia, chagoma y signo de Romaña. Crónica: cardiopatía (hasta un tercio) y megas. Hijo de madre con Chagas: <8 meses parasitemia o PCR; ≥8 meses dos serologías. Benznidazol o nifurtimox 60 días."),
 resumo: [
 [T("Contágio e fases", "Contagio y fases"), [
 T("Vias: vetorial (fezes da vinchuca), transplacentária (a principal hoje), transfusão, transplante e acidente de laboratório.", "Vías: vectorial (heces de vinchuca), transplacentaria (la principal hoy), transfusión, trasplante y accidentes de laboratorio."),
 T("Aguda: incubação 15-30 dias, ~2 meses, alta parasitemia; chagoma e sinal de Romaña (edema palpebral unilateral); miocardite, meningoencefalite.", "Aguda: incubación 15-30 días, ~2 meses, alta parasitemia; chagoma y signo de Romaña (edema palpebral unilateral); miocarditis, meningoencefalitis."),
 T("Crônica (10-30 anos): até um terço com cardiopatia, um décimo com megaesôfago ou megacólon.", "Crónica (10-30 años): hasta un tercio con cardiopatía, un décimo con megaesófago o megacolon.")
 ]],
 [T("Diagnóstico e tratamento", "Diagnóstico y tratamiento"), [
 T("Aguda e recém-nascido: métodos parasitológicos diretos e PCR. Crônica: anticorpos (2 técnicas).", "Aguda y recién nacido: métodos parasitológicos directos y PCR. Crónica: anticuerpos (2 técnicas)."),
 T("Benznidazol ou nifurtimox VO 60 dias; não na gravidez nem com insuficiência renal ou hepática.", "Benznidazol o nifurtimox VO 60 días; no en embarazo ni insuficiencia renal o hepática."),
 T("Saúde pública: controle da vinchuca, triagem em bancos de sangue e gestantes, estudar todos os filhos de mães positivas.", "Salud pública: control de vinchuca, tamizaje en bancos de sangre y embarazadas, estudiar a todos los hijos de madres positivas.")
 ]]
 ],
 memo: [
 [T("filho de mãe com Chagas <8 meses", "hijo de madre con Chagas <8 meses"), ">", T("parasitemia ou PCR", "parasitemia o PCR")],
 [T("≥8 meses", "≥8 meses"), ">", T("2 sorologias", "2 serologías")]
 ],
 mapa: { c: "Chagas", r: [
 { t: T("Vias", "Vías"), f: [T("Vinchuca", "Vinchuca"), T("Transplacentária", "Transplacentaria")] },
 { t: T("Aguda", "Aguda"), f: [T("Romaña", "Romaña"), T("Alta parasitemia", "Alta parasitemia")] },
 { t: T("Crônica", "Crónica"), f: [T("Cardiopatia", "Cardiopatía"), T("Megas", "Megas")] },
 { t: T("Tratar", "Tratar"), f: [T("Benznidazol 60 d", "Benznidazol 60 d"), T("Nifurtimox", "Nifurtimox")] }
 ] },
 guiada: {
 q: T("Como se estuda o filho de uma mãe com Chagas?", "¿Cómo se estudia al hijo de una madre con Chagas?"),
 dicas: [T("Antes dos 8 meses, por que a sorologia não serve?", "Antes de los 8 meses, ¿por qué no sirve la serología?"), T("O que se faz depois dos 8 meses?", "¿Qué se hace después de los 8 meses?")],
 r: T("Menor de 8 meses: parasitemia (micro-hematócrito) ou PCR; se positiva, tratar; se negativa, sorologia aos 8 meses. Desde os 8 meses: 2 técnicas sorológicas; ambas positivas = infectado, ambas negativas = não infectado.", "Menor de 8 meses: parasitemia (MH) o PCR; si es positiva se trata, si es negativa serología a los 8 meses. Desde los 8 meses: 2 técnicas serológicas; ambas positivas = infectado, ambas negativas = no infectado.")
 },
 quiz: [
 { q: T("O que é o sinal de Romaña?", "¿Qué es el signo de Romaña?"), o: [T("Edema palpebral unilateral por chagoma conjuntival", "Edema palpebral unilateral por chagoma conjuntival"), T("Megacólon", "Megacolon"), T("Arritmia crônica", "Arritmia crónica"), T("Exantema", "Exantema")], c: 0, e: T("Da fase aguda.", "De la fase aguda.") },
 { q: T("Via de contágio principal do Chagas hoje:", "Vía de contagio principal del Chagas hoy:"), o: [T("Transplacentária", "Transplacentaria"), T("Vetorial", "Vectorial"), T("Transfusão", "Transfusión"), T("Oral", "Oral")], c: 0, e: T("Pelo controle da vinchuca e da triagem em bancos de sangue.", "Por el control de la vinchuca y el tamizaje en bancos de sangre.") }
 ],
 termos: [["vinchuca", "vinchuca"], ["chagoma", "chagoma"], ["congênito", "congénito"], ["parasitemia", "parasitemia"]],
 erro: T("Pedir sorologia num bebê de 3 meses (ainda tem anticorpos da mãe) ou tratar uma gestante.", "Pedir serología a un bebé de 3 meses (todavía tiene anticuerpos maternos) o tratar a una embarazada.")
 },
 {
 id: "ptox", n: "6.6",
 nome: T("Toxoplasmose", "Toxoplasmosis"),
 curto: T("Toxoplasmose", "Toxoplasmosis"),
 sub: T("O gato, a gestante, o recém-nascido e o imunossuprimido", "El gato, la embarazada, el recién nacido y el inmunosuprimido"),
 figuras: ["paToxo"],
 aviso: ATLAS,
 chave: T("Oocisto (fezes de gato), taquizoíto (agudo, cruza a placenta), cisto com bradizoítos (latente). Gestante: IgG e IgM no mesmo soro; antes da semana 16, avidez; depois, amniocentese (PCR desde a semana 18). Espiramicina; PCR + → pirimetamina + sulfadiazina. SIDA: massa cerebral.", "Ooquiste (heces de gato), taquizoíto (agudo, cruza placenta), quiste con bradizoítos (latente). Gestante: IgG e IgM en el mismo suero; antes de la semana 16, avidez; después, amniocentesis (PCR desde la semana 18). Espiramicina; PCR + → pirimetamina + sulfadiazina. SIDA: masa cerebral."),
 resumo: [
 [T("Doença", "Enfermedad"), [
 T("Zoonose, infecta ~30 % da população. Vias: fezes de gato, água e alimentos, verduras mal lavadas, carne com cistos, transplante, transplacentária.", "Zoonosis, infecta ~30 % de la población. Vías: heces de gato, agua y alimentos, verduras sin lavar, carne con quistes, trasplante, transplacentaria."),
 T("Imunocompetente: assintomático ou adenopatia cervical. Gestante sintomática só 15-20 %. Imunodeficiente: encefalite com massa (a mais comum no SIDA).", "Inmunocompetente: asintomático o linfadenopatía cervical. Embarazada sintomática solo 15-20 %. Inmunodeficiente: encefalitis con masa (la más común en SIDA)."),
 T("Congênita: 40 % assintomáticos ao nascer; coriorretinite; calcificações, hidrocefalia; sequelas tardias.", "Congénita: 40 % asintomáticos al nacer; coriorretinitis; calcificaciones, hidrocefalia; secuelas tardías.")
 ]],
 [T("Recém-nascido e tratamento", "Recién nacido y tratamiento"), [
 T("RN: IgG negativa = sem infecção. IgM ou IgA positiva, PCR positiva, ou IgG que persiste aos 10-12 meses = confirmada.", "RN: IgG negativa = sin infección. IgM o IgA positiva, PCR positiva, o IgG que persiste a los 10-12 meses = confirmada."),
 T("Gestante: espiramicina até o fim (pirimetamina + sulfa se PCR no líquido amniótico +). RN infectado: pirimetamina + sulfadiazina + ácido folínico até 1 ano.", "Embarazada: espiramicina hasta el fin (pirimetamina + sulfa si PCR en LA +). RN infectado: pirimetamina + sulfadiazina + ácido folínico hasta el año.")
 ]]
 ],
 memo: [
 [T("IgG+ IgM+ antes da 16ª semana", "IgG+ IgM+ antes de la semana 16"), ">", T("avidez", "avidez"), ">", T("baixa = recente", "baja = reciente")],
 [T("SIDA + massa cerebral", "SIDA + masa cerebral"), ">", T("toxoplasmose", "toxoplasmosis")]
 ],
 mapa: { c: T("Toxo", "Toxo"), r: [
 { t: T("Formas", "Formas"), f: [T("Oocisto, taquizoíto", "Ooquiste, taquizoíto"), T("Cisto", "Quiste")] },
 { t: T("Gestante", "Gestante"), f: [T("Avidez", "Avidez"), T("Espiramicina", "Espiramicina")] },
 { t: "RN", f: ["IgM, IgA, PCR", T("Pirimetamina + sulfa", "Pirimetamina + sulfa")] },
 { t: T("SIDA", "SIDA"), f: [T("Massa cerebral", "Masa cerebral")] }
 ] },
 guiada: {
 q: T("Gestante de 3 meses com IgG+ para toxoplasmose, sem exames anteriores. Como saber se a infecção é recente?", "Embarazada de 3 meses con IgG+ para toxoplasmosis, sin laboratorios previos: ¿cómo sabés si la infección es reciente?"),
 dicas: [T("Que outro anticorpo pedir no mesmo soro?", "¿Qué otro anticuerpo pedís en el mismo suero?"), T("O que a avidez da IgG mostra?", "¿Qué muestra la avidez de la IgG?")],
 r: T("Pedir IgM no mesmo soro; se positiva (antes da semana 16), avidez da IgG: alta = infecção antiga, sem risco; baixa = possível infecção recente → espiramicina e amniocentese (PCR no líquido amniótico desde a semana 18).", "Pedir IgM en el mismo suero; si es positiva (antes de la semana 16), avidez de IgG: alta = infección antigua, sin riesgo; baja = posible infección reciente → espiramicina y amniocentesis (PCR en LA desde la semana 18).")
 },
 quiz: [
 { q: T("Forma que cruza a placenta:", "Forma que cruza la placenta:"), o: [T("Taquizoíto", "Taquizoíto"), T("Bradizoíto", "Bradizoíto"), T("Oocisto", "Ooquiste"), T("Esporozoíto", "Esporozoíto")], c: 0, e: T("É a forma da fase aguda.", "Es la forma de la fase aguda.") },
 { q: T("Quando se confirma a toxoplasmose congênita?", "¿Cuándo se confirma la toxoplasmosis congénita?"), o: [T("IgM ou IgA + no RN, PCR + ou IgG que persiste aos 10-12 meses", "IgM o IgA + en el RN, PCR + o IgG que persiste a los 10-12 meses"), T("IgG + no RN ao nascer", "IgG + en el RN al nacer"), T("Mãe com IgG +", "Madre con IgG +"), T("Febre neonatal", "Fiebre neonatal")], c: 0, e: T("A IgG do RN ao nascer pode ser da mãe.", "La IgG del RN al nacer puede ser materna.") }
 ],
 termos: [["taquizoíto", "taquizoíto"], ["avidez", "avidez"], ["amniocentese", "amniocentesis"], ["coriorretinite", "coriorretinitis"]],
 erro: T("Achar que IgG+ no RN confirma a infecção ou pedir IgG e IgM em soros diferentes.", "Creer que IgG+ en el RN confirma la infección o pedir IgG e IgM en sueros distintos.")
 },
 {
 id: "plei", n: "6.7",
 nome: T("Leishmaniose (da Integração, não está nas aulas)", "Leishmaniasis (de la Integración, no está en las clases)"),
 curto: T("Leishmaniose", "Leishmaniasis"),
 sub: T("Flebótomo, cutânea e visceral; tudo conhecimento geral", "Flebótomo, cutánea y visceral; todo conocimiento general"),
 figuras: [],
 aviso: T("A Raquel não tem aula disto: tudo é conhecimento geral. Conferir com o livro ou a professora.", "Raquel no tiene clase de esto: todo es conocimiento general. Confirmar con el libro o la profesora."),
 chave: T("Leishmania, flagelado intracelular em macrófagos (amastigota). Flebótomo fêmea (Lutzomyia na América); o cão é reservatório na visceral. Argentina: cutânea no norte (L. braziliensis), visceral no nordeste (L. infantum). Antimoniais, anfotericina lipossomal, miltefosina.", "Leishmania, flagelado intracelular en macrófagos (amastigote). Flebótomo hembra (Lutzomyia en América); el perro es reservorio en la visceral. Argentina: cutánea en el norte (L. braziliensis), visceral en el noreste (L. infantum). Antimoniales, anfotericina liposomal, miltefosina."),
 resumo: [
 [T("O essencial", "Lo esencial"), [
 T("Amastigota no macrófago; promastigota no vetor.", "Amastigote en el macrófago; promastigote en el vector."),
 T("Diagnóstico: esfregaço ou biópsia da borda da úlcera (amastigotas com Giemsa), PCR, cultivo; visceral: aspirado de medula ou baço, rK39.", "Diagnóstico: frotis o biopsia del borde de la úlcera (amastigotes con Giemsa), PCR, cultivo; visceral: aspirado de médula ósea o bazo, rK39."),
 T("Prevenção: repelente, mosquiteiro, roupa que cubra, evitar o mato ao entardecer, controlar cães doentes.", "Prevención: repelentes, mosquiteros, ropa que cubra, evitar el monte al atardecer, control de perros enfermos.")
 ]]
 ],
 memo: [
 [T("flebótomo", "flebótomo"), ">", "Leishmania", ">", T("macrófago", "macrófago")]
 ],
 mapa: { c: "Leishmania", r: [
 { t: T("Vetor", "Vector"), f: ["Lutzomyia"] },
 { t: T("Cutânea", "Cutánea"), f: [T("Norte, braziliensis", "Norte, braziliensis")] },
 { t: T("Visceral", "Visceral"), f: [T("Nordeste, cão", "Noreste, perro")] }
 ] },
 guiada: {
 q: T("Agente e transmissão da leishmaniose?", "¿Agente y transmisión de la leishmaniasis?"),
 dicas: [T("Que tipo de protozoário é?", "¿Qué tipo de protozoo es?"), T("Que inseto pica?", "¿Qué insecto pica?")],
 r: T("Leishmania spp., protozoário flagelado intracelular; transmitido pela picada do flebótomo fêmea (Lutzomyia na América).", "Leishmania spp., protozoo flagelado intracelular; se transmite por la picadura del flebótomo hembra (Lutzomyia en América).")
 },
 quiz: [
 { q: T("Vetor da leishmaniose na América:", "Vector de la leishmaniasis en América:"), o: ["Lutzomyia", "Anopheles", "Triatoma infestans", "Aedes"], c: 0, e: T("Flebótomo fêmea.", "Flebótomo hembra.") }
 ],
 termos: [["flebótomo", "flebótomo"], ["amastigota", "amastigote"], ["visceral", "visceral"]],
 erro: T("Trocar o vetor da leishmaniose (flebótomo) com o do Chagas (vinchuca) ou o da malária (Anopheles).", "Confundir el vector de la leishmaniasis (flebótomo) con el del Chagas (vinchuca) o el del paludismo (Anopheles).")
 },
 {
 id: "pnem", n: "6.8",
 nome: T("Nematódeos intestinais", "Nematodos intestinales"),
 curto: T("Nematódeos", "Nematodos"),
 sub: T("Enterobius, Ascaris, ancilostomídeos, Strongyloides e Trichuris", "Enterobius, Ascaris, uncinarias, Strongyloides y Trichuris"),
 figuras: ["paNem"],
 aviso: ATLAS,
 chave: T("Vermes cilíndricos, sexos separados, ciclo direto. Pela boca (ovo): Ascaris, Trichuris, Enterobius. Pela pele (larva): ancilostomídeos e Strongyloides. Enterobius: prurido anal noturno, fita de Graham. Löffler: larvas no pulmão. Strongyloides: hiperinfecção com corticoide.", "Gusanos cilíndricos, sexos separados, ciclo directo. Por boca (huevo): Ascaris, Trichuris, Enterobius. Por piel (larva): uncinarias y Strongyloides. Enterobius: prurito anal nocturno, test de Graham. Löffler: larvas en el pulmón. Strongyloides: hiperinfección con corticoides."),
 resumo: [
 [T("Pela boca", "Por boca"), [
 T("Enterobius: só humano, crianças, contágio familiar; ânus-mão-boca e autoinoculação. Prurido anal noturno, vulvovaginite em meninas, bruxismo.", "Enterobius: solo humano, niños, contagio familiar; ano-mano-boca y autoinoculación. Prurito anal nocturno, vulvovaginitis en niñas, bruxismo."),
 T("Graham: fita adesiva transparente na região perianal de manhã, antes de lavar e de evacuar, colada na lâmina. Versão com gaze: gaze úmida em frasco com formol, 6 dias seguidos.", "Graham: cinta adhesiva transparente en la región perianal a la mañana, antes de higienizarse y de defecar, pegada en el portaobjetos. Versión con gasa: gasa húmeda en frasco con formol, 6 días seguidos."),
 T("Ascaris: o maior nematódeo; ciclo de Loos (intestino → fígado → pulmão → faringe → intestino); Löffler; obstrução, migração ao colédoco. Trichuris: ovo em barril; disenteria, prolapso retal.", "Ascaris: el nematodo más grande; ciclo de Loos (intestino → hígado → pulmón → faringe → intestino); Löffler; obstrucción, migración a colédoco. Trichuris: huevo en barril; disentería, prolapso rectal.")
 ]],
 [T("Pela pele", "Por piel"), [
 T("Ancilostomídeos (Ancylostoma, Necator): larva pela pele, jejuno; anemia ferropriva e hipoproteinemia.", "Uncinarias (Ancylostoma, Necator): larva por la piel, yeyuno; anemia ferropénica e hipoproteinemia."),
 T("Strongyloides: autoinfecção (persiste décadas); hiperinfecção e disseminação com corticoides, HTLV-1, transplante; larva currens. Diagnóstico: larvas nas fezes, Baermann, cultivo em ágar.", "Strongyloides: autoinfección (persiste décadas); hiperinfección y diseminación con corticoides, HTLV-1, trasplantes; larva currens. Diagnóstico: larvas en heces, Baermann, cultivo en agar.")
 ]]
 ],
 memo: [
 [T("prurido anal noturno", "prurito anal nocturno"), ">", "Enterobius", ">", "Graham"],
 [T("norte argentino + corticoide", "norte argentino + corticoides"), ">", T("pedir Strongyloides", "pedir Strongyloides")]
 ],
 mapa: { c: T("Nematódeos", "Nematodos"), r: [
 { t: "Enterobius", f: ["Graham", T("Família toda", "Familia entera")] },
 { t: "Ascaris", f: [T("Loos, Löffler", "Loos, Löffler"), T("Obstrução", "Obstrucción")] },
 { t: T("Ancilostomídeos", "Uncinarias"), f: [T("Pele", "Piel"), T("Anemia", "Anemia")] },
 { t: "Strongyloides", f: [T("Autoinfecção", "Autoinfección"), T("Corticoide", "Corticoides")] }
 ] },
 guiada: {
 q: T("Criança de 5 anos com prurido perianal noturno, sem lesões. Que amostra pedir, como se coleta e como se conserva?", "Niño de 5 años con prurito perianal nocturno, sin lesiones: ¿qué muestra pedís, cómo se recolecta y cómo se conserva?"),
 dicas: [T("Que verme bota ovos na pele perianal à noite?", "¿Qué gusano pone huevos en la piel perianal de noche?"), T("Por que não serve a amostra de fezes?", "¿Por qué no sirve la muestra de heces?")],
 r: T("Enterobius: teste de Graham. Fita adesiva transparente na região perianal de manhã, antes de lavar e de evacuar, colada na lâmina. Com gaze: gaze úmida passada na região, guardada em frasco com formol, 6 dias seguidos, em temperatura ambiente.", "Enterobius: test de Graham. Cinta adhesiva transparente en la región perianal a la mañana, antes de higienizarse y de defecar, pegada en el portaobjetos. Con gasa: gasa humedecida por la región, en frasco con formol, 6 días seguidos, a temperatura ambiente.")
 },
 quiz: [
 { q: T("O que é a síndrome de Löffler?", "¿Qué es el síndrome de Löffler?"), o: [T("Pneumonite eosinofílica por larvas no pulmão", "Neumonitis eosinofílica por larvas en el pulmón"), T("Obstrução intestinal", "Obstrucción intestinal"), T("Anemia ferropriva", "Anemia ferropénica"), T("Prolapso retal", "Prolapso rectal")], c: 0, e: T("Ascaris, também ancilostomídeos e Strongyloides.", "Ascaris, también uncinarias y Strongyloides.") },
 { q: T("Nematódeo que dá anemia ferropriva:", "Nematodo que da anemia ferropénica:"), o: [T("Ancilostomídeos", "Uncinarias"), "Enterobius", "Ascaris", "Strongyloides"], c: 0, e: T("Perda de sangue no jejuno; Trichuris também pode.", "Pérdida de sangre en el yeyuno; Trichuris también puede.") }
 ],
 termos: [["nematódeo", "nematodo"], ["autoinfecção", "autoinfección"], ["fita de Graham", "test de Graham"], ["larva filarioide", "larva filariforme"]],
 erro: T("Pedir fezes para Enterobius ou dar corticoide sem descartar Strongyloides em quem veio do norte.", "Pedir heces para Enterobius o dar corticoides sin descartar Strongyloides en quien vino del norte.")
 },
 {
 id: "pces", n: "6.9",
 nome: T("Cestódeos: tênias, cisticercose, hidatidose", "Cestodes: tenias, cisticercosis, hidatidosis"),
 curto: T("Cestódeos", "Cestodes"),
 sub: T("Taenia, Hymenolepis, Echinococcus, Diphyllobothrium e Dipylidium", "Taenia, Hymenolepis, Echinococcus, Diphyllobothrium y Dipylidium"),
 figuras: ["paCest"],
 aviso: ATLAS,
 chave: T("Comer o cisto (larva) dá a tênia; engolir o ovo dá a larva nos tecidos. Ovos de saginata e solium são iguais: separam-se pelas proglotes. Neurocisticercose: internado, nunca ambulatorial, com corticoide. Cisto hidático: nunca puncionar. D. latum: peixe cru, B12.", "Comer el quiste (larva) da la tenia; tragar el huevo da la larva en los tejidos. Huevos de saginata y solium son iguales: se diferencian por las proglótides. Neurocisticercosis: internado, nunca ambulatorio, con corticoides. Quiste hidatídico: nunca punzar. D. latum: pescado crudo, B12."),
 resumo: [
 [T("Taenia", "Taenia"), [
 T("T. saginata (vaca, escólex inerme, proglotes com >12 ramas que saem sozinhas) e T. solium (porco, ganchos, proglotes saem com as fezes). Teníase: geralmente única e assintomática.", "T. saginata (vaca, escólex inerme, proglótides con >12 ramas que salen solas) y T. solium (cerdo, ganchos, proglótides con las heces). Teniasis: suele ser única y asintomática."),
 T("Cisticercose: ovos de T. solium (o humano é intermediário acidental). Neurocisticercose: epilepsia, hipertensão intracraniana. Imagem + sorologia (EITB S 98 %, E 100 %).", "Cisticercosis: huevos de T. solium (el humano es intermediario accidental). Neurocisticercosis: epilepsia, hipertensión endocraneana. Imagen + serología (EITB S 98 %, E 100 %)."),
 T("Tratamento da NCC: internado em terceiro nível; albendazol ou praziquantel sempre com corticoide; fundo de olho antes; descartar teníase nos conviventes.", "Tratamiento de NCC: internado en tercer nivel; albendazol o praziquantel siempre con corticoides; fondo de ojo antes; descartar teniasis en convivientes.")
 ]],
 [T("Os outros", "Los otros"), [
 T("H. nana: o mais comum, crianças, autoinfecção. Hidatidose: cão definitivo, ovinos intermediários; cistos no fígado (72 %) e pulmão; ruptura = anafilaxia; imagem e sorologia, nunca puncionar.", "H. nana: el más común, niños, autoinfección. Hidatidosis: perro definitivo, ovinos intermediarios; quistes en hígado (72 %) y pulmón; rotura = anafilaxia; imagen y serología, nunca punzar."),
 T("D. latum: o mais longo; peixes de lagos patagônicos; ovo operculado; déficit de B12. Congelar a −10 °C 24 h ou cozinhar; defumar não mata. Dipylidium: pulga do cão, crianças.", "D. latum: el más largo; peces de lagos patagónicos; huevo operculado; déficit de B12. Congelar a −10 °C 24 h o cocinar; el ahumado no lo inactiva. Dipylidium: pulga del perro, niños.")
 ]]
 ],
 memo: [
 [T("comer cisto", "comer quiste"), ">", T("tênia", "tenia"), ">", T("engolir ovo", "tragar huevo"), ">", T("cisticercose", "cisticercosis")],
 [T("cisto hidático", "quiste hidatídico"), ">", T("nunca puncionar", "nunca punzar")]
 ],
 mapa: { c: T("Cestódeos", "Cestodes"), r: [
 { t: "Taenia", f: [T("Proglotes separam", "Proglótides separan"), T("Solium: cisticercose", "Solium: cisticercosis")] },
 { t: "H. nana", f: [T("Mais comum", "Más común"), T("Autoinfecção", "Autoinfección")] },
 { t: T("Hidatidose", "Hidatidosis"), f: [T("Cão", "Perro"), T("Não puncionar", "No punzar")] },
 { t: "D. latum", f: [T("Peixe cru", "Pescado crudo"), "B12"] }
 ] },
 guiada: {
 q: T("Por que o humano pode ter cisticercose por T. solium e não por T. saginata?", "¿Por qué el humano puede tener cisticercosis por T. solium y no por T. saginata?"),
 dicas: [T("De quem os ovos de T. solium são infectantes?", "¿Para quién son infectantes los huevos de T. solium?"), T("Que papel o humano faz aí?", "¿Qué papel cumple ahí el humano?")],
 r: T("Porque os ovos de T. solium são infectantes para o humano, que funciona como hospedeiro intermediário acidental e desenvolve os cisticercos nos tecidos.", "Porque los huevos de T. solium son infectantes para el humano, que actúa como hospedero intermediario accidental y desarrolla los cisticercos en los tejidos.")
 },
 quiz: [
 { q: T("Paciente de Bariloche com anemia megaloblástica que come truta crua:", "Paciente de Bariloche con anemia megaloblástica que come trucha cruda:"), o: ["Diphyllobothrium latum", "Taenia solium", "Hymenolepis nana", "Echinococcus"], c: 0, e: T("Consome B12.", "Déficit de B12.") },
 { q: T("Onde se trata uma neurocisticercose?", "¿Dónde se trata una neurocisticercosis?"), o: [T("Internado, em terceiro nível", "Internado, en tercer nivel"), T("Ambulatorial", "Ambulatorio"), T("Em casa com albendazol só", "En casa con albendazol solo"), T("Não se trata", "No se trata")], c: 0, e: T("Sempre com corticoide e fundo de olho antes.", "Siempre con corticoides y fondo de ojo antes.") }
 ],
 termos: [["proglote", "proglótide"], ["cisticerco", "cisticerco"], ["escólex", "escólex"], ["hidatidose", "hidatidosis"]],
 erro: T("Puncionar um cisto hidático ou tratar neurocisticercose em casa.", "Punzar un quiste hidatídico o tratar neurocisticercosis en forma ambulatoria.")
 },
 {
 id: "ptre", n: "6.10",
 nome: T("Trematódeos: Fasciola e Schistosoma", "Trematodes: Fasciola y Schistosoma"),
 curto: T("Trematódeos", "Trematodes"),
 sub: T("Folhas com caramujo como intermediário; agrião e água doce", "Gusanos en hoja con caracol como intermediario; berro y agua dulce"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Fasciola: metacercária no agrião; fase aguda hepática com eosinofilia marcada (ainda sem ovos: sorologia) e crônica biliar. Pseudofasciolíase: ovos por comer fígado. Schistosoma: cercárias entram pela pele em água doce; mansoni → hipertensão portal; haematobium → hematúria.", "Fasciola: metacercaria en el berro; fase aguda hepática con eosinofilia marcada (todavía sin huevos: serología) y crónica biliar. Pseudofascioliasis: huevos por comer hígado. Schistosoma: cercarias entran por la piel en agua dulce; mansoni → hipertensión portal; haematobium → hematuria."),
 resumo: [
 [T("Fasciola hepatica", "Fasciola hepatica"), [
 T("Zoonose de ovinos e bovinos. Ovo operculado → miracídio → caramujo → cercária → metacercária no agrião. No humano: duodeno → peritônio → fígado → vias biliares.", "Zoonosis de ovinos y vacunos. Huevo operculado → miracidio → caracol → cercaria → metacercaria en el berro. En el humano: duodeno → peritoneo → hígado → conductos biliares."),
 T("Aguda: dor no hipocôndrio direito, hepatomegalia, febre, eosinofilia marcada. Crônica: colangite, colestase.", "Aguda: dolor en hipocondrio derecho, hepatomegalia, fiebre, eosinofilia marcada. Crónica: colangitis, colestasis."),
 T("Fezes seriadas, bile, sorologia (útil na fase aguda, antes dos ovos).", "Heces seriadas, bilis, serología (útil en la fase aguda, antes de los huevos).")
 ]],
 [T("Schistosoma", "Schistosoma"), [
 T("Cilíndrico e de sexos separados (exceção). S. mansoni (Brasil, Caribe; ameaça para a Argentina) nas veias mesentéricas; S. haematobium no plexo vesical.", "Cilíndrico y de sexos separados (excepción). S. mansoni (Brasil, Caribe; amenaza para Argentina) en venas mesentéricas; S. haematobium en el plexo vesical."),
 T("Dermatite cercariana, febre de Katayama; crônica com granulomas e fibrose: hipertensão portal e varizes (mansoni), hematúria (haematobium).", "Dermatitis cercarial, fiebre de Katayama; crónica con granulomas y fibrosis: hipertensión portal y várices (mansoni), hematuria (haematobium)."),
 T("Mansoni: ovo com espícula lateral nas fezes; haematobium: espícula terminal na urina de 24 h.", "Mansoni: huevo con espolón lateral en heces; haematobium: espolón terminal en orina de 24 h.")
 ]]
 ],
 memo: [
 [T("agrião + eosinofilia + hipocôndrio direito", "berro + eosinofilia + hipocondrio derecho"), ">", "Fasciola", ">", T("sorologia", "serología")]
 ],
 mapa: { c: T("Trematódeos", "Trematodes"), r: [
 { t: "Fasciola", f: [T("Agrião", "Berro"), T("Fígado e bile", "Hígado y bilis")] },
 { t: "S. mansoni", f: [T("Pele em água doce", "Piel en agua dulce"), T("Hipertensão portal", "Hipertensión portal")] },
 { t: "S. haematobium", f: [T("Bexiga", "Vejiga"), T("Hematúria", "Hematuria")] }
 ] },
 guiada: {
 q: T("Febre, dor no hipocôndrio direito e eosinofilia de 30 % em quem comeu agrião. Por que as fezes podem dar negativo?", "Fiebre, dolor en hipocondrio derecho y eosinofilia del 30 % en alguien que comió berro. ¿Por qué las heces pueden dar negativas?"),
 dicas: [T("Em que fase está o verme?", "¿En qué fase está el gusano?"), T("Quando aparecem os ovos?", "¿Cuándo aparecen los huevos?")],
 r: T("Fasciolíase aguda: o verme ainda migra pelo fígado e não há ovos nas fezes (o adulto leva 3-4 meses). Pedir sorologia.", "Fascioliasis aguda: el gusano todavía migra por el hígado y no hay huevos en heces (el adulto tarda 3-4 meses). Pedir serología.")
 },
 quiz: [
 { q: T("O que é a pseudofasciolíase?", "¿Qué es la pseudofascioliasis?"), o: [T("Ovos nas fezes por comer fígado parasitado", "Huevos en heces por comer hígado parasitado"), T("Fasciola no pulmão", "Fasciola en el pulmón"), T("Fase crônica", "Fase crónica"), T("Infecção por caramujo", "Infección por caracol")], c: 0, e: T("Repetir sem comer fígado.", "Se repite sin comer hígado.") },
 { q: T("Complicação crônica do S. mansoni:", "Complicación crónica de S. mansoni:"), o: [T("Hipertensão portal e varizes", "Hipertensión portal y várices"), T("Hematúria", "Hematuria"), T("Epilepsia", "Epilepsia"), T("Anemia por B12", "Anemia por B12")], c: 0, e: T("Hematúria é do haematobium.", "La hematuria es de haematobium.") }
 ],
 termos: [["metacercária", "metacercaria"], ["agrião", "berro"], ["cercária", "cercaria"], ["espícula", "espolón"]],
 erro: T("Descartar Fasciola por fezes negativas na fase aguda.", "Descartar Fasciola por heces negativas en la fase aguda.")
 },
 {
 id: "part", n: "6.11",
 nome: T("Artrópodes: sarna, pediculose e miíase", "Artrópodos: escabiosis, pediculosis y miasis"),
 curto: T("Artrópodes", "Artrópodos"),
 sub: T("Ectoparasitas; tratar todos os conviventes", "Ectoparásitos; tratar a todos los convivientes"),
 figuras: [],
 aviso: ATLAS,
 chave: T("Ação direta (parasitam: sarna, piolhos, miíase) ou indireta (vetores). Sarna: Sarcoptes, prurido intenso, permetrina 5 % e tratar todos os conviventes ao mesmo tempo. Piolho: permetrina 1 %, repetir aos 10 dias. Miíase: tirar as larvas.", "Acción directa (parasitan: sarna, piojos, miasis) o indirecta (vectores). Sarna: Sarcoptes, prurito intenso, permetrina 5 % y tratar a todos los convivientes a la vez. Piojos: permetrina 1 %, repetir a los 10 días. Miasis: extraer las larvas."),
 resumo: [
 [T("Sarna e piolhos", "Sarna y piojos"), [
 T("Sarcoptes scabiei: ácaro de 8 patas, sobrevive horas a dias fora; contato direto ou roupa e cama; prurido intenso por resposta alérgica.", "Sarcoptes scabiei: ácaro de 8 patas, sobrevive horas a días afuera; contacto directo u objetos; prurito intenso por respuesta alérgica."),
 T("Sarna: permetrina 5 % por 8-12 h, enxofre, ivermectina oral; tratar todos os conviventes e lavar a roupa.", "Sarna: permetrina 5 % de 8 a 12 h, azufre, ivermectina oral; tratar a todos los convivientes y lavar la ropa."),
 T("Pediculose: P. capitis, P. humanus, Phthirus pubis; lêndeas grudadas no fio. Permetrina 1 % na cabeça, repetir aos 10 dias; roupa a 70 °C; pente fino.", "Pediculosis: P. capitis, P. humanus, Phthirus pubis; liendres adheridas al tallo. Permetrina 1 % en cabeza, repetir a los 10 días; ropa a 70 °C; peine fino.")
 ]],
 [T("Miíase", "Miasis"), [
 T("Larvas de mosca em feridas ou cavidades. Caso da aula: homem de 67 anos em situação de rua com cheiro fétido nasal. Tratamento: extrair as larvas, higiene, antiparasitário sistêmico e antibiótico se sobreinfecção.", "Larvas de mosca en heridas o cavidades. Caso de la clase: hombre de 67 años en situación de calle con olor fétido nasal. Tratamiento: extracción de larvas, higiene, antiparasitario sistémico y antibióticos si hay sobreinfección.")
 ]]
 ],
 memo: [
 [T("sarna", "sarna"), ">", T("permetrina 5 %", "permetrina 5 %"), ">", T("todos os conviventes", "todos los convivientes")],
 [T("piolho", "piojo"), ">", T("permetrina 1 %", "permetrina 1 %"), ">", T("repetir aos 10 dias", "repetir a los 10 días")]
 ],
 mapa: { c: T("Artrópodes", "Artrópodos"), r: [
 { t: T("Sarna", "Sarna"), f: ["Sarcoptes", T("Conviventes", "Convivientes")] },
 { t: T("Piolhos", "Piojos"), f: [T("Lêndeas", "Liendres"), T("Repetir 10 dias", "Repetir 10 días")] },
 { t: T("Miíase", "Miasis"), f: [T("Larvas de mosca", "Larvas de mosca"), T("Extrair", "Extraer")] }
 ] },
 guiada: {
 q: T("Por que fracassa o tratamento da sarna numa família?", "¿Por qué fracasa el tratamiento de la sarna en una familia?"),
 dicas: [T("Quem mais tem prurido na casa?", "¿Quién más tiene prurito en la casa?"), T("O que acontece com a roupa de cama?", "¿Qué pasa con la ropa de cama?")],
 r: T("Porque não se tratam todos os conviventes ao mesmo tempo nem se lavam roupas e lençóis.", "Porque no se trata a todos los convivientes al mismo tiempo ni se lavan ropa y sábanas.")
 },
 quiz: [
 { q: T("Por que se repete o tratamento da pediculose aos 10 dias?", "¿Por qué se repite el tratamiento de la pediculosis a los 10 días?"), o: [T("Para matar os piolhos que nascem das lêndeas", "Para matar los piojos que nacen de las liendres"), T("Porque o primeiro é fraco", "Porque el primero es débil"), T("Por alergia", "Por alergia"), T("Não se repete", "No se repite")], c: 0, e: T("Lêndeas que sobreviveram.", "Liendres que sobrevivieron.") },
 { q: T("Ação indireta de um artrópode é:", "La acción indirecta de un artrópodo es:"), o: [T("Ser vetor de outro agente", "Ser vector de otro agente"), T("Causar sarna", "Causar sarna"), T("Pôr lêndeas", "Poner liendres"), T("Miíase", "Miasis")], c: 0, e: T("Ex.: vinchuca, Anopheles.", "Ej.: vinchuca, Anopheles.") }
 ],
 termos: [["sarna", "escabiosis"], ["lêndea", "liendre"], ["miíase", "miasis"], ["ectoparasita", "ectoparásito"]],
 erro: T("Tratar só o paciente e não os conviventes.", "Tratar solo al paciente y no a los convivientes.")
 }
 ];
 temas.forEach(t => { t.estudado = "2026-12-18"; });

 const C = (id, pq, eq, pr, er) => [id, 0, T(pq, eq), T(pr, er)];
 const cartoes = [
 C("pgen", "Como se classificam os parasitas? Um exemplo de cada.", "¿Cómo se clasifican los parásitos? Un ejemplo de cada uno.", "Protozoários (E. histolytica, Giardia, Balantidium, Plasmodium), helmintos (Ascaris, Taenia, Fasciola) e artrópodes (Sarcoptes).", "Protozoos (E. histolytica, Giardia, Balantidium, Plasmodium), helmintos (Ascaris, Taenia, Fasciola) y artrópodos (Sarcoptes)."),
 C("pgen", "Hospedeiro definitivo x intermediário.", "Hospedero definitivo vs intermediario.", "Definitivo: adulto ou reprodução sexuada. Intermediário: larvas ou reprodução assexuada.", "Definitivo: forma adulta o reproducción sexual. Intermediario: larvas o reproducción asexual."),
 C("pgen", "Por que o coproparasitológico é seriado?", "¿Por qué el coproparasitológico es seriado?", "Eliminação intermitente; uma amostra só pode dar falso negativo.", "Eliminación intermitente; una sola muestra puede dar falso negativo."),
 C("pgen", "O que indica uma eosinofilia?", "¿Qué indica una eosinofilia?", "Helminto com fase tecidual (migração larvária): Th2 com IL-5. Protozoários intestinais em geral não dão.", "Helminto con fase tisular (migración larvaria): Th2 con IL-5. Los protozoos intestinales en general no dan."),
 C("pint", "Como se informa um cisto de 4 núcleos no coproparasitológico?", "¿Cómo se informa un quiste de 4 núcleos en el coproparasitológico?", "'Cisto compatível com E. histolytica/E. dispar': o microscópio não separa; precisa antígeno ou PCR.", "'Quiste compatible con E. histolytica/E. dispar': la microscopía no las diferencia; hace falta antígeno o PCR."),
 C("pint", "Abscesso hepático sem diarreia prévia: descarta amebíase?", "Absceso hepático sin diarrea previa: ¿descartás amebiasis?", "Não: metade não tem antecedente intestinal. Sorologia (~99 %) e imagem.", "No: la mitad no tiene antecedente intestinal. Serología (~99 %) e imagen."),
 C("pint", "Por que a giardíase crônica dá anemia?", "¿Por qué la giardiasis crónica da anemia?", "Má absorção de B12 e ácido fólico.", "Malabsorción de B12 y ácido fólico."),
 C("pint", "Coloração para Cryptosporidium?", "¿Tinción para Cryptosporidium?", "Kinyoun (Ziehl-Neelsen modificada): oocistos álcool-ácido resistentes; também IFD ou antígeno.", "Kinyoun (Ziehl-Neelsen modificada): ooquistes ácido-alcohol resistentes; también IFD o antígeno."),
 C("ptri", "Por que não refrigerar a amostra de Trichomonas?", "¿Por qué no se refrigera la muestra de Trichomonas?", "O fresco depende da motilidade; com frio para e não sobrevive (não tem cisto).", "El fresco depende de la motilidad; con el frío deja de moverse y no sobrevive (no tiene quiste)."),
 C("ptri", "Sinal muito específico de tricomoníase?", "¿Signo muy específico de tricomoniasis?", "Colpite macular ou colo em morango.", "Colpitis macular o cuello en fresa."),
 C("ptri", "O que não esquecer ao tratar tricomoníase?", "¿Qué no olvidar al tratar una tricomoniasis?", "Tratar o parceiro e não tomar álcool com metronidazol.", "Tratar a la pareja y no tomar alcohol con el metronidazol."),
 C("pmal", "Agente, zonas e prevenção da malária.", "Agente, zonas y prevención del paludismo.", "Plasmodium por Anopheles fêmea; África subsaariana e trópicos; Argentina livre desde 2019. Mosquiteiros com inseticida, fumigação, doxiciclina como quimioprofilaxia.", "Plasmodium por Anopheles hembra; África subsahariana y trópicos; Argentina libre desde 2019. Mosquiteros con insecticida, fumigación, doxiciclina como quimioprofilaxis."),
 C("pmal", "Gota espessa negativa em viajante febril: e agora?", "Gota gruesa negativa en un viajero febril: ¿qué hacés?", "Repetir gota espessa e esfregaço a cada 8-12 h, até 3 vezes.", "Repetir gota gruesa y frotis cada 8-12 h hasta 3 veces."),
 C("pmal", "Por que vivax e ovale levam primaquina?", "¿Por qué vivax y ovale llevan primaquina?", "Têm hipnozoítos hepáticos que dão recaídas; ver G6PD antes.", "Tienen hipnozoítos hepáticos que dan recaídas; descartar déficit de G6PD."),
 C("pmal", "Por que P. falciparum dá malária cerebral?", "¿Por qué P. falciparum da malaria cerebral?", "Citoaderência: knobs com PfEMP1 grudam as hemácias no endotélio (sequestro) e formam rosetas.", "Citoadherencia: knobs con PfEMP1 pegan los GR al endotelio (secuestro) y forman rosetas."),
 C("pcha", "Vias de contágio do Chagas.", "Vías de contagio del Chagas.", "Vetorial (fezes da vinchuca), transplacentária (a principal hoje), transfusão, transplante, acidente de laboratório.", "Vectorial (heces de vinchuca), transplacentaria (la principal hoy), transfusión, trasplante, accidentes de laboratorio."),
 C("pcha", "Como se estuda o filho de mãe com Chagas?", "¿Cómo se estudia al hijo de una madre con Chagas?", "<8 meses: parasitemia ou PCR (+ trata; − sorologia aos 8 meses). ≥8 meses: 2 sorologias; ambas + = infectado.", "<8 meses: parasitemia o PCR (+ se trata; − serología a los 8 meses). ≥8 meses: 2 serologías; ambas + = infectado."),
 C("pcha", "Com que e por quanto tempo se trata o Chagas?", "¿Con qué y cuánto tiempo se trata el Chagas?", "Benznidazol ou nifurtimox VO 60 dias; não na gravidez nem com insuficiência renal ou hepática.", "Benznidazol o nifurtimox VO 60 días; no en embarazadas ni con insuficiencia renal o hepática."),
 C("pcha", "O que é o sinal de Romaña?", "¿Qué es el signo de Romaña?", "Edema palpebral unilateral por chagoma de inoculação na conjuntiva, na fase aguda.", "Edema palpebral unilateral por chagoma de inoculación en la conjuntiva, en la fase aguda."),
 C("ptox", "Gestante de 3 meses com IgG+ e sem exames prévios: como saber se é recente?", "Embarazada de 3 meses con IgG+ y sin laboratorios previos: ¿cómo sabés si es reciente?", "IgM no mesmo soro; se + (antes da 16ª semana), avidez: alta = antiga; baixa = possível recente → espiramicina e amniocentese.", "IgM en el mismo suero; si + (antes de la semana 16), avidez: alta = antigua; baja = posible reciente → espiramicina y amniocentesis."),
 C("ptox", "Quando se confirma a toxoplasmose congênita?", "¿Cuándo se confirma la toxoplasmosis congénita?", "IgM ou IgA + no RN, PCR + ou IgG que persiste aos 10-12 meses.", "IgM o IgA + en el RN, PCR + o IgG que persiste a los 10-12 meses."),
 C("ptox", "O que recebe a gestante e o que recebe o RN?", "¿Qué recibe la embarazada y qué el RN?", "Gestante: espiramicina até o fim (pirimetamina + sulfa se PCR no LA +). RN: pirimetamina + sulfadiazina + ácido folínico até 1 ano.", "Embarazada: espiramicina hasta el fin (pirimetamina + sulfa si PCR en LA +). RN: pirimetamina + sulfadiazina + ácido folínico hasta el año."),
 C("ptox", "Paciente com SIDA e lesão cerebral com efeito de massa.", "Paciente con SIDA y lesión cerebral con efecto de masa.", "Toxoplasmose cerebral, a massa cerebral mais comum no SIDA.", "Toxoplasmosis cerebral, la masa cerebral más común en SIDA."),
 C("plei", "Agente e transmissão da leishmaniose (conhecimento geral).", "Agente y transmisión de la leishmaniasis (conocimiento general).", "Leishmania, flagelado intracelular; picada do flebótomo fêmea (Lutzomyia na América).", "Leishmania, flagelado intracelular; picadura del flebótomo hembra (Lutzomyia en América)."),
 C("pnem", "Criança com prurido perianal noturno: que amostra, como coletar e conservar?", "Niño con prurito perianal nocturno: ¿qué muestra, cómo se recolecta y cómo se conserva?", "Graham para Enterobius: fita adesiva perianal de manhã antes de lavar e evacuar, na lâmina; ou gaze úmida em formol, 6 dias seguidos.", "Graham para Enterobius: cinta adhesiva perianal a la mañana antes de higienizarse y defecar, en portaobjetos; o gasa húmeda en formol, 6 días seguidos."),
 C("pnem", "O que é a síndrome de Löffler?", "¿Qué es el síndrome de Löffler?", "Pneumonite eosinofílica transitória pela passagem de larvas (Ascaris, ancilostomídeos, Strongyloides) pelo pulmão.", "Neumonitis eosinofílica transitoria por el paso de larvas (Ascaris, uncinarias, Strongyloides) por el pulmón."),
 C("pnem", "A quem pedir Strongyloides antes de dar corticoide?", "¿A quién pedirle Strongyloides antes de dar corticoides?", "A quem viveu em zona endêmica (norte argentino): com corticoide, HTLV-1 ou transplante pode ter hiperinfecção.", "A quien vivió en zona endémica (norte argentino): con corticoides, HTLV-1 o trasplante puede hacer hiperinfección."),
 C("pnem", "Que nematódeo dá anemia ferropriva?", "¿Qué nematodo da anemia ferropénica?", "Os ancilostomídeos (Ancylostoma, Necator); Trichuris também pode.", "Las uncinarias (Ancylostoma, Necator); Trichuris también puede."),
 C("pces", "Por que não se punciona um cisto hidático?", "¿Por qué no se punza un quiste hidatídico?", "Risco de anafilaxia e de disseminar protoescólices. Diagnóstico por imagem e sorologia.", "Riesgo de anafilaxia y de diseminación de protoescólices. Diagnóstico por imagen y serología."),
 C("pces", "Por que cisticercose por T. solium e não por T. saginata?", "¿Por qué cisticercosis por T. solium y no por T. saginata?", "Os ovos de T. solium são infectantes para o humano (intermediário acidental).", "Los huevos de T. solium son infectantes para el humano (intermediario accidental)."),
 C("pces", "Onde se trata uma neurocisticercose?", "¿Dónde se trata una neurocisticercosis?", "Internado em terceiro nível, nunca ambulatorial; com corticoide e fundo de olho.", "Internado en tercer nivel, nunca ambulatorio; con corticoides y fondo de ojo."),
 C("pces", "Paciente de Bariloche com anemia megaloblástica que come truta crua.", "Paciente de Bariloche con anemia megaloblástica que come trucha cruda.", "Diphyllobothrium latum (déficit de B12).", "Diphyllobothrium latum (déficit de B12)."),
 C("ptre", "Febre, dor no hipocôndrio direito e eosinofilia de 30 % após comer agrião.", "Fiebre, dolor en hipocondrio derecho y eosinofilia del 30 % después de comer berro.", "Fasciolíase aguda; ainda pode não ter ovos nas fezes: pedir sorologia.", "Fascioliasis aguda; todavía puede no haber huevos en heces: pedir serología."),
 C("ptre", "O que é a pseudofasciolíase?", "¿Qué es la pseudofascioliasis?", "Ovos de Fasciola nas fezes por comer fígado parasitado, sem infecção; repetir sem comer fígado.", "Huevos de Fasciola en heces por comer hígado parasitado, sin infección; repetir sin comer hígado."),
 C("ptre", "Como entra Schistosoma e que complicação crônica dá o mansoni?", "¿Cómo entra Schistosoma y qué complicación crónica da mansoni?", "Cercárias pela pele em água doce; granulomas e fibrose periportal com hipertensão portal e varizes.", "Cercarias por la piel en agua dulce; granulomas y fibrosis periportal con hipertensión portal y várices."),
 C("part", "Por que fracassa o tratamento da sarna numa família?", "¿Por qué fracasa el tratamiento de la sarna en una familia?", "Não se tratam todos os conviventes ao mesmo tempo nem se lavam roupas e lençóis.", "No se trata a todos los convivientes al mismo tiempo ni se lavan ropa y sábanas."),
 C("part", "Quando se repete o tratamento da pediculose e por quê?", "¿Cuándo se repite el tratamiento de la pediculosis y por qué?", "Aos 10 dias, para matar os piolhos que nascem das lêndeas que sobreviveram.", "A los 10 días, para matar los piojos que nacen de las liendres que sobrevivieron."),
 C("part", "Ação direta x indireta dos artrópodes.", "Acción directa vs indirecta de los artrópodos.", "Direta: eles parasitam (sarna, piolhos, miíase). Indireta: são vetores (vinchuca, Anopheles).", "Directa: ellos mismos parasitan (sarna, piojos, miasis). Indirecta: son vectores (vinchuca, Anopheles).")
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "parasitas",
 nome: T("Parasitas e helmintos", "Parásitos y helmintos"),
 curto: T("Parasitas", "Parásitos"),
 fonte: T("Atlas de parasitas e helmintos da Raquel (18/12/2026)", "Atlas de parásitos y helmintos de Raquel (18/12/2026)"),
 temas,
 pendentes: [
 T("O atlas diz que os tratamentos de protozoários intestinais, nematódeos, teníases e trematódeos não estão nas aulas (conhecimento geral), e a leishmaniose inteira também. Conferir também a prevenção da toxoplasmose e o diagnóstico da sarna.", "El atlas dice que los tratamientos de protozoos intestinales, nematodos, teniasis y trematodes no están en las clases (conocimiento general), y la leishmaniasis entera tampoco. Confirmar también la prevención de la toxoplasmosis y el diagnóstico de la sarna.")
 ],
 nota: null
 }
 };
});
