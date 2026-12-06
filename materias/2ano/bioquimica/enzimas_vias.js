/* Bioquímica (2º ano), unidade Enzimas das vias e receptores. Criado em 06/12/2026.
 Fonte: o que estudamos nas sessões (integração metabólica, transdução de sinais, unidade 19) e conhecimento geral de bioquímica.
 Pedido e OK da Raquel em 06/12/2026. Tudo que não veio do material da professora está marcado em «aviso» como conferir com o livro ou com a professora.
 DESTINO: materias/2ano/bioquimica/enzimas_vias.js
 ANTES DE PUBLICAR: em materias/indice.js, na matéria bioquimica, acrescentar "materias/2ano/bioquimica/enzimas_vias.js" depois de transducao.js.
 Figuras (6 esquemas e 1 tabela) acrescentadas em 06/12/2026 e testadas no navegador. Cartões: só acrescentar no fim, nunca reordenar. */
window.registrarUnidade("bioquimica", "enzimas_vias", 5, (T, U, H) => {
 /* ===== figuras (esquemas próprios em SVG, só com o que está no resumo da unidade). Peças em _base.js (H). Acrescentadas em 06/12/2026. ===== */
 const { tx, g, caixa, seta, svg, tabela, v } = H;
 const CAPF = T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO;
 const ESTILO = `<style>.sv .t-bl{fill:var(--bl)}.sv .t-am{fill:var(--am)}</style>`;
 /* pílula de metabólito; on = estados em que fica acesa */
 const no = (x, y, w, cor, s, on) => g(on, `<rect class="f-${cor}" x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/>` + tx(x, y + 4.5, s, { a: "middle" }));
 const selo = (x, y, cor, s) => `<circle cx="${x}" cy="${y}" r="10" class="f-${cor}"/>` + tx(x, y + 4.5, s, { a: "middle" });
 const xis = (x, y) => `<path d="M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}" stroke="var(--rd)" stroke-width="4" stroke-linecap="round"/>`;
 const figuras = {
 /* 5.1 os três desvios: glicólise desce, gliconeogênese sobe por outras enzimas */
 desvios: () => {
 const corpo = ESTILO +
 no(180, 30, 100, "am", T("glicose", "glucosa")) + no(180, 86, 100, "sur", "G6P") + no(180, 136, 100, "sur", "F6P") + no(180, 186, 100, "sur", "F1,6-BP") +
 no(180, 262, 100, "sur", "PEP") + no(180, 318, 100, "am", T("piruvato", "piruvato")) +
 `<path class="ln k-ink" d="M180 99V123" stroke-dasharray="4 4"/><path class="ln k-ink" d="M180 199V249" stroke-dasharray="4 4"/>` +
 tx(196, 228, T("passos comuns", "pasos comunes"), { c: "mut" }) + tx(196, 243, T("(reversíveis)", "(reversibles)"), { c: "mut" }) +
 /* glicólise: desce pela esquerda */
 g("gli tudo", seta("M146 43V73", "bl") + seta("M146 149V173", "bl") + seta("M146 275V305", "bl") +
 tx(8, 56, T("hexoquinase /", "hexoquinasa /"), { c: "t-bl" }) + tx(8, 70, T("glicoquinase", "glucoquinasa"), { c: "t-bl" }) +
 tx(8, 166, "PFK-1", { c: "t-bl" }) + tx(8, 288, T("piruvato", "piruvato"), { c: "t-bl" }) + tx(8, 302, T("quinase", "quinasa"), { c: "t-bl" })) +
 /* gliconeogênese: sobe pela direita, com outras enzimas */
 g("neo tudo", seta("M214 73V43", "gr") + seta("M214 173V149", "gr") +
 tx(224, 62, "G6Pase", { c: "t-gr" }) + tx(224, 165, "F1,6-BPase", { c: "t-gr" }) +
 seta("M231 318H250", "gr") + tx(240, 309, "PC", { a: "middle", c: "t-gr" }) +
 `<rect class="f-sunk" x="252" y="305" width="100" height="26" rx="13"/>` + tx(302, 322, T("oxalacetato", "oxalacetato"), { a: "middle" }) +
 `<path class="ln k-gr" d="M302 303V262H234" marker-end="url(#ah-gr)"/>` + tx(310, 286, "PEPCK", { c: "t-gr" }) +
 tx(302, 346, T("(mitocôndria)", "(mitocondria)"), { a: "middle", c: "mut" })) +
 g("", tx(8, 18, T("insulina manda", "manda la insulina"), { c: "t-bl" }), "gli") +
 g("", tx(352, 18, T("glucagon manda", "manda el glucagón"), { a: "end", c: "t-gr" }), "neo");
 return U.estados(T("Os três desvios", "Los tres desvíos"), svg(356, T("A glicólise desce por hexoquinase, PFK-1 e piruvato quinase; a gliconeogênese sobe contornando essas três com G6Pase, F1,6-bisfosfatase, PEPCK e piruvato carboxilase", "La glucólisis baja por hexoquinasa, PFK-1 y piruvato quinasa; la gluconeogénesis sube rodeando esas tres con G6Pasa, F1,6-bisfosfatasa, PEPCK y piruvato carboxilasa"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Os passos do meio são comuns e reversíveis. Nos <b>três passos-chave</b> cada via tem a sua enzima: a gliconeogênese não volta pela glicólise, ela <b>contorna</b>.", "Los pasos del medio son comunes y reversibles. En los <b>tres pasos clave</b> cada vía tiene su enzima: la gluconeogénesis no vuelve por la glucólisis, la <b>rodea</b>.") },
 { id: "gli", r: T("Glicólise", "Glucólisis"), d: T("Desce: <b>hexoquinase</b> (músculo) ou <b>glicoquinase</b> (fígado, Km alto, só com glicose alta), <b>PFK-1</b> (o passo-chave) e <b>piruvato quinase</b>, que gera ATP. Depois de comer, com insulina.", "Baja: <b>hexoquinasa</b> (músculo) o <b>glucoquinasa</b> (hígado, Km alto, solo con glucosa alta), <b>PFK-1</b> (el paso clave) y <b>piruvato quinasa</b>, que genera ATP. Después de comer, con insulina.") },
 { id: "neo", r: T("Gliconeogênese", "Gluconeogénesis"), d: T("Sobe contornando: <b>piruvato carboxilase</b> (mitocôndria, ativada pelo acetil-CoA) e <b>PEPCK</b> no lugar da piruvato quinase; <b>F1,6-bisfosfatase</b> no lugar da PFK-1; <b>G6Pase</b> no lugar da hexoquinase. A G6Pase só existe no fígado: o músculo não solta glicose no sangue.", "Sube rodeando: <b>piruvato carboxilasa</b> (mitocondria, activada por la acetil-CoA) y <b>PEPCK</b> en lugar de la piruvato quinasa; <b>F1,6-bisfosfatasa</b> en lugar de la PFK-1; <b>G6Pasa</b> en lugar de la hexoquinasa. La G6Pasa solo existe en el hígado: el músculo no libera glucosa a la sangre.") }
 ], { cap: CAPF });
 },
 /* 5.1 PFK-2: uma enzima, duas caras */
 pfk2: () => {
 /* verde = o estado em que esse lado trabalha */
 const lado = (x, w, verde, l1, l2) => g("", `<rect class="f-gr" x="${x}" y="70" width="${w}" height="50" rx="10"/>`, verde) +
 g("", `<rect class="f-sur" x="${x}" y="70" width="${w}" height="50" rx="10"/>`, verde === "ins" ? "glu" : "ins") +
 tx(x + w / 2, 91, l1, { a: "middle" }) + tx(x + w / 2, 108, l2, { a: "middle", c: "mut" });
 const corpo = ESTILO +
 g("", caixa(80, 6, 200, 40, "am", T("insulina", "insulina"), T("tira o fosfato", "saca el fosfato")), "ins") +
 g("", caixa(80, 6, 200, 40, "bl", T("glucagon → AMPc → PKA", "glucagón → AMPc → PKA"), T("põe fosfato", "pone fosfato")), "glu") +
 seta("M180 48V66", "ink") +
 lado(30, 148, "ins", T("lado quinase", "lado quinasa"), T("faz F2,6-BP", "hace F2,6-BP")) +
 lado(182, 148, "glu", T("lado fosfatase", "lado fosfatasa"), T("desfaz F2,6-BP", "deshace F2,6-BP")) +
 g("", selo(318, 72, "rd", "P"), "glu") +
 tx(180, 136, T("PFK-2 / F2,6-bisfosfatase: uma enzima só", "PFK-2 / F2,6-bisfosfatasa: una sola enzima"), { a: "middle", c: "mut" }) +
 g("", no(180, 166, 130, "am", "F2,6-BP ↑") + seta("M140 180L96 206", "gr") + tx(108, 190, "+", { c: "t-gr" }) +
 `<path class="ln k-rd" d="M220 180L264 206" marker-end="url(#tb-rd)"/>` + tx(250, 190, "–", { c: "t-rd" }), "ins") +
 g("", no(180, 166, 130, "sur", "F2,6-BP ↓") + tx(180, 200, T("sem freio e sem acelerador", "sin freno y sin acelerador"), { a: "middle", c: "mut" }), "glu") +
 g("", caixa(8, 212, 164, 42, "gr", "PFK-1", T("glicólise LIGA", "glucólisis PRENDE")) + caixa(188, 212, 164, 42, "sur", "F1,6-BPase", T("gliconeogênese freia", "gluconeogénesis frena")), "ins") +
 g("", caixa(8, 212, 164, 42, "sur", "PFK-1", T("glicólise freia", "glucólisis frena")) + caixa(188, 212, 164, 42, "gr", "F1,6-BPase", T("gliconeogênese LIGA", "gluconeogénesis PRENDE")), "glu");
 return U.estados(T("PFK-2: o interruptor", "PFK-2: el interruptor"), svg(262, T("A PFK-2 é bifuncional: sem fosfato faz frutose-2,6-bisfosfato, que acelera a PFK-1 e freia a F1,6-bisfosfatase; com fosfato desfaz", "La PFK-2 es bifuncional: sin fosfato hace fructosa-2,6-bisfosfato, que acelera la PFK-1 y frena la F1,6-bisfosfatasa; con fosfato la deshace"), corpo), [
 { id: "ins", r: T("Insulina", "Insulina"), d: T("Sem fosfato, o <b>lado quinase</b> trabalha e a F2,6-BP sobe. A F2,6-BP <b>ativa a PFK-1 (+)</b> e <b>inibe a F1,6-bisfosfatase (–)</b>: a glicólise liga.", "Sin fosfato, el <b>lado quinasa</b> trabaja y la F2,6-BP sube. La F2,6-BP <b>activa la PFK-1 (+)</b> e <b>inhibe la F1,6-bisfosfatasa (–)</b>: la glucólisis se prende.") },
 { id: "glu", r: T("Glucagon", "Glucagón"), d: T("A PKA põe fosfato: o <b>lado fosfatase</b> assume e desfaz a F2,6-BP. A PFK-1 perde o acelerador e a F1,6-bisfosfatase perde o freio: a gliconeogênese liga.", "La PKA pone fosfato: el <b>lado fosfatasa</b> toma el control y deshace la F2,6-BP. La PFK-1 pierde el acelerador y la F1,6-bisfosfatasa pierde el freno: la gluconeogénesis se prende.") }
 ], { cap: CAPF });
 },
 /* 5.1 glicogênio: do hormônio até a enzima */
 glicogenio: () => {
 const corpo = ESTILO +
 /* lado do jejum e do susto */
 g("jej tudo", caixa(8, 6, 164, 40, "bl", T("glucagon, adrenalina β", "glucagón, adrenalina β"), "Gs → AMPc") + seta("M44 48V64", "ink") +
 caixa(8, 66, 70, 36, "sur", "PKA") + caixa(86, 66, 86, 36, "rs", "Ca²⁺", T("α1, contração", "α1, contracción")) +
 seta("M44 104V122", "gr") + seta("M130 104V122", "gr") +
 caixa(8, 124, 164, 32, "sur", T("fosforilase quinase", "fosforilasa quinasa")) + seta("M90 158V176", "gr") +
 caixa(8, 178, 164, 44, "gr", T("glicogênio fosforilase", "glucógeno fosforilasa"), T("ativa COM fosfato", "activa CON fosfato")) + selo(164, 180, "rd", "P") +
 tx(90, 244, T("→ glicose-1-fosfato", "→ glucosa-1-fosfato"), { a: "middle", c: "mut" })) +
 /* lado depois de comer */
 g("com tudo", caixa(188, 6, 164, 40, "am", T("insulina", "insulina"), T("receptor Tyr quinase", "receptor Tyr quinasa")) + seta("M270 48V64", "ink") +
 caixa(220, 66, 100, 32, "sur", "Akt") +
 `<path class="ln k-rd" d="M240 100L222 120" marker-end="url(#tb-rd)"/>` + seta("M300 100L316 122", "gr") +
 caixa(188, 124, 72, 32, "sur", "GSK3") + caixa(280, 124, 72, 32, "gr", "PP1") +
 `<path class="ln k-rd" d="M224 158V176" marker-end="url(#tb-rd)"/>` + seta("M316 158V176", "gr") +
 caixa(188, 178, 164, 44, "gr", T("glicogênio sintase", "glucógeno sintasa"), T("ativa SEM fosfato", "activa SIN fosfato")) +
 tx(270, 244, T("→ guarda glicogênio", "→ guarda glucógeno"), { a: "middle", c: "mut" })) +
 /* cruzamentos: cada lado desliga a enzima do outro */
 g("", `<path class="ln k-rd" d="M70 64V57H180V196H186" marker-end="url(#tb-rd)"/>` + tx(180, 268, T("a PKA também fosforila e DESLIGA a sintase", "la PKA también fosforila y APAGA la sintasa"), { a: "middle", c: "t-rd" }), "jej") +
 g("", `<path class="ln k-rd" d="M290 158V167H180V204H176" marker-end="url(#tb-rd)"/>` + tx(180, 268, T("a PP1 tira o fosfato e DESLIGA a fosforilase", "la PP1 saca el fosfato y APAGA la fosforilasa"), { a: "middle", c: "t-rd" }), "com");
 return U.estados(T("Glicogênio: do hormônio à enzima", "Glucógeno: de la hormona a la enzima"), svg(278, T("Glucagon e adrenalina levam à PKA e ao cálcio, que ativam a fosforilase quinase e a fosforilase; a insulina leva à Akt, que inibe a GSK3, e à PP1, que ativa a sintase", "Glucagón y adrenalina llevan a la PKA y al calcio, que activan la fosforilasa quinasa y la fosforilasa; la insulina lleva a la Akt, que inhibe la GSK3, y a la PP1, que activa la sintasa"), corpo), [
 { id: "tudo", r: T("Tudo", "Todo"), d: T("Dois caminhos até as mesmas duas enzimas. <b>Regra de contraste:</b> fosforilar liga a fosforilase e desliga a sintase. Assim as duas vias não rodam juntas.", "Dos caminos hasta las mismas dos enzimas. <b>Regla de contraste:</b> fosforilar prende la fosforilasa y apaga la sintasa. Así las dos vías no funcionan juntas.") },
 { id: "jej", r: T("Jejum ou susto", "Ayuno o susto"), d: T("Glucagon e adrenalina β: AMPc e <b>PKA</b>, que fosforila a <b>fosforilase quinase</b>, que fosforila a <b>fosforilase</b> (forma a, ativa). A adrenalina α1 e a contração muscular chegam pelo <b>Ca²⁺</b>, na mesma quinase. E a PKA ainda desliga a sintase.", "Glucagón y adrenalina β: AMPc y <b>PKA</b>, que fosforila la <b>fosforilasa quinasa</b>, que fosforila la <b>fosforilasa</b> (forma a, activa). La adrenalina α1 y la contracción muscular llegan por el <b>Ca²⁺</b>, a la misma quinasa. Y la PKA además apaga la sintasa.") },
 { id: "com", r: T("Depois de comer", "Después de comer"), d: T("Insulina: a <b>Akt inibe a GSK3</b> (que fosforilava e inibia a sintase) e a <b>PP1 desfosforila</b>: a sintase liga e a fosforilase desliga. Inibir quem inibe = ativar.", "Insulina: la <b>Akt inhibe la GSK3</b> (que fosforilaba e inhibía la sintasa) y la <b>PP1 desfosforila</b>: la sintasa se prende y la fosforilasa se apaga. Inhibir a quien inhibe = activar.") }
 ], { cap: CAPF });
 },
 /* 5.2 o malonil-CoA e a porta da mitocôndria */
 malonil: () => {
 const corpo = ESTILO + tx(8, 14, "citosol", { c: "mut cap" }) +
 `<rect class="f-sunk" x="206" y="66" width="146" height="262" rx="28"/>` + tx(279, 318, T("mitocôndria (fígado)", "mitocondria (hígado)"), { a: "middle", c: "mut" }) +
 /* síntese no citosol */
 no(60, 38, 100, "vi", T("citrato", "citrato"), "com tudo") +
 g("com tudo", seta("M60 52V86", "gr") + tx(70, 66, "ATP-citrato", { c: "mut" }) + tx(70, 80, T("liase", "liasa"), { c: "mut" })) +
 no(60, 100, 100, "vi", "acetil-CoA", "com tudo") +
 g("com tudo", seta("M60 114V156", "gr") + tx(70, 140, "ACC", {})) +
 g("", selo(104, 135, "rd", "P") + tx(118, 128, "PKA ·", { c: "t-rd" }) + tx(118, 142, "AMPK", { c: "t-rd" }), "jej") +
 g("", xis(60, 135) + tx(74, 128, T("sem ACC", "sin ACC"), { c: "t-rd" }), "sem") +
 no(60, 170, 110, "am", "malonil-CoA", "com tudo") +
 g("com tudo", seta("M60 184V218", "gr") + tx(70, 205, T("AG sintase", "AG sintasa"), { c: "mut" })) +
 no(60, 232, 100, "am", T("palmitato", "palmitato"), "com tudo") +
 /* o freio na porta */
 g("com tudo", `<path class="ln k-rd" d="M116 176L194 180" marker-end="url(#tb-rd)"/>` + tx(152, 196, "–", { a: "middle", c: "t-rd" })) +
 /* ácido graxo chegando e a porta CPT-1 */
 no(176, 38, 104, "sur", T("ácido graxo", "ácido graso")) + tx(176, 64, T("do adipócito", "del adipocito"), { a: "middle", c: "mut" }) +
 g("jej sem tudo", `<path class="ln k-ink" d="M176 72V160H236"/>`) +
 g("", `<rect x="196" y="146" width="18" height="44" rx="4" class="f-rd"/>`, "com") +
 g("", `<rect x="196" y="146" width="18" height="44" rx="4" class="f-gr"/>`, "jej sem tudo") +
 tx(205, 208, "CPT-1", { a: "middle" }) +
 /* dentro da mitocôndria */
 g("jej sem tudo", seta("M236 160H279V188", "ink") + tx(288, 178, T("β-oxidação", "β-oxidación"), { c: "mut" }) +
 no(279, 202, 104, "vi", "acetil-CoA") + seta("M240 216V254", "gr") + tx(248, 232, "HMG-CoA", { c: "mut" }) + tx(248, 246, T("sintase", "sintasa"), { c: "mut" }) +
 no(279, 270, 128, "am", T("corpos cetônicos", "cuerpos cetónicos"))) +
 g("", tx(8, 278, T("insulina: ACC ativa,", "insulina: ACC activa,"), { c: "t-bl" }) + tx(8, 294, T("porta fechada", "puerta cerrada"), { c: "t-bl" }), "com") +
 g("", tx(8, 278, T("glucagon: ACC parada,", "glucagón: ACC parada,"), { c: "t-gr" }) + tx(8, 294, T("porta aberta", "puerta abierta"), { c: "t-gr" }), "jej") +
 g("", tx(8, 278, T("mesmo depois de comer,", "aun después de comer,"), { c: "t-rd" }) + tx(8, 294, T("porta aberta", "puerta abierta"), { c: "t-rd" }), "sem");
 return U.estados(T("Malonil-CoA: o elo", "Malonil-CoA: el eslabón"), svg(336, T("A ACC faz malonil-CoA, que forma ácidos graxos e inibe a CPT-1, a porta da β-oxidação na mitocôndria", "La ACC hace malonil-CoA, que forma ácidos grasos e inhibe la CPT-1, la puerta de la β-oxidación en la mitocondria"), corpo), [
 { id: "com", r: T("Depois de comer", "Después de comer"), d: T("A insulina desfosforila a <b>ACC</b> e o citrato a ativa: sobra <b>malonil-CoA</b>, que vira ácido graxo e, de quebra, <b>fecha a CPT-1 (–)</b>. O ácido graxo recém-feito não entra na mitocôndria para ser queimado.", "La insulina desfosforila la <b>ACC</b> y el citrato la activa: sobra <b>malonil-CoA</b>, que se vuelve ácido graso y, de paso, <b>cierra la CPT-1 (–)</b>. El ácido graso recién hecho no entra en la mitocondria para ser quemado.") },
 { id: "jej", r: T("Jejum", "Ayuno"), d: T("Glucagon e adrenalina (PKA) e a AMPK <b>fosforilam e inibem a ACC</b>. O malonil-CoA cai, a <b>CPT-1 libera</b> e a β-oxidação sobe. Chega tanto acetil-CoA que o excesso vira <b>corpos cetônicos</b> (HMG-CoA sintase mitocondrial, o passo-chave).", "Glucagón y adrenalina (PKA) y la AMPK <b>fosforilan e inhiben la ACC</b>. El malonil-CoA cae, la <b>CPT-1 se libera</b> y la β-oxidación sube. Llega tanta acetil-CoA que el exceso va a <b>cuerpos cetónicos</b> (HMG-CoA sintasa mitocondrial, el paso clave).") },
 { id: "sem", r: T("E se faltar ACC?", "¿Y si falta ACC?"), d: T("Sem ACC não há malonil-CoA: a síntese de ácidos graxos cai depois de comer e a CPT-1 fica livre, então a β-oxidação sobe mesmo alimentado e favorece a cetogênese. <b>Dedução</b> a partir do que estudamos: conferir com a professora.", "Sin ACC no hay malonil-CoA: la síntesis de ácidos grasos cae después de comer y la CPT-1 queda libre, entonces la β-oxidación sube aun alimentado y favorece la cetogénesis. <b>Deducción</b> a partir de lo que estudiamos: confirmar con la profesora.") }
 ], { cap: CAPF });
 },
 /* 5.3 quatro receptores, quatro cascatas */
 receptores: () => {
 const X = [46, 136, 226, 316], W = 84;
 const bx = (i, y, h, cor, l1, l2) => caixa(X[i] - W / 2, y, W, h, cor, l1, l2);
 const desce = (i, y1, y2, cor) => seta(`M${X[i]} ${y1}V${y2}`, cor || "ink");
 const efeito = (i, ls) => ls.map((s, k) => tx(X[i], 246 + k * 16, s, { a: "middle", c: k === 0 ? "" : "mut" })).join("");
 const col = (i, id, h, rec, a, b, c, ef, inib) => g(id + " tudo", h + desce(i, 46, 56) + bx(i, 58, 32, "sur", rec) + (inib ? `<path class="ln k-rd" d="M${X[i]} 92V102" marker-end="url(#tb-rd)"/>` : desce(i, 92, 102, "gr")) +
 bx(i, 104, 30, inib ? "rd" : "sur", a) + desce(i, 136, 146, inib ? "ink" : "gr") + bx(i, 148, 30, "sur", b) + desce(i, 180, 190, inib ? "ink" : "gr") + bx(i, 192, 30, "vi", c) + efeito(i, ef));
 const corpo = ESTILO +
 col(0, "ins", bx(0, 6, 38, "am", T("insulina", "insulina")), "Tyr quinase", "IRS-1", "PI3K · PIP3", "Akt", [T("guardar", "guardar"), "GLUT4 ↑", T("sintase ↑", "sintasa ↑")]) +
 col(1, "gs", bx(1, 6, 38, "bl", "glucagon", T("adrenalina β", "adrenalina β")), "Gs", "AC", "AMPc ↑", "PKA", [T("gastar", "gastar"), T("fosforilase ↑", "fosforilasa ↑"), "LHS ↑ · ACC ↓"]) +
 col(2, "gq", bx(2, 6, 38, "rs", T("adrenalina", "adrenalina"), "α1"), "Gq", "PLC", "IP3 · DAG", "Ca²⁺ · PKC", [T("fígado", "hígado"), T("fosforilase", "fosforilasa"), T("quinase ↑", "quinasa ↑")]) +
 col(3, "gi", bx(3, 6, 38, "rs", T("adrenalina", "adrenalina"), "α2"), "Gi", "AC", "AMPc ↓", "PKA ↓", [T("adipócito", "adipocito"), T("lipólise ↓", "lipólisis ↓"), T("(freia)", "(frena)")], true) +
 tx(180, 306, T("AC = adenilato ciclase · PLC = fosfolipase C", "AC = adenilato ciclasa · PLC = fosfolipasa C"), { a: "middle", c: "mut" });
 return U.estados(T("Do receptor até a enzima", "Del receptor a la enzima"), svg(314, T("Insulina por Tyr quinase até a Akt; glucagon e adrenalina β por Gs até a PKA; adrenalina α1 por Gq até o cálcio; adrenalina α2 por Gi reduz o AMPc", "Insulina por Tyr quinasa hasta la Akt; glucagón y adrenalina β por Gs hasta la PKA; adrenalina α1 por Gq hasta el calcio; adrenalina α2 por Gi reduce el AMPc"), corpo), [
 { id: "tudo", r: T("Todos", "Todos"), d: T("Quatro receptores, quatro cascatas. A <b>mesma adrenalina</b> dá respostas diferentes conforme o receptor (α1, α2, β) e o tecido.", "Cuatro receptores, cuatro cascadas. La <b>misma adrenalina</b> da respuestas diferentes según el receptor (α1, α2, β) y el tejido.") },
 { id: "ins", r: T("Insulina", "Insulina"), d: T("Receptor com atividade de <b>Tyr quinase</b>: autofosforila, fosforila o IRS-1, ativa a PI3K, forma PIP3 e a PDK1 ativa a <b>Akt</b>. Resultado: GLUT4 na membrana e glicogênio sintase ligada (Akt inibe a GSK3).", "Receptor con actividad de <b>Tyr quinasa</b>: se autofosforila, fosforila IRS-1, activa la PI3K, forma PIP3 y la PDK1 activa la <b>Akt</b>. Resultado: GLUT4 en la membrana y glucógeno sintasa prendida (Akt inhibe la GSK3).") },
 { id: "gs", r: "Gs", d: T("Glucagon (fígado) e adrenalina β: a Gα ativa a <b>adenilato ciclase</b>, forma <b>AMPc</b>, e o AMPc ativa a <b>PKA</b>. A PKA liga a fosforilase quinase e a LHS, e desliga a sintase, a ACC, a piruvato quinase e o lado quinase da PFK-2.", "Glucagón (hígado) y adrenalina β: la Gα activa la <b>adenilato ciclasa</b>, forma <b>AMPc</b>, y el AMPc activa la <b>PKA</b>. La PKA prende la fosforilasa quinasa y la LHS, y apaga la sintasa, la ACC, la piruvato quinasa y el lado quinasa de la PFK-2.") },
 { id: "gq", r: "Gq", d: T("Adrenalina α1: a Gq ativa a <b>fosfolipase C</b>, que forma <b>IP3</b> (solta Ca²⁺ do retículo) e <b>DAG</b> (ativa a PKC). No fígado o Ca²⁺ ativa a fosforilase quinase: glicogenólise sem AMPc.", "Adrenalina α1: la Gq activa la <b>fosfolipasa C</b>, que forma <b>IP3</b> (libera Ca²⁺ del retículo) y <b>DAG</b> (activa la PKC). En el hígado el Ca²⁺ activa la fosforilasa quinasa: glucogenólisis sin AMPc.") },
 { id: "gi", r: "Gi", d: T("Adrenalina α2: a Gi <b>inibe a adenilato ciclase (–)</b> e o AMPc cai. No adipócito freia a lipólise, o contrário do β.", "Adrenalina α2: la Gi <b>inhibe la adenilato ciclasa (–)</b> y el AMPc cae. En el adipocito frena la lipólisis, lo contrario del β.") }
 ], { cap: T("Subtipos da adrenalina vêm de conhecimento geral (conferir com o PDF de transdução). ", "Los subtipos de adrenalina vienen de conocimiento general (confirmar con el PDF de transducción). ") + CAPF });
 },
 /* 5.3 o mesmo fosfato liga umas e desliga outras */
 pkaTab: () => tabela(T("Com fosfato ou sem fosfato?", "¿Con fosfato o sin fosfato?"), [T("Com P (glucagon, PKA)", "Con P (glucagón, PKA)"), T("Sem P (insulina)", "Sin P (insulina)")], [
 [T("Glicogênio fosforilase", "Glucógeno fosforilasa"), v.up(T("ativa", "activa")), v.dn(T("desligada", "apagada"))],
 [T("Glicogênio sintase", "Glucógeno sintasa"), v.dn(T("desligada", "apagada")), v.up(T("ativa", "activa"))],
 [T("Piruvato quinase (fígado)", "Piruvato quinasa (hígado)"), v.dn(T("inibida", "inhibida")), v.up(T("ativa", "activa"))],
 ["PFK-2", v.tx(T("desfaz F2,6-BP", "deshace F2,6-BP")), v.tx(T("faz F2,6-BP", "hace F2,6-BP"))],
 ["ACC", v.dn(T("inibida", "inhibida")), v.up(T("ativa", "activa"))],
 [T("Lipase hormônio-sensível", "Lipasa hormono-sensible"), v.up(T("ativa", "activa")), v.dn(T("inibida", "inhibida"))]
 ], T("Leia por coluna: com fosfato o fígado solta glicose e gordura; sem fosfato, guarda.", "Lee por columna: con fosfato el hígado libera glucosa y grasa; sin fosfato, guarda."),
 T("↑ ligada · ↓ desligada. A fosforilase recebe o fosfato da <b>fosforilase quinase</b>, que é a que a PKA fosforila. A insulina inibe a LHS; o mecanismo exato está no livro.", "↑ prendida · ↓ apagada. La fosforilasa recibe el fosfato de la <b>fosforilasa quinasa</b>, que es la que fosforila la PKA. La insulina inhibe la LHS; el mecanismo exacto está en el libro."))
 };

 const temas = [
 {
 id: "glicose", n: "5.1",
 nome: T("Enzimas da glicose e do glicogênio", "Enzimas de la glucosa y del glucógeno"),
 curto: T("Glicose e glicogênio", "Glucosa y glucógeno"),
 sub: T("Glicólise, gliconeogênese, glicogenólise e glicogênese: o que cada enzima faz e quem a regula", "Glucólisis, gluconeogénesis, glucogenólisis y glucogénesis: qué hace cada enzima y quién la regula"),
 estudado: "2026-12-06",
 figuras: ["desvios", "pfk2", "glicogenio"],
 aviso: T(
 "Montado com o que estudamos e conhecimento geral de bioquímica, não linha por linha do PDF da professora. Conferir com o livro ou com a professora, principalmente a enzima desramificadora e a ramificadora (sem regulação hormonal direta) e a proteína reguladora da glicoquinase.",
 "Armado con lo que estudiamos y conocimiento general de bioquímica, no línea por línea del PDF de la profesora. Confirmar con el libro o con la profesora, principalmente la enzima desramificante y la ramificante (sin regulación hormonal directa) y la proteína reguladora de la glucoquinasa."
 ),
 chave: T(
 "Cada via tem enzimas-chave que a via oposta contorna, e quem decide qual das duas roda é a fosforilação: o glucagon (AMPc, PKA) liga a produção de glicose e o glicogênio quebrado, e a insulina liga o consumo e o armazenamento.",
 "Cada vía tiene enzimas clave que la vía opuesta rodea, y quien decide cuál de las dos funciona es la fosforilación: el glucagón (AMPc, PKA) activa la producción de glucosa y la degradación del glucógeno, y la insulina activa el consumo y el almacenamiento."
 ),
 resumo: [
 [T("Glicólise: enzimas e reguladores", "Glucólisis: enzimas y reguladores"), [
 T("Hexoquinase (músculo) e glicoquinase (fígado): glicose vira G6P gastando ATP. A hexoquinase é inibida pelo G6P. A glicoquinase tem Km alto, então só trabalha com glicose alta, depois de comer, e a insulina aumenta a expressão dela.", "Hexoquinasa (músculo) y glucoquinasa (hígado): la glucosa se convierte en G6P gastando ATP. La hexoquinasa es inhibida por el G6P. La glucoquinasa tiene Km alto, por eso solo trabaja con glucosa alta, después de comer, y la insulina aumenta su expresión."),
 T("PFK-1 (passo-chave): F6P vira F1,6-bisfosfato. Ativam: AMP e frutose-2,6-bisfosfato. Inibem: ATP e citrato.", "PFK-1 (paso clave): F6P se convierte en F1,6-bisfosfato. Activan: AMP y fructosa-2,6-bisfosfato. Inhiben: ATP y citrato."),
 T("Piruvato quinase: PEP vira piruvato e gera ATP. No fígado, a insulina ativa (desfosforila) e o glucagon, via PKA, fosforila e inibe. A F1,6-bisfosfato ativa.", "Piruvato quinasa: PEP se convierte en piruvato y genera ATP. En el hígado, la insulina activa (desfosforila) y el glucagón, vía PKA, fosforila e inhibe. La F1,6-bisfosfato activa.")
 ]],
 [T("Gliconeogênese: as enzimas que contornam", "Gluconeogénesis: las enzimas que rodean"), [
 T("Piruvato carboxilase (mitocôndria): piruvato vira oxaloacetato. A acetil-CoA ativa.", "Piruvato carboxilasa (mitocondria): piruvato se convierte en oxalacetato. La acetil-CoA activa."),
 T("PEPCK: oxaloacetato vira PEP. Glucagon (via PKA e CREB) e cortisol aumentam a expressão. A insulina diminui.", "PEPCK: oxalacetato se convierte en PEP. Glucagón (vía PKA y CREB) y cortisol aumentan la expresión. La insulina la disminuye."),
 T("Frutose-1,6-bisfosfatase: F1,6-BP vira F6P e contorna a PFK-1. Inibida por F2,6-BP e AMP.", "Fructosa-1,6-bisfosfatasa: F1,6-BP se convierte en F6P y rodea la PFK-1. Inhibida por F2,6-BP y AMP."),
 T("Glicose-6-fosfatase (retículo do fígado): G6P vira glicose livre, que sai para o sangue. O músculo não tem essa enzima.", "Glucosa-6-fosfatasa (retículo del hígado): G6P se convierte en glucosa libre, que sale a la sangre. El músculo no tiene esta enzima.")
 ]],
 [T("PFK-2: o interruptor", "PFK-2: el interruptor"), [
 T("A PFK-2 / frutose-2,6-bisfosfatase é uma enzima bifuncional: faz e desfaz a F2,6-BP.", "La PFK-2 / fructosa-2,6-bisfosfatasa es una enzima bifuncional: hace y deshace la F2,6-BP."),
 T("Insulina: desfosforila, faz F2,6-BP. A F2,6-BP ativa a PFK-1 e inibe a F1,6-bisfosfatase: liga a glicólise.", "Insulina: desfosforila, hace F2,6-BP. La F2,6-BP activa la PFK-1 e inhibe la F1,6-bisfosfatasa: activa la glucólisis."),
 T("Glucagon: PKA fosforila, desfaz a F2,6-BP e liga a gliconeogênese.", "Glucagón: la PKA fosforila, deshace la F2,6-BP y activa la gluconeogénesis.")
 ]],
 [T("Glicogenólise e glicogênese", "Glucogenólisis y glucogénesis"), [
 T("Glicogênio fosforilase: quebra α-1,4 e libera G1P. A forma fosforilada (a) é ativa. Glucagon e adrenalina levam à PKA, que fosforila a fosforilase quinase, que fosforila a fosforilase.", "Glucógeno fosforilasa: rompe α-1,4 y libera G1P. La forma fosforilada (a) es activa. Glucagón y adrenalina llevan a la PKA, que fosforila la fosforilasa quinasa, que fosforila la fosforilasa."),
 T("Fosforilase quinase: também é ativada por Ca²⁺ (adrenalina α1, contração muscular). A PP1 tira o fosfato e desliga a fosforilase.", "Fosforilasa quinasa: también es activada por Ca²⁺ (adrenalina α1, contracción muscular). La PP1 quita el fosfato y apaga la fosforilasa."),
 T("Glicogênio sintase: alonga α-1,4. É ATIVA quando desfosforilada. Insulina: Akt inibe a GSK3 e a PP1 desfosforila. PKA e GSK3 fosforilam e inibem.", "Glucógeno sintasa: alarga α-1,4. Es ACTIVA cuando está desfosforilada. Insulina: Akt inhibe la GSK3 y la PP1 desfosforila. PKA y GSK3 fosforilan e inhiben."),
 T("Regra de contraste: fosforilar LIGA a fosforilase e DESLIGA a sintase. Assim as duas vias não rodam juntas.", "Regla de contraste: fosforilar ACTIVA la fosforilasa y APAGA la sintasa. Así las dos vías no funcionan juntas.")
 ]]
 ],
 memo: [
 [T("#Glicólise:", "#Glucólisis:"), "HK/GK", ">", "PFK-1", ">", "PK"],
 [T("#Gliconeogênese:", "#Gluconeogénesis:"), "PC", ">", "PEPCK", ">", "F1,6-BPase", ">", "G6Pase"],
 [T("Fosforilar", "Fosforilar"), ">", T("liga fosforilase, desliga sintase", "activa fosforilasa, apaga sintasa")],
 ["F2,6-BP", ">", T("+ PFK-1 e – F1,6-BPase", "+ PFK-1 y – F1,6-BPasa")]
 ],
 mapa: { c: T("Glicose|e glicogênio", "Glucosa|y glucógeno"), r: [
 { t: T("Glicólise", "Glucólisis"), f: [T("HK / glicoquinase", "HK / glucoquinasa"), T("PFK-1", "PFK-1"), T("Piruvato quinase", "Piruvato quinasa")] },
 { t: T("Gliconeogênese", "Gluconeogénesis"), f: [T("Piruvato carboxilase", "Piruvato carboxilasa"), T("PEPCK", "PEPCK"), T("F1,6-bisfosfatase", "F1,6-bisfosfatasa"), T("G6Pase", "G6Pasa")] },
 { t: T("Glicogênio", "Glucógeno"), f: [T("Fosforilase", "Fosforilasa"), T("Fosforilase quinase", "Fosforilasa quinasa"), T("Glicogênio sintase", "Glucógeno sintasa"), T("PP1 e GSK3", "PP1 y GSK3")] }
 ] },
 guiada: {
 q: T("Por que o glucagon liga a gliconeogênese e desliga a glicólise no fígado?", "¿Por qué el glucagón activa la gluconeogénesis y apaga la glucólisis en el hígado?"),
 dicas: [
 T("Glucagon age por Gs, AMPc e PKA.", "El glucagón actúa por Gs, AMPc y PKA."),
 T("O que a PKA faz com a PFK-2 e com a piruvato quinase?", "¿Qué hace la PKA con la PFK-2 y con la piruvato quinasa?"),
 T("O que acontece com a F2,6-bisfosfato, que ativa a PFK-1 e inibe a F1,6-bisfosfatase?", "¿Qué ocurre con la fructosa-2,6-bisfosfato, que activa la PFK-1 e inhibe la F1,6-bisfosfatasa?")
 ],
 r: T(
 "A PKA fosforila a PFK-2, que passa a desfazer a F2,6-BP. Sem F2,6-BP, a PFK-1 perde o ativador e a F1,6-bisfosfatase perde o inibidor. A PKA também fosforila e inibe a piruvato quinase, e o glucagon aumenta a expressão de PEPCK e G6Pase.",
 "La PKA fosforila la PFK-2, que pasa a deshacer la F2,6-BP. Sin F2,6-BP, la PFK-1 pierde su activador y la F1,6-bisfosfatasa pierde su inhibidor. La PKA también fosforila e inhibe la piruvato quinasa, y el glucagón aumenta la expresión de PEPCK y G6Pasa."
 )
 },
 quiz: [
 { q: T("Uma pessoa não tem glicose-6-fosfatase no fígado. O que se espera no jejum?", "Una persona no tiene glucosa-6-fosfatasa en el hígado. ¿Qué se espera en el ayuno?"),
 o: [
 T("Hipoglicemia, porque o fígado não libera glicose livre", "Hipoglucemia, porque el hígado no libera glucosa libre"),
 T("Hiperglicemia, porque o G6P sobe", "Hiperglucemia, porque el G6P sube"),
 T("Nada, porque o músculo compensa", "Nada, porque el músculo compensa"),
 T("Falta de glicogênio fosforilase", "Falta de glucógeno fosforilasa")
 ], c: 0,
 e: T("A certa é a primeira: sem G6Pase o G6P não vira glicose livre (nem na glicogenólise nem na gliconeogênese). A terceira é a tentadora, mas o músculo também não tem G6Pase e não exporta glicose.", "La correcta es la primera: sin G6Pasa el G6P no se convierte en glucosa libre (ni en la glucogenólisis ni en la gluconeogénesis). La tercera es la tentadora, pero el músculo tampoco tiene G6Pasa y no exporta glucosa.") },
 { q: T("Qual afirmação sobre a glicogênio sintase está certa?", "¿Qué afirmación sobre la glucógeno sintasa es correcta?"),
 o: [
 T("É ativa quando fosforilada pela PKA", "Es activa cuando la fosforila la PKA"),
 T("É ativa quando desfosforilada, e a insulina favorece isso", "Es activa cuando está desfosforilada, y la insulina lo favorece"),
 T("É ativada pelo glucagon", "Es activada por el glucagón"),
 T("A GSK3 a ativa", "La GSK3 la activa")
 ], c: 1,
 e: T("A certa é a segunda. A primeira é a tentadora: é a fosforilase que fica ativa fosforilada, a sintase faz o contrário. A GSK3 fosforila e inibe a sintase.", "La correcta es la segunda. La primera es la tentadora: la fosforilasa es la que queda activa fosforilada, la sintasa hace lo contrario. La GSK3 fosforila e inhibe la sintasa.") },
 { q: T("Qual par é de enzimas opostas (uma de cada via)?", "¿Qué par es de enzimas opuestas (una de cada vía)?"),
 o: [
 T("PFK-1 e piruvato quinase", "PFK-1 y piruvato quinasa"),
 T("PFK-1 e F1,6-bisfosfatase", "PFK-1 y F1,6-bisfosfatasa"),
 T("PEPCK e piruvato carboxilase", "PEPCK y piruvato carboxilasa"),
 T("Hexoquinase e glicoquinase", "Hexoquinasa y glucoquinasa")
 ], c: 1, d: 1,
 e: T("A certa é a segunda: PFK-1 faz F1,6-BP (glicólise) e a F1,6-bisfosfatase desfaz (gliconeogênese). PEPCK e PC são as duas da gliconeogênese, a tentadora. PFK-1 e PK ficam na mesma via.", "La correcta es la segunda: PFK-1 hace F1,6-BP (glucólisis) y la F1,6-bisfosfatasa la deshace (gluconeogénesis). PEPCK y PC son las dos de la gluconeogénesis, la tentadora. PFK-1 y PK están en la misma vía.") }
 ],
 termos: [["glicoquinase", "glucoquinasa"], ["fosforilase quinase", "fosforilasa quinasa"], ["gliconeogênese", "gluconeogénesis"], ["glicogenólise", "glucogenólisis"], ["desfosforilação", "desfosforilación"]],
 erro: T("Achar que a glicogênio sintase fica ativa fosforilada (é o contrário da fosforilase), ou que a PEPCK é da glicólise.", "Creer que la glucógeno sintasa queda activa fosforilada (es lo contrario de la fosforilasa), o que la PEPCK es de la glucólisis.")
 },
 {
 id: "lipideos", n: "5.2",
 nome: T("Enzimas dos lipídeos e das cetonas", "Enzimas de los lípidos y de las cetonas"),
 curto: T("Lipídeos e cetonas", "Lípidos y cetonas"),
 sub: T("ACC, malonil-CoA, CPT-1, lipase hormônio-sensível e cetogênese", "ACC, malonil-CoA, CPT-1, lipasa hormono-sensible y cetogénesis"),
 estudado: "2026-12-06",
 figuras: ["malonil"],
 aviso: T(
 "Montado com o que estudamos e conhecimento geral. A ATP-citrato liase e os detalhes da regulação da HMG-CoA sintase vêm de conhecimento geral. Conferir com o livro ou com a professora.",
 "Armado con lo que estudiamos y conocimiento general. La ATP-citrato liasa y los detalles de la regulación de la HMG-CoA sintasa vienen de conocimiento general. Confirmar con el libro o con la profesora."
 ),
 chave: T(
 "O malonil-CoA, produzido pela ACC, é o elo: ele forma os ácidos graxos e, ao mesmo tempo, inibe a CPT-1, então síntese e oxidação nunca rodam juntas.",
 "El malonil-CoA, producido por la ACC, es el eslabón: forma los ácidos grasos y, al mismo tiempo, inhibe la CPT-1, entonces síntesis y oxidación nunca funcionan juntas."
 ),
 resumo: [
 [T("Lipogênese", "Lipogénesis"), [
 T("O citrato leva o acetil-CoA da mitocôndria ao citosol. A ATP-citrato liase o devolve como acetil-CoA.", "El citrato lleva la acetil-CoA de la mitocondria al citosol. La ATP-citrato liasa la devuelve como acetil-CoA."),
 T("ACC (passo-chave): acetil-CoA vira malonil-CoA. O citrato e a insulina (desfosforila) ativam. Glucagon, adrenalina (PKA) e AMPK fosforilam e inibem.", "ACC (paso clave): acetil-CoA se convierte en malonil-CoA. El citrato y la insulina (desfosforila) activan. Glucagón, adrenalina (PKA) y AMPK fosforilan e inhiben."),
 T("Ácido graxo sintase: constrói o palmitato. A insulina aumenta a expressão.", "Ácido graso sintasa: construye el palmitato. La insulina aumenta la expresión.")
 ]],
 [T("β-oxidação", "β-oxidación"), [
 T("Lipase hormônio-sensível (adipócito): triglicerídeo vira ácidos graxos livres e glicerol. Glucagon e adrenalina: PKA fosforila e ativa. Insulina inibe.", "Lipasa hormono-sensible (adipocito): triglicérido se convierte en ácidos grasos libres y glicerol. Glucagón y adrenalina: la PKA fosforila y activa. La insulina inhibe."),
 T("CPT-1: porta de entrada do ácido graxo na mitocôndria. O malonil-CoA a INIBE.", "CPT-1: puerta de entrada del ácido graso a la mitocondria. El malonil-CoA la INHIBE."),
 T("No jejum a ACC está inibida, o malonil-CoA cai, a CPT-1 libera e a β-oxidação sobe.", "En el ayuno la ACC está inhibida, el malonil-CoA cae, la CPT-1 se libera y la β-oxidación sube.")
 ]],
 [T("Cetogênese", "Cetogénesis"), [
 T("HMG-CoA sintase (mitocondrial, passo-chave): acetil-CoA e acetoacetil-CoA formam HMG-CoA.", "HMG-CoA sintasa (mitocondrial, paso clave): acetil-CoA y acetoacetil-CoA forman HMG-CoA."),
 T("HMG-CoA liase: HMG-CoA vira acetoacetato. Depois vem o β-hidroxibutirato.", "HMG-CoA liasa: HMG-CoA se convierte en acetoacetato. Después viene el β-hidroxibutirato."),
 T("No jejum chega muito ácido graxo ao fígado, a β-oxidação gera muito acetil-CoA e o excesso vai para corpos cetônicos.", "En el ayuno llega mucho ácido graso al hígado, la β-oxidación genera mucha acetil-CoA y el exceso va a cuerpos cetónicos.")
 ]],
 [T("Cadeia: e se faltar a ACC?", "Cadena: ¿y si falta la ACC?"), [
 T("Sem ACC não há malonil-CoA, então a síntese de ácidos graxos cai depois de comer.", "Sin ACC no hay malonil-CoA, entonces la síntesis de ácidos grasos cae después de comer."),
 T("Sem malonil-CoA a CPT-1 fica livre e a β-oxidação sobe, mesmo depois de comer.", "Sin malonil-CoA la CPT-1 queda libre y la β-oxidación sube, incluso después de comer."),
 T("Mais acetil-CoA vindo da β-oxidação favorece cetogênese no fígado. Dedução a partir do que estudamos, conferir com a professora.", "Más acetil-CoA proveniente de la β-oxidación favorece la cetogénesis en el hígado. Deducción a partir de lo que estudiamos, confirmar con la profesora.")
 ]]
 ],
 memo: [
 ["ACC", ">", "malonil-CoA", ">", T("– CPT-1", "– CPT-1")],
 [T("Jejum:", "Ayuno:"), T("ACC inibida", "ACC inhibida"), ">", "CPT-1", T("livre", "libre"), ">", "β-ox", ">", T("cetonas", "cetonas")],
 ["PKA", ">", T("LHS ativa", "LHS activa"), T("e", "y"), T("ACC inibida", "ACC inhibida")]
 ],
 mapa: { c: T("Lipídeos|e cetonas", "Lípidos|y cetonas"), r: [
 { t: T("Síntese", "Síntesis"), f: [T("Citrato e ATP-citrato liase", "Citrato y ATP-citrato liasa"), T("ACC", "ACC"), T("Ácido graxo sintase", "Ácido graso sintasa")] },
 { t: T("Oxidação", "Oxidación"), f: [T("Lipase hormônio-sensível", "Lipasa hormono-sensible"), T("CPT-1", "CPT-1"), T("Malonil-CoA inibe a CPT-1", "Malonil-CoA inhibe la CPT-1")] },
 { t: T("Cetonas", "Cetonas"), f: [T("HMG-CoA sintase", "HMG-CoA sintasa"), T("HMG-CoA liase", "HMG-CoA liasa")] }
 ] },
 guiada: {
 q: T("Por que a síntese e a oxidação de ácidos graxos não rodam ao mesmo tempo no fígado?", "¿Por qué la síntesis y la oxidación de ácidos grasos no funcionan al mismo tiempo en el hígado?"),
 dicas: [
 T("Qual produto da ACC é também precursor dos ácidos graxos?", "¿Qué producto de la ACC es también precursor de los ácidos grasos?"),
 T("Esse produto atua sobre a porta de entrada da β-oxidação.", "Ese producto actúa sobre la puerta de entrada de la β-oxidación."),
 T("Qual é a enzima dessa porta?", "¿Cuál es la enzima de esa puerta?")
 ],
 r: T("O malonil-CoA forma os ácidos graxos e inibe a CPT-1. Com a ACC ativa (depois de comer), a oxidação fica bloqueada. Com a ACC inibida (jejum), o malonil-CoA cai e a CPT-1 libera a β-oxidação.", "El malonil-CoA forma los ácidos grasos e inhibe la CPT-1. Con la ACC activa (después de comer), la oxidación queda bloqueada. Con la ACC inhibida (ayuno), el malonil-CoA cae y la CPT-1 libera la β-oxidación.")
 },
 quiz: [
 { q: T("Qual hormônio e qual mecanismo inibem a ACC?", "¿Qué hormona y qué mecanismo inhiben la ACC?"),
 o: [
 T("Insulina, por desfosforilação", "Insulina, por desfosforilación"),
 T("Glucagon, por fosforilação via PKA", "Glucagón, por fosforilación vía PKA"),
 T("Citrato, por fosforilação", "Citrato, por fosforilación"),
 T("Glucagon, por desfosforilação", "Glucagón, por desfosforilación")
 ], c: 1,
 e: T("A certa é a segunda. A primeira é a tentadora: a insulina desfosforila, mas isso ATIVA a ACC. O citrato também ativa.", "La correcta es la segunda. La primera es la tentadora: la insulina desfosforila, pero eso ACTIVA la ACC. El citrato también activa.") },
 { q: T("No jejum, por que a β-oxidação aumenta no fígado?", "En el ayuno, ¿por qué aumenta la β-oxidación en el hígado?"),
 o: [
 T("O malonil-CoA sobe e ativa a CPT-1", "El malonil-CoA sube y activa la CPT-1"),
 T("O malonil-CoA cai e a CPT-1 deixa de ser inibida", "El malonil-CoA cae y la CPT-1 deja de ser inhibida"),
 T("A insulina ativa a lipase hormônio-sensível", "La insulina activa la lipasa hormono-sensible"),
 T("A ACC fica mais ativa", "La ACC queda más activa")
 ], c: 1,
 e: T("A certa é a segunda. A primeira inverte o efeito do malonil-CoA, que INIBE a CPT-1.", "La correcta es la segunda. La primera invierte el efecto del malonil-CoA, que INHIBE la CPT-1.") },
 { q: T("Qual enzima é o passo-chave da cetogênese?", "¿Qué enzima es el paso clave de la cetogénesis?"),
 o: [
 T("PEPCK", "PEPCK"), T("HMG-CoA sintase mitocondrial", "HMG-CoA sintasa mitocondrial"), T("ACC", "ACC"), T("ALA sintetase", "ALA sintetasa")
 ], c: 1, d: 1,
 e: T("A certa é a segunda. A ALA sintetase é o passo-chave do heme, a tentadora por ser também da mitocôndria.", "La correcta es la segunda. La ALA sintetasa es el paso clave del hemo, la tentadora por ser también de la mitocondria.") }
 ],
 termos: [["malonil-CoA", "malonil-CoA"], ["lipase hormônio-sensível", "lipasa hormono-sensible"], ["corpos cetônicos", "cuerpos cetónicos"], ["β-oxidação", "β-oxidación"]],
 erro: T("Confundir a PEPCK (gliconeogênese) com a ACC, ou achar que a insulina inibe a ACC.", "Confundir la PEPCK (gluconeogénesis) con la ACC, o creer que la insulina inhibe la ACC.")
 },
 {
 id: "receptores_vias", n: "5.3",
 nome: T("Receptores ligados às vias", "Receptores ligados a las vías"),
 curto: T("Receptores e vias", "Receptores y vías"),
 sub: T("Insulina, glucagon e adrenalina (α1, α2, β): do receptor até a enzima", "Insulina, glucagón y adrenalina (α1, α2, β): del receptor a la enzima"),
 estudado: "2026-12-06",
 figuras: ["receptores", "pkaTab"],
 aviso: T(
 "A parte da insulina e do glucagon vem do material de transdução. Os subtipos de adrenalina (α1 Gq, α2 Gi, β Gs e onde atuam), o cortisol e a ausência do receptor de glucagon no músculo vêm de conhecimento geral. Conferir com o PDF Transducción de señales 2026 e com a professora.",
 "La parte de insulina y glucagón viene del material de transducción. Los subtipos de adrenalina (α1 Gq, α2 Gi, β Gs y dónde actúan), el cortisol y la ausencia del receptor de glucagón en el músculo vienen de conocimiento general. Confirmar con el PDF Transducción de señales 2026 y con la profesora."
 ),
 chave: T(
 "Cada receptor liga um tipo de sinal a um conjunto de enzimas: Gs e AMPc (glucagon, adrenalina β) ativam PKA, Gq e Ca²⁺ (adrenalina α1) ativam a fosforilase quinase, Gi (α2) reduz o AMPc, e a insulina age por Tyr quinase, PI3K e Akt.",
 "Cada receptor une un tipo de señal a un conjunto de enzimas: Gs y AMPc (glucagón, adrenalina β) activan PKA, Gq y Ca²⁺ (adrenalina α1) activan la fosforilasa quinasa, Gi (α2) reduce el AMPc, y la insulina actúa por Tyr quinasa, PI3K y Akt."
 ),
 resumo: [
 [T("Insulina", "Insulina"), [
 T("Receptor com atividade de Tyr quinase: autofosforila, fosforila IRS-1, ativa PI3K, forma PIP3, e PDK1 ativa a Akt.", "Receptor con actividad de Tyr quinasa: se autofosforila, fosforila IRS-1, activa PI3K, forma PIP3, y PDK1 activa la Akt."),
 T("Akt inibe a GSK3 (glicogênio sintase ativa), a PP1 desfosforila (liga sintase, desliga fosforilase) e o GLUT4 vai à membrana (músculo e adipócito).", "La Akt inhibe la GSK3 (glucógeno sintasa activa), la PP1 desfosforila (activa sintasa, apaga fosforilasa) y el GLUT4 va a la membrana (músculo y adipocito)."),
 T("Efeito nas vias: liga glicólise, glicogênese e lipogênese (ACC desfosforilada). Desliga gliconeogênese, glicogenólise e lipólise.", "Efecto en las vías: activa glucólisis, glucogénesis y lipogénesis (ACC desfosforilada). Apaga gluconeogénesis, glucogenólisis y lipólisis.")
 ]],
 [T("Glucagon e adrenalina β (Gs)", "Glucagón y adrenalina β (Gs)"), [
 T("Receptor 7TM com Gs: a Gα ativa a adenilato ciclase, forma AMPc, e o AMPc ativa a PKA.", "Receptor 7TM con Gs: la Gα activa la adenilato ciclasa, forma AMPc, y el AMPc activa la PKA."),
 T("PKA: ativa a fosforilase quinase e a lipase hormônio-sensível. Inibe a glicogênio sintase, a ACC, a piruvato quinase e a PFK-2 (lado quinase).", "PKA: activa la fosforilasa quinasa y la lipasa hormono-sensible. Inhibe la glucógeno sintasa, la ACC, la piruvato quinasa y la PFK-2 (lado quinasa)."),
 T("Adrenalina β: β2 no fígado e no músculo (glicogenólise), β1 e β3 no adipócito (lipólise). Glucagon age no fígado.", "Adrenalina β: β2 en hígado y músculo (glucogenólisis), β1 y β3 en adipocito (lipólisis). El glucagón actúa en el hígado.")
 ]],
 [T("Adrenalina α1 (Gq) e α2 (Gi)", "Adrenalina α1 (Gq) y α2 (Gi)"), [
 T("α1: Gq ativa a fosfolipase C, que forma IP3 (libera Ca²⁺ do RE) e DAG (ativa PKC). No fígado, o Ca²⁺ ativa a fosforilase quinase.", "α1: Gq activa la fosfolipasa C, que forma IP3 (libera Ca²⁺ del RE) y DAG (activa PKC). En el hígado, el Ca²⁺ activa la fosforilasa quinasa."),
 T("α2: Gi inibe a adenilato ciclase e o AMPc cai. No adipócito freia a lipólise.", "α2: Gi inhibe la adenilato ciclasa y el AMPc cae. En el adipocito frena la lipólisis."),
 T("Mesma adrenalina, receptores diferentes, respostas diferentes por tecido.", "Misma adrenalina, receptores diferentes, respuestas diferentes por tejido.")
 ]],
 [T("Cortisol e hepcidina", "Cortisol y hepcidina"), [
 T("Cortisol: receptor nuclear, efeito lento. Aumenta a expressão de PEPCK e G6Pase.", "Cortisol: receptor nuclear, efecto lento. Aumenta la expresión de PEPCK y G6Pasa."),
 T("Hepcidina: liga a ferroportina e a degrada, prendendo o ferro nas células.", "Hepcidina: se une a la ferroportina y la degrada, reteniendo el hierro en las células.")
 ]]
 ],
 memo: [
 [T("Gs", "Gs"), ">", "AMPc", ">", "PKA", "(", T("glucagon, adrenalina β", "glucagón, adrenalina β"), ")"],
 [T("Gq", "Gq"), ">", "PLC", ">", "IP3", T("e", "y"), "DAG", "(", T("adrenalina α1", "adrenalina α1"), ")"],
 [T("Gi", "Gi"), ">", T("– AMPc", "– AMPc"), "(", T("adrenalina α2", "adrenalina α2"), ")"],
 [T("Insulina", "Insulina"), ">", "IRS-1", ">", "PI3K", ">", "PIP3", ">", "Akt"]
 ],
 mapa: { c: T("Receptores|e vias", "Receptores|y vías"), r: [
 { t: T("Insulina", "Insulina"), f: [T("Tyr quinase, IRS-1", "Tyr quinasa, IRS-1"), T("PI3K, PIP3, Akt", "PI3K, PIP3, Akt"), T("GSK3, PP1, GLUT4", "GSK3, PP1, GLUT4")] },
 { t: T("AMPc", "AMPc"), f: [T("Glucagon e adrenalina β", "Glucagón y adrenalina β"), T("PKA", "PKA"), T("Fosforilase quinase, LHS, ACC", "Fosforilasa quinasa, LHS, ACC")] },
 { t: T("Cálcio", "Calcio"), f: [T("Adrenalina α1", "Adrenalina α1"), T("IP3, DAG", "IP3, DAG"), T("Fosforilase quinase", "Fosforilasa quinasa")] }
 ] },
 guiada: {
 q: T("A adrenalina aumenta a glicogenólise no fígado por dois receptores. Quais são e qual a diferença?", "La adrenalina aumenta la glucogenólisis en el hígado por dos receptores. ¿Cuáles son y cuál es la diferencia?"),
 dicas: [
 T("Um usa Gs e o outro Gq.", "Uno usa Gs y el otro Gq."),
 T("Um passa pelo AMPc e o outro pelo cálcio.", "Uno pasa por el AMPc y el otro por el calcio."),
 T("Os dois acabam na mesma enzima.", "Los dos terminan en la misma enzima.")
 ],
 r: T("β2 (Gs): AMPc, PKA, fosforilase quinase. α1 (Gq): PLC, IP3, Ca²⁺, fosforilase quinase. Os dois ativam a fosforilase quinase, que fosforila a glicogênio fosforilase.", "β2 (Gs): AMPc, PKA, fosforilasa quinasa. α1 (Gq): PLC, IP3, Ca²⁺, fosforilasa quinasa. Los dos activan la fosforilasa quinasa, que fosforila la glucógeno fosforilasa.")
 },
 quiz: [
 { q: T("Qual receptor de adrenalina reduz o AMPc?", "¿Qué receptor de adrenalina reduce el AMPc?"),
 o: [T("β1", "β1"), T("β2", "β2"), T("α1", "α1"), T("α2 (Gi)", "α2 (Gi)")], c: 3,
 e: T("A certa é a quarta: Gi inibe a adenilato ciclase. α1 é Gq (a tentadora, também é alfa) e β usa Gs.", "La correcta es la cuarta: Gi inhibe la adenilato ciclasa. α1 es Gq (la tentadora, también es alfa) y β usa Gs.") },
 { q: T("Qual cascata liga a insulina à ativação da Akt?", "¿Qué cascada une la insulina con la activación de la Akt?"),
 o: [
 T("Gs, AMPc, PKA", "Gs, AMPc, PKA"),
 T("Gq, PLC, IP3", "Gq, PLC, IP3"),
 T("Tyr quinase, IRS-1, PI3K, PIP3, PDK1", "Tyr quinasa, IRS-1, PI3K, PIP3, PDK1"),
 T("Receptor nuclear e DNA", "Receptor nuclear y ADN")
 ], c: 2,
 e: T("A certa é a terceira. AMPc e PKA são do glucagon, a tentadora.", "La correcta es la tercera. AMPc y PKA son del glucagón, la tentadora.") },
 { q: T("Durante um susto, a adrenalina age no adipócito. Qual efeito se espera pelos receptores β?", "Durante un susto, la adrenalina actúa en el adipocito. ¿Qué efecto se espera por los receptores β?"),
 o: [
 T("Lipólise, pela PKA que ativa a lipase hormônio-sensível", "Lipólisis, por la PKA que activa la lipasa hormono-sensible"),
 T("Lipogênese, pela ACC ativa", "Lipogénesis, por la ACC activa"),
 T("Entrada de GLUT4", "Entrada de GLUT4"),
 T("Nenhum efeito", "Ningún efecto")
 ], c: 0, d: 1,
 e: T("A certa é a primeira: β liga Gs, AMPc e PKA, que fosforila e ativa a lipase. A lipogênese é o efeito da insulina, a tentadora.", "La correcta es la primera: β une Gs, AMPc y PKA, que fosforila y activa la lipasa. La lipogénesis es el efecto de la insulina, la tentadora.") }
 ],
 termos: [["adrenalina", "adrenalina"], ["receptor adrenérgico", "receptor adrenérgico"], ["adenilato ciclase", "adenilato ciclasa"], ["fosfolipase C", "fosfolipasa C"]],
 erro: T("Achar que todo receptor de adrenalina usa AMPc, ou que o α2 aumenta o AMPc.", "Creer que todo receptor de adrenalina usa AMPc, o que el α2 aumenta el AMPc.")
 }
 ];

 const cartoes = [
 ["glicose", 0, T("PFK-1 e F1,6-bisfosfatase: qual é de qual via e quem as regula?", "PFK-1 y F1,6-bisfosfatasa: ¿de qué vía es cada una y quién las regula?"), T("PFK-1 é da glicólise, F1,6-bisfosfatase da gliconeogênese. A F2,6-BP ativa a PFK-1 e inibe a F1,6-bisfosfatase.", "PFK-1 es de la glucólisis, F1,6-bisfosfatasa de la gluconeogénesis. La F2,6-BP activa la PFK-1 e inhibe la F1,6-bisfosfatasa.")],
 ["glicose", 0, T("Glicoquinase ou hexoquinase: qual só trabalha com glicose alta?", "Glucoquinasa o hexoquinasa: ¿cuál solo trabaja con glucosa alta?"), T("A glicoquinase (fígado, Km alto). A hexoquinase é inibida pelo G6P.", "La glucoquinasa (hígado, Km alto). La hexoquinasa es inhibida por el G6P.")],
 ["glicose", 1, T("Qual a diferença entre fosforilase quinase e glicogênio fosforilase?", "¿Cuál es la diferencia entre fosforilasa quinasa y glucógeno fosforilasa?"), T("A fosforilase quinase fosforila (ativa) a fosforilase, que quebra o glicogênio. A quinase é ativada por PKA e Ca²⁺.", "La fosforilasa quinasa fosforila (activa) la fosforilasa, que rompe el glucógeno. La quinasa es activada por PKA y Ca²⁺.")],
 ["glicose", 1, T("A glicogênio sintase fica ativa fosforilada ou desfosforilada?", "¿La glucógeno sintasa queda activa fosforilada o desfosforilada?"), T("Desfosforilada. A insulina favorece (Akt inibe a GSK3, PP1 desfosforila).", "Desfosforilada. La insulina lo favorece (Akt inhibe la GSK3, PP1 desfosforila).")],
 ["glicose", 0, T("Qual enzima da gliconeogênese vem depois da piruvato carboxilase?", "¿Qué enzima de la gluconeogénesis viene después de la piruvato carboxilasa?"), T("PEPCK: oxaloacetato vira PEP. Glucagon e cortisol aumentam a expressão.", "PEPCK: oxalacetato se convierte en PEP. Glucagón y cortisol aumentan la expresión.")],
 ["glicose", 1, T("Por que o músculo não libera glicose para o sangue?", "¿Por qué el músculo no libera glucosa a la sangre?"), T("Não tem glicose-6-fosfatase.", "No tiene glucosa-6-fosfatasa.")],
 ["lipideos", 0, T("O que o malonil-CoA faz sobre a CPT-1?", "¿Qué hace el malonil-CoA sobre la CPT-1?"), T("Inibe. Por isso a síntese e a oxidação de ácidos graxos não rodam juntas.", "La inhibe. Por eso la síntesis y la oxidación de ácidos grasos no funcionan juntas.")],
 ["lipideos", 0, T("Quem ativa e quem inibe a ACC?", "¿Quién activa y quién inhibe la ACC?"), T("Ativam: citrato e insulina (desfosforila). Inibem: glucagon e adrenalina (PKA) e AMPK, por fosforilação.", "Activan: citrato e insulina (desfosforila). Inhiben: glucagón y adrenalina (PKA) y AMPK, por fosforilación.")],
 ["lipideos", 1, T("PEPCK ou ACC: qual é da gliconeogênese?", "PEPCK o ACC: ¿cuál es de la gluconeogénesis?"), T("PEPCK. A ACC é da síntese de ácidos graxos (acetil-CoA vira malonil-CoA).", "PEPCK. La ACC es de la síntesis de ácidos grasos (acetil-CoA se convierte en malonil-CoA).")],
 ["lipideos", 0, T("Qual enzima é o passo-chave da cetogênese?", "¿Qué enzima es el paso clave de la cetogénesis?"), T("HMG-CoA sintase mitocondrial (conferir com a professora).", "HMG-CoA sintasa mitocondrial (confirmar con la profesora).")],
 ["lipideos", 1, T("Como a lipase hormônio-sensível é regulada?", "¿Cómo se regula la lipasa hormono-sensible?"), T("Glucagon e adrenalina: PKA fosforila e ativa. Insulina inibe.", "Glucagón y adrenalina: la PKA fosforila y activa. La insulina inhibe.")],
 ["receptores_vias", 0, T("Qual cascata vai da insulina até a Akt?", "¿Qué cascada va de la insulina hasta la Akt?"), T("Receptor Tyr quinase, IRS-1, PI3K, PIP3, PDK1, Akt.", "Receptor Tyr quinasa, IRS-1, PI3K, PIP3, PDK1, Akt.")],
 ["receptores_vias", 0, T("Quais proteínas G usam os receptores α1, α2 e β da adrenalina?", "¿Qué proteínas G usan los receptores α1, α2 y β de la adrenalina?"), T("α1: Gq. α2: Gi. β: Gs. (conhecimento geral, conferir)", "α1: Gq. α2: Gi. β: Gs. (conocimiento general, confirmar)")],
 ["receptores_vias", 1, T("Como a adrenalina α1 ativa a glicogenólise sem AMPc?", "¿Cómo activa la adrenalina α1 la glucogenólisis sin AMPc?"), T("Gq, PLC, IP3, Ca²⁺, que ativa a fosforilase quinase.", "Gq, PLC, IP3, Ca²⁺, que activa la fosforilasa quinasa.")]
 ];

 return {
 figuras, cartoes,
 unidade: {
 id: "enzimas_vias",
 nome: T("Enzimas das vias e receptores", "Enzimas de las vías y receptores"),
 curto: T("Enzimas e vias", "Enzimas y vías"),
 fonte: "Sessões de estudo de 02 a 06/12/2026 e conhecimento geral (conferir com o livro e com a professora)",
 temas,
 pendentes: [
 T("Heme e ferro (ALA sintetase, ferroportina, hepcidina): estão no mapa interativo, falta o tema aqui", "Hemo y hierro (ALA sintetasa, ferroportina, hepcidina): están en el mapa interactivo, falta el tema aquí"),
 T("Hemoglobina e mioglobina", "Hemoglobina y mioglobina"),
 T("Conferir os pontos marcados no aviso de cada tema com a professora", "Confirmar los puntos marcados en el aviso de cada tema con la profesora")
 ],
 nota: null
 }
 };
});
