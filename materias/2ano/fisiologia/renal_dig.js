/* Fisiologia · Parcial 3: renal e digestivo.
   Fonte: guia de estudo da Raquel "Fisiología · Parcial 3" (pasta novos do Drive, 12/12/2026), feita com a lista de temas de 18-09,
   a guia Costanzo UCES (módulos 3, 4 e 6), os apuntes do Gemini (renal, digestivo, seção de ADH e de pancreatite),
   os casos clínicos que ela resolveu e as notas de aula compartilhadas de 2023.
   Itens marcados na guia como conhecimento geral ou "confirmar com o professor" estão avisados em cada tema. */
window.registrarUnidade("fisiologia", "renaldig", 6, (T, U, H) => {
  const { AVISO, simples, tx, g, caixa, seta, svg, v, tabela } = H;

  const figuras = {
    /* osmolaridade x volume */
    rdSensor() {
      return tabela(T("Quem sente e quem responde", "Quién sensa y quién responde"), [T("Sensor", "Sensor"), T("Resposta", "Respuesta")], [
        [T("Osmolaridade ↑", "Osmolaridad ↑"), v.tx(T("osmorreceptores do OVLT (1%)", "osmorreceptores del OVLT (1%)")), v.up(T("ADH e sede: reter água", "ADH y sed: retener agua"))],
        [T("Volume ↓", "Volumen ↓"), v.tx(T("barorreceptores (8 a 10%)", "barorreceptores (8 a 10%)")), v.up(T("simpático, SRAA, ADH: reter sal e água", "simpático, SRAA, ADH: retener sal y agua"))],
        [T("Volume ↑", "Volumen ↑"), v.tx(T("átrios distendidos", "aurículas estiradas")), v.up(T("peptídeo natriurético: perder sal", "péptido natriurético: perder sal"))]
      ], T("A osmolaridade se corrige com água; o volume, com sal. Se os dois brigam, ganha o volume.", "La osmolaridad se corrige con agua; el volumen, con sal. Si chocan, gana el volumen."), null, AVISO);
    },
    /* néfron: segmento, transportador, diurético */
    rdNefron() {
      const R = [
        ["tudo tcp", "bl", T("Túbulo proximal", "Túbulo proximal"), T("~67% do Na⁺", "~67% del Na⁺"), T("NHE3, SGLT2, bomba Na⁺/K⁺", "NHE3, SGLT2, bomba Na⁺/K⁺"), T("angiotensina II · acetazolamida", "angiotensina II · acetazolamida")],
        ["tudo alca", "sur", T("Alça descendente", "Asa descendente"), T("só água (AQP1)", "solo agua (AQP1)"), T("deixa sair água, não sal", "deja salir agua, no sal"), T("o líquido se concentra", "el líquido se concentra")],
        ["tudo alca", "vi", T("Ascendente grossa", "Ascendente gruesa"), T("~25% do Na⁺", "~25% del Na⁺"), T("NKCC2 e ROMK, sem água", "NKCC2 y ROMK, sin agua"), T("luz +: Ca²⁺ e Mg²⁺ · furosemida", "luz +: Ca²⁺ y Mg²⁺ · furosemida")],
        ["tudo dist", "gr", T("Distal inicial", "Distal inicial"), T("5 a 7% do Na⁺", "5 a 7% del Na⁺"), T("NCC; TRPV5 (Ca²⁺, PTH)", "NCC; TRPV5 (Ca²⁺, PTH)"), T("tiazidas", "tiazidas")],
        ["tudo col", "rs", T("Coletor", "Colector"), T("ajuste fino", "ajuste fino"), T("ENaC, ROMK, AQP2 (ADH)", "ENaC, ROMK, AQP2 (ADH)"), T("aldosterona · amilorida", "aldosterona · amilorida")]
      ];
      let corpo = "";
      R.forEach((r, i) => { const y = 10 + i * 56;
        corpo += g(r[0], caixa(8, y, 128, 46, r[1], r[2], r[3]) + tx(146, y + 20, r[4]) + tx(146, y + 37, r[5], { c: "mut" })); });
      return U.estados(T("O néfron, segmento por segmento", "La nefrona, segmento por segmento"), svg(292, T("Segmentos do néfron com transportadores e diuréticos", "Segmentos de la nefrona con transportadores y diuréticos"), corpo), [
        { id: "tudo", r: T("Tudo", "Todo"), d: T("<b>O Na⁺ filtra livre e se reabsorve por partes:</b> proximal ~67%, ascendente grossa ~25%, distal 5 a 7% e o coletor ajusta o resto com a aldosterona.", "<b>El Na⁺ filtra libre y se reabsorbe por partes:</b> proximal ~67%, ascendente gruesa ~25%, distal 5 a 7% y el colector ajusta el resto con la aldosterona.") },
        { id: "tcp", r: T("Proximal", "Proximal"), d: T("<b>Isosmótico: a água segue o soluto (AQP1).</b> A bomba basolateral baixa o Na⁺ da célula e ele entra com a glicose (SGLT2) e trocado por H⁺ (NHE3). Reabsorve 100% da glicose e aminoácidos e ~85% do HCO₃⁻. Também secreta fármacos (OAT, OCT).", "<b>Isosmótico: el agua sigue al soluto (AQP1).</b> La bomba basolateral baja el Na⁺ de la célula y entra con la glucosa (SGLT2) y a cambio de H⁺ (NHE3). Reabsorbe el 100% de glucosa y aminoácidos y ~85% del HCO₃⁻. También secreta fármacos (OAT, OCT).") },
        { id: "alca", r: T("Alça", "Asa"), d: T("<b>Descendente: só água. Ascendente grossa: só sal (segmento diluidor).</b> NKCC2 mete Na⁺-K⁺-2Cl⁻; o K⁺ volta por ROMK e deixa a luz positiva, que empurra Ca²⁺ e Mg²⁺ entre as células. A furosemida bloqueia o NKCC2.", "<b>Descendente: solo agua. Ascendente gruesa: solo sal (segmento diluyente).</b> NKCC2 mete Na⁺-K⁺-2Cl⁻; el K⁺ vuelve por ROMK y deja la luz positiva, que empuja Ca²⁺ y Mg²⁺ entre las células. La furosemida bloquea el NKCC2.") },
        { id: "dist", r: T("Distal", "Distal"), d: T("<b>NCC (Na⁺-Cl⁻), impermeável à água.</b> As tiazidas o bloqueiam. Aqui o PTH sobe a reabsorção de Ca²⁺ por TRPV5.", "<b>NCC (Na⁺-Cl⁻), impermeable al agua.</b> Las tiazidas lo bloquean. Acá el PTH sube la reabsorción de Ca²⁺ por TRPV5.") },
        { id: "col", r: T("Coletor", "Colector"), d: T("<b>Células principais: ENaC (Na⁺), ROMK (K⁺), AQP2 (água, se há ADH).</b> A aldosterona sobe ENaC, ROMK e a bomba. Amilorida bloqueia ENaC; espironolactona, o receptor da aldosterona. Intercaladas α secretam H⁺; β secretam HCO₃⁻.", "<b>Células principales: ENaC (Na⁺), ROMK (K⁺), AQP2 (agua, si hay ADH).</b> La aldosterona sube ENaC, ROMK y la bomba. Amilorida bloquea ENaC; espironolactona, el receptor de aldosterona. Intercaladas α secretan H⁺; β secretan HCO₃⁻.") }
      ], { cap: T("Os 25% da ascendente grossa, a angiotensina II no proximal e a acetazolamida são conhecimento geral. ", "El 25% de la ascendente gruesa, la angiotensina II en el proximal y la acetazolamida son conocimiento general. ") + AVISO });
    },
    /* ADH na célula principal */
    rdADH() {
      const P = [["bl", T("ADH no receptor V2", "ADH en el receptor V2"), T("membrana basolateral", "membrana basolateral")],
        ["vi", T("Gs → adenilil ciclase", "Gs → adenilil ciclasa"), T("AMPc → PKA", "AMPc → PKA")],
        ["gr", T("AQP2 vai à membrana apical", "AQP2 va a la membrana apical"), T("a água entra pela luz", "el agua entra desde la luz")],
        ["sur", T("A água sai para o sangue", "El agua sale a la sangre"), T("por AQP3 e AQP4", "por AQP3 y AQP4")],
        ["am", T("Coletor medular interno", "Colector medular interno"), T("UT-A1 deixa sair a ureia", "UT-A1 deja salir la urea")]];
      let corpo = "";
      P.forEach((p, i) => { const y = 10 + i * 64; corpo += caixa(70, y, 220, 46, p[0], p[1], p[2]) + (i < 4 ? seta(`M180 ${y + 46} V${y + 62}`, "ink") : ""); });
      corpo += tx(180, 336, T("V1 (vasos): Gq → IP3 e Ca²⁺ → vasoconstrição", "V1 (vasos): Gq → IP3 y Ca²⁺ → vasoconstricción"), { a: "middle", c: "mut" });
      return simples(T("O que o ADH faz na célula principal", "Qué hace el ADH en la célula principal"), svg(346, T("Cascata do ADH no receptor V2", "Cascada del ADH en el receptor V2"), corpo),
        T("Sem ADH a urina sai diluída; com ADH máximo chega a 1200 mOsm/L, como a papila. ", "Sin ADH la orina sale diluida; con ADH máximo llega a 1200 mOsm/L, como la papila. ") + AVISO);
    },
    /* DI e SIADH */
    rdDI() {
      return tabela(T("Diabetes insípida e SIADH", "Diabetes insípida y SIADH"), ["ADH", T("Plasma", "Plasma"), T("Urina", "Orina"), "dDAVP"], [
        [T("DI central", "DI central"), v.dn(T("baixa ou ausente", "baja o ausente")), v.up(T("Na⁺ alto", "Na⁺ alto")), v.dn(T("diluída, muita", "diluida, mucha")), v.up(T("concentra", "concentra"))],
        [T("DI nefrogênica", "DI nefrogénica"), v.tx(T("normal ou alta", "normal o alta")), v.up(T("Na⁺ alto", "Na⁺ alto")), v.dn(T("diluída, muita", "diluida, mucha")), v.eq(T("não muda", "no cambia"))],
        ["SIADH", v.up(T("alta sem motivo", "alta sin motivo")), v.dn(T("Na⁺ baixo", "Na⁺ bajo")), v.up(T("concentrada, Na⁺ > 30", "concentrada, Na⁺ > 30")), v.na()]
      ], T("A desmopresina (dDAVP) separa as duas DI: a central responde, a nefrogênica não.", "La desmopresina (dDAVP) separa las dos DI: la central responde, la nefrogénica no."), null,
        T("Da seção sobre ADH do seu apunte. ", "De la sección sobre ADH de tu apunte. ") + AVISO);
    },
    /* valores normais */
    rdNormais() {
      return tabela(T("Valores normais no plasma", "Valores normales en plasma"), [T("Normal", "Normal")], [
        ["Na⁺", v.tx("135 a 145 mEq/L")], ["K⁺", v.tx("3,5 a 5,0 mEq/L")], ["Cl⁻", v.tx("96 a 106 mEq/L")], ["HCO₃⁻", v.tx("22 a 26 mEq/L")],
        ["Anion gap", v.tx(T("8 a 12 (ou 8 a 16)", "8 a 12 (o 8 a 16)"))], [T("Osmolaridade", "Osmolaridad"), v.tx("275 a 295 mOsm/kg")],
        [T("Ca²⁺ total", "Ca²⁺ total"), v.tx("8,5 a 10,5 mg/dL")], ["Mg²⁺", v.tx("1,7 a 2,4 mg/dL")], [T("Fosfato", "Fosfato"), v.tx("2,5 a 4,5 mg/dL")]
      ], T("Osmolaridade = 2 × Na⁺ + glicose/18 + ureia/6.", "Osmolaridad = 2 × Na⁺ + glucosa/18 + urea/6."), null,
        T("Ca²⁺, Mg²⁺ e fosfato são conhecimento geral; o anion gap aparece com dois valores no seu apunte. ", "Ca²⁺, Mg²⁺ y fosfato son conocimiento general; el anion gap aparece con dos valores en tu apunte. ") + AVISO);
    },
    /* gasometria em 4 passos */
    rdGaso() {
      const P = [["bl", T("1. Olhe o pH", "1. Mirá el pH"), T("< 7,35 acidemia · > 7,45 alcalemia", "< 7,35 acidemia · > 7,45 alcalemia")],
        ["vi", T("2. Quem explica?", "2. ¿Quién lo explica?"), T("PCO₂ (respiratório) ou HCO₃⁻ (metabólico)", "PCO₂ (respiratorio) o HCO₃⁻ (metabólico)")],
        ["gr", T("3. A compensação é a esperada?", "3. ¿La compensación es la esperada?"), T("fora do esperado: segundo distúrbio", "fuera de lo esperado: segundo trastorno")],
        ["am", T("4. Acidose metabólica?", "4. ¿Acidosis metabólica?"), T("anion gap = Na⁺ − (Cl⁻ + HCO₃⁻)", "anion gap = Na⁺ − (Cl⁻ + HCO₃⁻)")]];
      let corpo = "";
      P.forEach((p, i) => { const y = 10 + i * 62; corpo += caixa(30, y, 300, 46, p[0], p[1], p[2]) + (i < 3 ? seta(`M180 ${y + 46} V${y + 60}`, "ink") : ""); });
      corpo += tx(180, 270, "pH = 6,1 + log (HCO₃⁻ / 0,03 × PCO₂)", { a: "middle" }) +
        tx(180, 290, T("Normal: 24 / 1,2 = 20 → log 1,3 → pH 7,40", "Normal: 24 / 1,2 = 20 → log 1,3 → pH 7,40"), { a: "middle", c: "mut" });
      return simples(T("Ler uma gasometria em 4 passos", "Leer una gasometría en 4 pasos"), svg(300, T("Quatro passos para ler a gasometria", "Cuatro pasos para leer la gasometría"), corpo), AVISO);
    },
    /* compensações */
    rdComp() {
      return tabela(T("Compensação esperada", "Compensación esperada"), [T("Primário", "Primario"), T("Compensação", "Compensación")], [
        [T("Acidose metabólica", "Acidosis metabólica"), v.dn("HCO₃⁻"), v.tx("PCO₂ = 1,5 × HCO₃⁻ + 8 ± 2")],
        [T("Alcalose metabólica", "Alcalosis metabólica"), v.up("HCO₃⁻"), v.tx(T("PCO₂ +0,7 por 1 de HCO₃⁻", "PCO₂ +0,7 por 1 de HCO₃⁻"))],
        [T("Acidose resp. aguda", "Acidosis resp. aguda"), v.up("PCO₂"), v.tx(T("HCO₃⁻ +1 por 10", "HCO₃⁻ +1 por 10"))],
        [T("Acidose resp. crônica", "Acidosis resp. crónica"), v.up("PCO₂"), v.tx(T("HCO₃⁻ +3,5 a 4 por 10", "HCO₃⁻ +3,5 a 4 por 10"))],
        [T("Alcalose resp. aguda", "Alcalosis resp. aguda"), v.dn("PCO₂"), v.tx(T("HCO₃⁻ −2 por 10", "HCO₃⁻ −2 por 10"))],
        [T("Alcalose resp. crônica", "Alcalosis resp. crónica"), v.dn("PCO₂"), v.tx(T("HCO₃⁻ −4 a 5 por 10", "HCO₃⁻ −4 a 5 por 10"))]
      ], T("A primeira linha é a fórmula de Winters. Se o medido sai do esperado, há um segundo distúrbio.", "La primera fila es la fórmula de Winters. Si lo medido se sale de lo esperado, hay un segundo trastorno."), null, AVISO);
    },
    /* ATR */
    rdATR() {
      return tabela(T("Acidose tubular renal", "Acidosis tubular renal"), [T("Falha", "Falla"), "K⁺", T("pH da urina", "pH urinario")], [
        [T("Tipo 1 (distal)", "Tipo 1 (distal)"), v.tx(T("não secreta H⁺", "no secreta H⁺")), v.dn(T("baixo", "bajo")), v.up("> 5,5")],
        [T("Tipo 2 (proximal)", "Tipo 2 (proximal)"), v.tx(T("não reabsorve HCO₃⁻", "no reabsorbe HCO₃⁻")), v.dn(T("baixo", "bajo")), v.tx(T("< 5,5 quando o HCO₃⁻ já caiu", "< 5,5 cuando el HCO₃⁻ ya bajó"))],
        [T("Tipo 4", "Tipo 4"), v.tx(T("falta ou resistência à aldosterona", "falta o resistencia a la aldosterona")), v.up(T("alto", "alto")), v.dn("< 5,5")]
      ], T("As três dão acidose metabólica com anion gap normal.", "Las tres dan acidosis metabólica con anion gap normal."), null,
        T("O pH da urina dos tipos 2 e 4 é conhecimento geral. ", "El pH urinario de los tipos 2 y 4 es conocimiento general. ") + AVISO);
    },
    /* onde se reabsorve cada íon */
    rdIons() {
      return tabela(T("Onde se reabsorve cada íon", "Dónde se reabsorbe cada ion"), [T("Proximal", "Proximal"), T("Asc. grossa", "Asc. gruesa"), T("Distal", "Distal"), T("Regula", "Regula")], [
        ["K⁺", v.tx("~67%"), v.tx("~20%"), v.tx(T("secreta no coletor", "se secreta en colector")), v.tx(T("aldosterona, fluxo, K⁺", "aldosterona, flujo, K⁺"))],
        ["Ca²⁺", v.tx("~67%"), v.tx("~25%"), v.tx("~8%"), v.tx(T("PTH (distal)", "PTH (distal)"))],
        ["Mg²⁺", v.tx("~30%"), v.tx("~60%"), v.tx("~5%"), v.na()],
        [T("Fosfato", "Fosfato"), v.tx("~85%"), v.na(), v.na(), v.tx(T("PTH e FGF-23 inibem", "PTH y FGF-23 inhiben"))]
      ], T("O Mg²⁺ é o único que se reabsorve mais na ascendente grossa que no proximal.", "El Mg²⁺ es el único que se reabsorbe más en la ascendente gruesa que en el proximal."), null,
        T("Porcentagens do seu apunte renal. ", "Porcentajes de tu apunte renal. ") + AVISO);
    },
    /* potássio interno */
    rdK() {
      return tabela(T("O que move o K⁺ entre célula e plasma", "Qué mueve el K⁺ entre célula y plasma"), [T("Efeito", "Efecto")], [
        [T("Insulina", "Insulina"), v.dn(T("mete na célula", "lo mete en la célula"))],
        [T("Agonistas β2", "Agonistas β2"), v.dn(T("mete na célula", "lo mete en la célula"))],
        [T("Alcalose", "Alcalosis"), v.dn(T("mete na célula", "lo mete en la célula"))],
        [T("Acidose", "Acidosis"), v.up(T("tira da célula", "lo saca de la célula"))],
        [T("Falta de insulina", "Falta de insulina"), v.up(T("tira da célula", "lo saca de la célula"))],
        [T("Hiperosmolaridade, lise", "Hiperosmolaridad, lisis"), v.up(T("tira da célula", "lo saca de la célula"))]
      ], T("As setas mostram o K⁺ do plasma: ↓ cai, ↑ sobe.", "Las flechas muestran el K⁺ del plasma: ↓ baja, ↑ sube."), null, AVISO);
    },
    /* arteríolas */
    rdArt() {
      return tabela(T("Arteríolas: FPR, TFG e FF", "Arteriolas: FPR, TFG y FF"), ["FPR", "TFG", "FF"], [
        [T("Contrair a aferente", "Contraer la aferente"), v.dn(), v.dn(), v.eq()],
        [T("Dilatar a aferente (PG)", "Dilatar la aferente (PG)"), v.up(), v.up(), v.eq()],
        [T("Contrair a eferente (AII)", "Contraer la eferente (AII)"), v.dn(), v.up(), v.up()],
        [T("Dilatar a eferente (IECA)", "Dilatar la eferente (IECA)"), v.up(), v.dn(), v.dn()]
      ], T("FF = TFG / FPR. AINE (sem prostaglandinas) + IECA (sem angiotensina II) num paciente desidratado derrubam a TFG.", "FF = TFG / FPR. AINE (sin prostaglandinas) + IECA (sin angiotensina II) en un paciente deshidratado tiran la TFG."), null,
        T("Tabela do seu apunte renal. ", "Tabla de tu apunte renal. ") + AVISO);
    },
    /* SRAA */
    rdSRAA() {
      const corpo = caixa(8, 10, 108, 46, "sur", T("Pressão baixa", "Presión baja"), T("na aferente", "en la aferente")) +
        caixa(126, 10, 108, 46, "sur", T("Pouco NaCl", "Poco NaCl"), T("mácula densa", "mácula densa")) +
        caixa(244, 10, 108, 46, "sur", T("Simpático β1", "Simpático β1")) +
        seta("M62 56 L150 84", "ink") + seta("M180 56 V84", "ink") + seta("M298 56 L210 84", "ink") +
        caixa(80, 88, 200, 46, "am", "Renina", T("células justaglomerulares", "células yuxtaglomerulares")) + seta("M180 134 V150", "ink") +
        caixa(80, 154, 200, 40, "bl", T("Angiotensinogênio → AI", "Angiotensinógeno → AI")) + seta("M180 194 V210", "ink") +
        caixa(80, 214, 200, 40, "vi", T("ECA (pulmão) → AII", "ECA (pulmón) → AII")) + seta("M150 254 L92 274", "ink") + seta("M210 254 L268 274", "ink") +
        caixa(8, 278, 168, 46, "rd", T("Vasoconstrição", "Vasoconstricción"), T("contrai mais a eferente", "contrae más la eferente")) +
        caixa(184, 278, 168, 46, "gr", T("Aldosterona", "Aldosterona"), T("retém Na⁺, tira K⁺ e H⁺", "retiene Na⁺, saca K⁺ y H⁺")) +
        caixa(8, 332, 168, 46, "bl", T("Na⁺ no proximal", "Na⁺ en el proximal"), "NHE3") +
        caixa(184, 332, 168, 46, "vi", T("Sede e ADH", "Sed y ADH"));
      return simples(T("SRAA: 3 estímulos, 4 ações", "SRAA: 3 estímulos, 4 acciones"), svg(388, T("Estímulos da renina e ações da angiotensina II", "Estímulos de la renina y acciones de la angiotensina II"), corpo),
        T("O PNA faz o contrário: natriurese, dilata a aferente e inibe renina, aldosterona e ADH. ", "El PNA hace lo contrario: natriuresis, dilata la aferente e inhibe renina, aldosterona y ADH. ") + AVISO);
    },
    /* ondas lentas */
    rdOndas() {
      const P = 320 / 3, x0 = 20; let onda = `M${x0} 90`;
      for (let k = 0; k < 3; k++) { const a = k === 0 ? 10 : 24, xs = x0 + k * P;
        onda += ` C${xs + P * .2} 90 ${xs + P * .3} ${90 - a} ${xs + P * .5} ${90 - a} S${xs + P * .8} 90 ${xs + P} 90`; }
      let esp = "", forca = `M${x0} 170`;
      for (let k = 1; k < 3; k++) { const cx = x0 + (k + .5) * P;
        esp += `<path class="ln k-ink" d="M${cx - 9} 66 L${cx - 6} 42 L${cx - 3} 66 L${cx} 42 L${cx + 3} 66 L${cx + 6} 42 L${cx + 9} 66"/>`; }
      forca += ` H${x0 + 1.3 * P} Q${x0 + 1.5 * P} 140 ${x0 + 1.7 * P} 170 H${x0 + 2.3 * P} Q${x0 + 2.5 * P} 140 ${x0 + 2.7 * P} 170 H340`;
      const corpo = tx(20, 22, T("Potencial de membrana (onda lenta)", "Potencial de membrana (onda lenta)"), { c: "mut" }) +
        `<path class="ln k-rd" d="M20 74 H340"/>` + tx(340, 86, T("limiar", "umbral"), { a: "end", c: "t-rd" }) +
        `<path class="ln k-bl" d="${onda}"/>` + esp + tx(x0 + 1.5 * P + 14, 40, T("espigas", "espigas"), { c: "mut" }) +
        tx(20, 132, T("Força de contração", "Fuerza de contracción"), { c: "mut" }) + `<path class="ln k-gr" d="${forca}"/>` +
        caixa(8, 196, 108, 46, "sur", T("Estômago", "Estómago"), T("3 por minuto", "3 por minuto")) +
        caixa(126, 196, 108, 46, "sur", T("Duodeno", "Duodeno"), T("12 por minuto", "12 por minuto")) +
        caixa(244, 196, 108, 46, "sur", T("Íleo", "Íleon"), T("9 por minuto", "9 por minuto"));
      return simples(T("Ondas lentas: só contraem com espigas", "Ondas lentas: solo contraen con espigas"), svg(252, T("Onda lenta, limiar, espigas e contração", "Onda lenta, umbral, espigas y contracción"), corpo),
        T("As células de Cajal fazem a onda lenta; ela marca a frequência máxima de contração de cada segmento. ", "Las células de Cajal hacen la onda lenta; marca la frecuencia máxima de contracción de cada segmento. ") + AVISO);
    },
    /* célula parietal */
    rdParietal() {
      const corpo = `<rect class="f-sur" x="110" y="30" width="140" height="204" rx="16"/>` +
        tx(54, 22, T("Luz", "Luz"), { a: "middle" }) + tx(306, 22, T("Sangue", "Sangre"), { a: "middle" }) +
        tx(180, 58, "CO₂ + H₂O", { a: "middle" }) + seta("M180 66 V82", "ink") + tx(180, 98, "H₂CO₃", { a: "middle" }) +
        tx(180, 114, T("anidrase carbônica", "anhidrasa carbónica"), { a: "middle", c: "mut" }) +
        seta("M166 122 L144 140", "ink") + seta("M194 122 L216 140", "ink") +
        tx(142, 154, "H⁺", { a: "middle" }) + tx(220, 154, "HCO₃⁻", { a: "middle" }) +
        `<circle class="f-rd" cx="110" cy="182" r="13"/><circle class="f-bl" cx="250" cy="182" r="13"/><rect class="f-gr" x="104" y="208" width="12" height="20" rx="4"/>` +
        tx(54, 140, T("H⁺/K⁺-ATPase", "H⁺/K⁺-ATPasa"), { a: "middle", c: "mut" }) + tx(306, 140, T("troca com Cl⁻", "cambia con Cl⁻"), { a: "middle", c: "mut" }) +
        seta("M124 174 H34", "ink") + tx(78, 166, "H⁺", { a: "middle" }) +
        seta("M34 190 H122", "bl") + tx(78, 204, "K⁺", { a: "middle", c: "mut" }) +
        seta("M100 222 H34", "gr") + tx(60, 240, "Cl⁻", { a: "middle", c: "mut" }) +
        seta("M264 174 H346", "ink") + tx(306, 166, "HCO₃⁻", { a: "middle" }) +
        seta("M346 190 H264", "gr") + tx(306, 204, "Cl⁻", { a: "middle", c: "mut" }) +
        tx(180, 262, T("Maré alcalina: o HCO₃⁻ sobe no sangue após comer", "Marea alcalina: sube el HCO₃⁻ en sangre tras comer"), { a: "middle", c: "mut" }) +
        tx(180, 282, T("Estimulam: ACh (M3), gastrina, histamina (H2)", "Estimulan: ACh (M3), gastrina, histamina (H2)"), { a: "middle" }) +
        tx(180, 300, T("Inibem: somatostatina, prostaglandinas", "Inhiben: somatostatina, prostaglandinas"), { a: "middle" });
      return simples(T("Como a célula parietal faz HCl", "Cómo hace HCl la célula parietal"), svg(310, T("Célula parietal com bomba de prótons e troca HCO₃⁻/Cl⁻", "Célula parietal con bomba de protones e intercambio HCO₃⁻/Cl⁻"), corpo),
        T("Vermelho: bomba H⁺/K⁺; azul: troca HCO₃⁻/Cl⁻; verde: canal de Cl⁻. ", "Rojo: bomba H⁺/K⁺; azul: intercambio HCO₃⁻/Cl⁻; verde: canal de Cl⁻. ") + AVISO);
    },
    /* células gástricas */
    rdCelGast() {
      return tabela(T("Células do estômago", "Células del estómago"), [T("Onde", "Dónde"), T("Secreta", "Secreta"), T("Para quê", "Para qué")], [
        [T("Parietal", "Parietal"), v.tx(T("corpo e fundo", "cuerpo y fondo")), v.tx(T("HCl, fator intrínseco", "HCl, factor intrínseco")), v.tx(T("pepsina, germes, B12", "pepsina, gérmenes, B12"))],
        [T("Principal", "Principal"), v.tx(T("corpo e fundo", "cuerpo y fondo")), v.tx(T("pepsinogênio", "pepsinógeno")), v.tx(T("proteínas", "proteínas"))],
        ["G", v.tx(T("antro", "antro")), v.tx(T("gastrina", "gastrina")), v.up(T("HCl e ECL", "HCl y ECL"))],
        ["ECL", v.tx(T("corpo", "cuerpo")), v.tx(T("histamina", "histamina")), v.up("HCl (H2)")],
        ["D", v.tx(T("antro e corpo", "antro y cuerpo")), v.tx(T("somatostatina", "somatostatina")), v.dn(T("HCl e gastrina", "HCl y gastrina"))],
        [T("Mucosa", "Mucosa"), v.tx(T("toda", "toda")), v.tx(T("muco e HCO₃⁻", "moco y HCO₃⁻")), v.tx(T("protege", "protege"))]
      ], T("Fases: cefálica ~30% (vago), gástrica ~60% (gastrina), intestinal ~10%.", "Fases: cefálica ~30% (vago), gástrica ~60% (gastrina), intestinal ~10%."), null, AVISO);
    },
    /* vômitos */
    rdVomito() {
      return tabela(T("Vômitos: o que se perde", "Vómitos: qué se pierde"), [T("Produz", "Produce")], [
        [T("H⁺ (HCl)", "H⁺ (HCl)"), v.up(T("alcalose metabólica (HCO₃⁻ alto)", "alcalosis metabólica (HCO₃⁻ alto)"))],
        ["Cl⁻", v.dn(T("hipocloremia; Cl⁻ urinário < 20", "hipocloremia; Cl⁻ urinario < 20"))],
        [T("Água e Na⁺", "Agua y Na⁺"), v.dn(T("hipovolemia → SRAA → aldosterona", "hipovolemia → SRAA → aldosterona"))],
        [T("K⁺ (sobretudo pelo rim)", "K⁺ (sobre todo por el riñón)"), v.dn(T("hipopotassemia", "hipopotasemia"))]
      ], T("O rim não corrige porque falta volume (NHE3), há aldosterona (intercaladas α) e falta Cl⁻ (pendrina).", "El riñón no corrige porque falta volumen (NHE3), hay aldosterona (intercaladas α) y falta Cl⁻ (pendrina)."), null,
        T("Que o K⁺ se perde sobretudo pela urina é conhecimento geral. ", "Que el K⁺ se pierde sobre todo por la orina es conocimiento general. ") + AVISO);
    },
    /* enterócito */
    rdEntero() {
      return tabela(T("Por onde entra e sai cada coisa no enterócito", "Por dónde entra y sale cada cosa en el enterocito"), [T("Entra (luz)", "Entra (luz)"), T("Sai (sangue)", "Sale (sangre)")], [
        [T("Glicose, galactose", "Glucosa, galactosa"), v.tx(T("SGLT1 (com Na⁺)", "SGLT1 (con Na⁺)")), v.tx("GLUT2")],
        [T("Frutose", "Fructosa"), v.tx("GLUT5"), v.tx("GLUT2")],
        [T("Di e tripeptídeos", "Di y tripéptidos"), v.tx(T("PepT1 (com H⁺)", "PepT1 (con H⁺)")), v.tx(T("como aminoácidos", "como aminoácidos"))],
        [T("Gorduras", "Grasas"), v.tx(T("micelas", "micelas")), v.tx(T("quilomícrons → linfa", "quilomicrones → linfa"))],
        ["B12", v.tx(T("FI → cubilina (íleo)", "FI → cubilina (íleon)")), v.tx(T("com transcobalamina", "con transcobalamina"))],
        ["Ca²⁺", v.tx(T("TRPV6 (vitamina D)", "TRPV6 (vitamina D)")), v.tx("PMCA1b, NCX1")],
        [T("Ferro", "Hierro"), v.tx("Dcytb + DMT1"), v.tx(T("ferroportina (hepcidina)", "ferroportina (hepcidina)"))]
      ], T("Água: o delgado absorve 7 a 8 L por dia, o cólon ~1,5 L, nas fezes ficam 100 a 200 ml.", "Agua: el delgado absorbe 7 a 8 L por día, el colon ~1,5 L, en las heces quedan 100 a 200 ml."), null,
        T("A transcobalamina é conhecimento geral. ", "La transcobalamina es conocimiento general. ") + AVISO);
    },
    /* onde se digere */
    rdDigest() {
      return tabela(T("Onde se digere cada coisa", "Dónde se digiere cada cosa"), [T("Carboidratos", "Carbohidratos"), T("Proteínas", "Proteínas"), T("Gorduras", "Grasas")], [
        [T("Boca", "Boca"), v.tx(T("amilase salivar", "amilasa salival")), v.na(), v.tx(T("lipase lingual", "lipasa lingual"))],
        [T("Estômago", "Estómago"), v.tx(T("amilase se apaga", "la amilasa se apaga")), v.tx(T("pepsina", "pepsina")), v.tx(T("lipase lingual", "lipasa lingual"))],
        [T("Duodeno", "Duodeno"), v.tx(T("amilase pancreática", "amilasa pancreática")), v.tx(T("tripsina e cia.", "tripsina y cía.")), v.tx(T("lipase + colipase", "lipasa + colipasa"))],
        [T("Borda em escova", "Borde en cepillo"), v.tx(T("maltase, sacarase, lactase", "maltasa, sacarasa, lactasa")), v.tx(T("peptidases", "peptidasas")), v.na()],
        [T("Absorve-se como", "Se absorbe como"), v.tx(T("monossacarídeos", "monosacáridos")), v.tx(T("aminoácidos, di e tri", "aminoácidos, di y tri")), v.tx(T("ácidos graxos, 2-MG", "ácidos grasos, 2-MG"))]
      ], T("Só se absorvem monossacarídeos, aminoácidos, di e tripeptídeos e, com micelas, as gorduras.", "Solo se absorben monosacáridos, aminoácidos, di y tripéptidos y, con micelas, las grasas."), null, AVISO);
    },
    /* bilirrubina e icterícias */
    rdBili() {
      const P = [["tudo pre", "rs", T("Hemo → biliverdina", "Hemo → biliverdina")],
        ["tudo pre", "am", T("Bilirrubina indireta", "Bilirrubina indirecta"), T("não conjugada, com albumina", "no conjugada, con albúmina")],
        ["tudo hep", "vi", T("O fígado conjuga", "El hígado conjuga"), T("UDP-glucuroniltransferase", "UDP-glucuroniltransferasa")],
        ["tudo pos", "gr", T("Bilirrubina direta", "Bilirrubina directa"), T("conjugada, sai na bile (MRP2)", "conjugada, sale en la bilis (MRP2)")],
        ["tudo pos", "bl", T("Intestino: urobilinogênio", "Intestino: urobilinógeno"), T("pelas bactérias", "por las bacterias")]];
      let corpo = "";
      P.forEach((p, i) => { const y = 10 + i * 60; corpo += g(p[0], caixa(60, y, 240, 44, p[1], p[2], p[3]) + (i < 4 ? seta(`M180 ${y + 44} V${y + 58}`, "ink") : "")); });
      corpo += g("tudo pos", seta("M150 294 L92 312", "ink") + seta("M210 294 L268 312", "ink") +
        caixa(8, 316, 168, 46, "sur", T("~80% estercobilina", "~80% estercobilina"), T("cor das fezes", "color de las heces")) +
        caixa(184, 316, 168, 46, "sur", T("~20% se reabsorve", "~20% se reabsorbe"), T("urina: urobilina", "orina: urobilina")));
      return U.estados(T("Bilirrubina: do hemo às fezes", "Bilirrubina: del hemo a las heces"), svg(372, T("Caminho da bilirrubina e tipos de icterícia", "Camino de la bilirrubina y tipos de ictericia"), corpo), [
        { id: "tudo", r: T("Caminho", "Camino"), d: T("<b>Indireta (não conjugada) → o fígado conjuga → direta → bile → intestino.</b> Lá vira urobilinogênio: ~80% estercobilina (cor das fezes), ~20% se reabsorve e uma parte sai na urina.", "<b>Indirecta (no conjugada) → el hígado conjuga → directa → bilis → intestino.</b> Ahí se hace urobilinógeno: ~80% estercobilina (color de las heces), ~20% se reabsorbe y una parte sale en la orina.") },
        { id: "pre", r: T("Pré-hepática", "Prehepática"), d: T("<b>Hemólise: sobe a indireta.</b> Vai com a albumina e não se filtra: urina sem bilirrubina; fezes normais ou mais escuras.", "<b>Hemólisis: sube la indirecta.</b> Va con la albúmina y no se filtra: orina sin bilirrubina; heces normales o más oscuras.") },
        { id: "hep", r: T("Hepática", "Hepática"), d: T("<b>Hepatite, cirrose: sobem as duas.</b> Pode haver colúria; fezes claras ou normais.", "<b>Hepatitis, cirrosis: suben las dos.</b> Puede haber coluria; heces claras o normales.") },
        { id: "pos", r: T("Pós-hepática", "Poshepática"), d: T("<b>Obstrução: sobe a direta.</b> É solúvel, se filtra: colúria (urina escura). Não chega ao intestino: acolia (fezes brancas).", "<b>Obstrucción: sube la directa.</b> Es soluble, se filtra: coluria (orina oscura). No llega al intestino: acolia (heces blancas).") }
      ], { cap: AVISO });
    },
    /* hormônios GI */
    rdHormGI() {
      return tabela(T("Hormônios gastrointestinais", "Hormonas gastrointestinales"), [T("Célula", "Célula"), T("Libera", "La libera"), T("Faz", "Hace")], [
        [T("Gastrina", "Gastrina"), v.tx(T("G (antro)", "G (antro)")), v.tx(T("peptídeos, distensão, vago", "péptidos, distensión, vago")), v.up(T("HCl, trofismo", "HCl, trofismo"))],
        ["CCK", v.tx(T("I (duodeno)", "I (duodeno)")), v.tx(T("gorduras, peptídeos", "grasas, péptidos")), v.up(T("enzimas; vesícula; Oddi relaxa", "enzimas; vesícula; Oddi se relaja"))],
        [T("Secretina", "Secretina"), v.tx(T("S (duodeno)", "S (duodeno)")), v.tx(T("ácido (pH < 4,5)", "ácido (pH < 4,5)")), v.up(T("HCO₃⁻; HCl ↓", "HCO₃⁻; HCl ↓"))],
        ["GIP", v.tx(T("K (duodeno)", "K (duodeno)")), v.tx(T("glicose, gorduras", "glucosa, grasas")), v.up(T("insulina; HCl ↓", "insulina; HCl ↓"))],
        [T("Motilina", "Motilina"), v.tx(T("duodeno", "duodeno")), v.tx(T("jejum", "ayuno")), v.tx(T("complexo motor migratório", "complejo motor migratorio"))]
      ], T("Secretina age por AMPc nos ductos; CCK por IP3/Ca²⁺ nos ácinos. A acetilcolina potencia as duas.", "La secretina actúa por AMPc en los conductos; la CCK por IP3/Ca²⁺ en los acinos. La acetilcolina potencia a las dos."), null, AVISO);
    },
    /* pancreatite */
    rdPancr() {
      return tabela(T("Pancreatite aguda: os hormônios", "Pancreatitis aguda: las hormonas"), [T("Na pancreatite", "En la pancreatitis"), T("Produz", "Produce")], [
        [T("Insulina", "Insulina"), v.dn(T("cai", "baja")), v.up(T("hiperglicemia", "hiperglucemia"))],
        [T("Glucagon, catecolaminas, cortisol", "Glucagón, catecolaminas, cortisol"), v.up(T("sobem (estresse)", "suben (estrés)")), v.up(T("hiperglicemia", "hiperglucemia"))],
        ["PTH", v.up(T("sobe", "sube")), v.dn(T("não dá conta: hipocalcemia", "no alcanza: hipocalcemia"))],
        ["CCK", v.tx(T("se come, estimula o ácino", "si come, estimula el acino")), v.tx(T("mais dano: jejum no início", "más daño: ayuno al inicio"))]
      ], T("Hipocalcemia por saponificação: o Ca²⁺ se gruda nos ácidos graxos da gordura necrosada.", "Hipocalcemia por saponificación: el Ca²⁺ se pega a los ácidos grasos de la grasa necrosada."), null, AVISO);
    },
    /* SNA no tubo digestivo */
    rdSNA() {
      return tabela(T("Quem manda no tubo digestivo", "Quién manda en el tubo digestivo"), [T("Parassimpático", "Parasimpático"), T("Simpático", "Simpático")], [
        [T("Nervos", "Nervios"), v.tx(T("vago e pélvicos", "vago y pélvicos")), v.tx(T("celíaco, mesentéricos", "celíaco, mesentéricos"))],
        [T("Motilidade", "Motilidad"), v.up(), v.dn()],
        [T("Secreção", "Secreción"), v.up(), v.dn()],
        [T("Esfíncteres", "Esfínteres"), v.dn(T("relaxam (VIP, NO)", "se relajan (VIP, NO)")), v.up(T("contraem", "se contraen"))],
        [T("Saliva", "Saliva"), v.up(T("muita, aquosa (M3)", "mucha, acuosa (M3)")), v.up(T("espessa, enzimas (β)", "espesa, enzimas (β)"))]
      ], T("No SNE: acetilcolina e substância P contraem; VIP e óxido nítrico relaxam.", "En el SNE: acetilcolina y sustancia P contraen; VIP y óxido nítrico relajan."), null, AVISO);
    }
  };

  const temas = [
  { id: "hidro", n: "P3.1",
    nome: T("Balanço hidroeletrolítico", "Balance hidroelectrolítico"), curto: T("Água e sódio", "Agua y sodio"),
    sub: T("Osmolaridade x volume, ADH, como o rim concentra a urina, DI e SIADH, clearance", "Osmolaridad vs volumen, ADH, cómo el riñón concentra la orina, DI y SIADH, clearance"),
    estudado: "2026-12-12", figuras: ["rdSensor", "rdADH", "rdDI", "rdNormais"],
    aviso: T("Filtração, clearance e túbulo não estão como temas na sua lista: aqui ficou só a base que o balanço precisa. Os valores de Ca²⁺, Mg²⁺ e fosfato da tabela são conhecimento geral; confira no Costanzo. O anion gap aparece como 8 a 12 e, em outro lugar do seu apunte, 8 a 16: confirme com o professor.", "Filtración, clearance y túbulo no están como temas en tu lista: acá quedó solo la base que el balance necesita. Los valores de Ca²⁺, Mg²⁺ y fosfato de la tabla son conocimiento general; conferilos en el Costanzo. El anion gap aparece como 8 a 12 y, en otro lugar de tu apunte, 8 a 16: confirmalo con el profesor."),
    chave: T("A osmolaridade se corrige com água (ADH e sede); o volume, com sal (SRAA, simpático, peptídeo natriurético). Se os dois brigam, ganha o volume.", "La osmolaridad se corrige con agua (ADH y sed); el volumen, con sal (SRAA, simpático, péptido natriurético). Si chocan, gana el volumen."),
    resumo: [
      [T("Dois controles separados", "Dos controles separados"), [T("Osmorreceptores do OVLT sentem 1% de mudança na osmolaridade → ADH e sede. Barorreceptores precisam de quedas de 8 a 10% de volume ou pressão → simpático, SRAA, ADH.", "Los osmorreceptores del OVLT sensan 1% de cambio en la osmolaridad → ADH y sed. Los barorreceptores necesitan caídas de 8 a 10% de volumen o presión → simpático, SRAA, ADH."), T("Numa hemorragia grave o ADH se libera mesmo com hiponatremia: o volume manda.", "En una hemorragia grave el ADH se libera aunque haya hiponatremia: el volumen manda."), T("Comer sal não sobe a natremia: sobe a osmolaridade, sai ADH, retém-se água e o que sobe é o volume do LEC. A aldosterona muda o volume; o ADH sozinho baixa a natremia.", "Comer sal no sube la natremia: sube la osmolaridad, sale ADH, se retiene agua y lo que sube es el volumen del LEC. La aldosterona cambia el volumen; el ADH solo baja la natremia.")]],
      [T("Números do rim", "Números del riñón"), [T("Rim recebe 20 a 25% do DC: FSR ~1100 a 1200 mL/min, FPR ~600 mL/min. TFG ~120 a 125 mL/min (180 L/dia). FF = TFG/FPR ≈ 0,20.", "El riñón recibe 20 a 25% del GC: FSR ~1100 a 1200 mL/min, FPR ~600 mL/min. TFG ~120 a 125 mL/min (180 L/día). FF = TFG/FPR ≈ 0,20."), T("Osmolaridade = 2 × Na⁺ + glicose/18 + ureia/6. Normal 275 a 295. Gap osmolar normal < 10.", "Osmolaridad = 2 × Na⁺ + glucosa/18 + urea/6. Normal 275 a 295. Gap osmolar normal < 10."), T("Clearance C = U × V / P. A creatinina se secreta um pouco (~10%): superestima a TFG. Se a creatinina dobra, a TFG caiu à metade.", "Clearance C = U × V / P. La creatinina se secreta un poco (~10%): sobrestima la TFG. Si la creatinina se duplica, la TFG cayó a la mitad.")]],
      [T("Como o rim concentra", "Cómo concentra el riñón"), [T("Gradiente medular de 300 (córtex) a 1200 mOsm/L (papila). A ascendente grossa tira NaCl sem água (200 mOsm de diferença) e o fluxo multiplica o efeito: multiplicador por contracorrente.", "Gradiente medular de 300 (corteza) a 1200 mOsm/L (papila). La ascendente gruesa saca NaCl sin agua (200 mOsm de diferencia) y el flujo multiplica el efecto: multiplicador por contracorriente."), T("A ureia sai pelo UT-A1 (com ADH) e dá até 50% da osmolaridade da medula interna. Os vasa recta trocam passivamente e não lavam o gradiente.", "La urea sale por UT-A1 (con ADH) y da hasta el 50% de la osmolaridad de la médula interna. Los vasa recta intercambian pasivamente y no lavan el gradiente."), T("Clearance de água livre: CH₂O = V − Cosm. Positivo: urina diluída. Negativo: concentrada.", "Clearance de agua libre: CH₂O = V − Cosm. Positivo: orina diluida. Negativo: concentrada.")]],
      [T("ADH na clínica", "ADH en la clínica"), [T("Feito nos núcleos supraóptico e paraventricular, liberado na neuro-hipófise. V2: AQP2. V1: vasoconstrição. Álcool inibe; angiotensina II, dor, náusea e nicotina estimulam.", "Se fabrica en los núcleos supraóptico y paraventricular y se libera en la neurohipófisis. V2: AQP2. V1: vasoconstricción. El alcohol lo inhibe; angiotensina II, dolor, náuseas y nicotina lo estimulan."), T("DI: poliúria diluída (> 3 L/dia). Central responde à dDAVP; nefrogênica (lítio, hipercalcemia, hipopotassemia) não.", "DI: poliuria diluida (> 3 L/día). La central responde a la dDAVP; la nefrogénica (litio, hipercalcemia, hipopotasemia) no."), T("SIADH (carcinoma de pequenas células, SNC, ISRS, carbamazepina): hiponatremia euvolêmica, urina concentrada com Na⁺ alto. Não faz edema: a aldosterona se freia e sobe o peptídeo natriurético.", "SIADH (carcinoma de células pequeñas, SNC, ISRS, carbamazepina): hiponatremia euvolémica, orina concentrada con Na⁺ alto. No hace edemas: se frena la aldosterona y sube el péptido natriurético.")]]
    ],
    memo: [[T("#Osmolaridade:", "#Osmolaridad:"), T("água", "agua"), "+", "ADH", "+", T("sede", "sed")], [T("#Volume:", "#Volumen:"), T("sal", "sal"), "+", "SRAA", "+", T("simpático", "simpático"), "+", "PNA"], ["#ADH:", "V2", ">", "AMPc", ">", "PKA", ">", "AQP2"], [T("#Fórmula:", "#Fórmula:"), "2 Na⁺", "+", T("glicose/18", "glucosa/18"), "+", T("ureia/6", "urea/6")]],
    mapa: { c: T("Água e sódio", "Agua y sodio"), r: [
      { t: T("Osmolaridade", "Osmolaridad"), f: ["OVLT 1%", "ADH", T("sede", "sed")] },
      { t: T("Volume", "Volumen"), f: [T("barorreceptores 8 a 10%", "barorreceptores 8 a 10%"), "SRAA", T("peptídeo natriurético", "péptido natriurético")] },
      { t: T("Concentrar", "Concentrar"), f: [T("contracorrente", "contracorriente"), T("ureia (UT-A1)", "urea (UT-A1)"), "vasa recta"] },
      { t: T("Doenças", "Enfermedades"), f: [T("DI central e nefrogênica", "DI central y nefrogénica"), T("SIADH euvolêmica", "SIADH euvolémica")] }] },
    guiada: { q: T("Paciente com poliúria de urina diluída e Na⁺ 150. Recebe desmopresina e a osmolaridade da urina quase não muda. O que tem?", "Paciente con poliuria de orina diluida y Na⁺ 150. Recibe desmopresina y la osmolaridad urinaria casi no cambia. ¿Qué tiene?"), dicas: [T("Poliúria diluída com Na⁺ alto: é falta de ADH ou falta de resposta ao ADH?", "Poliuria diluida con Na⁺ alto: ¿es falta de ADH o falta de respuesta al ADH?"), T("Se a desmopresina dá ADH de fora, quem não responde?", "Si la desmopresina da ADH de afuera, ¿quién no responde?")],
      r: T("Diabetes insípida nefrogênica: o rim não responde ao ADH (lítio, hipercalcemia, hipopotassemia). Na central, a dDAVP sobe a osmolaridade da urina mais de 50%.", "Diabetes insípida nefrogénica: el riñón no responde al ADH (litio, hipercalcemia, hipopotasemia). En la central, la dDAVP sube la osmolaridad urinaria más del 50%.") },
    quiz: [
      { q: T("Na⁺ 140, glicose 90 e ureia 30 mg/dL. Osmolaridade calculada?", "Na⁺ 140, glucosa 90 y urea 30 mg/dL. ¿Osmolaridad calculada?"), o: ["280", "285", "290", "300"], c: 2, e: T("280 + 5 + 5 = 290 mOsm/kg.", "280 + 5 + 5 = 290 mOsm/kg.") },
      { q: T("Quem corrige o volume circulante efetivo?", "¿Quién corrige el volumen circulante efectivo?"), o: [T("Só o ADH", "Solo el ADH"), T("O sódio total: SRAA, simpático, peptídeo natriurético", "El sodio total: SRAA, simpático, péptido natriurético"), T("A sede", "La sed"), T("Os osmorreceptores", "Los osmorreceptores")], c: 1, e: T("A osmolaridade se corrige com água; o volume, com sal.", "La osmolaridad se corrige con agua; el volumen, con sal.") },
      { q: T("Onde o ADH põe a AQP2?", "¿Dónde pone el ADH la AQP2?"), o: [T("Membrana apical da célula principal do coletor", "Membrana apical de la célula principal del colector"), T("Basolateral do túbulo proximal", "Basolateral del túbulo proximal"), T("Alça descendente", "Asa descendente"), T("Ascendente grossa", "Ascendente gruesa")], c: 0, e: T("Via V2 → Gs → AMPc → PKA. A água sai para o sangue por AQP3 e AQP4.", "Vía V2 → Gs → AMPc → PKA. El agua sale a la sangre por AQP3 y AQP4.") },
      { q: T("O que mais contribui para a osmolaridade da medula interna, além do NaCl?", "¿Qué más aporta a la osmolaridad de la médula interna, además del NaCl?"), o: [T("Glicose", "Glucosa"), T("Creatinina", "Creatinina"), T("Albumina", "Albúmina"), T("Ureia, pelo UT-A1", "Urea, por UT-A1")], c: 3, e: T("Até 50% da osmolaridade da medula interna.", "Hasta el 50% de la osmolaridad de la médula interna.") },
      { q: T("SIADH por carcinoma de pequenas células: Na⁺ 122, sem edema. Por que não há edema?", "SIADH por carcinoma de células pequeñas: Na⁺ 122, sin edemas. ¿Por qué no hay edemas?"), o: [T("Porque o ADH não retém água", "Porque el ADH no retiene agua"), T("Porque falta albumina", "Porque falta albúmina"), T("Porque a aldosterona se freia e o peptídeo natriurético faz perder Na⁺", "Porque se frena la aldosterona y el péptido natriurético hace perder Na⁺"), T("Porque a TFG cai", "Porque cae la TFG")], c: 2, e: T("Fica uma hiponatremia euvolêmica com Na⁺ urinário alto.", "Queda una hiponatremia euvolémica con Na⁺ urinario alto."), d: 1 },
      { q: T("Clearance de água livre negativo significa:", "Clearance de agua libre negativo significa:"), o: [T("Urina diluída, sem ADH", "Orina diluida, sin ADH"), T("Urina concentrada, com ADH", "Orina concentrada, con ADH"), T("TFG baixa", "TFG baja"), T("Diurese osmótica", "Diuresis osmótica")], c: 1, e: "CH₂O = V − Cosm." }
    ],
    termos: [["sede", "sed"], ["urina", "orina"], ["ureia", "urea"], ["neuro-hipófise", "neurohipófisis"], ["euvolêmica", "euvolémica"]],
    erro: T("Achar que o sódio do plasma mede o sódio do corpo: a natremia fala de água (osmolaridade); o sódio total, do volume.", "Creer que el sodio en plasma mide el sodio del cuerpo: la natremia habla de agua (osmolaridad); el sodio total, del volumen.") },

  { id: "acidobase", n: "P3.2",
    nome: T("Equilíbrio ácido-base", "Manejo ácido-base"), curto: T("Ácido-base", "Ácido-base"),
    sub: T("Henderson-Hasselbalch, HCO₃⁻ e amônio, gasometria em 4 passos, compensações, anion gap e ATR", "Henderson-Hasselbalch, HCO₃⁻ y amonio, gasometría en 4 pasos, compensaciones, anion gap y ATR"),
    estudado: "2026-12-12", figuras: ["rdGaso", "rdComp", "rdATR"],
    aviso: T("O anion gap aparece como 8 a 12 e, em outro lugar do seu apunte, 8 a 16: confirme com o professor. A acetazolamida e o pH da urina das ATR tipo 2 e 4 são conhecimento geral.", "El anion gap aparece como 8 a 12 y, en otro lugar de tu apunte, 8 a 16: confirmalo con el profesor. La acetazolamida y el pH urinario de las ATR tipo 2 y 4 son conocimiento general."),
    chave: T("pH, quem explica, compensação esperada e anion gap. O pulmão mexe no CO₂ e o rim no HCO₃⁻: recupera o filtrado e faz novo excretando H⁺ com fosfato e amônio.", "pH, quién lo explica, compensación esperada y anion gap. El pulmón mueve el CO₂ y el riñón el HCO₃⁻: recupera el filtrado y hace nuevo excretando H⁺ con fosfato y amonio."),
    resumo: [
      [T("O tampão bicarbonato", "El buffer bicarbonato"), [T("pH = 6,1 + log (HCO₃⁻ / 0,03 × PCO₂). Normal: 24/1,2 = 20 → pH 7,40.", "pH = 6,1 + log (HCO₃⁻ / 0,03 × PCO₂). Normal: 24/1,2 = 20 → pH 7,40."), T("É o melhor tampão porque é aberto: o pulmão regula o CO₂ e o rim o HCO₃⁻.", "Es el mejor buffer porque es abierto: el pulmón regula el CO₂ y el riñón el HCO₃⁻.")]],
      [T("O que o rim faz", "Qué hace el riñón"), [T("Recupera ~85% do HCO₃⁻ filtrado no proximal: H⁺ sai por NHE3, anidrase carbônica IV na luz, CO₂ entra, anidrase II remonta.", "Recupera ~85% del HCO₃⁻ filtrado en el proximal: H⁺ sale por NHE3, anhidrasa carbónica IV en la luz, entra CO₂, la anhidrasa II lo vuelve a armar."), T("Faz HCO₃⁻ novo ao excretar H⁺: com fosfato (acidez titulável) e com amônio (glutamina → NH₄⁺ + HCO₃⁻). A urina não baixa de pH 4,5.", "Hace HCO₃⁻ nuevo al excretar H⁺: con fosfato (acidez titulable) y con amonio (glutamina → NH₄⁺ + HCO₃⁻). La orina no baja de pH 4,5."), T("Excreção ácida líquida = NH₄⁺ + acidez titulável − HCO₃⁻ urinário. Intercaladas α secretam H⁺; β secretam HCO₃⁻ (pendrina) na alcalose.", "Excreción neta de ácido = NH₄⁺ + acidez titulable − HCO₃⁻ urinario. Intercaladas α secretan H⁺; β secretan HCO₃⁻ (pendrina) en la alcalosis.")]],
      [T("Anion gap e alcalose", "Anion gap y alcalosis"), [T("AG = Na⁺ − (Cl⁻ + HCO₃⁻). Alto: cetoacidose, lática, uremia, metanol, salicilatos. Normal (hiperclorêmica): diarreia, ATR.", "AG = Na⁺ − (Cl⁻ + HCO₃⁻). Alto: cetoacidosis, láctica, uremia, metanol, salicilatos. Normal (hiperclorémica): diarrea, ATR."), T("Alcalose metabólica precisa de quem gere (perder H⁺) e quem mantenha (falta de volume, Cl⁻ ou K⁺). Cl⁻ urinário < 20: vômitos, responde à salina. > 20: Conn, Cushing, Bartter, Gitelman.", "La alcalosis metabólica necesita quien la genere (perder H⁺) y quien la mantenga (falta de volumen, Cl⁻ o K⁺). Cl⁻ urinario < 20: vómitos, responde a la salina. > 20: Conn, Cushing, Bartter, Gitelman.")]],
      [T("Causas das suas notas", "Causas de tus notas"), [T("Alcalose metabólica: vômitos, diuréticos, hiperaldosteronismo. Alcalose respiratória: hiperventilação, altura.", "Alcalosis metabólica: vómitos, diuréticos, hiperaldosteronismo. Alcalosis respiratoria: hiperventilación, altura."), T("Acidose metabólica: cetoacidose, insuficiência renal. Acidose respiratória: insuficiência respiratória, DPOC, pneumonia.", "Acidosis metabólica: cetoacidosis, insuficiencia renal. Acidosis respiratoria: insuficiencia respiratoria, EPOC, neumonía.")]]
    ],
    memo: [[T("#4 passos:", "#4 pasos:"), "pH", ">", T("quem", "quién"), ">", T("compensação", "compensación"), ">", "AG"], ["#Winters:", "1,5 × HCO₃⁻", "+", "8 ± 2"], [T("#Rim:", "#Riñón:"), T("recupera HCO₃⁻", "recupera HCO₃⁻"), "+", T("fosfato", "fosfato"), "+", T("amônio", "amonio")]],
    mapa: { c: T("Ácido-base", "Ácido-base"), r: [
      { t: T("Tampão", "Buffer"), f: ["pH = 6,1 + log", "24 / 1,2 = 20"] },
      { t: T("Rim", "Riñón"), f: [T("NHE3, ~85% proximal", "NHE3, ~85% proximal"), T("acidez titulável", "acidez titulable"), "NH₄⁺"] },
      { t: T("Leitura", "Lectura"), f: [T("4 passos", "4 pasos"), T("compensação esperada", "compensación esperada"), "anion gap"] },
      { t: "ATR", f: [T("1 distal, K⁺ baixo", "1 distal, K⁺ bajo"), T("2 proximal, K⁺ baixo", "2 proximal, K⁺ bajo"), T("4, K⁺ alto", "4, K⁺ alto")] }] },
    guiada: { q: T("Cetoacidose diabética com HCO₃⁻ de 12 e PCO₂ de 34. É simples ou há algo mais?", "Cetoacidosis diabética con HCO₃⁻ de 12 y PCO₂ de 34. ¿Es simple o hay algo más?"), dicas: [T("Que PCO₂ a fórmula de Winters espera?", "¿Qué PCO₂ espera la fórmula de Winters?"), T("Se a medida é mais alta que o esperado, o pulmão está ventilando de mais ou de menos?", "Si la medida es más alta que la esperada, ¿el pulmón ventila de más o de menos?")],
      r: T("Esperado: 1,5 × 12 + 8 = 26 ± 2 (24 a 28). Com 34, o pulmão não compensa o bastante: há também acidose respiratória.", "Esperado: 1,5 × 12 + 8 = 26 ± 2 (24 a 28). Con 34, el pulmón no compensa lo suficiente: hay además una acidosis respiratoria.") },
    quiz: [
      { q: T("Jovem ansioso: pH 7,56, PCO₂ 24, HCO₃⁻ 21. O que tem?", "Joven ansioso: pH 7,56, PCO₂ 24, HCO₃⁻ 21. ¿Qué tiene?"), o: [T("Alcalose metabólica", "Alcalosis metabólica"), T("Alcalose respiratória crônica", "Alcalosis respiratoria crónica"), T("Alcalose respiratória aguda simples", "Alcalosis respiratoria aguda simple"), T("Acidose mista", "Acidosis mixta")], c: 2, e: T("A PCO₂ caiu 16; esperado HCO₃⁻ 24 − 3,2 ≈ 21. Coincide.", "La PCO₂ bajó 16; esperado HCO₃⁻ 24 − 3,2 ≈ 21. Coincide."), d: 1 },
      { q: T("Anion gap normal (hiperclorêmico) aparece em:", "Anion gap normal (hiperclorémico) aparece en:"), o: [T("Cetoacidose", "Cetoacidosis"), T("Diarreia", "Diarrea"), T("Acidose lática", "Acidosis láctica"), T("Intoxicação por metanol", "Intoxicación por metanol")], c: 1, e: T("Perde-se HCO₃⁻ e retém-se Cl⁻.", "Se pierde HCO₃⁻ y se retiene Cl⁻.") },
      { q: T("Como o rim fabrica HCO₃⁻ novo?", "¿Cómo fabrica el riñón HCO₃⁻ nuevo?"), o: [T("Reabsorvendo o filtrado", "Reabsorbiendo el filtrado"), T("Secretando K⁺", "Secretando K⁺"), T("Com a pendrina", "Con la pendrina"), T("Excretando H⁺ com fosfato e amônio", "Excretando H⁺ con fosfato y amonio")], c: 3, e: T("A reabsorção só recupera o que filtrou.", "La reabsorción solo recupera lo que se filtró.") },
      { q: T("Estenose pilórica: pH 7,52, PCO₂ 48, HCO₃⁻ 38, Cl⁻ urinário 8. Como se trata?", "Estenosis pilórica: pH 7,52, PCO₂ 48, HCO₃⁻ 38, Cl⁻ urinario 8. ¿Cómo se trata?"), o: [T("Solução salina 0,9% com K⁺", "Solución salina 0,9% con K⁺"), T("Bicarbonato", "Bicarbonato"), T("Furosemida", "Furosemida"), T("Espironolactona sozinha", "Espironolactona sola")], c: 0, e: T("Alcalose cloro-sensível: falta volume e Cl⁻.", "Alcalosis cloro-sensible: falta volumen y Cl⁻."), d: 1 },
      { q: T("ATR com K⁺ alto:", "ATR con K⁺ alto:"), o: [T("Tipo 1", "Tipo 1"), T("Tipo 2", "Tipo 2"), T("Tipo 4", "Tipo 4"), T("Nenhuma", "Ninguna")], c: 2, e: T("Falta ou resistência à aldosterona.", "Falta o resistencia a la aldosterona.") },
      { q: T("Furosemida em dose alta: pH 7,49, HCO₃⁻ 33, K⁺ 3,1. Nome?", "Furosemida en dosis alta: pH 7,49, HCO₃⁻ 33, K⁺ 3,1. ¿Nombre?"), o: [T("Acidose tubular", "Acidosis tubular"), T("Alcalose por contração", "Alcalosis por contracción"), T("Alcalose respiratória", "Alcalosis respiratoria"), "SIADH"], c: 1, e: T("Perde-se volume sem bicarbonato e o HCO₃⁻ que fica se concentra.", "Se pierde volumen sin bicarbonato y el HCO₃⁻ que queda se concentra.") }
    ],
    termos: [["tampão", "buffer / tampón"], ["amônio", "amonio"], ["vômitos", "vómitos"], ["gasometria", "gasometría"], ["acidose", "acidosis"]],
    erro: T("Parar no pH e no primário: sem calcular a compensação esperada não se vê o segundo distúrbio.", "Quedarse en el pH y el primario: sin calcular la compensación esperada no se ve el segundo trastorno.") },

  { id: "ions", n: "P3.3",
    nome: T("Manejo de íons", "Manejo de iones"), curto: T("Íons", "Iones"),
    sub: T("Na⁺ por segmento e diuréticos, K⁺ interno e externo, Ca²⁺, fosfato e Mg²⁺", "Na⁺ por segmento y diuréticos, K⁺ interno y externo, Ca²⁺, fosfato y Mg²⁺"),
    estudado: "2026-12-12", figuras: ["rdNefron", "rdIons", "rdK"],
    aviso: T("Os 67% do proximal e os 5 a 7% do distal são da sua guia. Os 25% da ascendente grossa, a ação da angiotensina II no proximal e a acetazolamida são conhecimento geral.", "El 67% del proximal y el 5 a 7% del distal son de tu guía. El 25% de la ascendente gruesa, la acción de la angiotensina II en el proximal y la acetazolamida son conocimiento general."),
    chave: T("Cada segmento tem seu transportador e seu diurético: NHE3/SGLT2 (acetazolamida), NKCC2 (furosemida), NCC (tiazidas), ENaC (amilorida). O K⁺ que se perde depende da secreção no coletor.", "Cada segmento tiene su transportador y su diurético: NHE3/SGLT2 (acetazolamida), NKCC2 (furosemida), NCC (tiazidas), ENaC (amilorida). El K⁺ que se pierde depende de la secreción en el colector."),
    resumo: [
      [T("Sódio e diuréticos", "Sodio y diuréticos"), [T("Proximal ~67%, alça ~25%, distal ~5%, coletor ajusta com a aldosterona. A bomba Na⁺/K⁺ basolateral move tudo.", "Proximal ~67%, asa ~25%, distal ~5%, el colector ajusta con la aldosterona. La bomba Na⁺/K⁺ basolateral mueve todo."), T("Diuréticos de alça e tiazidas mandam mais Na⁺ e fluxo ao coletor: mais K⁺ secretado → hipopotassemia (e alcalose). Os poupadores de K⁺ agem no coletor.", "Diuréticos de asa y tiazidas mandan más Na⁺ y flujo al colector: más K⁺ secretado → hipopotasemia (y alcalosis). Los ahorradores de K⁺ actúan en el colector."), T("O proximal secreta fármacos: OAT (penicilina, furosemida) e OCT (morfina, cimetidina).", "El proximal secreta fármacos: OAT (penicilina, furosemida) y OCT (morfina, cimetidina).")]],
      [T("Potássio", "Potasio"), [T("Plasma 3,5 a 5,0; dentro da célula ~120. Define o potencial de repouso.", "Plasma 3,5 a 5,0; dentro de la célula ~120. Define el potencial de reposo."), T("Interno: insulina, β2 e alcalose o metem na célula; acidose, falta de insulina, hiperosmolaridade e lise o tiram.", "Interno: insulina, β2 y alcalosis lo meten en la célula; acidosis, falta de insulina, hiperosmolaridad y lisis lo sacan."), T("Externo: ~67% proximal, ~20% ascendente grossa; quanto se perde depende da secreção nas principais (aldosterona, fluxo, K⁺ alto).", "Externo: ~67% proximal, ~20% ascendente gruesa; cuánto se pierde depende de la secreción en las principales (aldosterona, flujo, K⁺ alto)."), T("Hiperpotassemia: T apiculada → primeiro gluconato de cálcio, depois insulina com glicose e β2. Hipopotassemia: onda U.", "Hiperpotasemia: T picuda → primero gluconato de calcio, después insulina con glucosa y β2. Hipopotasemia: onda U.")]],
      [T("Cálcio, fosfato e magnésio", "Calcio, fosfato y magnesio"), [T("Ca²⁺: ~40% ligado a proteínas, ~50% ionizado; filtra 60%. Reabsorve 99%: proximal ~67%, ascendente grossa ~25% (claudinas 16 e 19), distal ~8% (TRPV5, regula o PTH).", "Ca²⁺: ~40% unido a proteínas, ~50% ionizado; filtra el 60%. Reabsorbe el 99%: proximal ~67%, ascendente gruesa ~25% (claudinas 16 y 19), distal ~8% (TRPV5, lo regula el PTH)."), T("Alcalose: a albumina solta H⁺ e pega Ca²⁺ → cai o ionizado → parestesias, tetania. Ca corrigido = Ca + 0,8 × (4 − albumina).", "Alcalosis: la albúmina suelta H⁺ y agarra Ca²⁺ → baja el ionizado → parestesias, tetania. Ca corregido = Ca + 0,8 × (4 − albúmina)."), T("Fosfato: ~85% no proximal (NPT2); PTH e FGF-23 o inibem. Mg²⁺: ~60% na ascendente grossa; a falta de Mg²⁺ faz perder K⁺ por ROMK.", "Fosfato: ~85% en el proximal (NPT2); PTH y FGF-23 lo inhiben. Mg²⁺: ~60% en la ascendente gruesa; la falta de Mg²⁺ hace perder K⁺ por ROMK.")]]
    ],
    memo: [[T("#Diuréticos:", "#Diuréticos:"), "acetazolamida", ">", "furosemida", ">", T("tiazida", "tiazida"), ">", "amilorida"], [T("#K⁺ alto:", "#K⁺ alto:"), T("cálcio", "calcio"), ">", T("insulina + glicose", "insulina + glucosa"), ">", "β2", ">", T("tirar", "sacar")], ["#PTH:", T("Ca²⁺ ↑ distal", "Ca²⁺ ↑ distal"), "+", T("fosfato ↓ proximal", "fosfato ↓ proximal")]],
    mapa: { c: T("Íons no rim", "Iones en el riñón"), r: [
      { t: "Na⁺", f: [T("proximal ~67%", "proximal ~67%"), "NKCC2", "NCC", "ENaC"] },
      { t: "K⁺", f: [T("interno: insulina, β2", "interno: insulina, β2"), T("externo: aldosterona, fluxo", "externo: aldosterona, flujo")] },
      { t: "Ca²⁺", f: [T("50% ionizado", "50% ionizado"), T("PTH no distal", "PTH en el distal")] },
      { t: T("Fosfato e Mg²⁺", "Fosfato y Mg²⁺"), f: [T("fosfato 85% proximal", "fosfato 85% proximal"), T("Mg²⁺ 60% asc. grossa", "Mg²⁺ 60% asc. gruesa")] }] },
    guiada: { q: T("Por que a furosemida aumenta a calciúria e a tiazida a diminui?", "¿Por qué la furosemida aumenta la calciuria y la tiazida la baja?"), dicas: [T("O que empurra o Ca²⁺ entre as células da ascendente grossa?", "¿Qué empuja el Ca²⁺ entre las células de la ascendente gruesa?"), T("Se cai o Na⁺ dentro da célula distal, o que acontece com a troca Na⁺/Ca²⁺ basolateral?", "Si baja el Na⁺ dentro de la célula distal, ¿qué pasa con el intercambio Na⁺/Ca²⁺ basolateral?")],
      r: T("A furosemida bloqueia o NKCC2, some a luz positiva e o Ca²⁺ não passa: sobe a calciúria. A tiazida baixa o Na⁺ da célula distal, a troca Na⁺/Ca²⁺ trabalha mais e entra mais Ca²⁺: cai a calciúria (serve na litíase).", "La furosemida bloquea el NKCC2, se pierde la luz positiva y el Ca²⁺ no pasa: sube la calciuria. La tiazida baja el Na⁺ de la célula distal, el intercambio Na⁺/Ca²⁺ trabaja más y entra más Ca²⁺: baja la calciuria (sirve en la litiasis).") },
    quiz: [
      { q: T("K⁺ 7,0 com T apiculadas. O primeiro passo?", "K⁺ 7,0 con T picudas. ¿El primer paso?"), o: [T("Furosemida", "Furosemida"), T("Insulina com glicose", "Insulina con glucosa"), T("Diálise", "Diálisis"), T("Gluconato de cálcio", "Gluconato de calcio")], c: 3, e: T("Estabiliza a membrana do coração; não baixa o K⁺.", "Estabiliza la membrana del corazón; no baja el K⁺."), d: 1 },
      { q: T("Onde se reabsorve a maior parte do Mg²⁺?", "¿Dónde se reabsorbe la mayor parte del Mg²⁺?"), o: [T("Proximal", "Proximal"), T("Ascendente grossa", "Ascendente gruesa"), T("Distal", "Distal"), T("Coletor", "Colector")], c: 1, e: T("~60%, entre as células (claudinas 16 e 19).", "~60%, entre las células (claudinas 16 y 19).") },
      { q: T("Por que os diuréticos de alça dão hipopotassemia?", "¿Por qué los diuréticos de asa dan hipopotasemia?"), o: [T("Mais Na⁺ e fluxo no coletor e aldosterona: mais K⁺ sai por ROMK", "Más Na⁺ y flujo en el colector y aldosterona: sale más K⁺ por ROMK"), T("Bloqueiam a bomba Na⁺/K⁺", "Bloquean la bomba Na⁺/K⁺"), T("Metem K⁺ na célula", "Meten K⁺ en la célula"), T("Inibem a insulina", "Inhiben la insulina")], c: 0, e: T("A luz fica mais negativa ao reabsorver Na⁺ por ENaC.", "La luz se hace más negativa al reabsorber Na⁺ por ENaC.") },
      { q: T("Crise de ansiedade com formigamento nos dedos. Por quê?", "Crisis de ansiedad con hormigueo en los dedos. ¿Por qué?"), o: [T("Hipopotassemia", "Hipopotasemia"), T("Acidose metabólica", "Acidosis metabólica"), T("Alcalose respiratória → cai o Ca²⁺ ionizado", "Alcalosis respiratoria → baja el Ca²⁺ ionizado"), T("Hipermagnesemia", "Hipermagnesemia")], c: 2, e: T("A albumina solta H⁺ e pega mais Ca²⁺.", "La albúmina suelta H⁺ y agarra más Ca²⁺."), d: 1 },
      { q: T("O que o PTH faz no rim?", "¿Qué hace el PTH en el riñón?"), o: [T("Reabsorve fosfato no proximal", "Reabsorbe fosfato en el proximal"), T("Sobe Ca²⁺ no distal e inibe fosfato no proximal", "Sube Ca²⁺ en el distal e inhibe el fosfato en el proximal"), T("Bloqueia NKCC2", "Bloquea NKCC2"), T("Abre ENaC", "Abre ENaC")], c: 1, e: T("Fosfatúria e menos calciúria.", "Fosfaturia y menos calciuria.") },
      { q: T("Qual tira K⁺ da célula para o plasma?", "¿Cuál saca K⁺ de la célula al plasma?"), o: [T("Insulina", "Insulina"), T("Agonista β2", "Agonista β2"), T("Alcalose", "Alcalosis"), T("Acidose", "Acidosis")], c: 3, e: T("Também falta de insulina, hiperosmolaridade e lise.", "También falta de insulina, hiperosmolaridad y lisis.") }
    ],
    termos: [["poupador de potássio", "ahorrador de potasio"], ["apiculada", "picuda"], ["formigamento", "hormigueo"], ["calciúria", "calciuria"], ["litíase", "litiasis"]],
    erro: T("Pensar que o gluconato de cálcio baixa o K⁺: ele só protege o coração; quem baixa é insulina, β2 e depois tirar do corpo.", "Pensar que el gluconato de calcio baja el K⁺: solo protege el corazón; lo bajan la insulina, los β2 y después sacarlo del cuerpo.") },

  { id: "sraa", n: "P3.4",
    nome: T("Sistema renina-angiotensina-aldosterona", "Sistema renina-angiotensina-aldosterona"), curto: "SRAA",
    sub: T("Renina, angiotensina II, aldosterona, arteríolas, IECA e AINE, autorregulação e peptídeo natriurético", "Renina, angiotensina II, aldosterona, arteriolas, IECA y AINE, autorregulación y péptido natriurético"),
    estudado: "2026-12-12", figuras: ["rdSRAA", "rdArt"],
    aviso: T("Que o peptídeo natriurético inibe o ADH está no seu apunte; natriurese, dilatar a aferente e inibir renina e aldosterona são conhecimento geral.", "Que el péptido natriurético inhibe el ADH está en tu apunte; natriuresis, dilatar la aferente e inhibir renina y aldosterona son conocimiento general."),
    chave: T("Três estímulos da renina (pressão baixa, pouco NaCl na mácula densa, β1) e quatro ações da angiotensina II (vasoconstrição, aldosterona, Na⁺ no proximal, sede e ADH). Contrair a eferente sustenta a TFG.", "Tres estímulos de la renina (presión baja, poco NaCl en la mácula densa, β1) y cuatro acciones de la angiotensina II (vasoconstricción, aldosterona, Na⁺ en el proximal, sed y ADH). Contraer la eferente sostiene la TFG."),
    resumo: [
      [T("A cascata", "La cascada"), [T("Renina das células justaglomerulares: pressão baixa na aferente, pouco NaCl na mácula densa, simpático β1.", "Renina de las células yuxtaglomerulares: presión baja en la aferente, poco NaCl en la mácula densa, simpático β1."), T("Angiotensinogênio → AI (renina) → AII (ECA, sobretudo no pulmão).", "Angiotensinógeno → AI (renina) → AII (ECA, sobre todo en el pulmón)."), T("Aldosterona (glomerulosa; estimulam AII e K⁺ alto): retém Na⁺, tira K⁺ e H⁺ nas principais.", "Aldosterona (glomerulosa; la estimulan AII y K⁺ alto): retiene Na⁺, saca K⁺ y H⁺ en las principales.")]],
      [T("Arteríolas e TFG", "Arteriolas y TFG"), [T("Contrair a aferente: caem FPR e TFG. Contrair a eferente: cai o FPR, sobe a TFG e a FF.", "Contraer la aferente: bajan FPR y TFG. Contraer la eferente: baja el FPR, sube la TFG y la FF."), T("A AII contrai sobretudo a eferente; as prostaglandinas dilatam a aferente. AINE + IECA num desidratado derrubam a TFG.", "La AII contrae sobre todo la eferente; las prostaglandinas dilatan la aferente. AINE + IECA en un deshidratado tiran la TFG."), T("Estenose bilateral das renais + IECA: sobe a creatinina, porque a TFG dependia da AII.", "Estenosis bilateral de las renales + IECA: sube la creatinina, porque la TFG dependía de la AII.")]],
      [T("Autorregulação", "Autorregulación"), [T("Entre PAM 80 e 180 mmHg o FPR e a TFG quase não mudam.", "Entre PAM 80 y 180 mmHg el FPR y la TFG casi no cambian."), T("Miogênico (a aferente se contrai ao esticar) e feedback tubuloglomerular (mais NaCl na mácula densa pelo NKCC2 → adenosina → contrai a aferente).", "Miogénico (la aferente se contrae al estirarse) y feedback tubuloglomerular (más NaCl en la mácula densa por NKCC2 → adenosina → contrae la aferente)."), T("Infarto: cai a pressão → SRAA → retém sal e água; sobe a pré-carga, mas um coração fraco não expulsa esse volume.", "Infarto: baja la presión → SRAA → retiene sal y agua; sube la precarga, pero un corazón débil no expulsa ese volumen.")]]
    ],
    memo: [[T("#Renina:", "#Renina:"), T("pressão ↓", "presión ↓"), "+", T("NaCl ↓", "NaCl ↓"), "+", "β1"], ["#AII:", T("vaso", "vaso"), "+", T("aldosterona", "aldosterona"), "+", T("Na⁺ proximal", "Na⁺ proximal"), "+", T("sede/ADH", "sed/ADH")], [T("#Eferente:", "#Eferente:"), T("contrai", "contrae"), ">", T("TFG ↑", "TFG ↑"), ">", "FF ↑"]],
    mapa: { c: "SRAA", r: [
      { t: T("Estímulos", "Estímulos"), f: [T("pressão baixa", "presión baja"), T("mácula densa", "mácula densa"), "β1"] },
      { t: T("Angiotensina II", "Angiotensina II"), f: [T("vasoconstrição", "vasoconstricción"), T("aldosterona", "aldosterona"), T("sede, ADH", "sed, ADH")] },
      { t: T("Arteríolas", "Arteriolas"), f: [T("aferente: PG", "aferente: PG"), T("eferente: AII", "eferente: AII")] },
      { t: T("Contra", "En contra"), f: [T("peptídeo natriurético", "péptido natriurético"), "IECA", "AINE"] }] },
    guiada: { q: T("Paciente desidratado começa ibuprofeno e enalapril. Dois dias depois a creatinina dobrou. O que aconteceu?", "Paciente deshidratado empieza ibuprofeno y enalapril. Dos días después la creatinina se duplicó. ¿Qué pasó?"), dicas: [T("Quem dilata a aferente e quem contrai a eferente?", "¿Quién dilata la aferente y quién contrae la eferente?"), T("O que cada remédio tira?", "¿Qué saca cada remedio?")],
      r: T("O AINE tira as prostaglandinas (a aferente se fecha, entra menos sangue) e o IECA tira a AII (a eferente se abre, cai a pressão glomerular). Com volemia baixa, a TFG cai: insuficiência renal aguda.", "El AINE saca las prostaglandinas (la aferente se cierra, entra menos sangre) y el IECA saca la AII (la eferente se abre, baja la presión glomerular). Con volemia baja, la TFG cae: insuficiencia renal aguda.") },
    quiz: [
      { q: T("Qual NÃO estimula a renina?", "¿Cuál NO estimula la renina?"), o: [T("Pressão baixa na aferente", "Presión baja en la aferente"), T("Pouco NaCl na mácula densa", "Poco NaCl en la mácula densa"), T("Simpático β1", "Simpático β1"), T("Peptídeo natriurético", "Péptido natriurético")], c: 3, e: T("O peptídeo natriurético inibe a renina.", "El péptido natriurético inhibe la renina.") },
      { q: T("Contrair a eferente faz:", "Contraer la eferente hace:"), o: [T("FPR ↓, TFG ↑, FF ↑", "FPR ↓, TFG ↑, FF ↑"), T("FPR ↓, TFG ↓, FF =", "FPR ↓, TFG ↓, FF ="), T("FPR ↑, TFG ↑, FF =", "FPR ↑, TFG ↑, FF ="), T("FPR ↑, TFG ↓, FF ↓", "FPR ↑, TFG ↓, FF ↓")], c: 0, e: T("Sobe a pressão glomerular.", "Sube la presión glomerular.") },
      { q: T("Estenose bilateral das artérias renais começa IECA e sobe a creatinina. Por quê?", "Estenosis bilateral de las arterias renales empieza IECA y sube la creatinina. ¿Por qué?"), o: [T("O IECA é nefrotóxico direto", "El IECA es nefrotóxico directo"), T("Sem AII a eferente se dilata e cai a pressão glomerular", "Sin AII la eferente se dilata y cae la presión glomerular"), T("Sobe a aldosterona", "Sube la aldosterona"), T("Aumenta a secreção de creatinina", "Aumenta la secreción de creatinina")], c: 1, e: T("A TFG dependia da AII contraindo a eferente.", "La TFG dependía de la AII contrayendo la eferente."), d: 1 },
      { q: T("No feedback tubuloglomerular, o que a mácula densa libera quando chega mais NaCl?", "En el feedback tubuloglomerular, ¿qué libera la mácula densa cuando llega más NaCl?"), o: [T("Renina", "Renina"), T("Prostaglandinas", "Prostaglandinas"), T("Adenosina, que contrai a aferente", "Adenosina, que contrae la aferente"), T("Óxido nítrico", "Óxido nítrico")], c: 2, e: T("A TFG volta ao normal.", "La TFG vuelve a lo normal.") },
      { q: T("Hemorragia de 1 litro com Na⁺ 134. O ADH:", "Hemorragia de 1 litro con Na⁺ 134. El ADH:"), o: [T("Cai, porque o Na⁺ está baixo", "Baja, porque el Na⁺ está bajo"), T("Não muda", "No cambia"), T("Some", "Desaparece"), T("Sobe, porque o volume manda", "Sube, porque el volumen manda")], c: 3, e: T("Junto com simpático e angiotensina II: retém sal e água.", "Junto con simpático y angiotensina II: retiene sal y agua."), d: 1 }
    ],
    termos: [["justaglomerular", "yuxtaglomerular"], ["angiotensinogênio", "angiotensinógeno"], ["arteríola", "arteriola"], ["desidratado", "deshidratado"], ["pré-carga", "precarga"]],
    erro: T("Trocar as arteríolas: contrair a aferente baixa a TFG; contrair a eferente sobe a TFG.", "Cruzar las arteriolas: contraer la aferente baja la TFG; contraer la eferente sube la TFG.") },

  { id: "motil", n: "P3.5",
    nome: T("Motilidade digestiva", "Motilidad digestiva"), curto: T("Motilidade", "Motilidad"),
    sub: T("Ondas lentas, deglutição e esôfago, estômago, delgado, complexo motor migratório e cólon", "Ondas lentas, deglución y esófago, estómago, delgado, complejo motor migratorio y colon"),
    estudado: "2026-12-12", figuras: ["rdOndas"],
    aviso: T("A acalasia e o freio do esvaziamento por gordura e ácido no duodeno (CCK, secretina, GIP) são conhecimento geral, não do seu apunte.", "La acalasia y el freno del vaciamiento por grasa y ácido en el duodeno (CCK, secretina, GIP) son conocimiento general, no de tu apunte."),
    chave: T("As células de Cajal fazem ondas lentas; só há contração quando a onda passa do limiar e saem espigas. Estômago 3, duodeno 12, íleo 9 por minuto.", "Las células de Cajal hacen ondas lentas; solo hay contracción cuando la onda pasa el umbral y salen espigas. Estómago 3, duodeno 12, íleon 9 por minuto."),
    resumo: [
      [T("Ondas lentas", "Ondas lentas"), [T("Oscilações do potencial feitas pelas células intersticiais de Cajal. Não são potenciais de ação.", "Oscilaciones del potencial que hacen las células intersticiales de Cajal. No son potenciales de acción."), T("Se a meseta passa o limiar, saem espigas e o músculo contrai. Marcam a frequência máxima de cada segmento.", "Si la meseta pasa el umbral, salen espigas y el músculo se contrae. Marcan la frecuencia máxima de cada segmento.")]],
      [T("Deglutição e esôfago", "Deglución y esófago"), [T("Três fases: oral (voluntária), faríngea (reflexa, bulbo; fecha a via aérea) e esofágica.", "Tres fases: oral (voluntaria), faríngea (refleja, bulbo; se cierra la vía aérea) y esofágica."), T("Peristalse primária (segue a deglutição) e secundária (pela distensão). O EEI relaxa por VIP e óxido nítrico.", "Peristalsis primaria (sigue a la deglución) y secundaria (por la distensión). El EEI se relaja por VIP y óxido nítrico."), T("Acalasia: o EEI não relaxa (faltam neurônios de VIP e NO). Refluxo: o EEI não fecha bem.", "Acalasia: el EEI no se relaja (faltan neuronas de VIP y NO). Reflujo: el EEI no cierra bien.")]],
      [T("Estômago, delgado e cólon", "Estómago, delgado y colon"), [T("Relaxamento receptivo (vagovagal, VIP e NO): fundo e corpo recebem a comida sem subir a pressão.", "Relajación receptiva (vagovagal, VIP y NO): fondo y cuerpo reciben la comida sin subir la presión."), T("O antro tritura contra o piloro fechado (retropulsão). Esvaziam primeiro líquidos, depois carboidratos, proteínas e por último gorduras.", "El antro tritura contra el píloro cerrado (retropulsión). Vacían primero líquidos, después carbohidratos, proteínas y por último grasas."), T("Delgado: segmentação (mistura), peristalse (avança) e, em jejum, complexo motor migratório a cada ~90 min (motilina).", "Delgado: segmentación (mezcla), peristalsis (avanza) y, en ayunas, complejo motor migratorio cada ~90 min (motilina)."), T("Cólon: haustras e movimentos de massa 1 a 3 vezes por dia, muitas vezes depois de comer (reflexo gastrocólico).", "Colon: haustras y movimientos en masa 1 a 3 veces por día, muchas veces después de comer (reflejo gastrocólico).")]]
    ],
    memo: [[T("#Ondas:", "#Ondas:"), T("estômago 3", "estómago 3"), "+", "duodeno 12", "+", T("íleo 9", "íleon 9")], [T("#Contrai:", "#Contrae:"), T("onda lenta", "onda lenta"), ">", T("limiar", "umbral"), ">", T("espigas", "espigas")], [T("#Esvazia:", "#Vacía:"), T("líquidos", "líquidos"), ">", T("carboidratos", "carbohidratos"), ">", T("proteínas", "proteínas"), ">", T("gorduras", "grasas")]],
    mapa: { c: T("Motilidade", "Motilidad"), r: [
      { t: T("Ritmo", "Ritmo"), f: [T("células de Cajal", "células de Cajal"), T("espigas", "espigas")] },
      { t: T("Esôfago", "Esófago"), f: [T("3 fases", "3 fases"), T("EEI: VIP, NO", "EEI: VIP, NO")] },
      { t: T("Estômago", "Estómago"), f: [T("relaxamento receptivo", "relajación receptiva"), T("retropulsão", "retropulsión")] },
      { t: T("Intestino", "Intestino"), f: [T("segmentação", "segmentación"), T("CMM: motilina", "CMM: motilina"), T("movimentos de massa", "movimientos en masa")] }] },
    guiada: { q: T("Um paciente tem disfagia para sólidos e líquidos e o EEI não relaxa ao engolir. Que neurônios faltam?", "Un paciente tiene disfagia para sólidos y líquidos y el EEI no se relaja al tragar. ¿Qué neuronas faltan?"), dicas: [T("O EEI relaxa por neurônios excitatórios ou inibitórios?", "¿El EEI se relaja por neuronas excitatorias o inhibitorias?"), T("Que dois mediadores relaxam o músculo liso do trato digestivo?", "¿Qué dos mediadores relajan el músculo liso del tubo digestivo?")],
      r: T("Faltam os neurônios inibitórios do sistema entérico que liberam VIP e óxido nítrico: é a acalasia.", "Faltan las neuronas inhibitorias del sistema entérico que liberan VIP y óxido nítrico: es la acalasia.") },
    quiz: [
      { q: T("Quem gera as ondas lentas?", "¿Quién genera las ondas lentas?"), o: [T("Células de Cajal", "Células de Cajal"), T("Neurônios do vago", "Neuronas del vago"), T("Células G", "Células G"), T("Células ECL", "Células ECL")], c: 0, e: T("São o marca-passo do trato digestivo.", "Son el marcapasos del tubo digestivo.") },
      { q: T("Frequência das ondas lentas no duodeno:", "Frecuencia de las ondas lentas en el duodeno:"), o: ["3/min", "9/min", "12/min", "20/min"], c: 2, e: T("Estômago 3, íleo 9.", "Estómago 3, íleon 9.") },
      { q: T("Quando uma onda lenta produz contração?", "¿Cuándo una onda lenta produce contracción?"), o: [T("Sempre", "Siempre"), T("Só à noite", "Solo de noche"), T("Quando cai abaixo do repouso", "Cuando cae por debajo del reposo"), T("Quando passa o limiar e saem espigas", "Cuando pasa el umbral y salen espigas")], c: 3, e: T("A força depende de quantas espigas.", "La fuerza depende de cuántas espigas.") },
      { q: T("O que esvazia por último do estômago?", "¿Qué se vacía último del estómago?"), o: [T("Líquidos", "Líquidos"), T("Carboidratos", "Carbohidratos"), T("Gorduras", "Grasas"), T("Proteínas", "Proteínas")], c: 2, e: T("A gordura no duodeno também freia o esvaziamento.", "La grasa en el duodeno también frena el vaciamiento.") },
      { q: T("Em jejum, ondas varrem estômago e delgado a cada ~90 minutos. Quem coordena?", "En ayunas, ondas barren estómago y delgado cada ~90 minutos. ¿Quién coordina?"), o: [T("Gastrina", "Gastrina"), T("Motilina", "Motilina"), T("Secretina", "Secretina"), T("CCK", "CCK")], c: 1, e: T("É o complexo motor migratório: limpa restos e bactérias.", "Es el complejo motor migratorio: limpia restos y bacterias."), d: 1 }
    ],
    termos: [["deglutição", "deglución"], ["esôfago", "esófago"], ["piloro", "píloro"], ["jejum", "ayuno"], ["cólon", "colon"]],
    erro: T("Achar que toda onda lenta contrai: sem espigas não há contração.", "Creer que toda onda lenta contrae: sin espigas no hay contracción.") },

  { id: "gastrica", n: "P3.6",
    nome: T("Função gástrica e vômitos", "Función gástrica y vómitos"), curto: T("Estômago", "Estómago"),
    sub: T("Células gástricas, célula parietal, estímulos e inibidores, fases, B12 e o que os vômitos fazem", "Células gástricas, célula parietal, estímulos e inhibidores, fases, B12 y lo que hacen los vómitos"),
    estudado: "2026-12-12", figuras: ["rdParietal", "rdCelGast", "rdVomito"],
    aviso: T("O centro do vômito e seus gatilhos, e que o K⁺ se perde sobretudo pela urina e não pelo vômito, são conhecimento geral: confirme com o professor.", "El centro del vómito y sus disparadores, y que el K⁺ se pierde sobre todo por la orina y no por el vómito, son conocimiento general: confirmalo con el profesor."),
    chave: T("A parietal faz H⁺ com a anidrase carbônica e o tira pela H⁺/K⁺-ATPase; o HCO₃⁻ vai ao sangue (maré alcalina). ACh, gastrina e histamina estimulam; somatostatina e prostaglandinas freiam.", "La parietal hace H⁺ con la anhidrasa carbónica y lo saca por la H⁺/K⁺-ATPasa; el HCO₃⁻ va a la sangre (marea alcalina). ACh, gastrina e histamina estimulan; somatostatina y prostaglandinas frenan."),
    resumo: [
      [T("As células", "Las células"), [T("Parietais (HCl e fator intrínseco), principais (pepsinogênio → pepsina com pH < 3,5), G do antro (gastrina), ECL (histamina), D (somatostatina), mucosas (muco e HCO₃⁻).", "Parietales (HCl y factor intrínseco), principales (pepsinógeno → pepsina con pH < 3,5), G del antro (gastrina), ECL (histamina), D (somatostatina), mucosas (moco y HCO₃⁻)."), T("Sem parietais (gastrite atrófica, gastrectomia) falta fator intrínseco: sem B12 → anemia megaloblástica.", "Sin parietales (gastritis atrófica, gastrectomía) falta factor intrínseco: sin B12 → anemia megaloblástica.")]],
      [T("Estimular e frear", "Estimular y frenar"), [T("ACh (vago, M3, IP3/Ca²⁺), gastrina (CCK-B, também estimula a ECL) e histamina (H2, AMPc). Juntas se potencializam.", "ACh (vago, M3, IP3/Ca²⁺), gastrina (CCK-B, también estimula a la ECL) e histamina (H2, AMPc). Juntas se potencian."), T("Freiam: somatostatina (as D a liberam com pH < 3) e prostaglandinas (PGE₂, Gi).", "Frenan: somatostatina (las D la liberan con pH < 3) y prostaglandinas (PGE₂, Gi)."), T("Fases: cefálica ~30% (vago), gástrica ~60% (distensão e peptídeos → gastrina), intestinal ~10%.", "Fases: cefálica ~30% (vago), gástrica ~60% (distensión y péptidos → gastrina), intestinal ~10%.")]],
      [T("Vômitos repetidos", "Vómitos repetidos"), [T("Perde-se HCl e o HCO₃⁻ da maré alcalina fica no sangue: alcalose metabólica hipoclorêmica e hipopotassêmica.", "Se pierde HCl y el HCO₃⁻ de la marea alcalina queda en la sangre: alcalosis metabólica hipoclorémica e hipopotasémica."), T("O rim não corrige: falta volume (AII ativa NHE3), há aldosterona e K⁺ baixo (as α secretam H⁺: acidúria paradoxal) e falta Cl⁻ (a pendrina não tira HCO₃⁻).", "El riñón no corrige: falta volumen (AII activa NHE3), hay aldosterona y K⁺ bajo (las α secretan H⁺: aciduria paradójica) y falta Cl⁻ (la pendrina no saca HCO₃⁻)."), T("Cl⁻ urinário < 20: cloro-sensível, trata-se com salina 0,9% e K⁺. Compensação: PCO₂ ≈ 40 + 0,7 × (HCO₃⁻ − 24).", "Cl⁻ urinario < 20: cloro-sensible, se trata con salina 0,9% y K⁺. Compensación: PCO₂ ≈ 40 + 0,7 × (HCO₃⁻ − 24).")]]
    ],
    memo: [[T("#HCl:", "#HCl:"), "CO₂ + H₂O", ">", "H⁺ + HCO₃⁻", ">", T("H⁺/K⁺-ATPase", "H⁺/K⁺-ATPasa")], [T("#Estimulam:", "#Estimulan:"), "ACh", "+", T("gastrina", "gastrina"), "+", T("histamina", "histamina")], [T("#Freiam:", "#Frenan:"), T("somatostatina", "somatostatina"), "+", T("prostaglandinas", "prostaglandinas")], [T("#Vômitos:", "#Vómitos:"), "H⁺ ↓", "+", "Cl⁻ ↓", "+", "K⁺ ↓", ">", T("alcalose", "alcalosis")]],
    mapa: { c: T("Estômago", "Estómago"), r: [
      { t: T("Parietal", "Parietal"), f: [T("H⁺/K⁺-ATPase", "H⁺/K⁺-ATPasa"), T("maré alcalina", "marea alcalina"), T("fator intrínseco", "factor intrínseco")] },
      { t: T("Estimulam", "Estimulan"), f: ["ACh (M3)", T("gastrina", "gastrina"), T("histamina (H2)", "histamina (H2)")] },
      { t: T("Freiam", "Frenan"), f: [T("somatostatina", "somatostatina"), "PGE₂"] },
      { t: T("Vômitos", "Vómitos"), f: [T("alcalose hipoclorêmica", "alcalosis hipoclorémica"), T("Cl⁻ urinário < 20", "Cl⁻ urinario < 20"), T("salina + K⁺", "salina + K⁺")] }] },
    guiada: { q: T("Por que, numa estenose pilórica com vômitos, o rim não elimina o HCO₃⁻ que sobra?", "¿Por qué, en una estenosis pilórica con vómitos, el riñón no elimina el HCO₃⁻ que sobra?"), dicas: [T("O paciente perdeu volume: o que o SRAA faz com o NHE3?", "El paciente perdió volumen: ¿qué hace el SRAA con el NHE3?"), T("Para a pendrina tirar HCO₃⁻, ela precisa trocar por quê?", "Para que la pendrina saque HCO₃⁻, ¿por qué necesita cambiarlo?")],
      r: T("Porque falta volume (a AII ativa o NHE3 e se reabsorve todo o HCO₃⁻), há aldosterona e K⁺ baixo (as intercaladas α secretam H⁺) e falta Cl⁻ para a pendrina das β trocar. Corrige-se com salina e K⁺.", "Porque falta volumen (la AII activa el NHE3 y se reabsorbe todo el HCO₃⁻), hay aldosterona y K⁺ bajo (las intercaladas α secretan H⁺) y falta Cl⁻ para que la pendrina de las β intercambie. Se corrige con salina y K⁺.") },
    quiz: [
      { q: T("Por onde o H⁺ sai para a luz gástrica?", "¿Por dónde sale el H⁺ a la luz gástrica?"), o: [T("NHE3", "NHE3"), T("H⁺/K⁺-ATPase", "H⁺/K⁺-ATPasa"), T("Canal de Cl⁻", "Canal de Cl⁻"), T("Troca HCO₃⁻/Cl⁻", "Intercambio HCO₃⁻/Cl⁻")], c: 1, e: T("Troca H⁺ por K⁺; é o alvo dos inibidores da bomba de prótons.", "Cambia H⁺ por K⁺; es el blanco de los inhibidores de la bomba de protones.") },
      { q: T("O que é a maré alcalina?", "¿Qué es la marea alcalina?"), o: [T("Subida do HCO₃⁻ no sangue venoso do estômago após comer", "Subida del HCO₃⁻ en la sangre venosa del estómago tras comer"), T("Secreção de HCO₃⁻ pelo pâncreas", "Secreción de HCO₃⁻ por el páncreas"), T("Muco protetor", "Moco protector"), T("Alcalose dos vômitos", "Alcalosis de los vómitos")], c: 0, e: T("Por cada H⁺ secretado sai um HCO₃⁻ ao sangue.", "Por cada H⁺ secretado sale un HCO₃⁻ a la sangre.") },
      { q: T("O que libera a somatostatina gástrica?", "¿Qué libera la somatostatina gástrica?"), o: [T("Distensão", "Distensión"), T("O vago", "El vago"), T("Peptídeos", "Péptidos"), T("pH menor que 3", "pH menor que 3")], c: 3, e: T("Freia o HCl e a gastrina.", "Frena el HCl y la gastrina.") },
      { q: T("Gastrectomia total. Que anemia aparece com o tempo?", "Gastrectomía total. ¿Qué anemia aparece con el tiempo?"), o: [T("Ferropriva", "Ferropénica"), T("Hemolítica", "Hemolítica"), T("Megaloblástica por falta de B12", "Megaloblástica por falta de B12"), T("Aplásica", "Aplásica")], c: 2, e: T("Sem parietais não há fator intrínseco.", "Sin parietales no hay factor intrínseco."), d: 1 },
      { q: T("Estenose pilórica: HCO₃⁻ 38. Que PCO₂ se espera?", "Estenosis pilórica: HCO₃⁻ 38. ¿Qué PCO₂ se espera?"), o: ["~30", "~40", "~60", "~50"], c: 3, e: T("40 + 0,7 × 14 ≈ 50 (47 a 51).", "40 + 0,7 × 14 ≈ 50 (47 a 51)."), d: 1 },
      { q: T("Qual fase da secreção ácida é a maior?", "¿Qué fase de la secreción ácida es la mayor?"), o: [T("Cefálica", "Cefálica"), T("Gástrica (~60%)", "Gástrica (~60%)"), T("Intestinal", "Intestinal"), T("Todas iguais", "Todas iguales")], c: 1, e: T("Distensão e peptídeos liberam gastrina.", "Distensión y péptidos liberan gastrina.") }
    ],
    termos: [["vômito", "vómito"], ["maré alcalina", "marea alcalina"], ["gastrite", "gastritis"], ["piloro", "píloro"], ["acidúria", "aciduria"]],
    erro: T("Achar que o K⁺ baixo dos vômitos vem do suco gástrico: a maior parte se perde pela urina, pela aldosterona e pela alcalose.", "Creer que el K⁺ bajo de los vómitos viene del jugo gástrico: la mayor parte se pierde por la orina, por la aldosterona y la alcalosis.") },

  { id: "absorc", n: "P3.7",
    nome: T("Absorção", "Absorción"), curto: T("Absorção", "Absorción"),
    sub: T("Carboidratos, proteínas, gorduras, B12, cálcio, ferro e água: por onde entra e por onde sai cada um", "Carbohidratos, proteínas, grasas, B12, calcio, hierro y agua: por dónde entra y por dónde sale cada uno"),
    estudado: "2026-12-12", figuras: ["rdEntero"],
    aviso: T("Na sua lista este tema está marcado com ✗; ficou igual à sua guia, sem má absorção, mucosa intestinal e isquemia mesentérica, que você riscou. A transcobalamina e que os quilomícrons não entram no capilar pelo tamanho são conhecimento geral.", "En tu lista este tema está marcado con ✗; quedó igual que tu guía, sin mala absorción, mucosa intestinal e isquemia mesentérica, que tachaste. La transcobalamina y que los quilomicrones no entran al capilar por tamaño son conocimiento general."),
    chave: T("Cada coisa tem sua porta de entrada e de saída no enterócito: SGLT1 e GLUT5 → GLUT2; PepT1; micelas → quilomícrons → linfa; B12 com fator intrínseco no íleo; Ca²⁺ pela vitamina D; ferro pela hepcidina.", "Cada cosa tiene su puerta de entrada y de salida en el enterocito: SGLT1 y GLUT5 → GLUT2; PepT1; micelas → quilomicrones → linfa; B12 con factor intrínseco en el íleon; Ca²⁺ por la vitamina D; hierro por la hepcidina."),
    resumo: [
      [T("Carboidratos e proteínas", "Carbohidratos y proteínas"), [T("A amilase deixa maltose e dextrinas; maltase, sacarase e lactase deixam monossacarídeos. Glicose e galactose entram com 2 Na⁺ (SGLT1, ativo secundário); frutose por GLUT5. Todas saem por GLUT2.", "La amilasa deja maltosa y dextrinas; maltasa, sacarasa y lactasa dejan monosacáridos. Glucosa y galactosa entran con 2 Na⁺ (SGLT1, activo secundario); fructosa por GLUT5. Todas salen por GLUT2."), T("Proteínas: pepsina, depois proteases pancreáticas. Aminoácidos entram com Na⁺; di e tripeptídeos com H⁺ por PepT1 (mais rápido) e são cortados dentro da célula.", "Proteínas: pepsina, después proteasas pancreáticas. Los aminoácidos entran con Na⁺; di y tripéptidos con H⁺ por PepT1 (más rápido) y se cortan dentro de la célula.")]],
      [T("Gorduras e B12", "Grasas y B12"), [T("Lipase + colipase → ácidos graxos e 2-monoglicerídeo → micelas com sais biliares → enterócito → triglicerídeos de novo → quilomícrons (ApoB-48) → linfa (quilífero).", "Lipasa + colipasa → ácidos grasos y 2-monoglicérido → micelas con sales biliares → enterocito → triglicéridos de nuevo → quilomicrones (ApoB-48) → linfa (quilífero)."), T("B12: haptocorrina no estômago; no duodeno as proteases a soltam e ela se une ao fator intrínseco; absorve-se no íleo terminal pela cubilina.", "B12: haptocorrina en el estómago; en el duodeno las proteasas la sueltan y se une al factor intrínseco; se absorbe en el íleon terminal por la cubilina.")]],
      [T("Cálcio, ferro e água", "Calcio, hierro y agua"), [T("Ca²⁺ no duodeno: TRPV6 → calbindina D9k → PMCA1b e NCX1, tudo aumentado pelo calcitriol. Com muito cálcio na dieta, entra passivo entre as células (íleo).", "Ca²⁺ en el duodeno: TRPV6 → calbindina D9k → PMCA1b y NCX1, todo aumentado por el calcitriol. Con mucho calcio en la dieta, entra pasivo entre las células (íleon)."), T("Ferro no duodeno: Dcytb reduz Fe³⁺ a Fe²⁺, entra por DMT1, sai pela ferroportina; a hepcidina a fecha.", "Hierro en el duodeno: Dcytb reduce Fe³⁺ a Fe²⁺, entra por DMT1, sale por la ferroportina; la hepcidina la cierra."), T("Água: delgado ~7 a 8 L/dia, cólon ~1,5 L (Na⁺ por ENaC, aldosterona; secreta K⁺ e HCO₃⁻), fezes 100 a 200 mL.", "Agua: delgado ~7 a 8 L/día, colon ~1,5 L (Na⁺ por ENaC, aldosterona; secreta K⁺ y HCO₃⁻), heces 100 a 200 mL.")]]
    ],
    memo: [[T("#Açúcar:", "#Azúcar:"), "SGLT1 / GLUT5", ">", "GLUT2"], [T("#Gordura:", "#Grasa:"), T("micela", "micela"), ">", T("quilomícron", "quilomicrón"), ">", T("linfa", "linfa")], ["#B12:", T("haptocorrina", "haptocorrina"), ">", T("fator intrínseco", "factor intrínseco"), ">", T("íleo", "íleon")], [T("#Ferro:", "#Hierro:"), "Dcytb", ">", "DMT1", ">", T("ferroportina", "ferroportina")]],
    mapa: { c: T("Absorção", "Absorción"), r: [
      { t: T("Açúcares", "Azúcares"), f: ["SGLT1", "GLUT5", "GLUT2"] },
      { t: T("Proteínas", "Proteínas"), f: [T("aminoácidos com Na⁺", "aminoácidos con Na⁺"), "PepT1"] },
      { t: T("Gorduras", "Grasas"), f: [T("micelas", "micelas"), T("quilomícrons", "quilomicrones")] },
      { t: T("Especiais", "Especiales"), f: [T("B12: íleo", "B12: íleon"), T("Ca²⁺: vitamina D", "Ca²⁺: vitamina D"), T("ferro: hepcidina", "hierro: hepcidina")] }] },
    guiada: { q: T("Por que as gorduras absorvidas vão para a linfa e não direto ao sangue?", "¿Por qué las grasas absorbidas van a la linfa y no directo a la sangre?"), dicas: [T("Em que forma a gordura sai do enterócito?", "¿En qué forma sale la grasa del enterocito?"), T("Essa partícula cabe num capilar?", "¿Esa partícula entra en un capilar?")],
      r: T("Dentro do enterócito os triglicerídeos se remontam e saem em quilomícrons (com ApoB-48), grandes demais para o capilar: entram no quilífero, a linfa.", "Dentro del enterocito los triglicéridos se rearman y salen en quilomicrones (con ApoB-48), demasiado grandes para el capilar: entran al quilífero, la linfa.") },
    quiz: [
      { q: T("Por onde a frutose entra no enterócito?", "¿Por dónde entra la fructosa al enterocito?"), o: ["SGLT1", "GLUT5", "GLUT2", "PepT1"], c: 1, e: T("Difusão facilitada; sai por GLUT2.", "Difusión facilitada; sale por GLUT2.") },
      { q: T("Onde se absorve a B12?", "¿Dónde se absorbe la B12?"), o: [T("Estômago", "Estómago"), T("Duodeno", "Duodeno"), T("Íleo terminal, pela cubilina", "Íleon terminal, por la cubilina"), T("Cólon", "Colon")], c: 2, e: T("Unida ao fator intrínseco.", "Unida al factor intrínseco.") },
      { q: T("O que fecha a saída do ferro do enterócito?", "¿Qué cierra la salida del hierro del enterocito?"), o: [T("Hepcidina, sobre a ferroportina", "Hepcidina, sobre la ferroportina"), T("Dcytb", "Dcytb"), T("Vitamina D", "Vitamina D"), T("Fator intrínseco", "Factor intrínseco")], c: 0, e: T("Menos ferroportina, menos absorção.", "Menos ferroportina, menos absorción.") },
      { q: T("O que aumenta a absorção ativa de Ca²⁺ no duodeno?", "¿Qué aumenta la absorción activa de Ca²⁺ en el duodeno?"), o: [T("PTH direto", "PTH directo"), T("Hepcidina", "Hepcidina"), T("Secretina", "Secretina"), T("Calcitriol (vitamina D)", "Calcitriol (vitamina D)")], c: 3, e: T("Sobe TRPV6, calbindina e PMCA1b.", "Sube TRPV6, calbindina y PMCA1b.") },
      { q: T("Paciente operado com ressecção do íleo terminal. O que falta absorver?", "Paciente operado con resección del íleon terminal. ¿Qué deja de absorberse?"), o: [T("Ferro", "Hierro"), T("B12 e sais biliares", "B12 y sales biliares"), T("Frutose", "Fructosa"), T("Cálcio", "Calcio")], c: 1, e: T("Anemia megaloblástica e esteatorreia.", "Anemia megaloblástica y esteatorrea."), d: 1 }
    ],
    termos: [["enterócito", "enterocito"], ["gordura", "grasa"], ["íleo", "íleon"], ["ferro", "hierro"], ["quilomícron", "quilomicrón"]],
    erro: T("Pôr o ferro e o cálcio ativos no íleo: os dois se absorvem sobretudo no duodeno; no íleo ficam a B12 e os sais biliares.", "Poner el hierro y el calcio activos en el íleon: los dos se absorben sobre todo en el duodeno; en el íleon quedan la B12 y las sales biliares.") },

  { id: "digest", n: "P3.8",
    nome: T("Digestão e eliminação", "Digestión y eliminación"), curto: T("Digestão", "Digestión"),
    sub: T("Onde se digere cada nutriente, saliva, enzimas, cólon, microbiota, defecação e diarreia", "Dónde se digiere cada nutriente, saliva, enzimas, colon, microbiota, defecación y diarrea"),
    estudado: "2026-12-12", figuras: ["rdDigest"],
    aviso: T("Na sua lista este tema está marcado com ✗; ficou igual à sua guia, sem as partes do cólon que você riscou.", "En tu lista este tema está marcado con ✗; quedó igual que tu guía, sin las partes del colon que tachaste."),
    chave: T("Boca começa (amilase, lipase lingual), estômago segue (pepsina), duodeno faz o grosso (pâncreas e bile) e a borda em escova termina. Só se absorvem monossacarídeos, aminoácidos, di e tripeptídeos e gorduras em micelas.", "La boca empieza (amilasa, lipasa lingual), el estómago sigue (pepsina), el duodeno hace lo grueso (páncreas y bilis) y el borde en cepillo termina. Solo se absorben monosacáridos, aminoácidos, di y tripéptidos y grasas en micelas."),
    resumo: [
      [T("Boca e saliva", "Boca y saliva"), [T("α-amilase salivar (ptialina: amido → maltose e maltotriose; apaga-se com o ácido) e lipase lingual (aguenta o pH ácido).", "α-amilasa salival (ptialina: almidón → maltosa y maltotriosa; se apaga con el ácido) y lipasa lingual (aguanta el pH ácido)."), T("O ácino faz um líquido isotônico; o ducto, impermeável à água, tira Na⁺ e Cl⁻ e põe K⁺ e HCO₃⁻: a saliva sai hipotônica. Com mais fluxo, parece mais o plasma.", "El acino hace un líquido isotónico; el conducto, impermeable al agua, saca Na⁺ y Cl⁻ y pone K⁺ y HCO₃⁻: la saliva sale hipotónica. Con más flujo, se parece más al plasma.")]],
      [T("Estômago, duodeno e borda em escova", "Estómago, duodeno y borde en cepillo"), [T("Pepsina com pH < 3,5. No duodeno: amilase, lipase com colipase e proteases (a enterocinase ativa a tripsina); a bile faz micelas.", "Pepsina con pH < 3,5. En el duodeno: amilasa, lipasa con colipasa y proteasas (la enterocinasa activa la tripsina); la bilis hace micelas."), T("Maltase, sacarase e lactase (lactose → glicose + galactose) e peptidases terminam o trabalho.", "Maltasa, sacarasa y lactasa (lactosa → glucosa + galactosa) y peptidasas terminan el trabajo.")]],
      [T("Cólon e eliminação", "Colon y eliminación"), [T("A microbiota fermenta a fibra: gases, vitamina K e ácidos graxos de cadeia curta (alimento do colonócito). Caliciformes fazem muco com HCO₃⁻.", "La microbiota fermenta la fibra: gases, vitamina K y ácidos grasos de cadena corta (alimento del colonocito). Las caliciformes hacen moco con HCO₃⁻."), T("O cólon absorve Na⁺ (ENaC) e secreta K⁺ e HCO₃⁻: a diarreia dá hipopotassemia e acidose com anion gap normal.", "El colon absorbe Na⁺ (ENaC) y secreta K⁺ y HCO₃⁻: la diarrea da hipopotasemia y acidosis con anion gap normal."), T("Entram ~9 L por dia no intestino; nas fezes ficam 100 a 200 mL. Defecação: a distensão do reto relaxa o esfíncter interno (involuntário); o externo (voluntário) decide.", "Entran ~9 L por día al intestino; en las heces quedan 100 a 200 mL. Defecación: la distensión del recto relaja el esfínter interno (involuntario); el externo (voluntario) decide.")]]
    ],
    memo: [[T("#Ordem:", "#Orden:"), T("boca", "boca"), ">", T("estômago", "estómago"), ">", "duodeno", ">", T("borda em escova", "borde en cepillo")], [T("#Saliva:", "#Saliva:"), T("ácino isotônico", "acino isotónico"), ">", T("ducto tira NaCl", "conducto saca NaCl"), ">", T("hipotônica", "hipotónica")], [T("#Diarreia:", "#Diarrea:"), "HCO₃⁻ ↓", "+", "K⁺ ↓", ">", T("AG normal", "AG normal")]],
    mapa: { c: T("Digestão", "Digestión"), r: [
      { t: T("Boca", "Boca"), f: [T("ptialina", "ptialina"), T("lipase lingual", "lipasa lingual")] },
      { t: T("Duodeno", "Duodeno"), f: [T("pâncreas", "páncreas"), T("bile: micelas", "bilis: micelas")] },
      { t: T("Borda em escova", "Borde en cepillo"), f: [T("maltase, lactase", "maltasa, lactasa"), T("peptidases", "peptidasas")] },
      { t: T("Cólon", "Colon"), f: [T("microbiota", "microbiota"), T("ENaC, K⁺, HCO₃⁻", "ENaC, K⁺, HCO₃⁻"), T("defecação", "defecación")] }] },
    guiada: { q: T("Diarreia profusa por cólera: que distúrbio ácido-base e de K⁺ você espera?", "Diarrea profusa por cólera: ¿qué trastorno ácido-base y de K⁺ esperás?"), dicas: [T("O líquido intestinal é rico em quê?", "¿En qué es rico el líquido intestinal?"), T("Se se perde HCO₃⁻, o rim retém o quê para manter as cargas?", "Si se pierde HCO₃⁻, ¿qué retiene el riñón para mantener las cargas?")],
      r: T("Acidose metabólica com anion gap normal (hiperclorêmica) e hipopotassemia: o líquido intestinal leva HCO₃⁻ e K⁺, e o rim retém Cl⁻.", "Acidosis metabólica con anion gap normal (hiperclorémica) e hipopotasemia: el líquido intestinal se lleva HCO₃⁻ y K⁺, y el riñón retiene Cl⁻.") },
    quiz: [
      { q: T("Por que a saliva final é hipotônica?", "¿Por qué la saliva final es hipotónica?"), o: [T("O ácino a faz hipotônica", "El acino la hace hipotónica"), T("O ducto tira mais NaCl do que põe K⁺ e HCO₃⁻ e não deixa passar água", "El conducto saca más NaCl del que pone de K⁺ y HCO₃⁻ y no deja pasar agua"), T("Pela amilase", "Por la amilasa"), T("Pelo simpático", "Por el simpático")], c: 1, e: T("O líquido do ácino é isotônico.", "El líquido del acino es isotónico.") },
      { q: T("Quem ativa a tripsina no duodeno?", "¿Quién activa la tripsina en el duodeno?"), o: [T("Pepsina", "Pepsina"), T("Secretina", "Secretina"), T("Enterocinase da borda em escova", "Enterocinasa del borde en cepillo"), T("Lipase", "Lipasa")], c: 2, e: T("Depois a tripsina ativa as outras.", "Después la tripsina activa a las demás.") },
      { q: T("O que a microbiota do cólon produz ao fermentar fibra?", "¿Qué produce la microbiota del colon al fermentar fibra?"), o: [T("Gases, vitamina K e ácidos graxos de cadeia curta", "Gases, vitamina K y ácidos grasos de cadena corta"), T("B12 absorvível", "B12 absorbible"), T("Sais biliares primários", "Sales biliares primarias"), T("Lactase", "Lactasa")], c: 0, e: T("Os ácidos graxos curtos alimentam o colonócito.", "Los ácidos grasos cortos alimentan al colonocito.") },
      { q: T("No reflexo da defecação, o que é voluntário?", "En el reflejo de la defecación, ¿qué es voluntario?"), o: [T("A distensão do reto", "La distensión del recto"), T("O esfíncter interno", "El esfínter interno"), T("Os movimentos de massa", "Los movimientos en masa"), T("O esfíncter externo", "El esfínter externo")], c: 3, e: T("Estriado; o interno é liso.", "Estriado; el interno es liso.") },
      { q: T("Paciente com diarreia aquosa intensa: pH 7,28, HCO₃⁻ 15, Cl⁻ 114, K⁺ 2,9. O anion gap é:", "Paciente con diarrea acuosa intensa: pH 7,28, HCO₃⁻ 15, Cl⁻ 114, K⁺ 2,9. El anion gap es:"), o: [T("Alto", "Alto"), T("Normal (hiperclorêmica)", "Normal (hiperclorémica)"), T("Negativo", "Negativo"), T("Não se calcula", "No se calcula")], c: 1, e: T("Com Na⁺ ~140: 140 − (114 + 15) = 11.", "Con Na⁺ ~140: 140 − (114 + 15) = 11."), d: 1 }
    ],
    termos: [["amido", "almidón"], ["ducto", "conducto"], ["borda em escova", "borde en cepillo"], ["fezes", "heces"], ["diarreia", "diarrea"]],
    erro: T("Achar que a saliva sai do ácino já hipotônica: é o ducto que a dilui.", "Creer que la saliva sale del acino ya hipotónica: es el conducto el que la diluye.") },

  { id: "figado", n: "P3.9",
    nome: T("Função hepática e secreção biliar", "Función hepática y secreción biliar"), curto: T("Fígado e bile", "Hígado y bilis"),
    sub: T("Funções do fígado, sais biliares, vesícula, circulação êntero-hepática, bilirrubina e icterícias", "Funciones del hígado, sales biliares, vesícula, circulación enterohepática, bilirrubina e ictericias"),
    estudado: "2026-12-12", figuras: ["rdBili"],
    aviso: T("A tabela das icterícias, o caminho da bilirrubina e a composição da bile são do seu apunte digestivo; os ácidos biliares e a CCK, da sua guia.", "La tabla de ictericias, el camino de la bilirrubina y la composición de la bilis son de tu apunte digestivo; los ácidos biliares y la CCK, de tu guía."),
    chave: T("A bilirrubina indireta viaja com a albumina e não se filtra; a direta é solúvel e, se não chega ao intestino, sai na urina. Os sais biliares voltam ~95% pelo íleo.", "La bilirrubina indirecta viaja con la albúmina y no se filtra; la directa es soluble y, si no llega al intestino, sale en la orina. Las sales biliares vuelven ~95% por el íleon."),
    resumo: [
      [T("O fígado", "El hígado"), [T("Glicostato (glicogênio, gliconeogênese), proteínas (albumina, fatores), ciclo da ureia (tira o amônio), lipídios e fármacos (P450, fases I e II).", "Glucostato (glucógeno, gluconeogénesis), proteínas (albúmina, factores), ciclo de la urea (elimina el amonio), lípidos y fármacos (P450, fases I y II)."), T("Dano agudo: TP/INR (o fator VII dura 4 a 6 h). Crônico: albumina (~20 dias).", "Daño agudo: TP/INR (el factor VII dura 4 a 6 h). Crónico: albúmina (~20 días)."), T("Cirrose: as células de Ito fazem fibrose → hipertensão portal (ascite, varizes) e encefalopatia pelo amônio.", "Cirrosis: las células de Ito hacen fibrosis → hipertensión portal (ascitis, várices) y encefalopatía por el amonio.")]],
      [T("A bile", "La bilis"), [T("Ácidos biliares ~50%, fosfolipídios ~40%, colesterol ~4%, bilirrubina ~2%.", "Ácidos biliares ~50%, fosfolípidos ~40%, colesterol ~4%, bilirrubina ~2%."), T("Primários (cólico, quenodesoxicólico) a partir do colesterol (7α-hidroxilase), conjugados com glicina ou taurina; as bactérias os fazem secundários (desoxicólico, litocólico).", "Primarios (cólico, quenodesoxicólico) desde el colesterol (7α-hidroxilasa), conjugados con glicina o taurina; las bacterias los hacen secundarios (desoxicólico, litocólico)."), T("Acima da concentração micelar crítica formam micelas. A CCK contrai a vesícula e o Oddi relaxa (VIP e NO).", "Por encima de la concentración micelar crítica forman micelas. La CCK contrae la vesícula y el Oddi se relaja (VIP y NO)."), T("~95% voltam pelo íleo terminal (ASBT, com Na⁺) e pela porta. Ressecção do íleo: esteatorreia e falta de B12.", "~95% vuelven por el íleon terminal (ASBT, con Na⁺) y por la porta. Resección de íleon: esteatorrea y falta de B12.")]],
      [T("Bilirrubina e icterícias", "Bilirrubina e ictericias"), [T("Pré-hepática (hemólise): sobe a indireta, urina sem bilirrubina.", "Prehepática (hemólisis): sube la indirecta, orina sin bilirrubina."), T("Hepática: sobem as duas. Pós-hepática (obstrução): sobe a direta, colúria e acolia.", "Hepática: suben las dos. Poshepática (obstrucción): sube la directa, coluria y acolia.")]]
    ],
    memo: [[T("#Bilirrubina:", "#Bilirrubina:"), T("indireta", "indirecta"), ">", T("conjuga", "conjuga"), ">", T("direta", "directa"), ">", T("bile", "bilis")], [T("#Obstrução:", "#Obstrucción:"), T("colúria", "coluria"), "+", T("acolia", "acolia")], [T("#Agudo/crônico:", "#Agudo/crónico:"), "INR", "+", T("albumina", "albúmina")]],
    mapa: { c: T("Fígado e bile", "Hígado y bilis"), r: [
      { t: T("Funções", "Funciones"), f: [T("glicose", "glucosa"), T("proteínas", "proteínas"), T("ureia", "urea"), "P450"] },
      { t: T("Bile", "Bilis"), f: [T("ácidos biliares", "ácidos biliares"), T("micelas", "micelas"), T("CCK: vesícula", "CCK: vesícula")] },
      { t: T("Êntero-hepática", "Enterohepática"), f: [T("~95% no íleo", "~95% en el íleon"), "ASBT"] },
      { t: T("Icterícias", "Ictericias"), f: [T("pré: indireta", "pre: indirecta"), T("hepática: as duas", "hepática: las dos"), T("pós: direta", "pos: directa")] }] },
    guiada: { q: T("Paciente com icterícia, urina escura e fezes brancas. Onde está o problema?", "Paciente con ictericia, orina oscura y heces blancas. ¿Dónde está el problema?"), dicas: [T("Que bilirrubina pode passar à urina?", "¿Qué bilirrubina puede pasar a la orina?"), T("De onde vem a cor das fezes?", "¿De dónde viene el color de las heces?")],
      r: T("Na via biliar (pós-hepática): a direta não chega ao intestino (sem estercobilina → acolia) e reflui ao sangue; é solúvel, se filtra e dá colúria.", "En la vía biliar (poshepática): la directa no llega al intestino (sin estercobilina → acolia) y refluye a la sangre; es soluble, se filtra y da coluria.") },
    quiz: [
      { q: T("Por que na hemólise não há bilirrubina na urina?", "¿Por qué en la hemólisis no hay bilirrubina en la orina?"), o: [T("Porque sobe a indireta, que vai com a albumina e não se filtra", "Porque sube la indirecta, que va con la albúmina y no se filtra"), T("Porque o fígado não conjuga", "Porque el hígado no conjuga"), T("Porque a direta cai", "Porque la directa baja"), T("Porque o rim a reabsorve", "Porque el riñón la reabsorbe")], c: 0, e: T("Só a direta (solúvel) aparece na urina.", "Solo la directa (soluble) aparece en la orina.") },
      { q: T("Marcador de dano hepático agudo:", "Marcador de daño hepático agudo:"), o: [T("Albumina", "Albúmina"), T("Colesterol", "Colesterol"), T("TP/INR", "TP/INR"), T("Ureia", "Urea")], c: 2, e: T("O fator VII dura 4 a 6 horas.", "El factor VII dura 4 a 6 horas.") },
      { q: T("Onde se reabsorvem os sais biliares?", "¿Dónde se reabsorben las sales biliares?"), o: [T("Jejuno", "Yeyuno"), T("Duodeno", "Duodeno"), T("Cólon", "Colon"), T("Íleo terminal, pelo ASBT", "Íleon terminal, por ASBT")], c: 3, e: T("~95% voltam pela porta.", "~95% vuelven por la porta.") },
      { q: T("Quem contrai a vesícula?", "¿Quién contrae la vesícula?"), o: [T("Secretina", "Secretina"), T("CCK", "CCK"), T("Gastrina", "Gastrina"), T("Motilina", "Motilina")], c: 1, e: T("E relaxa o esfíncter de Oddi.", "Y relaja el esfínter de Oddi.") },
      { q: T("Cirrótico confuso, com ascite e varizes. Por que a confusão?", "Cirrótico confuso, con ascitis y várices. ¿Por qué la confusión?"), o: [T("Por hipoglicemia sempre", "Por hipoglucemia siempre"), T("Por excesso de albumina", "Por exceso de albúmina"), T("Por falta de sais biliares", "Por falta de sales biliares"), T("Pelo amônio que o fígado não transforma em ureia", "Por el amonio que el hígado no convierte en urea")], c: 3, e: T("Encefalopatia hepática.", "Encefalopatía hepática."), d: 1 }
    ],
    termos: [["fígado", "hígado"], ["bile", "bilis"], ["icterícia", "ictericia"], ["colúria", "coluria"], ["varizes", "várices"]],
    erro: T("Trocar as bilirrubinas: na hemólise sobe a indireta (sem colúria); na obstrução sobe a direta (com colúria e acolia).", "Cruzar las bilirrubinas: en la hemólisis sube la indirecta (sin coluria); en la obstrucción sube la directa (con coluria y acolia).") },

  { id: "pancexo", n: "P3.10",
    nome: T("Função pancreática e pancreatite", "Función pancreática y pancreatitis"), curto: T("Pâncreas", "Páncreas"),
    sub: T("Ácinos e ductos, secretina e CCK, ativação das enzimas, hormônios GI e pancreatite", "Acinos y conductos, secretina y CCK, activación de enzimas, hormonas GI y pancreatitis"),
    estudado: "2026-12-12", figuras: ["rdHormGI", "rdPancr"],
    aviso: T("A fibrose cística e o inibidor de tripsina são conhecimento geral, não do seu apunte.", "La fibrosis quística y el inhibidor de tripsina son conocimiento general, no de tu apunte."),
    chave: T("Secretina (S, ácido, AMPc) → ductos → HCO₃⁻; CCK (I, gorduras e peptídeos, IP3/Ca²⁺) → ácinos → enzimas. As proteases saem como zimógenos e só se ativam no duodeno.", "Secretina (S, ácido, AMPc) → conductos → HCO₃⁻; CCK (I, grasas y péptidos, IP3/Ca²⁺) → acinos → enzimas. Las proteasas salen como zimógenos y solo se activan en el duodeno."),
    resumo: [
      [T("Ácinos e ductos", "Acinos y conductos"), [T("Ácinos: enzimas. Proteases como zimógenos (tripsinogênio, quimotripsinogênio, procarboxipeptidase); amilase e lipase saem ativas. A enterocinase ativa a tripsina, que ativa as outras.", "Acinos: enzimas. Proteasas como zimógenos (tripsinógeno, quimotripsinógeno, procarboxipeptidasa); amilasa y lipasa salen activas. La enterocinasa activa la tripsina, que activa a las demás."), T("Ductos: água e HCO₃⁻. O Cl⁻ sai pelo CFTR e volta trocado por HCO₃⁻. O suco é sempre isotônico: com mais fluxo sobe HCO₃⁻ e cai Cl⁻.", "Conductos: agua y HCO₃⁻. El Cl⁻ sale por el CFTR y vuelve cambiado por HCO₃⁻. El jugo es siempre isotónico: con más flujo sube HCO₃⁻ y baja Cl⁻.")]],
      [T("Hormônios", "Hormonas"), [T("Secretina: S, pH < 4,5, AMPc, ductos. CCK: I, gorduras e peptídeos, IP3/Ca²⁺, ácinos; contrai vesícula, relaxa Oddi. ACh potencializa as duas.", "Secretina: S, pH < 4,5, AMPc, conductos. CCK: I, grasas y péptidos, IP3/Ca²⁺, acinos; contrae vesícula, relaja Oddi. La ACh potencia a las dos."), T("Gastrina (G), GIP (K, sobe insulina, freia ácido), GLP-1 (L, incretina), motilina (jejum).", "Gastrina (G), GIP (K, sube insulina, frena ácido), GLP-1 (L, incretina), motilina (ayuno).")]],
      [T("Pancreatite", "Pancreatitis"), [T("Aguda: as enzimas se ativam dentro do pâncreas e o autodigerem.", "Aguda: las enzimas se activan dentro del páncreas y lo autodigieren."), T("Hiperglicemia (cai a insulina; sobem glucagon, catecolaminas, cortisol) e hipocalcemia por saponificação (o PTH sobe mas não dá conta; critério de gravidade). Jejum no início para não liberar CCK.", "Hiperglucemia (baja la insulina; suben glucagón, catecolaminas, cortisol) e hipocalcemia por saponificación (el PTH sube pero no alcanza; criterio de gravedad). Ayuno al inicio para no liberar CCK."), T("Crônica: fibrose destrói as ilhotas → diabetes tipo 3c com hipoglicemias (falta glucagon também) e esteatorreia.", "Crónica: la fibrosis destruye los islotes → diabetes tipo 3c con hipoglucemias (falta glucagón también) y esteatorrea.")]]
    ],
    memo: [[T("#Secretina:", "#Secretina:"), "S", ">", T("ácido", "ácido"), ">", "AMPc", ">", "HCO₃⁻"], ["#CCK:", "I", ">", T("gordura", "grasa"), ">", "IP3/Ca²⁺", ">", T("enzimas", "enzimas")], [T("#Pancreatite:", "#Pancreatitis:"), T("glicose ↑", "glucosa ↑"), "+", "Ca²⁺ ↓", "+", T("jejum", "ayuno")]],
    mapa: { c: T("Pâncreas exócrino", "Páncreas exocrino"), r: [
      { t: T("Ácinos", "Acinos"), f: [T("zimógenos", "zimógenos"), T("enterocinase", "enterocinasa"), "CCK"] },
      { t: T("Ductos", "Conductos"), f: ["HCO₃⁻", "CFTR", T("secretina", "secretina")] },
      { t: T("Aguda", "Aguda"), f: [T("autodigestão", "autodigestión"), T("hiperglicemia", "hiperglucemia"), T("hipocalcemia", "hipocalcemia")] },
      { t: T("Crônica", "Crónica"), f: [T("diabetes 3c", "diabetes 3c"), T("esteatorreia", "esteatorrea")] }] },
    guiada: { q: T("Por que o paciente com pancreatite aguda fica em jejum no começo?", "¿Por qué el paciente con pancreatitis aguda queda en ayunas al principio?"), dicas: [T("Que hormônio a gordura e a proteína no duodeno liberam?", "¿Qué hormona liberan la grasa y la proteína en el duodeno?"), T("Sobre que célula essa hormona age?", "¿Sobre qué célula actúa esa hormona?")],
      r: T("Comer gordura e proteína libera CCK, que estimula ainda mais o ácino e piora a ativação da tripsina dentro da célula.", "Comer grasa y proteína libera CCK, que estimula todavía más al acino y empeora la activación de la tripsina dentro de la célula.") },
    quiz: [
      { q: T("A secretina age sobre:", "La secretina actúa sobre:"), o: [T("Ácinos, por IP3/Ca²⁺", "Acinos, por IP3/Ca²⁺"), T("Ductos, por AMPc, liberando HCO₃⁻", "Conductos, por AMPc, liberando HCO₃⁻"), T("Células G", "Células G"), T("Vesícula", "Vesícula")], c: 1, e: T("Liberada pelo ácido (pH < 4,5).", "Liberada por el ácido (pH < 4,5).") },
      { q: T("Por que o pâncreas não se digere sozinho?", "¿Por qué el páncreas no se digiere solo?"), o: [T("Não faz proteases", "No hace proteasas"), T("O muco o protege", "El moco lo protege"), T("Guarda as proteases como zimógenos que só se ativam no duodeno", "Guarda las proteasas como zimógenos que solo se activan en el duodeno"), T("A bile as inativa", "La bilis las inactiva")], c: 2, e: T("A enterocinase ativa a tripsina.", "La enterocinasa activa la tripsina.") },
      { q: T("Com mais fluxo, o suco pancreático:", "Con más flujo, el jugo pancreático:"), o: [T("Sobe HCO₃⁻ e cai Cl⁻; continua isotônico", "Sube HCO₃⁻ y baja Cl⁻; sigue isotónico"), T("Fica hipotônico", "Se hace hipotónico"), T("Sobe Na⁺", "Sube Na⁺"), T("Cai HCO₃⁻", "Baja HCO₃⁻")], c: 0, e: T("Na⁺ e K⁺ não mudam.", "Na⁺ y K⁺ no cambian.") },
      { q: T("Pancreatite aguda com Ca²⁺ 7,2. Por quê?", "Pancreatitis aguda con Ca²⁺ 7,2. ¿Por qué?"), o: [T("Falta PTH", "Falta PTH"), T("Perda urinária", "Pérdida urinaria"), T("Falta vitamina D", "Falta vitamina D"), T("Saponificação: o Ca²⁺ se pega aos ácidos graxos da gordura necrosada", "Saponificación: el Ca²⁺ se pega a los ácidos grasos de la grasa necrosada")], c: 3, e: T("O PTH sobe, mas não dá conta. É critério de gravidade.", "El PTH sube, pero no alcanza. Es criterio de gravedad."), d: 1 },
      { q: T("Pancreatite crônica com diabetes e hipoglicemias. Por que hipoglicemias?", "Pancreatitis crónica con diabetes e hipoglucemias. ¿Por qué hipoglucemias?"), o: [T("Excesso de insulina", "Exceso de insulina"), T("Também se perdem as células α: falta glucagon", "También se pierden las células α: falta glucagón"), T("Excesso de GIP", "Exceso de GIP"), T("Falta de cortisol", "Falta de cortisol")], c: 1, e: T("Diabetes pancreatogênica (tipo 3c).", "Diabetes pancreatogénica (tipo 3c)."), d: 1 }
    ],
    termos: [["ácino", "acino"], ["ducto", "conducto"], ["jejum", "ayuno"], ["ilhota", "islote"], ["esteatorreia", "esteatorrea"]],
    erro: T("Trocar secretina e CCK: secretina = ductos, HCO₃⁻, AMPc; CCK = ácinos, enzimas, IP3/Ca²⁺.", "Cruzar secretina y CCK: secretina = conductos, HCO₃⁻, AMPc; CCK = acinos, enzimas, IP3/Ca²⁺.") },

  { id: "sne", n: "P3.11",
    nome: T("Sistema nervoso entérico e autônomo", "SN entérico y SNA"), curto: T("SN entérico", "SN entérico"),
    sub: T("Plexos mioentérico e submucoso, parassimpático e simpático, neurotransmissores e reflexos", "Plexos mientérico y submucoso, parasimpático y simpático, neurotransmisores y reflejos"),
    estudado: "2026-12-12", figuras: ["rdSNA"],
    aviso: T("Que o SNE funciona sozinho (\"segundo cérebro\") é conhecimento geral.", "Que el SNE funciona solo (\"segundo cerebro\") es conocimiento general."),
    chave: T("Mioentérico (Auerbach) manda na motilidade; submucoso (Meissner), na secreção. Parassimpático estimula e relaxa esfíncteres; simpático inibe e os contrai. ACh e substância P contraem; VIP e NO relaxam.", "Mientérico (Auerbach) manda en la motilidad; submucoso (Meissner), en la secreción. Parasimpático estimula y relaja esfínteres; simpático inhibe y los contrae. ACh y sustancia P contraen; VIP y NO relajan."),
    resumo: [
      [T("Os plexos", "Los plexos"), [T("Mioentérico (Auerbach): entre as camadas circular e longitudinal; motilidade.", "Mientérico (Auerbach): entre las capas circular y longitudinal; motilidad."), T("Submucoso (Meissner): secreção, fluxo de sangue local e absorção.", "Submucoso (Meissner): secreción, flujo sanguíneo local y absorción."), T("O SNE pode funcionar sozinho; o SNA o modula.", "El SNE puede funcionar solo; el SNA lo modula.")]],
      [T("Parassimpático e simpático", "Parasimpático y simpático"), [T("Parassimpático: vago (do esôfago ao cólon transverso) e pélvicos (descendente, sigmoide, reto). Sobe motilidade e secreção; relaxa esfíncteres (VIP, NO).", "Parasimpático: vago (del esófago al colon transverso) y pélvicos (descendente, sigmoides, recto). Sube motilidad y secreción; relaja esfínteres (VIP, NO)."), T("Simpático: gânglios celíaco, mesentérico superior e inferior. Baixa motilidade e secreção; contrai esfíncteres.", "Simpático: ganglios celíaco, mesentérico superior e inferior. Baja motilidad y secreción; contrae esfínteres."), T("Saliva: só nervos, e os dois a estimulam: parassimpático (M3, muita e aquosa) e simpático (β, AMPc, espessa).", "Saliva: solo nervios, y los dos la estimulan: parasimpático (M3, mucha y acuosa) y simpático (β, AMPc, espesa).")]],
      [T("Peristalse e reflexos", "Peristalsis y reflejos"), [T("Atrás do bolo a circular contrai (ACh, substância P); na frente relaxa (VIP, NO).", "Detrás del bolo la circular se contrae (ACh, sustancia P); adelante se relaja (VIP, NO)."), T("Vagovagal (relaxamento receptivo), gastrocólico e duodenocólico (movimentos de massa após comer) e defecação.", "Vagovagal (relajación receptiva), gastrocólico y duodenocólico (movimientos en masa tras comer) y defecación.")]]
    ],
    memo: [[T("#Plexos:", "#Plexos:"), T("Auerbach = motilidade", "Auerbach = motilidad"), "+", T("Meissner = secreção", "Meissner = secreción")], [T("#Contraem:", "#Contraen:"), "ACh", "+", T("substância P", "sustancia P")], [T("#Relaxam:", "#Relajan:"), "VIP", "+", "NO"]],
    mapa: { c: T("Nervos do intestino", "Nervios del intestino"), r: [
      { t: "SNE", f: [T("mioentérico", "mientérico"), T("submucoso", "submucoso")] },
      { t: T("Parassimpático", "Parasimpático"), f: [T("vago, pélvicos", "vago, pélvicos"), T("estimula", "estimula")] },
      { t: T("Simpático", "Simpático"), f: [T("celíaco, mesentéricos", "celíaco, mesentéricos"), T("inibe", "inhibe")] },
      { t: T("Reflexos", "Reflejos"), f: [T("vagovagal", "vagovagal"), T("gastrocólico", "gastrocólico"), T("defecação", "defecación")] }] },
    guiada: { q: T("Durante a peristalse, o que acontece atrás e na frente do bolo, e com que mediadores?", "Durante la peristalsis, ¿qué pasa detrás y delante del bolo, y con qué mediadores?"), dicas: [T("Para empurrar o bolo, a camada circular de trás precisa fazer o quê?", "Para empujar el bolo, ¿qué tiene que hacer la capa circular de atrás?"), T("Quais são os dois mediadores que relaxam?", "¿Cuáles son los dos mediadores que relajan?")],
      r: T("Atrás a circular contrai com acetilcolina e substância P; na frente relaxa com VIP e óxido nítrico. O bolo avança.", "Atrás la circular se contrae con acetilcolina y sustancia P; adelante se relaja con VIP y óxido nítrico. El bolo avanza.") },
    quiz: [
      { q: T("O plexo submucoso (Meissner) controla sobretudo:", "El plexo submucoso (Meissner) controla sobre todo:"), o: [T("A motilidade", "La motilidad"), T("Os esfíncteres", "Los esfínteres"), T("Secreção e fluxo local", "Secreción y flujo local"), T("A deglutição", "La deglución")], c: 2, e: T("O mioentérico manda na motilidade.", "El mientérico manda en la motilidad.") },
      { q: T("Que neurotransmissores relaxam o músculo liso digestivo?", "¿Qué neurotransmisores relajan el músculo liso digestivo?"), o: [T("ACh e substância P", "ACh y sustancia P"), T("VIP e óxido nítrico", "VIP y óxido nítrico"), T("Noradrenalina e ACh", "Noradrenalina y ACh"), T("Serotonina e histamina", "Serotonina e histamina")], c: 1, e: T("Relaxam EEI, fundo e esfíncteres.", "Relajan EEI, fondo y esfínteres.") },
      { q: T("O simpático no intestino:", "El simpático en el intestino:"), o: [T("Baixa motilidade e secreção e contrai esfíncteres", "Baja motilidad y secreción y contrae esfínteres"), T("Sobe a motilidade", "Sube la motilidad"), T("Relaxa esfíncteres", "Relaja esfínteres"), T("Só age na saliva", "Solo actúa en la saliva")], c: 0, e: T("Sai dos gânglios celíaco e mesentéricos.", "Sale de los ganglios celíaco y mesentéricos.") },
      { q: T("Que nervos levam o parassimpático ao reto?", "¿Qué nervios llevan el parasimpático al recto?"), o: [T("Vago", "Vago"), T("Esplâncnicos maiores", "Esplácnicos mayores"), T("Frênico", "Frénico"), T("Pélvicos", "Pélvicos")], c: 3, e: T("O vago chega até o cólon transverso.", "El vago llega hasta el colon transverso.") },
      { q: T("Depois do almoço, a pessoa sente vontade de evacuar. Que reflexo é?", "Después del almuerzo, la persona siente ganas de evacuar. ¿Qué reflejo es?"), o: [T("Vagovagal", "Vagovagal"), T("Gastrocólico", "Gastrocólico"), T("Enterogástrico", "Enterogástrico"), T("Miotático", "Miotático")], c: 1, e: T("Dispara movimentos de massa no cólon.", "Dispara movimientos en masa en el colon."), d: 1 }
    ],
    termos: [["mioentérico", "mientérico"], ["parassimpático", "parasimpático"], ["esfíncter", "esfínter"], ["gânglio", "ganglio"], ["substância P", "sustancia P"]],
    erro: T("Achar que o simpático inibe a saliva: na saliva os dois estimulam (o simpático a deixa espessa).", "Creer que el simpático inhibe la saliva: en la saliva los dos estimulan (el simpático la hace espesa).") }
  ];

  const cartoes = [
    ["hidro", 1, T("Osmolaridade x volume: quem corrige cada um?", "Osmolaridad vs volumen: ¿quién corrige cada uno?"), T("Osmolaridade: água (ADH e sede). Volume: sódio total (SRAA, simpático, peptídeo natriurético).", "Osmolaridad: agua (ADH y sed). Volumen: sodio total (SRAA, simpático, péptido natriurético).")],
    ["hidro", 1, T("Osmolaridade com Na⁺ 140, glicose 90, ureia 30", "Osmolaridad con Na⁺ 140, glucosa 90, urea 30"), "2 × 140 + 90/18 + 30/6 = 290 mOsm/kg."],
    ["hidro", 1, T("ADH na célula principal, passo a passo", "ADH en la célula principal, paso a paso"), T("V2 → Gs → AMPc → PKA → AQP2 apical; sai por AQP3/4; UT-A1 para a ureia.", "V2 → Gs → AMPc → PKA → AQP2 apical; sale por AQP3/4; UT-A1 para la urea.")],
    ["hidro", 1, T("DI central x nefrogênica", "DI central vs nefrogénica"), T("Desmopresina: a central concentra (> 50%), a nefrogênica não. ADH baixo na central, normal ou alto na nefrogênica.", "Desmopresina: la central concentra (> 50%), la nefrogénica no. ADH bajo en la central, normal o alto en la nefrogénica.")],
    ["hidro", 1, T("SIADH: por que sem edema?", "SIADH: ¿por qué sin edemas?"), T("Freia-se a aldosterona e sobe o peptídeo natriurético: perde Na⁺. Hiponatremia euvolêmica.", "Se frena la aldosterona y sube el péptido natriurético: pierde Na⁺. Hiponatremia euvolémica.")],
    ["hidro", 0, T("Gradiente medular e quem o mantém", "Gradiente medular y quién lo mantiene"), T("300 a 1200 mOsm/L: contracorrente na alça, ureia (até 50%) e vasa recta que não o lavam.", "300 a 1200 mOsm/L: contracorriente en el asa, urea (hasta 50%) y vasa recta que no lo lavan.")],
    ["hidro", 0, T("TFG, FPR e FF normais", "TFG, FPR y FF normales"), T("TFG ~125 mL/min, FPR ~600, FF ≈ 0,20.", "TFG ~125 mL/min, FPR ~600, FF ≈ 0,20.")],
    ["acidobase", 1, T("pH 7,56, PCO₂ 24, HCO₃⁻ 21", "pH 7,56, PCO₂ 24, HCO₃⁻ 21"), T("Alcalose respiratória aguda simples (esperado HCO₃⁻ ≈ 21).", "Alcalosis respiratoria aguda simple (esperado HCO₃⁻ ≈ 21).")],
    ["acidobase", 1, T("Estenose pilórica: pH 7,52, PCO₂ 48, HCO₃⁻ 38, Cl⁻ urinário 8", "Estenosis pilórica: pH 7,52, PCO₂ 48, HCO₃⁻ 38, Cl⁻ urinario 8"), T("Alcalose metabólica hipoclorêmica e hipopotassêmica, simples (esperado ~50). Salina com K⁺.", "Alcalosis metabólica hipoclorémica e hipopotasémica, simple (esperado ~50). Salina con K⁺.")],
    ["acidobase", 1, T("Furosemida em dose alta: pH 7,49, HCO₃⁻ 33, K⁺ 3,1", "Furosemida en dosis alta: pH 7,49, HCO₃⁻ 33, K⁺ 3,1"), T("Alcalose por contração: perde volume sem HCO₃⁻ e perde K⁺ e H⁺.", "Alcalosis por contracción: pierde volumen sin HCO₃⁻ y pierde K⁺ y H⁺.")],
    ["acidobase", 1, T("Cetoacidose com HCO₃⁻ 12: PCO₂ esperada", "Cetoacidosis con HCO₃⁻ 12: PCO₂ esperada"), T("Winters: 1,5 × 12 + 8 = 26 ± 2. Mais alta: acidose respiratória junto.", "Winters: 1,5 × 12 + 8 = 26 ± 2. Más alta: acidosis respiratoria asociada.")],
    ["acidobase", 0, T("Anion gap: fórmula e causas", "Anion gap: fórmula y causas"), T("Na⁺ − (Cl⁻ + HCO₃⁻). Alto: ceto, lática, uremia, metanol, salicilatos. Normal: diarreia, ATR.", "Na⁺ − (Cl⁻ + HCO₃⁻). Alto: ceto, láctica, uremia, metanol, salicilatos. Normal: diarrea, ATR.")],
    ["acidobase", 0, T("Como o rim faz HCO₃⁻ novo", "Cómo hace el riñón HCO₃⁻ nuevo"), T("Excretando H⁺ com fosfato (acidez titulável) e amônio (glutamina).", "Excretando H⁺ con fosfato (acidez titulable) y amonio (glutamina).")],
    ["ions", 1, T("K⁺ 7,0 com T apiculadas: ordem", "K⁺ 7,0 con T picudas: orden"), T("Gluconato de cálcio → insulina com glicose e β2 → tirar do corpo.", "Gluconato de calcio → insulina con glucosa y β2 → sacarlo del cuerpo.")],
    ["ions", 1, T("Por que a insulina baixa o K⁺?", "¿Por qué la insulina baja el K⁺?"), T("Ativa a Na⁺/K⁺-ATPase e mete o K⁺ na célula.", "Activa la Na⁺/K⁺-ATPasa y mete el K⁺ en la célula.")],
    ["ions", 1, T("Ansiedade e formigamento nos dedos", "Ansiedad y hormigueo en los dedos"), T("Alcalose respiratória → albumina pega Ca²⁺ → cai o ionizado → parestesias.", "Alcalosis respiratoria → la albúmina agarra Ca²⁺ → baja el ionizado → parestesias.")],
    ["ions", 1, T("PTH no rim", "PTH en el riñón"), T("Sobe Ca²⁺ no distal (TRPV5), inibe fosfato no proximal.", "Sube Ca²⁺ en el distal (TRPV5), inhibe fosfato en el proximal.")],
    ["ions", 1, T("Diurético de alça e hipopotassemia", "Diurético de asa e hipopotasemia"), T("Mais Na⁺ e fluxo no coletor + aldosterona: mais K⁺ por ROMK.", "Más Na⁺ y flujo en el colector + aldosterona: más K⁺ por ROMK.")],
    ["ions", 1, T("Furosemida x tiazida no cálcio da urina", "Furosemida vs tiazida en el calcio urinario"), T("Furosemida sobe a calciúria; tiazida a baixa (serve na litíase).", "Furosemida sube la calciuria; tiazida la baja (sirve en la litiasis).")],
    ["ions", 0, T("Segmento → diurético", "Segmento → diurético"), T("Proximal: acetazolamida. Asc. grossa: furosemida. Distal: tiazida. Coletor: amilorida, espironolactona.", "Proximal: acetazolamida. Asc. gruesa: furosemida. Distal: tiazida. Colector: amilorida, espironolactona.")],
    ["sraa", 1, T("3 estímulos da renina e 4 ações da AII", "3 estímulos de la renina y 4 acciones de la AII"), T("Pressão baixa, pouco NaCl na mácula densa, β1. Vasoconstrição, aldosterona, Na⁺ proximal, sede e ADH.", "Presión baja, poco NaCl en la mácula densa, β1. Vasoconstricción, aldosterona, Na⁺ proximal, sed y ADH.")],
    ["sraa", 1, T("Hemorragia de 1 litro: o que fazem rim e hormônios", "Hemorragia de 1 litro: qué hacen riñón y hormonas"), T("Simpático, renina, AII (eferente, aldosterona, sede), ADH apesar do Na⁺: retém sal e água.", "Simpático, renina, AII (eferente, aldosterona, sed), ADH pese al Na⁺: retiene sal y agua.")],
    ["sraa", 1, T("Estenose bilateral das renais + IECA", "Estenosis bilateral de las renales + IECA"), T("Sem AII a eferente se abre, cai a pressão glomerular e a TFG: sobe a creatinina.", "Sin AII la eferente se abre, cae la presión glomerular y la TFG: sube la creatinina.")],
    ["sraa", 1, T("Desidratado com ibuprofeno e enalapril", "Deshidratado con ibuprofeno y enalapril"), T("AINE fecha a aferente, IECA abre a eferente: cai a TFG (IRA).", "El AINE cierra la aferente, el IECA abre la eferente: cae la TFG (IRA).")],
    ["sraa", 1, T("Feedback tubuloglomerular", "Feedback tubuloglomerular"), T("Mais NaCl na mácula densa (NKCC2) → adenosina → contrai a aferente.", "Más NaCl en la mácula densa (NKCC2) → adenosina → contrae la aferente.")],
    ["motil", 1, T("Onda lenta: o que é e quando contrai", "Onda lenta: qué es y cuándo contrae"), T("Oscilação das células de Cajal; contrai só se passa o limiar e saem espigas.", "Oscilación de las células de Cajal; contrae solo si pasa el umbral y salen espigas.")],
    ["motil", 1, T("O que relaxa o EEI", "Qué relaja el EEI"), T("VIP e óxido nítrico de neurônios inibitórios do SNE.", "VIP y óxido nítrico de neuronas inhibitorias del SNE.")],
    ["motil", 1, T("Complexo motor migratório", "Complejo motor migratorio"), T("Em jejum, a cada ~90 min, varre estômago e delgado; motilina.", "En ayunas, cada ~90 min, barre estómago y delgado; motilina.")],
    ["motil", 0, T("Ondas lentas por segmento", "Ondas lentas por segmento"), T("Estômago 3, duodeno 12, íleo 9 por minuto.", "Estómago 3, duodeno 12, íleon 9 por minuto.")],
    ["gastrica", 1, T("HCl na célula parietal", "HCl en la célula parietal"), T("CO₂ + H₂O → H⁺ + HCO₃⁻; H⁺ pela H⁺/K⁺-ATPase; HCO₃⁻ ao sangue trocado por Cl⁻.", "CO₂ + H₂O → H⁺ + HCO₃⁻; H⁺ por la H⁺/K⁺-ATPasa; HCO₃⁻ a la sangre a cambio de Cl⁻.")],
    ["gastrica", 1, T("Estimulam e inibem o ácido", "Estimulan e inhiben el ácido"), T("ACh (M3), gastrina (CCK-B), histamina (H2). Freiam: somatostatina (pH < 3), prostaglandinas.", "ACh (M3), gastrina (CCK-B), histamina (H2). Frenan: somatostatina (pH < 3), prostaglandinas.")],
    ["gastrica", 1, T("Maré alcalina", "Marea alcalina"), T("Sobe o HCO₃⁻ no sangue venoso do estômago depois de comer.", "Sube el HCO₃⁻ en la sangre venosa del estómago después de comer.")],
    ["gastrica", 1, T("Gastrectomia total e anemia", "Gastrectomía total y anemia"), T("Sem parietais, sem fator intrínseco: sem B12 → megaloblástica.", "Sin parietales, sin factor intrínseco: sin B12 → megaloblástica.")],
    ["gastrica", 0, T("Por que o rim não corrige a alcalose dos vômitos", "Por qué el riñón no corrige la alcalosis de los vómitos"), T("Falta volume (NHE3), há aldosterona e K⁺ baixo (α secretam H⁺) e falta Cl⁻ (pendrina).", "Falta volumen (NHE3), hay aldosterona y K⁺ bajo (las α secretan H⁺) y falta Cl⁻ (pendrina).")],
    ["absorc", 1, T("Gorduras: como se absorvem e por que vão à linfa", "Grasas: cómo se absorben y por qué van a la linfa"), T("Micelas → enterócito → triglicerídeos → quilomícrons (ApoB-48), grandes para o capilar → quilífero.", "Micelas → enterocito → triglicéridos → quilomicrones (ApoB-48), grandes para el capilar → quilífero.")],
    ["absorc", 1, T("Caminho da B12", "Camino de la B12"), T("Haptocorrina no estômago → fator intrínseco no duodeno → cubilina no íleo terminal.", "Haptocorrina en el estómago → factor intrínseco en el duodeno → cubilina en el íleon terminal.")],
    ["absorc", 1, T("Glicose, galactose e frutose no enterócito", "Glucosa, galactosa y fructosa en el enterocito"), T("Glicose e galactose com 2 Na⁺ (SGLT1); frutose por GLUT5; saem por GLUT2.", "Glucosa y galactosa con 2 Na⁺ (SGLT1); fructosa por GLUT5; salen por GLUT2.")],
    ["absorc", 1, T("Por que di e tripeptídeos entram mais rápido", "Por qué di y tripéptidos entran más rápido"), T("Entram inteiros com H⁺ por PepT1 e são cortados dentro da célula.", "Entran enteros con H⁺ por PepT1 y se cortan dentro de la célula.")],
    ["absorc", 1, T("Ferro: o que deixa entrar e o que freia", "Hierro: qué lo deja entrar y qué lo frena"), T("Dcytb + DMT1 entram; ferroportina tira; a hepcidina a fecha.", "Dcytb + DMT1 entran; ferroportina saca; la hepcidina la cierra.")],
    ["digest", 1, T("Diarreia profusa: ácido-base e K⁺", "Diarrea profusa: ácido-base y K⁺"), T("Acidose metabólica com AG normal (hiperclorêmica) e hipopotassemia.", "Acidosis metabólica con AG normal (hiperclorémica) e hipopotasemia.")],
    ["digest", 1, T("Por que a saliva é hipotônica", "Por qué la saliva es hipotónica"), T("O ducto tira mais NaCl do que põe K⁺ e HCO₃⁻ e é impermeável à água.", "El conducto saca más NaCl del que pone de K⁺ y HCO₃⁻ y es impermeable al agua.")],
    ["digest", 1, T("Amido: onde se digere", "Almidón: dónde se digiere"), T("Amilase salivar e pancreática → maltose, maltotriose, dextrinas; maltase → glicose (SGLT1).", "Amilasa salival y pancreática → maltosa, maltotriosa, dextrinas; maltasa → glucosa (SGLT1).")],
    ["digest", 1, T("Microbiota do cólon", "Microbiota del colon"), T("Fermenta fibra: gases, vitamina K, ácidos graxos de cadeia curta.", "Fermenta fibra: gases, vitamina K, ácidos grasos de cadena corta.")],
    ["digest", 1, T("Defecação: involuntário e voluntário", "Defecación: involuntario y voluntario"), T("Distensão do reto relaxa o esfíncter interno (liso); o externo (estriado) decide.", "La distensión del recto relaja el esfínter interno (liso); el externo (estriado) decide.")],
    ["figado", 1, T("Icterícia, urina escura e fezes brancas", "Ictericia, orina oscura y heces blancas"), T("Pós-hepática: sobe a direta, colúria e acolia.", "Poshepática: sube la directa, coluria y acolia.")],
    ["figado", 1, T("Hemólise: por que sem bilirrubina na urina?", "Hemólisis: ¿por qué sin bilirrubina en la orina?"), T("Sobe a indireta, ligada à albumina: não se filtra.", "Sube la indirecta, unida a la albúmina: no se filtra.")],
    ["figado", 1, T("Ressecção do íleo terminal", "Resección del íleon terminal"), T("Sem recirculação de sais biliares → esteatorreia; sem B12 → anemia megaloblástica.", "Sin recirculación de sales biliares → esteatorrea; sin B12 → anemia megaloblástica.")],
    ["figado", 1, T("Dano hepático agudo x crônico", "Daño hepático agudo vs crónico"), T("Agudo: TP/INR (VII, 4 a 6 h). Crônico: albumina (~20 dias).", "Agudo: TP/INR (VII, 4 a 6 h). Crónico: albúmina (~20 días).")],
    ["figado", 0, T("Composição da bile", "Composición de la bilis"), T("Ácidos biliares ~50%, fosfolipídios ~40%, colesterol ~4%, bilirrubina ~2%.", "Ácidos biliares ~50%, fosfolípidos ~40%, colesterol ~4%, bilirrubina ~2%.")],
    ["pancexo", 1, T("Secretina x CCK", "Secretina vs CCK"), T("Secretina: S, ácido, AMPc, ductos → HCO₃⁻. CCK: I, gorduras e peptídeos, IP3/Ca²⁺, ácinos → enzimas.", "Secretina: S, ácido, AMPc, conductos → HCO₃⁻. CCK: I, grasas y péptidos, IP3/Ca²⁺, acinos → enzimas.")],
    ["pancexo", 1, T("Por que o pâncreas não se autodigere", "Por qué el páncreas no se autodigiere"), T("Proteases como zimógenos; a enterocinase ativa a tripsina só no duodeno.", "Proteasas como zimógenos; la enterocinasa activa la tripsina solo en el duodeno.")],
    ["pancexo", 1, T("Pancreatite aguda: hipocalcemia e hiperglicemia", "Pancreatitis aguda: hipocalcemia e hiperglucemia"), T("Saponificação (PTH não dá conta); cai insulina e sobem hormônios do estresse.", "Saponificación (el PTH no alcanza); baja la insulina y suben las hormonas del estrés.")],
    ["pancexo", 1, T("Fluxo pancreático alto: HCO₃⁻ e Cl⁻", "Flujo pancreático alto: HCO₃⁻ y Cl⁻"), T("Sobe HCO₃⁻, cai Cl⁻; segue isotônico.", "Sube HCO₃⁻, baja Cl⁻; sigue isotónico.")],
    ["pancexo", 1, T("Pancreatite crônica com hipoglicemias", "Pancreatitis crónica con hipoglucemias"), T("A fibrose destrói β e α: falta insulina e glucagon.", "La fibrosis destruye β y α: falta insulina y glucagón.")],
    ["sne", 1, T("Os dois plexos", "Los dos plexos"), T("Mioentérico (Auerbach): motilidade. Submucoso (Meissner): secreção, fluxo, absorção.", "Mientérico (Auerbach): motilidad. Submucoso (Meissner): secreción, flujo, absorción.")],
    ["sne", 1, T("O que relaxa o EEI e o fundo gástrico", "Qué relaja el EEI y el fondo gástrico"), T("VIP e NO do plexo mioentérico (no estômago, reflexo vagovagal).", "VIP y NO del plexo mientérico (en el estómago, reflejo vagovagal).")],
    ["sne", 1, T("Parassimpático x simpático no intestino", "Parasimpático vs simpático en el intestino"), T("Parassimpático: ↑ motilidade e secreção, relaxa esfíncteres. Simpático: ↓ e contrai esfíncteres.", "Parasimpático: ↑ motilidad y secreción, relaja esfínteres. Simpático: ↓ y contrae esfínteres.")],
    ["sne", 0, T("Saliva e SNA", "Saliva y SNA"), T("Os dois estimulam: parassimpático (M3, aquosa) e simpático (β, espessa).", "Los dos estimulan: parasimpático (M3, acuosa) y simpático (β, espesa).")]
  ];

  return { figuras, cartoes, unidade: {
    id: "renaldig",
    nome: T("Renal e digestivo", "Renal y digestivo"),
    curto: T("Renal e digestivo", "Renal y digestivo"),
    fonte: T("Guia do parcial 3 (Raquel, 12/12/2026)", "Guía parcial 3 (Raquel, 12/12/2026)"),
    temas, pendentes: [], nota: null } };
});
