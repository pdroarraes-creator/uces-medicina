/* Bioquímica (2º ano), unidade Saldo de energia das vias. Criado em 06/12/2026.
 Pedido da Raquel em 06/12/2026. Conhecimento geral de bioquímica (valores de livro-texto), não veio dos PDFs da professora. Conferir com o livro e com a professora.
 Valores usados: NADH = 2,5 ATP e FADH2 = 1,5 ATP. Livros mais antigos usam 3 e 2 (glicose = 36 a 38 ATP).
 DESTINO: materias/2ano/bioquimica/saldo_atp.js
 ANTES DE PUBLICAR: em materias/indice.js, na matéria bioquimica, acrescentar "materias/2ano/bioquimica/saldo_atp.js" depois de enzimas_vias.js.
 Figuras acrescentadas em 08/12/2026 e testadas no navegador. Cartões: só acrescentar no fim, nunca reordenar. */
window.registrarUnidade("bioquimica", "saldo_atp", 6, (T, U, H) => {
 /* ===== figuras (esquemas próprios em SVG). Peças em _base.js (H). Acrescentadas em 08/12/2026. ===== */
 const { tx, g, caixa, seta, svg, ficha } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const COR = { ATP: "am", NADH: "vi", FADH: "bl", GTP: "gr" };
 const figuras = {
 /* 6.1 a conta da glicose, etapa por etapa */
 contaGlicose: () => {
 const cartao = (y, on, tit, sub, fichas, nota, valor) => g(on,
 `<rect class="f-sur" x="8" y="${y}" width="344" height="58" rx="12"/>` + tx(20, y + 24, tit) + tx(20, y + 42, sub, { c: "mut" }) +
 fichas.map((f, i) => ficha(108 + i * 62, y + 8, 60, f[0], f[1])).join("") + (nota ? tx(108, y + 48, nota, { c: "mut" }) : "") +
 (valor ? `<rect class="f-am" x="298" y="${y + 8}" width="48" height="42" rx="10"/>` + tx(322, y + 27, valor, { a: "middle" }) + tx(322, y + 42, "ATP", { a: "middle", c: "mut" }) : ""));
 const corpo =
 /* glicólise: muda com e sem oxigênio */
 g("", cartao(8, "", T("Glicólise", "Glucólisis"), "citosol", [[COR.ATP, "2 ATP"], [COR.NADH, "2 NADH"]], T("lançadeira: 1,5 ou 2,5 cada", "lanzadera: 1,5 o 2,5 c/u"), "5 a 7"), "aer") +
 g("", cartao(8, "", T("Glicólise", "Glucólisis"), "citosol", [[COR.ATP, "2 ATP"], ["sur", "2 NADH"]], T("a LDH usa o NADH: lactato", "la LDH usa el NADH: lactato"), "2") +
 `<path d="M172 30L226 18" stroke="var(--rd)" stroke-width="3" stroke-linecap="round"/>`, "ana") +
 cartao(74, "aer", "PDH", T("mitocôndria", "mitocondria"), [[COR.NADH, "2 NADH"]], T("1 por piruvato", "1 por piruvato"), "5") +
 cartao(140, "aer", "Krebs", T("2 voltas", "2 vueltas"), [[COR.NADH, "6 NADH"], [COR.FADH, "2 FADH₂"], [COR.GTP, "2 GTP"]], "", "20") +
 g("", caixa(8, 210, 344, 42, "gr", T("total: 30 a 32 ATP", "total: 30 a 32 ATP"), T("10 NADH · 2 FADH₂ · 2 ATP + 2 GTP diretos", "10 NADH · 2 FADH₂ · 2 ATP + 2 GTP directos")), "aer") +
 g("", caixa(8, 210, 344, 42, "rd", T("total: 2 ATP (lactato)", "total: 2 ATP (lactato)"), T("o NADH volta a NAD⁺ na LDH", "el NADH vuelve a NAD⁺ en la LDH")), "ana") +
 tx(180, 274, T("NADH = 2,5 ATP · FADH₂ = 1,5 ATP (livros antigos: 3 e 2)", "NADH = 2,5 ATP · FADH₂ = 1,5 ATP (libros antiguos: 3 y 2)"), { a: "middle", c: "mut" });
 return U.estados(T("A conta da glicose", "La cuenta de la glucosa"), svg(282, T("Glicólise, piruvato desidrogenase e Krebs somam 10 NADH, 2 FADH2 e 4 ATP ou GTP diretos, 30 a 32 ATP; sem oxigênio só 2 ATP", "Glucólisis, piruvato deshidrogenasa y Krebs suman 10 NADH, 2 FADH2 y 4 ATP o GTP directos, 30 a 32 ATP; sin oxígeno solo 2 ATP"), corpo), [
 { id: "aer", r: T("Com oxigênio", "Con oxígeno"), d: T("Glicólise: <b>2 ATP líquidos</b> (faz 4, gasta 2) e 2 NADH no citosol, que entram pela lançadeira (3 a 5 ATP). <b>PDH</b>: 2 NADH (5 ATP). <b>Krebs</b>, duas voltas: 6 NADH, 2 FADH₂ e 2 GTP (20 ATP). Total <b>30 a 32 ATP</b>; a diferença é a lançadeira.", "Glucólisis: <b>2 ATP netos</b> (hace 4, gasta 2) y 2 NADH en el citosol, que entran por la lanzadera (3 a 5 ATP). <b>PDH</b>: 2 NADH (5 ATP). <b>Krebs</b>, dos vueltas: 6 NADH, 2 FADH₂ y 2 GTP (20 ATP). Total <b>30 a 32 ATP</b>; la diferencia es la lanzadera.") },
 { id: "ana", r: T("Sem oxigênio", "Sin oxígeno"), d: T("Sem O₂ o NADH não tem para onde ir. A <b>LDH</b> usa o NADH para transformar piruvato em <b>lactato</b>, o NAD⁺ volta e a glicólise continua. Saldo: <b>2 ATP</b>. É o que a hemácia faz sempre, porque não tem mitocôndria.", "Sin O₂ el NADH no tiene adónde ir. La <b>LDH</b> usa el NADH para transformar piruvato en <b>lactato</b>, el NAD⁺ vuelve y la glucólisis sigue. Saldo: <b>2 ATP</b>. Es lo que hace siempre el eritrocito, porque no tiene mitocondria.") }
 ], { cap: T("Valores de livro-texto (conferir qual a professora usa). ", "Valores de libro de texto (confirmar cuál usa la profesora). ") + CAPF });
 },
 /* 6.1 palmitato: 7 cortes, 8 pedaços */
 palmitato: () => {
 const X = i => 26 + i * 20.6;
 let cadeia = "";
 for (let k = 0; k < 8; k++) cadeia += `<rect class="f-${k % 2 ? "am" : "sur"}" x="${X(2 * k) - 10}" y="38" width="41" height="26" rx="12"/>`;
 for (let i = 0; i < 16; i++) cadeia += `<circle cx="${X(i)}" cy="51" r="5" fill="var(--ink)"/>` + (i < 15 ? `<path d="M${X(i) + 5} 51H${X(i + 1) - 5}" stroke="var(--ink)" stroke-width="2"/>` : "");
 let cortes = "";
 for (let k = 1; k < 8; k++) { const x = (X(2 * k - 1) + X(2 * k)) / 2; cortes += `<path d="M${x} 32V70" stroke="var(--rd)" stroke-width="2.5" stroke-dasharray="4 3"/>` + tx(x, 26, String(k), { a: "middle", c: "t-rd" }); }
 const linha = (y, cor, w, s, fat, res, on) => g(on, ficha(30, y - 15, w, cor, s) + tx(200, y, fat, { a: "middle", c: "mut" }) + tx(330, y, res, { a: "end" }));
 const corpo = tx(8, 16, T("palmitato (C16)", "palmitato (C16)"), { c: "mut" }) + cadeia + g("cortes tudo", cortes) +
 g("cortes tudo", tx(180, 92, T("7 cortes (voltas) → 7 NADH + 7 FADH₂", "7 cortes (vueltas) → 7 NADH + 7 FADH₂"), { a: "middle" }) +
 tx(180, 110, T("8 pedaços de 2 C → 8 acetil-CoA", "8 pedazos de 2 C → 8 acetil-CoA"), { a: "middle", c: "mut" })) +
 linha(146, "vi", 70, "7 NADH", "× 2,5", "17,5", "conta tudo") +
 linha(176, "bl", 70, "7 FADH₂", "× 1,5", "10,5", "conta tudo") +
 linha(206, "sur", 100, "8 acetil-CoA", T("× 10 (Krebs)", "× 10 (Krebs)"), "80", "conta tudo") +
 g("conta tudo", `<path d="M30 222H330" stroke="var(--line)" stroke-width="2"/>` + tx(30, 242, T("soma", "suma"), { c: "mut" }) + tx(330, 242, "108", { a: "end" }) +
 tx(30, 262, T("ativação do ácido graxo", "activación del ácido graso"), { c: "mut" }) + tx(330, 262, "− 2", { a: "end", c: "t-rd" })) +
 caixa(8, 276, 344, 36, "gr", T("total: 106 ATP", "total: 106 ATP"));
 return U.estados(T("Palmitato: 7 cortes, 8 pedaços", "Palmitato: 7 cortes, 8 pedazos"), svg(318, T("O palmitato de 16 carbonos sofre 7 voltas de beta-oxidação e dá 8 acetil-CoA, 7 NADH e 7 FADH2; menos 2 ATP da ativação, 106 ATP", "El palmitato de 16 carbonos hace 7 vueltas de beta-oxidación y da 8 acetil-CoA, 7 NADH y 7 FADH2; menos 2 ATP de la activación, 106 ATP"), corpo), [
 { id: "cortes", r: T("Por que 7?", "¿Por qué 7?"), d: T("Cada volta corta um pedaço de 2 carbonos e rende <b>1 NADH e 1 FADH₂</b>. São 8 pedaços, mas só <b>7 cortes</b>: o último corte já solta dois acetil-CoA. Voltas = carbonos ÷ 2 − 1.", "Cada vuelta corta un pedazo de 2 carbonos y rinde <b>1 NADH y 1 FADH₂</b>. Son 8 pedazos, pero solo <b>7 cortes</b>: el último corte ya libera dos acetil-CoA. Vueltas = carbonos ÷ 2 − 1.") },
 { id: "conta", r: T("A conta", "La cuenta"), d: T("7 NADH × 2,5 = 17,5; 7 FADH₂ × 1,5 = 10,5; 8 acetil-CoA no Krebs × 10 = 80. Soma 108, menos os <b>2 ATP da ativação</b>: <b>106 ATP</b>. Esquecer de descontar a ativação é o erro clássico.", "7 NADH × 2,5 = 17,5; 7 FADH₂ × 1,5 = 10,5; 8 acetil-CoA en el Krebs × 10 = 80. Suma 108, menos los <b>2 ATP de la activación</b>: <b>106 ATP</b>. Olvidar descontar la activación es el error clásico.") },
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Comparação: uma glicose rende 30 a 32 ATP; um palmitato, 106.", "Comparación: una glucosa rinde 30 a 32 ATP; un palmitato, 106.") }
 ], { cap: T("Valores de livro-texto (NADH 2,5; FADH₂ 1,5). ", "Valores de libro de texto (NADH 2,5; FADH₂ 1,5). ") + CAPF });
 }
 };
 const temas = [
 {
 id: "saldo", n: "6.1",
 nome: T("Saldo de ATP, NADH e FADH2", "Saldo de ATP, NADH y FADH2"),
 curto: T("Saldo de ATP", "Saldo de ATP"),
 sub: T("Glicólise, piruvato desidrogenase, Krebs, cadeia respiratória e β-oxidação", "Glucólisis, piruvato deshidrogenasa, Krebs, cadena respiratoria y β-oxidación"),
 estudado: "2026-12-06",
 figuras: ["contaGlicose", "palmitato"],
 aviso: T(
 "Tudo neste tema é conhecimento geral com valores de livro-texto. Os números mudam conforme o livro (2,5 e 1,5 ou 3 e 2 ATP por NADH e FADH2). Conferir com o livro e com a professora qual valor adotar.",
 "Todo este tema es conocimiento general con valores de libro de texto. Los números cambian según el libro (2,5 y 1,5 o 3 y 2 ATP por NADH y FADH2). Confirmar con el libro y con la profesora qué valor adoptar."
 ),
 chave: T(
 "Uma glicose completa rende 30 a 32 ATP (10 NADH e 2 FADH2), e um palmitato rende 106 ATP (31 NADH, 15 FADH2 e 8 GTP, menos 2 ATP da ativação).",
 "Una glucosa completa rinde 30 a 32 ATP (10 NADH y 2 FADH2), y un palmitato rinde 106 ATP (31 NADH, 15 FADH2 y 8 GTP, menos 2 ATP de la activación)."
 ),
 resumo: [
 [T("Glicólise", "Glucólisis"), [
 T("Anaeróbia (glicose em 2 lactato): 2 ATP líquidos. Os 2 NADH são reoxidados quando o piruvato vira lactato (LDH), então não sobra NADH.", "Anaeróbica (glucosa en 2 lactato): 2 ATP netos. Los 2 NADH se reoxidan cuando el piruvato se vuelve lactato (LDH), entonces no sobra NADH."),
 T("Aeróbia (glicose em 2 piruvato): 2 ATP líquidos e 2 NADH no citosol, que rendem 3 a 5 ATP pela lançadeira (glicerol-fosfato ou malato-aspartato).", "Aeróbica (glucosa en 2 piruvato): 2 ATP netos y 2 NADH en el citosol, que rinden 3 a 5 ATP por la lanzadera (glicerol-fosfato o malato-aspartato)."),
 T("A hemácia não tem mitocôndria: só glicólise anaeróbia, 2 ATP por glicose.", "El eritrocito no tiene mitocondria: solo glucólisis anaeróbica, 2 ATP por glucosa.")
 ]],
 [T("Piruvato desidrogenase e Krebs", "Piruvato deshidrogenasa y Krebs"), [
 T("Piruvato desidrogenase: 1 NADH por piruvato, 2 por glicose (5 ATP).", "Piruvato deshidrogenasa: 1 NADH por piruvato, 2 por glucosa (5 ATP)."),
 T("Krebs, por acetil-CoA: 3 NADH, 1 FADH2, 1 GTP e 2 CO2, cerca de 10 ATP. Por glicose (2 voltas): 6 NADH, 2 FADH2, 2 GTP, 20 ATP.", "Krebs, por acetil-CoA: 3 NADH, 1 FADH2, 1 GTP y 2 CO2, cerca de 10 ATP. Por glucosa (2 vueltas): 6 NADH, 2 FADH2, 2 GTP, 20 ATP.")
 ]],
 [T("Cadeia respiratória", "Cadena respiratoria"), [
 T("O NADH entra no complexo I e rende 2,5 ATP. O FADH2 entra no complexo II, bombeia menos prótons e rende 1,5 ATP.", "El NADH entra en el complejo I y rinde 2,5 ATP. El FADH2 entra en el complejo II, bombea menos protones y rinde 1,5 ATP."),
 T("O ADP controla a velocidade (controle respiratório).", "El ADP controla la velocidad (control respiratorio).")
 ]],
 [T("Glicose completa e palmitato", "Glucosa completa y palmitato"), [
 T("Glicose aeróbia: 10 NADH, 2 FADH2 e 4 ATP/GTP diretos menos 2 gastos, total 30 a 32 ATP.", "Glucosa aeróbica: 10 NADH, 2 FADH2 y 4 ATP/GTP directos menos 2 gastados, total 30 a 32 ATP."),
 T("β-oxidação, cada volta: 1 NADH, 1 FADH2 e 1 acetil-CoA. Número de voltas = carbonos ÷ 2 menos 1.", "β-oxidación, cada vuelta: 1 NADH, 1 FADH2 y 1 acetil-CoA. Número de vueltas = carbonos ÷ 2 menos 1."),
 T("Palmitato (C16): 7 voltas, 7 NADH, 7 FADH2 e 8 acetil-CoA. Total 106 ATP, já descontados os 2 ATP da ativação.", "Palmitato (C16): 7 vueltas, 7 NADH, 7 FADH2 y 8 acetil-CoA. Total 106 ATP, ya descontados los 2 ATP de la activación."),
 T("Gliconeogênese: 2 piruvato em glicose gasta 4 ATP, 2 GTP e 2 NADH. A glicólise rende só 2 ATP, então o ciclo fútil gasta energia.", "Gluconeogénesis: 2 piruvato a glucosa gasta 4 ATP, 2 GTP y 2 NADH. La glucólisis rinde solo 2 ATP, entonces el ciclo fútil gasta energía.")
 ]]
 ],
 memo: [
 [T("#Glicose:", "#Glucosa:"), "10 NADH", "+", "2 FADH2", ">", "30-32 ATP"],
 [T("#Palmitato:", "#Palmitato:"), "7 NADH", "+", "7 FADH2", "+", "8 acetil-CoA", ">", "106 ATP"],
 ["NADH", ">", "2,5", T("e", "y"), "FADH2", ">", "1,5"]
 ],
 mapa: { c: T("Saldo|de energia", "Saldo|de energía"), r: [
 { t: T("Glicose", "Glucosa"), f: [T("Anaeróbia: 2 ATP", "Anaeróbica: 2 ATP"), T("Aeróbia: 30 a 32 ATP", "Aeróbica: 30 a 32 ATP"), T("Hemácia: só anaeróbia", "Eritrocito: solo anaeróbica")] },
 { t: T("Krebs", "Krebs"), f: [T("3 NADH", "3 NADH"), T("1 FADH2", "1 FADH2"), T("1 GTP", "1 GTP")] },
 { t: T("Palmitato", "Palmitato"), f: [T("7 voltas", "7 vueltas"), T("7 NADH e 7 FADH2", "7 NADH y 7 FADH2"), T("106 ATP", "106 ATP")] }
 ] },
 guiada: {
 q: T("Por que a glicólise anaeróbia rende só 2 ATP e não deixa NADH sobrando?", "¿Por qué la glucólisis anaeróbica rinde solo 2 ATP y no deja NADH sobrando?"),
 dicas: [
 T("A glicólise produz 4 ATP e gasta 2.", "La glucólisis produce 4 ATP y gasta 2."),
 T("Sem oxigênio, o NADH não pode ir para a cadeia respiratória.", "Sin oxígeno, el NADH no puede ir a la cadena respiratoria."),
 T("O que a LDH faz com o piruvato?", "¿Qué hace la LDH con el piruvato?")
 ],
 r: T("A glicólise faz 4 ATP e gasta 2, saldo 2. Sem oxigênio, a LDH transforma o piruvato em lactato usando o NADH, que volta a NAD+ e deixa a glicólise continuar.", "La glucólisis hace 4 ATP y gasta 2, saldo 2. Sin oxígeno, la LDH transforma el piruvato en lactato usando el NADH, que vuelve a NAD+ y deja continuar la glucólisis.")
 },
 quiz: [
 { q: T("Quantas voltas faz a β-oxidação do palmitato (C16)?", "¿Cuántas vueltas hace la β-oxidación del palmitato (C16)?"),
 o: [T("8 voltas", "8 vueltas"), T("7 voltas", "7 vueltas"), T("16 voltas", "16 vueltas"), T("6 voltas", "6 vueltas")], c: 1,
 e: T("A certa é 7: carbonos ÷ 2 menos 1. A de 8 é a tentadora, porque são 8 acetil-CoA, mas a última volta já libera dois.", "La correcta es 7: carbonos ÷ 2 menos 1. La de 8 es la tentadora, porque son 8 acetil-CoA, pero la última vuelta ya libera dos.") },
 { q: T("O que uma volta do Krebs rende por acetil-CoA?", "¿Qué rinde una vuelta del Krebs por acetil-CoA?"),
 o: [T("3 NADH, 1 FADH2, 1 GTP", "3 NADH, 1 FADH2, 1 GTP"), T("1 NADH, 3 FADH2, 1 GTP", "1 NADH, 3 FADH2, 1 GTP"), T("2 NADH, 2 FADH2, 2 GTP", "2 NADH, 2 FADH2, 2 GTP"), T("3 NADH, 1 FADH2, 3 GTP", "3 NADH, 1 FADH2, 3 GTP")], c: 0,
 e: T("A certa é a primeira, cerca de 10 ATP.", "La correcta es la primera, cerca de 10 ATP.") },
 { q: T("Por que o FADH2 rende menos ATP que o NADH?", "¿Por qué el FADH2 rinde menos ATP que el NADH?"),
 o: [T("Entra no complexo II e bombeia menos prótons", "Entra en el complejo II y bombea menos protones"), T("Entra no complexo I", "Entra en el complejo I"), T("Não passa pela cadeia", "No pasa por la cadena"), T("Perde elétrons no Krebs", "Pierde electrones en el Krebs")], c: 0, d: 1,
 e: T("A certa é a primeira. A segunda é a tentadora, mas o complexo I é do NADH.", "La correcta es la primera. La segunda es la tentadora, pero el complejo I es del NADH.") }
 ],
 termos: [["lançadeira", "lanzadera"], ["β-oxidação", "β-oxidación"], ["controle respiratório", "control respiratorio"]],
 erro: T("Achar que a β-oxidação do palmitato faz 8 voltas, ou esquecer de descontar os 2 ATP da ativação.", "Creer que la β-oxidación del palmitato hace 8 vueltas, u olvidar descontar los 2 ATP de la activación.")
 }
 ];
 const cartoes = [
 ["saldo", 0, T("Glicólise anaeróbia: saldo de ATP e destino do NADH?", "Glucólisis anaeróbica: ¿saldo de ATP y destino del NADH?"), T("2 ATP. O NADH é reoxidado quando o piruvato vira lactato.", "2 ATP. El NADH se reoxida cuando el piruvato se vuelve lactato.")],
 ["saldo", 0, T("Glicose completa aeróbia: ATP, NADH e FADH2?", "Glucosa completa aeróbica: ¿ATP, NADH y FADH2?"), T("30 a 32 ATP, 10 NADH, 2 FADH2.", "30 a 32 ATP, 10 NADH, 2 FADH2.")],
 ["saldo", 1, T("Krebs, uma volta: o que rende?", "Krebs, una vuelta: ¿qué rinde?"), T("3 NADH, 1 FADH2, 1 GTP, 2 CO2, cerca de 10 ATP.", "3 NADH, 1 FADH2, 1 GTP, 2 CO2, cerca de 10 ATP.")],
 ["saldo", 1, T("Quanto ATP rende cada NADH e FADH2?", "¿Cuánto ATP rinde cada NADH y FADH2?"), T("NADH 2,5 e FADH2 1,5 (livros antigos 3 e 2).", "NADH 2,5 y FADH2 1,5 (libros antiguos 3 y 2).")],
 ["saldo", 0, T("Palmitato: voltas, NADH, FADH2 e saldo?", "Palmitato: ¿vueltas, NADH, FADH2 y saldo?"), T("7 voltas, 7 NADH, 7 FADH2, 8 acetil-CoA, 106 ATP.", "7 vueltas, 7 NADH, 7 FADH2, 8 acetil-CoA, 106 ATP.")],
 ["saldo", 1, T("Por que a hemácia só faz glicólise anaeróbia?", "¿Por qué el eritrocito solo hace glucólisis anaeróbica?"), T("Não tem mitocôndria: 2 ATP e lactato.", "No tiene mitocondria: 2 ATP y lactato.")]
 ];
 return {
 figuras, cartoes,
 unidade: {
 id: "saldo_atp",
 nome: T("Saldo de energia das vias", "Saldo de energía de las vías"),
 curto: T("Saldo de energia", "Saldo de energía"),
 fonte: "Conhecimento geral de bioquímica (valores de livro-texto), pedido da Raquel em 06/12/2026",
 temas,
 pendentes: [T("Conferir com o livro qual valor de ATP por NADH e FADH2 a professora adota", "Confirmar con el libro qué valor de ATP por NADH y FADH2 adopta la profesora")],
 nota: null
 }
 };
});
