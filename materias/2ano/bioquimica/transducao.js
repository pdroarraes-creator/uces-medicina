window.registrarUnidade("bioquimica", "transducao", 4, (T, U, H) => {
  /* ===== figuras (esquemas próprios em SVG, só com o que está no resumo). Peças em _base.js (H). ===== */
  const { tx, g, caixa, seta, svg } = H;
  const figuras = {
    /* 4.1 curvas qualitativas: resposta x concentração para cada tipo de ligante */
    ligTipos: () => {
      const X0 = 50, X1 = 344, Y0 = 196, Y1 = 40, r0 = .2;
      const s = u => 1 / (1 + Math.exp(-(u - .5) / .09));
      const curva = fn => { let d = ""; for (let i = 0; i <= 60; i++) { const u = i / 60; d += (i ? "L" : "M") + (X0 + u * (X1 - X0)).toFixed(1) + " " + (Y0 - fn(s(u)) * (Y0 - Y1)).toFixed(1); } return d; };
      const yr = r => (Y0 - r * (Y0 - Y1)).toFixed(1);
      const C = [
        { id: "ago", cor: "gr", fn: q => r0 + (1 - r0) * q, n: T("agonista", "agonista"), y: yr(1) - 8 },
        { id: "par", cor: "am", fn: q => r0 + (.58 - r0) * q, n: T("agonista parcial", "agonista parcial"), y: yr(.58) - 8 },
        { id: "ant", cor: "bl", fn: () => r0, n: T("antagonista", "antagonista"), y: yr(r0) - 8 },
        { id: "inv", cor: "rd", fn: q => r0 * (1 - q), n: T("agonista inverso", "agonista inverso"), y: Y0 - 8 }];
      let corpo = `<path class="ln k-mut" d="M${X0} ${Y1 - 14}V${Y0}H${X1 + 6}" marker-end="url(#ah-ink)" style="stroke-width:1.6"/>` +
        tx(X0 - 6, Y1 + 4, "100%", { a: "end", c: "mut" }) + tx(X0 - 6, Y0 + 4, "0", { a: "end", c: "mut" }) +
        tx(X0 + 6, Y1 - 18, T("resposta", "respuesta"), { c: "mut" }) + tx(X1, Y0 + 20, T("concentração do ligante", "concentración del ligando"), { a: "end", c: "mut" }) +
        `<path d="M${X0} ${yr(r0)}H${X1}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 4" fill="none"/>` +
        tx(X0 + 6, +yr(r0) + 16, "basal", { c: "mut" });
      C.forEach(c => { corpo += g(c.id + " tudo", `<path class="ln k-${c.cor}" d="${curva(c.fn)}" style="stroke-width:3"/>` + tx(X1, c.y, c.n, { a: "end", c: "t-" + (c.cor === "am" ? "c" : c.cor) })); });
      return U.estados(T("O que cada ligante faz com a resposta", "Qué hace cada ligando con la respuesta"), svg(226, T("Curvas de resposta para agonista, agonista parcial, antagonista e agonista inverso", "Curvas de respuesta para agonista, agonista parcial, antagonista y agonista inverso"), corpo), [
        { id: "tudo", r: T("Todos", "Todos"), d: T("Os quatro na mesma escala. A linha tracejada é a <b>atividade constitutiva</b>: a resposta que o receptor dá mesmo sem ligante. Fora do gráfico: o <b>modulador alostérico</b> liga em outro sítio e modifica o efeito do agonista (PAM ou NAM), e o <b>agonista sesgado</b> ativa só algumas das vias do agonista natural.", "Los cuatro en la misma escala. La línea punteada es la <b>actividad constitutiva</b>: la respuesta que el receptor da aun sin ligando. Fuera del gráfico: el <b>modulador alostérico</b> se une a otro sitio y modifica el efecto del agonista (PAM o NAM), y el <b>agonista sesgado</b> activa solo algunas de las vías del agonista natural.") },
        { id: "ago", r: T("Agonista", "Agonista"), d: T("<b>Agonista:</b> ativa o receptor com 100% de eficácia.", "<b>Agonista:</b> activa el receptor con 100% de eficacia.") },
        { id: "par", r: T("Parcial", "Parcial"), d: T("<b>Agonista parcial:</b> não chega à eficácia máxima, nem com todos os receptores ocupados. A resposta fica parcial.", "<b>Agonista parcial:</b> no llega a la eficacia máxima, ni con todos los receptores ocupados. La respuesta queda parcial.") },
        { id: "ant", r: T("Antagonista", "Antagonista"), d: T("<b>Antagonista:</b> liga sem ativar. A resposta fica no basal, e ele impede a ligação do agonista e do agonista inverso. Pode ser competitivo (reversível) ou irreversível.", "<b>Antagonista:</b> se une sin activar. La respuesta queda en el basal, e impide la unión del agonista y del agonista inverso. Puede ser competitivo (reversible) o irreversible.") },
        { id: "inv", r: T("Inverso", "Inverso"), d: T("<b>Agonista inverso:</b> reduz a atividade do receptor abaixo do basal, porque inibe a atividade constitutiva.", "<b>Agonista inverso:</b> reduce la actividad del receptor por debajo del basal, porque inhibe la actividad constitutiva.") }
      ], { cap: H.QUAL + H.AVISO });
    },
    /* 4.1 mesma Kd, tempo de residência diferente */
    residencia: () => {
      const linha = (y, id, cor, nome, kof, lc, lr) => g(id + " tudo",
        `<rect class="f-sunk" x="14" y="${y + 18}" width="62" height="14" rx="3"/><path d="M33 ${y + 40}V${y + 12}a12 12 0 0 0 24 0V${y + 40}" fill="none" stroke="var(--vi)" stroke-width="4" stroke-linecap="round"/>` +
        `<circle cx="45" cy="${y + 10}" r="8" class="f-${cor}"/>` + tx(14, y - 6, nome + " · " + kof) +
        tx(96, y + 8, T("complexo L-R", "complejo L-R"), { c: "mut" }) + `<rect x="96" y="${y + 13}" width="${lc}" height="14" rx="7" class="f-${cor}"/>` +
        tx(96, y + 42, T("resposta", "respuesta"), { c: "mut" }) + `<rect x="96" y="${y + 47}" width="${lr}" height="14" rx="7" fill="var(--gr-s)" stroke="var(--gr)" stroke-width="2"/>`);
      const corpo = tx(180, 16, T("mesma Kd nos dois", "misma Kd en los dos"), { a: "middle" }) +
        linha(40, "a", "bl", T("Ligante A", "Ligando A"), T("koff alto, sai rápido", "koff alto, sale rápido"), 52, 70) +
        linha(124, "b", "am", T("Ligante B", "Ligando B"), T("koff baixo, fica mais", "koff bajo, se queda más"), 196, 230) +
        `<path class="ln k-mut" d="M96 208H344" marker-end="url(#ah-ink)" style="stroke-width:1.4"/>` + tx(344, 224, T("tempo", "tiempo"), { a: "end", c: "mut" });
      return U.estados(T("Mesma Kd, tempo de residência diferente", "Misma Kd, tiempo de residencia diferente"), svg(232, T("Dois ligantes com a mesma Kd: o de koff baixo fica mais tempo no receptor e a resposta dura mais", "Dos ligandos con la misma Kd: el de koff bajo se queda más tiempo en el receptor y la respuesta dura más"), corpo), [
        { id: "tudo", r: T("Os dois", "Los dos"), d: T("A <b>Kd</b> é a concentração que ocupa 50% dos sítios no equilíbrio, mas não define a eficácia nem a duração. A duração acompanha o <b>tempo de residência</b> do complexo L-R, ligado ao <b>koff</b>.", "La <b>Kd</b> es la concentración que ocupa el 50% de los sitios en el equilibrio, pero no define la eficacia ni la duración. La duración acompaña al <b>tiempo de residencia</b> del complejo L-R, ligado al <b>koff</b>.") },
        { id: "a", r: T("Ligante A", "Ligando A"), d: T("koff alto: o complexo L-R desfaz rápido e a resposta é curta.", "koff alto: el complejo L-R se deshace rápido y la respuesta es corta.") },
        { id: "b", r: T("Ligante B", "Ligando B"), d: T("koff baixo: tempo de residência maior, resposta mais longa e precisa de <b>concentração menor</b>. A desvantagem: <b>mais toxicidade e mais efeitos colaterais</b>.", "koff bajo: mayor tiempo de residencia, respuesta más larga y requiere <b>concentración menor</b>. La desventaja: <b>más toxicidad y más efectos secundarios</b>.") }
      ], { cap: H.QUAL + H.AVISO });
    },
    /* 4.2 ciclo da proteína G, das duas vias e do fim do sinal */
    protG: () => {
      const alfa = (x, y, nuc, sh) => g("", `<circle cx="${x}" cy="${y}" r="18" class="f-am"/>` + tx(x, y - 2, "Gα", { a: "middle" }) + tx(x, y + 12, nuc, { a: "middle", c: "mut" }), sh);
      const bg = sh => g("", `<circle cx="104" cy="146" r="12" class="f-bl"/>` + tx(104, 150.5, "β", { a: "middle" }) + `<circle cx="117" cy="166" r="9" class="f-bl"/>` + tx(117, 170.5, "γ", { a: "middle" }), sh);
      let rec = ""; for (let i = 0; i < 7; i++) rec += `<rect class="f-vi" x="${24 + i * 11}" y="84" width="8" height="48" rx="4"/>`;
      const corpo = tx(8, 20, T("fora da célula", "fuera de la célula"), { c: "mut cap" }) + tx(8, 322, "citosol", { c: "mut cap" }) +
        `<rect x="0" y="92" width="360" height="32" fill="var(--sunk)"/><path d="M0 92H360M0 124H360" stroke="var(--line)" stroke-width="2"/>` +
        rec + tx(63, 76, T("receptor (7 TM)", "receptor (7 TM)"), { a: "middle", c: "mut" }) +
        g("", `<circle cx="63" cy="50" r="10" class="f-gr"/>` + tx(63, 54.5, "L", { a: "middle" }) + tx(80, 46, T("ligante", "ligando"), { c: "mut" }), "ati amp plc fim des") +
        /* efetores na membrana */
        g("amp", `<rect class="f-gr" x="176" y="84" width="50" height="48" rx="8"/>` + tx(201, 112, "AC", { a: "middle" }) + tx(201, 66, T("adenilato ciclase", "adenilato ciclasa"), { a: "middle", c: "mut" })) +
        g("plc", `<rect class="f-bl" x="268" y="84" width="48" height="48" rx="8"/>` + tx(292, 112, "PLC", { a: "middle" }) + tx(300, 40, T("fosfolipase C", "fosfolipasa C"), { a: "middle", c: "mut" }) +
          tx(342, 112, "DAG", { a: "middle" })) +
        /* proteína G em cada momento */
        bg("rep ati amp plc fim") + alfa(72, 152, "GDP", "rep") + alfa(140, 172, "GTP", "ati") + alfa(160, 150, "GTP", "amp") + alfa(250, 150, "GTP", "plc") + alfa(152, 184, "GDP", "fim") +
        g("", tx(186, 168, T("troca GDP → GTP", "cambio GDP → GTP"), { c: "t-gr" }) + tx(186, 184, T("Gα se separa de βγ", "Gα se separa de βγ"), { c: "mut" }), "ati") +
        g("", tx(178, 184, "GTPase:", { c: "t-rd" }) + tx(178, 200, "GTP → GDP + Pi", { c: "mut" }) + `<path class="ln k-mut" d="M140 172Q122 180 124 168" stroke-dasharray="4 4" marker-end="url(#ah-ink)"/>` + tx(60, 196, T("volta a βγ", "vuelve a βγ"), { c: "mut" }), "fim") +
        /* via do AMPc */
        g("", seta("M201 134V170", "gr") + tx(150, 189, "ATP →", { c: "mut" }) + caixa(176, 172, 50, 26, "gr", "AMPc") + seta("M201 200V222", "gr") +
          caixa(171, 224, 60, 30, "am", "PKA") + tx(201, 272, T("fosforila Ser e Thr", "fosforila Ser y Thr"), { a: "middle", c: "mut" }) +
          tx(180, 300, T("Gs estimula (+)", "Gs estimula (+)"), { a: "end", c: "t-gr" }) + tx(192, 300, T("Gi inibe (–)", "Gi inhibe (–)"), { c: "t-rd" }), "amp") +
        /* via da fosfolipase C */
        g("", seta("M286 134V170", "bl") + caixa(262, 172, 48, 26, "bl", "IP3") + seta("M286 200V226", "bl") +
          `<ellipse cx="270" cy="250" rx="62" ry="20" class="f-bl"/>` + tx(270, 255, T("Ca++ do RE", "Ca++ del RE"), { a: "middle" }) +
          seta("M342 120V146", "gr") + caixa(320, 148, 38, 26, "gr", "PKC"), "plc") +
        /* dessensibilização */
        g("", `<circle cx="30" cy="138" r="8" class="f-rd"/>` + tx(30, 142.5, "P", { a: "middle" }) + `<circle cx="96" cy="138" r="8" class="f-rd"/>` + tx(96, 142.5, "P", { a: "middle" }) +
          tx(112, 143, "GRK", { c: "t-rd" }) + caixa(22, 152, 84, 26, "rs", "β-arrestina") + seta("M64 180V206", "ink") +
          `<circle cx="64" cy="238" r="28" class="f-rs"/>` + `<path d="M50 238h28M56 228v20M64 226v24M72 228v20" stroke="var(--vi)" stroke-width="3" stroke-linecap="round"/>` +
          tx(104, 232, T("AP2 + clatrina", "AP2 + clatrina")) + tx(104, 248, T("vesícula: endocitose", "vesícula: endocitosis"), { c: "mut" }), "des");
      return U.estados(T("Proteína G: do ligante ao segundo mensageiro", "Proteína G: del ligando al segundo mensajero"), svg(330, T("Receptor de 7 domínios, proteína G, adenilato ciclase, fosfolipase C e dessensibilização", "Receptor de 7 dominios, proteína G, adenilato ciclasa, fosfolipasa C y desensibilización"), corpo), [
        { id: "rep", r: T("1 · Repouso", "1 · Reposo"), d: T("O receptor acoplado a proteína G (RAPG) tem <b>7 domínios transmembrana</b>. A proteína G tem 3 subunidades: a <b>Gα</b>, unida a GDP, e o dímero <b>βγ</b>.", "El receptor acoplado a proteína G (RAPG) tiene <b>7 dominios transmembrana</b>. La proteína G tiene 3 subunidades: la <b>Gα</b>, unida a GDP, y el dímero <b>βγ</b>.") },
        { id: "ati", r: T("2 · Ativação", "2 · Activación"), d: T("O ligante se une ao receptor e a proteína G se ativa: troca de <b>GDP por GTP</b> e a Gα se separa de βγ. A Gα vai ligar o efetor.", "El ligando se une al receptor y la proteína G se activa: cambio de <b>GDP por GTP</b> y la Gα se separa de βγ. La Gα va a unir al efector.") },
        { id: "amp", r: T("3 · Via AMPc", "3 · Vía AMPc"), d: T("<b>Gs</b>: a Gα ativa a adenilato ciclase, que forma <b>AMPc</b>. O AMPc se liga às subunidades reguladoras da <b>PKA</b> e libera as catalíticas, que fosforilam Ser e Thr. A cascata amplifica o sinal. <b>Gi</b> inibe a adenilato ciclase. Usam AMPc: glucagon e adrenalina; a somatostatina age por Gi.", "<b>Gs</b>: la Gα activa la adenilato ciclasa, que forma <b>AMPc</b>. El AMPc se une a las subunidades reguladoras de la <b>PKA</b> y libera las catalíticas, que fosforilan Ser y Thr. La cascada amplifica la señal. <b>Gi</b> inhibe la adenilato ciclasa. Usan AMPc: glucagón y adrenalina; la somatostatina actúa por Gi.") },
        { id: "plc", r: T("4 · Via PLC", "4 · Vía PLC"), d: T("A <b>fosfolipase C</b> forma dois segundos mensageiros: <b>IP3</b> e <b>DAG</b>. Um mobiliza Ca++ do retículo e o outro ativa a <b>PKC</b>. O pareamento IP3 com cálcio e DAG com PKC é conhecimento geral: confirmar com o professor.", "La <b>fosfolipasa C</b> forma dos segundos mensajeros: <b>IP3</b> y <b>DAG</b>. Uno moviliza Ca++ del retículo y el otro activa la <b>PKC</b>. El apareamiento IP3 con calcio y DAG con PKC es conocimiento general: confirmar con el profesor.") },
        { id: "fim", r: T("5 · Desliga", "5 · Se apaga"), d: T("A Gα tem <b>atividade GTPase intrínseca</b>: hidrolisa o GTP em GDP e Pi e se desativa. A Gα unida a GDP volta a se associar com βγ. O AMPc é degradado e isso inibe a PKA.", "La Gα tiene <b>actividad GTPasa intrínseca</b>: hidroliza el GTP a GDP y Pi y se desactiva. La Gα unida a GDP vuelve a asociarse con βγ. El AMPc es degradado y eso inhibe la PKA.") },
        { id: "des", r: T("6 · Dessensibiliza", "6 · Desensibiliza"), d: T("As <b>GRKs</b> fosforilam o receptor e a <b>β-arrestina</b> se liga a ele. A β-arrestina atrai <b>AP2 e clatrina</b>, que formam vesículas: <b>endocitose</b> do receptor.", "Las <b>GRK</b> fosforilan el receptor y la <b>β-arrestina</b> se une a él. La β-arrestina atrae <b>AP2 y clatrina</b>, que forman vesículas: <b>endocitosis</b> del receptor.") }
      ], { cap: T("Esquema simplificado, sem escala. ", "Esquema simplificado, sin escala. ") + H.AVISO });
    }
  };

  const temas = [
    {
      id: "ligante", n: "4.1",
      nome: T("Ligante e receptor", "Ligando y receptor"),
      curto: T("Ligante", "Ligando"),
      sub: T("Afinidade, eficácia, tempo de residência e tipos de ligante", "Afinidad, eficacia, tiempo de residencia y tipos de ligando"),
      estudado: "2026-12-01",
      figuras: ["ligTipos", "residencia"],
      chave: T(
        "A afinidade diz o quanto o ligante se liga, a eficácia diz se ele gera resposta, e a duração da resposta vem do tempo de residência, não da Kd.",
        "La afinidad dice cuánto se une el ligando, la eficacia dice si genera respuesta, y la duración de la respuesta viene del tiempo de residencia, no de la Kd."
      ),
      resumo: [
        [T("Sinal e receptor", "Señal y receptor"), [
          T("Um sinal (mudança de concentração, de potencial elétrico, de luz ou um som) leva ao aparecimento de um ligante, que se liga a um receptor.", "Una señal (cambio de concentración, de potencial eléctrico, de luz o un sonido) lleva a la aparición de un ligando, que se une a un receptor."),
          T("O receptor converte a informação em mudança química. Isso é a transdução de sinais.", "El receptor convierte la información en un cambio químico. Eso es la transducción de señales."),
          T("O mesmo sinal é lido de forma diferente em cada tecido. A adrenalina aumenta a glicogenólise no fígado, a frequência de contração no coração e a lipólise no tecido adiposo.", "La misma señal se interpreta distinto en cada tejido. La adrenalina aumenta la glucogenólisis en el hígado, la frecuencia de contracción en el corazón y la lipólisis en el tejido adiposo."),
          T("Sequência: o receptor une o sinal, há amplificação, integração com outros sinais, resposta biológica, e por fim dessensibilização e fim da resposta.", "Secuencia: el receptor une la señal, hay amplificación, integración con otras señales, respuesta biológica, y al final desensibilización y fin de la respuesta.")
        ]],
        [T("Afinidade e eficácia", "Afinidad y eficacia"), [
          T("Afinidade é a capacidade do ligante de formar o complexo L-R. Mede o quão bem ele se une ao receptor.", "Afinidad es la capacidad del ligando de formar el complejo L-R. Mide cuán bien se une al receptor."),
          T("Kd é a concentração de ligante necessária para ocupar 50% dos sítios no equilíbrio.", "Kd es la concentración de ligando necesaria para ocupar el 50% de los sitios en el equilibrio."),
          T("Eficácia é a capacidade do ligante de gerar uma resposta biológica quantificável depois de se unir ao receptor.", "Eficacia es la capacidad del ligando de generar una respuesta biológica cuantificable después de unirse al receptor."),
          T("A Kd não define a eficácia nem a duração da ação biológica.", "La Kd no define la eficacia ni la duración de la acción biológica.")
        ]],
        [T("Tempo de residência", "Tiempo de residencia"), [
          T("A duração da resposta está ligada ao tempo de vida do complexo L-R, o tempo de residência.", "La duración de la respuesta está ligada al tiempo de vida del complejo L-R, el tiempo de residencia."),
          T("Dada uma Kd, o que diferencia os ligantes é o tempo de residência (koff).", "Dada una Kd, lo que diferencia a los ligandos es el tiempo de residencia (koff)."),
          T("Ligantes com maior tempo de residência precisam de concentrações menores. A desvantagem é mais toxicidade e mais efeitos colaterais.", "Los ligandos con mayor tiempo de residencia requieren concentraciones menores. La desventaja es más toxicidad y más efectos secundarios."),
          T("Ligantes diferentes podem ter a mesma Kd e tempos de residência diferentes.", "Ligandos diferentes pueden unirse con la misma Kd y tener tiempos de residencia diferentes.")
        ]],
        [T("Tipos de ligante", "Tipos de ligando"), [
          T("Agonista: ativa o receptor com 100% de eficácia.", "Agonista: activa el receptor con 100% de eficacia."),
          T("Agonista parcial: não ativa com eficácia máxima, nem com ocupação máxima. A resposta é parcial.", "Agonista parcial: no activa con eficacia máxima, ni con capacidad máxima de unión. La respuesta es parcial."),
          T("Antagonista: liga sem ativar. Bloqueia o receptor e impede a ligação do agonista e do agonista inverso. Pode ser competitivo (reversível) ou irreversível.", "Antagonista: se une sin activar. Bloquea el receptor e impide la unión del agonista y del agonista inverso. Puede ser competitivo (reversible) o irreversible."),
          T("Agonista inverso: reduz a atividade do receptor ao inibir a atividade constitutiva dele.", "Agonista inverso: reduce la actividad del receptor inhibiendo su actividad constitutiva."),
          T("Modulador alostérico: liga em outro sítio, não no do agonista, e modifica o efeito do agonista. Pode ser positivo (PAM) ou negativo (NAM).", "Modulador alostérico: se une a otro sitio, no al del agonista, y modifica el efecto del agonista. Puede ser positivo (PAM) o negativo (NAM)."),
          T("Agonista sesgado (biased): ativa seletivamente algumas das vias que o agonista natural ativa.", "Agonista sesgado (biased): activa selectivamente algunas de las vías que activa el agonista natural.")
        ]],
        [T("Atividade constitutiva e densidade de receptores", "Actividad constitutiva y densidad de receptores"), [
          T("Receptor com atividade constitutiva produz resposta mesmo sem ligante. Um agonista inverso pode bloquear essa atividade.", "Un receptor con actividad constitutiva produce respuesta aun sin ligando. Un agonista inverso puede bloquear esa actividad."),
          T("A capacidade de um tecido de responder depende da densidade de receptores das células dele e da afinidade do ligante.", "La capacidad de un tejido de responder depende de la densidad de receptores de sus células y de la afinidad del ligando.")
        ]]
      ],
      memo: [
        [T("#Afinidade:", "#Afinidad:"), "Kd", ">", T("50% dos sítios ocupados", "50% de los sitios ocupados")],
        [T("#Duração:", "#Duración:"), T("koff baixo", "koff bajo"), ">", T("residência longa", "residencia larga"), ">", T("resposta longa", "respuesta larga")],
        [T("Agonista inverso", "Agonista inverso"), ">", T("– atividade constitutiva", "– actividad constitutiva")],
        [T("Antagonista", "Antagonista"), ">", T("liga, não ativa", "se une, no activa"), ">", T("– agonista", "– agonista")]
      ],
      mapa: { c: T("Ligante|e receptor", "Ligando|y receptor"), r: [
        { t: T("Propriedades", "Propiedades"), f: [T("Afinidade (Kd)", "Afinidad (Kd)"), T("Eficácia", "Eficacia"), T("Tempo de residência", "Tiempo de residencia")] },
        { t: T("Tipos de ligante", "Tipos de ligando"), f: [T("Agonista e parcial", "Agonista y parcial"), T("Antagonista", "Antagonista"), T("Agonista inverso", "Agonista inverso"), T("Sesgado e alostérico", "Sesgado y alostérico")] },
        { t: T("Receptor", "Receptor"), f: [T("Atividade constitutiva", "Actividad constitutiva"), T("Densidade no tecido", "Densidad en el tejido")] }
      ] },
      guiada: {
        q: T("Por que dois ligantes com a mesma Kd podem ter efeitos diferentes?", "¿Por qué dos ligandos con la misma Kd pueden tener efectos diferentes?"),
        dicas: [
          T("A Kd diz quanto ligante é preciso para ocupar metade dos receptores.", "La Kd dice cuánto ligando hace falta para ocupar la mitad de los receptores."),
          T("Pense em quanto tempo o ligante fica no receptor depois de se unir.", "Piensa cuánto tiempo permanece el ligando en el receptor después de unirse."),
          T("Qual constante descreve a saída do ligante do receptor?", "¿Qué constante describe la salida del ligando del receptor?")
        ],
        r: T(
          "A Kd não define a eficácia nem a duração da resposta. O que diferencia os ligantes é o tempo de residência, ligado ao koff: quanto mais o ligante fica unido, mais dura a resposta.",
          "La Kd no define la eficacia ni la duración de la respuesta. Lo que diferencia a los ligandos es el tiempo de residencia, ligado al koff: cuanto más permanece unido el ligando, más dura la respuesta."
        )
      },
      quiz: [
        { q: T("Dois ligantes têm a mesma Kd pelo mesmo receptor, mas um deles fica unido por mais tempo. O que isso muda?", "Dos ligandos tienen la misma Kd por el mismo receptor, pero uno de ellos permanece unido más tiempo. ¿Qué cambia?"),
          o: [
            T("O número de receptores do tecido", "El número de receptores del tejido"),
            T("A duração da resposta, pelo maior tempo de residência (menor koff)", "La duración de la respuesta, por el mayor tiempo de residencia (menor koff)"),
            T("Nada: com a mesma Kd o efeito biológico é igual", "Nada: con la misma Kd el efecto biológico es igual"),
            T("A Kd passa a ser menor", "La Kd pasa a ser menor")
          ], c: 1,
          e: T("A certa é a segunda: a duração da resposta acompanha o tempo de vida do complexo L-R (koff). A terceira é a tentadora, mas ligantes com a mesma Kd podem ter tempos de residência diferentes.", "La correcta es la segunda: la duración de la respuesta acompaña al tiempo de vida del complejo L-R (koff). La tercera es la tentadora, pero ligandos con la misma Kd pueden tener tiempos de residencia diferentes.") },
        { q: T("Qual alternativa descreve o agonista inverso?", "¿Qué alternativa describe al agonista inverso?"),
          o: [
            T("Produz resposta menor que a máxima, mesmo com todos os receptores ocupados", "Produce una respuesta menor que la máxima, aun con todos los receptores ocupados"),
            T("Liga em um sítio alostérico e modifica o efeito do agonista", "Se une a un sitio alostérico y modifica el efecto del agonista"),
            T("Reduz a atividade do receptor ao inibir a atividade constitutiva", "Reduce la actividad del receptor inhibiendo su actividad constitutiva"),
            T("Liga ao receptor sem ativá-lo e bloqueia o agonista", "Se une al receptor sin activarlo y bloquea al agonista")
          ], c: 2,
          e: T("A certa é a terceira. A primeira descreve o agonista parcial, a segunda o modulador alostérico e a quarta o antagonista.", "La correcta es la tercera. La primera describe al agonista parcial, la segunda al modulador alostérico y la cuarta al antagonista.") },
        { q: T("Dois tecidos recebem o mesmo ligante, com a mesma afinidade. Um deles tem muito mais receptores. O que se espera?", "Dos tejidos reciben el mismo ligando, con la misma afinidad. Uno de ellos tiene muchos más receptores. ¿Qué se espera?"),
          o: [
            T("Resposta maior no tecido com mais receptores", "Respuesta mayor en el tejido con más receptores"),
            T("Resposta igual, porque a afinidade é igual", "Respuesta igual, porque la afinidad es igual"),
            T("Resposta menor no tecido com mais receptores", "Respuesta menor en el tejido con más receptores"),
            T("A resposta depende só da Kd", "La respuesta depende solo de la Kd")
          ], c: 0, d: 1,
          e: T("A certa é a primeira: a capacidade do tecido de responder depende da densidade de receptores e da afinidade. A segunda é a tentadora, porque ignora a densidade.", "La correcta es la primera: la capacidad del tejido de responder depende de la densidad de receptores y de la afinidad. La segunda es la tentadora, porque ignora la densidad.") }
      ],
      termos: [
        ["ligante", "ligando"], ["tempo de residência", "tiempo de residencia"], ["agonista parcial", "agonista parcial"],
        ["modulador alostérico", "modulador alostérico"], ["dessensibilização", "desensibilización"]
      ],
      erro: T("Confundir afinidade com eficácia, ou ligar o tempo de residência à constante de associação (kon) em vez de koff.", "Confundir afinidad con eficacia, o ligar el tiempo de residencia a la constante de asociación (kon) en lugar de koff.")
    },
    {
      id: "gprot", n: "4.2",
      nome: T("Proteína G e segundos mensageiros", "Proteína G y segundos mensajeros"),
      curto: T("Proteína G", "Proteína G"),
      sub: T("Ativação, AMPc e PKA, fosfolipase C e β-arrestina", "Activación, AMPc y PKA, fosfolipasa C y β-arrestina"),
      estudado: "2026-12-01",
      figuras: ["protG"],
      aviso: T(
        "A afirmação 9 do Taller diz troca de GTP por GDP, e o slide diz troca de GDP por GTP na Gα. Confirmar com o professor. O pareamento IP3 com cálcio e DAG com PKC vem da figura do slide e do conhecimento geral. Confirmar com o professor.",
        "La afirmación 9 del Taller dice intercambio de GTP por GDP, y la diapositiva dice intercambio de GDP por GTP en la Gα. Confirmar con el profesor. El apareamiento IP3 con calcio y DAG con PKC viene de la figura de la diapositiva y del conocimiento general. Confirmar con el profesor."
      ),
      chave: T(
        "O ligante ativa o receptor, a Gα troca GDP por GTP e se solta de βγ, e a Gα liga o efetor: a adenilato ciclase forma AMPc, e a fosfolipase C forma IP3 e DAG.",
        "El ligando activa el receptor, la Gα intercambia GDP por GTP y se separa de βγ, y la Gα une al efector: la adenilato ciclasa forma AMPc, y la fosfolipasa C forma IP3 y DAG."
      ),
      resumo: [
        [T("Receptor acoplado a proteína G (RAPG)", "Receptor acoplado a proteína G (RAPG)"), [
          T("O RAPG tem 7 domínios transmembrana.", "El RAPG tiene 7 dominios transmembrana."),
          T("A proteína G tem 3 subunidades: α, β e γ.", "La proteína G tiene 3 subunidades: α, β y γ."),
          T("Quando o ligante se une ao receptor, a proteína G se ativa: há troca de GDP por GTP e a subunidade α se separa do dímero βγ.", "Cuando el ligando se une al receptor, la proteína G se activa: hay intercambio de GDP por GTP y la subunidad α se separa del dímero βγ."),
          T("A Gα se liga a outra proteína, o efetor, e transmite o sinal.", "La Gα se une a otra proteína, el efector, y transmite la señal.")
        ]],
        [T("Via da adenilato ciclase", "Vía de la adenilato ciclasa"), [
          T("A Gs estimula a adenilato ciclase e a Gi inibe.", "La Gs estimula la adenilato ciclasa y la Gi inhibe."),
          T("A Gα de Gs vai até a adenilato ciclase e a ativa. Ela forma AMPc.", "La Gα de Gs va hasta la adenilato ciclasa y la activa. Ella forma AMPc."),
          T("O AMPc se liga às subunidades reguladoras da PKA e libera as catalíticas. A PKA ativa fosforila Ser e Thr de proteínas-alvo.", "El AMPc se une a las subunidades reguladoras de la PKA y libera las catalíticas. La PKA activa fosforila Ser y Thr de proteínas diana."),
          T("O AMPc é degradado e isso inibe a PKA. O efeito da cascata é amplificar o sinal hormonal em várias ordens de magnitude.", "El AMPc es degradado y eso inhibe la PKA. El efecto de la cascada es amplificar la señal hormonal en varios órdenes de magnitud."),
          T("Exemplos que usam AMPc: glucagon e adrenalina. A somatostatina age por Gi e contraria o glucagon (Gs).", "Ejemplos que usan AMPc: glucagón y adrenalina. La somatostatina actúa por Gi y contrarresta al glucagón (Gs).")
        ]],
        [T("Via da fosfolipase C", "Vía de la fosfolipasa C"), [
          T("Os dois segundos mensageiros são IP3 e DAG.", "Los dos segundos mensajeros son IP3 y DAG."),
          T("Um deles mobiliza Ca++ do retículo endoplasmático. O outro ativa a proteína quinase C (PKC).", "Uno de ellos moviliza Ca++ del retículo endoplásmico. El otro activa la proteína quinasa C (PKC)."),
          T("Pareamento (conhecimento geral): IP3 libera cálcio do RE e DAG ativa a PKC.", "Apareamiento (conocimiento general): IP3 libera calcio del RE y DAG activa la PKC.")
        ]],
        [T("Fim do sinal e dessensibilização", "Fin de la señal y desensibilización"), [
          T("A Gα tem atividade GTPase intrínseca, que hidrolisa o GTP em GDP e Pi. É assim que a proteína G se desativa.", "La Gα tiene actividad GTPasa intrínseca, que hidroliza el GTP a GDP y Pi. Así se desactiva la proteína G."),
          T("A Gα unida a GDP volta a se associar com βγ.", "La Gα unida a GDP vuelve a asociarse con βγ."),
          T("Para dessensibilizar, as GRKs fosforilam o receptor e a β-arrestina se liga a ele.", "Para desensibilizar, las GRK fosforilan el receptor y la β-arrestina se une a él."),
          T("A β-arrestina atrai AP2 e clatrina, que formam vesículas. Isso leva à endocitose do receptor.", "La β-arrestina atrae AP2 y clatrina, que forman vesículas. Eso lleva a la endocitosis del receptor.")
        ]],
        [T("Glucagon e autofosforilação em Tyr", "Glucagón y autofosforilación en Tyr"), [
          T("O glucagon aparece na lista de sinais que usam AMPc, ou seja, age por RAPG.", "El glucagón aparece en la lista de señales que usan AMPc, es decir, actúa por RAPG."),
          T("A autofosforilação em Tyr com atividade de Tyr quinase é do receptor de insulina, um receptor com atividade enzimática.", "La autofosforilación en Tyr con actividad de Tyr quinasa es del receptor de insulina, un receptor con actividad enzimática.")
        ]]
      ],
      memo: [
        ["Gs", ">", T("+ adenilato ciclase", "+ adenilato ciclasa"), ">", "AMPc", ">", "PKA"],
        ["Gi", ">", T("– adenilato ciclase", "– adenilato ciclasa")],
        [T("Fosfolipase C", "Fosfolipasa C"), ">", "IP3", T("e", "y"), "DAG"],
        ["GDP", ">", "GTP", ">", T("Gα ativa", "Gα activa"), ">", T("GTPase", "GTPasa"), ">", T("Gα inativa", "Gα inactiva")]
      ],
      mapa: { c: T("Proteína G|e mensageiros", "Proteína G|y mensajeros"), r: [
        { t: T("Ativação", "Activación"), f: [T("Troca GDP por GTP", "Cambio GDP por GTP"), T("Gα separa de βγ", "Gα se separa de βγ"), T("Gα liga o efetor", "Gα une al efector")] },
        { t: T("Via do AMPc", "Vía del AMPc"), f: [T("Gs estimula, Gi inibe", "Gs estimula, Gi inhibe"), T("Adenilato ciclase forma AMPc", "Adenilato ciclasa forma AMPc"), T("PKA fosforila Ser e Thr", "PKA fosforila Ser y Thr")] },
        { t: T("Via da PLC", "Vía de la PLC"), f: [T("IP3 e DAG", "IP3 y DAG"), T("Ca++ do RE", "Ca++ del RE"), T("PKC", "PKC")] },
        { t: T("Fim do sinal", "Fin de la señal"), f: [T("GTPase da Gα", "GTPasa de la Gα"), T("GRK e β-arrestina", "GRK y β-arrestina"), T("Endocitose", "Endocitosis")] }
      ] },
      guiada: {
        q: T("Por que a Gα volta ao estado inativo?", "¿Por qué la Gα vuelve al estado inactivo?"),
        dicas: [
          T("Na forma ativa, a Gα está unida a GTP.", "En la forma activa, la Gα está unida a GTP."),
          T("A própria Gα tem uma atividade enzimática intrínseca.", "La propia Gα tiene una actividad enzimática intrínseca."),
          T("O que acontece com o GTP quando ela o hidrolisa?", "¿Qué ocurre con el GTP cuando ella lo hidroliza?")
        ],
        r: T(
          "A Gα tem atividade GTPase intrínseca e hidrolisa o GTP em GDP e Pi. A Gα unida a GDP volta a se associar com βγ.",
          "La Gα tiene actividad GTPasa intrínseca e hidroliza el GTP a GDP y Pi. La Gα unida a GDP vuelve a asociarse con βγ."
        )
      },
      quiz: [
        { q: T("O que acontece com a proteína G quando o receptor é ativado?", "¿Qué ocurre con la proteína G cuando el receptor se activa?"),
          o: [
            T("A Gα troca GTP por GDP e continua ligada a βγ", "La Gα cambia GTP por GDP y sigue unida a βγ"),
            T("A Gα troca GDP por GTP e se separa do dímero βγ", "La Gα cambia GDP por GTP y se separa del dímero βγ"),
            T("O dímero βγ troca GDP por GTP e ativa a adenilato ciclase", "El dímero βγ cambia GDP por GTP y activa la adenilato ciclasa"),
            T("A proteína G inteira é hidrolisada", "La proteína G entera es hidrolizada")
          ], c: 1,
          e: T("A certa é a segunda: troca de GDP por GTP e separação de α e βγ. A primeira é a tentadora, porque inverte a troca e mantém tudo unido. A terceira erra a subunidade: quem se liga ao efetor é a Gα.", "La correcta es la segunda: cambio de GDP por GTP y separación de α y βγ. La primera es la tentadora, porque invierte el cambio y mantiene todo unido. La tercera se equivoca de subunidad: quien se une al efector es la Gα.") },
        { q: T("Quais são os dois segundos mensageiros da via da fosfolipase C?", "¿Cuáles son los dos segundos mensajeros de la vía de la fosfolipasa C?"),
          o: [
            T("AMPc e PKA", "AMPc y PKA"),
            T("PIP3 e Akt", "PIP3 y Akt"),
            T("AMPc e GMPc", "AMPc y GMPc"),
            T("IP3 e DAG", "IP3 y DAG")
          ], c: 3,
          e: T("A certa é a quarta. AMPc e PKA são da via da adenilato ciclase, a tentadora. PIP3 e Akt são da via da PI3K, do receptor de insulina.", "La correcta es la cuarta. AMPc y PKA son de la vía de la adenilato ciclasa, la tentadora. PIP3 y Akt son de la vía de la PI3K, del receptor de insulina.") },
        { q: T("Uma mutação inibe a atividade GTPase da Gα de Gq. O que se espera na via da fosfolipase C?", "Una mutación inhibe la actividad GTPasa de la Gα de Gq. ¿Qué se espera en la vía de la fosfolipasa C?"),
          o: [
            T("A Gα fica ativa por mais tempo, com mais IP3 e mais cálcio", "La Gα queda activa por más tiempo, con más IP3 y más calcio"),
            T("Menos IP3 e menos cálcio", "Menos IP3 y menos calcio"),
            T("Nenhuma mudança, porque a GTPase não participa", "Ningún cambio, porque la GTPasa no participa"),
            T("Ativação da PKA pelo AMPc", "Activación de la PKA por el AMPc")
          ], c: 0, d: 1,
          e: T("A certa é a primeira: a proteína G se desativa por hidrólise do GTP, então sem a GTPase ela segue ativa (dedução a partir do slide). A segunda é a tentadora, mas inverte o efeito.", "La correcta es la primera: la proteína G se desactiva por hidrólisis del GTP, entonces sin la GTPasa sigue activa (deducción a partir de la diapositiva). La segunda es la tentadora, pero invierte el efecto.") }
      ],
      termos: [
        ["adenilato ciclase", "adenilato ciclasa"], ["fosfolipase C", "fosfolipasa C"], ["segundo mensageiro", "segundo mensajero"],
        ["cálcio", "calcio"], ["endocitose", "endocitosis"]
      ],
      erro: T("Achar que a βγ ativa a adenilato ciclase (é a Gα), ou que o IP3 ativa a PKC.", "Creer que la βγ activa la adenilato ciclasa (es la Gα), o que el IP3 activa la PKC.")
    }
  ];

  const cartoes = [
    ["ligante", 0, T("O que é atividade constitutiva de um receptor?", "¿Qué es la actividad constitutiva de un receptor?"), T("O receptor produz resposta biológica sem ligante unido. Um agonista inverso pode bloqueá-la.", "El receptor produce respuesta biológica sin ligando unido. Un agonista inverso puede bloquearla.")],
    ["ligante", 1, T("Maior afinidade significa maior eficácia?", "¿Mayor afinidad significa mayor eficacia?"), T("Não. Afinidade é formar o complexo L-R. Eficácia é gerar resposta depois de se unir.", "No. Afinidad es formar el complejo L-R. Eficacia es generar respuesta después de unirse.")],
    ["ligante", 1, T("O que o agonista inverso faz?", "¿Qué hace el agonista inverso?"), T("Reduz a atividade do receptor ao inibir a atividade constitutiva. Resposta menor que a máxima é o agonista parcial.", "Reduce la actividad del receptor inhibiendo su actividad constitutiva. Respuesta menor que la máxima es el agonista parcial.")],
    ["ligante", 0, T("O que é um ligante sesgado (biased)?", "¿Qué es un ligando sesgado (biased)?"), T("O que ativa seletivamente algumas vias, e não todas as que o agonista natural ativa.", "El que activa selectivamente algunas vías, y no todas las que activa el agonista natural.")],
    ["ligante", 0, T("O que é Kd?", "¿Qué es la Kd?"), T("A concentração de ligante necessária para ocupar 50% dos sítios no equilíbrio. Não é a concentração de receptores.", "La concentración de ligando necesaria para ocupar el 50% de los sitios en el equilibrio. No es la concentración de receptores.")],
    ["ligante", 1, T("O tempo de residência se liga a kon ou a koff?", "¿El tiempo de residencia se liga a kon o a koff?"), T("A koff, a constante de dissociação. Mais tempo unido, mais dura a resposta.", "A koff, la constante de disociación. Más tiempo unido, más dura la respuesta.")],
    ["ligante", 1, T("A resposta de um tecido depende da densidade de receptores?", "¿La respuesta de un tejido depende de la densidad de receptores?"), T("Sim. Depende da densidade de receptores e da afinidade do ligante.", "Sí. Depende de la densidad de receptores y de la afinidad del ligando.")],
    ["ligante", 0, T("O que faz um antagonista?", "¿Qué hace un antagonista?"), T("Liga ao receptor sem ativá-lo e bloqueia a ligação do agonista e do agonista inverso.", "Se une al receptor sin activarlo y bloquea la unión del agonista y del agonista inverso.")],

    ["gprot", 0, T("O que acontece com a proteína G quando o ligante se une ao RAPG?", "¿Qué ocurre con la proteína G cuando el ligando se une al RAPG?"), T("A Gα troca GDP por GTP e se separa do dímero βγ.", "La Gα cambia GDP por GTP y se separa del dímero βγ.")],
    ["gprot", 0, T("Qual subunidade ativa a adenilato ciclase?", "¿Qué subunidad activa la adenilato ciclasa?"), T("A Gα de Gs, não o dímero βγ.", "La Gα de Gs, no el dímero βγ.")],
    ["gprot", 0, T("O que a adenilato ciclase forma e o que o AMPc ativa?", "¿Qué forma la adenilato ciclasa y qué activa el AMPc?"), T("Forma AMPc, que ativa a PKA. Ela fosforila Ser e Thr de proteínas-alvo.", "Forma AMPc, que activa la PKA. Ella fosforila Ser y Thr de proteínas diana.")],
    ["gprot", 0, T("Quais são os dois segundos mensageiros da via da fosfolipase C?", "¿Cuáles son los dos segundos mensajeros de la vía de la fosfolipasa C?"), T("IP3 e DAG. O IP3 libera Ca++ do RE e o DAG ativa a PKC (pareamento: figura do slide e conhecimento geral).", "IP3 y DAG. El IP3 libera Ca++ del RE y el DAG activa la PKC (apareamiento: figura de la diapositiva y conocimiento general).")],
    ["gprot", 0, T("Como a proteína G é desativada?", "¿Cómo se desactiva la proteína G?"), T("A Gα hidrolisa o GTP em GDP e Pi pela atividade GTPase intrínseca e volta a se associar com βγ.", "La Gα hidroliza el GTP a GDP y Pi por su actividad GTPasa intrínseca y vuelve a asociarse con βγ.")],
    ["gprot", 0, T("Qual o papel da β-arrestina?", "¿Cuál es el papel de la β-arrestina?"), T("Dessensibiliza: as GRKs fosforilam o receptor, a β-arrestina se une e atrai AP2 e clatrina, levando à endocitose.", "Desensibiliza: las GRK fosforilan el receptor, la β-arrestina se une y atrae AP2 y clatrina, llevando a la endocitosis.")],
    ["gprot", 0, T("O receptor de glucagon se autofosforila em Tyr?", "¿El receptor de glucagón se autofosforila en Tyr?"), T("Não. O glucagon age por AMPc (RAPG). A autofosforilação em Tyr é do receptor de insulina.", "No. El glucagón actúa por AMPc (RAPG). La autofosforilación en Tyr es del receptor de insulina.")]
  ];

  return {
    figuras, cartoes,
    unidade: {
      id: "transducao",
      nome: T("Transdução de sinais", "Transducción de señales"),
      curto: T("Transdução", "Transducción"),
      fonte: "Slides Transducción de señales 2026 e Taller Transducción",
      temas,
      pendentes: [
        T("Receptores com atividade enzimática: insulina, PI3K e Akt, eritropoetina (JAK), guanilil ciclase", "Receptores con actividad enzimática: insulina, PI3K y Akt, eritropoyetina (JAK), guanilil ciclasa"),
        T("Receptores intracelulares e tamoxifeno", "Receptores intracelulares y tamoxifeno"),
        T("Taller: afirmações 16 a 27 e exercícios 1 a 5", "Taller: afirmaciones 16 a 27 y ejercicios 1 a 5")
      ],
      nota: null
    }
  };
});
