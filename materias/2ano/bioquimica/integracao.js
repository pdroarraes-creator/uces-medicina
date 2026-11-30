window.registrarUnidade("bioquimica", "integracao", 9, (T, U, H) => {
  /* Unidade 9 do programa: Integração metabólica. Montada em 30/11/2026 a partir do taller de integração metabólica
     e da conversa de estudo. Sem figuras nesta primeira versão (só texto, cartões e quiz). */
  const figuras = {};
  const AV = T("Montado em 30/11/2026 a partir do taller de integração metabólica e da conversa de estudo. As respostas seguem o raciocínio da aula e ainda não foram conferidas com o gabarito. Confira com o livro e com o material da aula.",
    "Armado el 30/11/2026 a partir del taller de integración metabólica y de la conversación de estudio. Las respuestas siguen el razonamiento de la clase y todavía no se verificaron con el gabarito. Verificá con el libro y con el material de la clase.");

  const temas = [
    { id: "pos", n: "9.1", nome: T("Depois de comer: estado alimentado", "Después de comer: estado alimentado"), curto: T("Pós-ingesta", "Posingesta"),
      sub: T("Insulina alta, glucagon baixo: guardar glicose e gordura", "Insulina alta, glucagón bajo: guardar glucosa y grasa"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("Depois de comer, a insulina sobe e o glucagon cai: o corpo guarda (glicólise, glicogênese, lipogênese) e freia a gliconeogênese, a lipólise e a cetogênese.",
        "Después de comer, la insulina sube y el glucagón baja: el cuerpo guarda (glucólisis, glucogenogénesis, lipogénesis) y frena la gluconeogénesis, la lipólisis y la cetogénesis."),
      resumo: [
        [T("Hormônios e estado", "Hormonas y estado"), [
          T("Depois de uma refeição a glicose sobe no sangue, a insulina é liberada e o glucagon cai. É o estado anabólico: guardar, não gastar.", "Después de una comida la glucosa sube en sangre, se libera insulina y el glucagón baja. Es el estado anabólico: guardar, no gastar."),
          T("Comparação: a despensa depois da feira. A insulina avisa 'chegou comida, guarde'; o glucagon é o aviso de 'abra a despensa'.", "Comparación: la despensa después de la compra. La insulina avisa 'llegó comida, guardá'; el glucagón es el aviso de 'abrí la despensa'.")]],
        [T("Fígado", "Hígado"), [
          T("Repõe o glicogênio: a insulina ativa a glicogênio sintase (por desfosforilação) e a glicogênese sobe. A glicogenólise é do jejum.", "Repone el glucógeno: la insulina activa la glucógeno sintasa (por desfosforilación) y la glucogenogénesis sube. La glucogenólisis es del ayuno."),
          T("A glicólise sobe (a glicoquinase capta a glicose) e o excesso vira gordura pela lipogênese.", "La glucólisis sube (la glucoquinasa capta la glucosa) y el exceso se convierte en grasa por la lipogénesis."),
          T("A gliconeogênese cai: a PEPCK diminui, porque a glicose já chega pronta. Comparação: se o pão já veio do fornecedor, o padeiro desliga o forno.", "La gluconeogénesis baja: la PEPCK disminuye, porque la glucosa ya llega lista. Comparación: si el pan ya llegó del proveedor, el panadero apaga el horno.")]],
        [T("Tecido adiposo", "Tejido adiposo"), [
          T("A insulina leva o GLUT4 à membrana e a glicose entra. A lipase lipoproteica retira ácidos graxos dos quilomícrons e das VLDL, e eles são reempacotados em triglicerídeo.", "La insulina lleva el GLUT4 a la membrana y la glucosa entra. La lipasa lipoproteica retira ácidos grasos de los quilomicrones y de las VLDL, y se reempaquetan en triglicérido."),
          T("A LHS (lipase hormônio-sensível) fica inibida e a lipólise cai. Resumo: esvazia menos, enche mais. Quem tira a caixa da prateleira é a LHS; quem descarrega a caixa do caminhão é a lipase lipoproteica.", "La LSH (lipasa sensible a hormonas) queda inhibida y la lipólisis baja. Resumen: vacía menos, llena más. Quien saca la caja del estante es la LSH; quien descarga la caja del camión es la lipasa lipoproteica."),
          T("Com pouca lipólise chega pouco ácido graxo ao fígado, e a cetogênese também cai.", "Con poca lipólisis llega poco ácido graso al hígado, y la cetogénesis también baja.")]],
        [T("Cérebro e hemácia; quilomícrons", "Cerebro y glóbulo rojo; quilomicrones"), [
          T("Cérebro: capta glicose pelo GLUT1 e GLUT3, tem mitocôndria e oxida até CO2 e água. Hemácia: sem mitocôndria, só faz glicólise e termina em lactato.", "Cerebro: capta glucosa por GLUT1 y GLUT3, tiene mitocondria y oxida hasta CO2 y agua. Glóbulo rojo: sin mitocondria, solo hace glucólisis y termina en lactato."),
          T("Quilomícrons sobem com a gordura da refeição. Depois de bolachas doces (quase só carboidrato) o que mais sobe é a glicose, então 'principalmente quilomícrons' tende a ser falso. Conhecimento geral: confirmar com o material da aula.", "Los quilomicrones suben con la grasa de la comida. Después de galletitas dulces (casi solo hidratos de carbono) lo que más sube es la glucosa, así que 'principalmente quilomicrones' tiende a ser falso. Conocimiento general: confirmar con el material de la clase.")]]
      ],
      memo: [
        [T("Insulina alta", "Insulina alta"), ">", T("glicogênio sintase liga", "glucógeno sintasa se activa"), ">", T("repõe glicogênio", "repone glucógeno")],
        [T("Insulina alta", "Insulina alta"), ">", "PEPCK ↓", ">", T("gliconeogênese cai", "gluconeogénesis baja")],
        [T("Insulina alta", "Insulina alta"), ">", "LHS ↓", ">", T("lipólise cai", "lipólisis baja")],
        [T("Cérebro", "Cerebro"), "=", T("glicose até CO2 e água", "glucosa hasta CO2 y agua")],
        [T("Hemácia", "Glóbulo rojo"), "=", T("sem mitocôndria: lactato", "sin mitocondria: lactato")]],
      mapa: { c: T("Depois de comer", "Después de comer"), r: [
        { t: T("Fígado", "Hígado"), f: [T("Repõe glicogênio", "Repone glucógeno"), T("Glicólise sobe", "Glucólisis sube"), T("Lipogênese sobe", "Lipogénesis sube"), T("Gliconeogênese cai", "Gluconeogénesis baja")] },
        { t: T("Adiposo", "Adiposo"), f: [T("GLUT4 na membrana", "GLUT4 en la membrana"), T("Lipase lipoproteica", "Lipasa lipoproteica"), T("LHS inibida", "LSH inhibida")] },
        { t: T("Músculo", "Músculo"), f: [T("GLUT4 na membrana", "GLUT4 en la membrana"), T("Guarda glicogênio", "Guarda glucógeno"), T("Faz glicólise", "Hace glucólisis")] },
        { t: T("Cérebro e hemácia", "Cerebro y glóbulo rojo"), f: [T("GLUT1 e GLUT3", "GLUT1 y GLUT3"), T("Cérebro: CO2", "Cerebro: CO2"), T("Hemácia: lactato", "Glóbulo rojo: lactato")] }] },
      guiada: { q: T("Por que a gliconeogênese cai depois de comer?", "¿Por qué baja la gluconeogénesis después de comer?"),
        dicas: [T("A insulina avisa para gastar ou para guardar?", "¿La insulina avisa para gastar o para guardar?"), T("Se a glicose já chegou pronta, o fígado precisa fabricar glicose nova?", "Si la glucosa ya llegó lista, ¿el hígado necesita fabricar glucosa nueva?")],
        r: T("A insulina alta (com glucagon baixo) reduz a PEPCK, e a gliconeogênese desce porque a glicose já vem da dieta. O fígado passa a guardar glicogênio e gordura.", "La insulina alta (con glucagón bajo) reduce la PEPCK, y la gluconeogénesis baja porque la glucosa ya viene de la dieta. El hígado pasa a guardar glucógeno y grasa.") },
      quiz: [
        { q: T("Um estudante fica 12 h sem comer e depois come um pacote de bolachas doces. Qual afirmação é verdadeira?", "Un estudiante pasa 12 h sin comer y luego come un paquete de galletitas dulces. ¿Qué afirmación es verdadera?"),
          o: [T("Repõem-se as reservas de glicogênio hepático", "Se reponen las reservas de glucógeno hepático"), T("Aumenta a taxa de gliconeogênese", "Aumenta la tasa de gluconeogénesis"), T("Aumenta o glucagon no sangue", "Aumenta el glucagón en sangre"), T("Cai a conversão de ácido graxo em triglicerídeo", "Cae la conversión de ácido graso en triglicérido")], c: 0,
          e: T("A insulina ativa a glicogênio sintase e repõe o glicogênio. A gliconeogênese cai, o glucagon cai e a conversão de ácido graxo em triglicerídeo sobe.", "La insulina activa la glucógeno sintasa y repone el glucógeno. La gluconeogénesis baja, el glucagón baja y la conversión de ácido graso en triglicérido sube."), d: 0 },
        { q: T("Depois de comer, até onde cada tecido oxida a glicose?", "Después de comer, ¿hasta dónde oxida la glucosa cada tejido?"),
          o: [T("Cérebro até CO2 e água; hemácia até lactato", "Cerebro hasta CO2 y agua; glóbulo rojo hasta lactato"), T("Cérebro até lactato; hemácia até CO2 e água", "Cerebro hasta lactato; glóbulo rojo hasta CO2 y agua"), T("Os dois até CO2 e água", "Los dos hasta CO2 y agua"), T("Os dois até lactato", "Los dos hasta lactato")], c: 0,
          e: T("O cérebro tem mitocôndria e vai até CO2 e água. A hemácia não tem mitocôndria e termina em lactato.", "El cerebro tiene mitocondria y llega hasta CO2 y agua. El glóbulo rojo no tiene mitocondria y termina en lactato."), d: 0 },
        { q: T("Depois de uma refeição, o que acontece com a LHS e com a lipase lipoproteica no tecido adiposo?", "Después de una comida, ¿qué pasa con la LSH y con la lipasa lipoproteica en el tejido adiposo?"),
          o: [T("LHS inibida e lipase lipoproteica ativa", "LSH inhibida y lipasa lipoproteica activa"), T("LHS ativa e lipase lipoproteica inibida", "LSH activa y lipasa lipoproteica inhibida"), T("As duas inibidas", "Las dos inhibidas"), T("As duas ativas", "Las dos activas")], c: 0,
          e: T("A insulina inibe a LHS (para de esvaziar o estoque) e favorece a lipase lipoproteica, que descarrega os ácidos graxos dos quilomícrons para guardar.", "La insulina inhibe la LSH (deja de vaciar el depósito) y favorece la lipasa lipoproteica, que descarga los ácidos grasos de los quilomicrones para guardarlos."), d: 1 }
      ],
      termos: [["glicogênese", "glucogenogénesis"], ["glicólise", "glucólisis"], ["lipase hormônio-sensível (LHS)", "lipasa sensible a hormonas (LSH)"], ["hemácia", "glóbulo rojo"]],
      erro: T("Dizer que depois de comer o fígado 'quebra glicogênio': ele guarda (glicogênese). Quebrar é no jejum. Lipogenólise não existe: guardar gordura é lipogênese.", "Decir que después de comer el hígado 'rompe glucógeno': lo guarda (glucogenogénesis). Romper es en el ayuno. Lipogenólisis no existe: guardar grasa es lipogénesis.") },

    { id: "piruvato", n: "9.2", nome: T("Destinos do piruvato e do acetil-CoA", "Destinos del piruvato y del acetil-CoA"), curto: T("Piruvato", "Piruvato"),
      sub: T("Macarrão, bife com salada e jejum", "Pastas, bife con ensalada y ayuno"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("O piruvato é uma encruzilhada: depois de carboidrato vira acetil-CoA (energia ou gordura); com pouca glicose vem dos aminoácidos e sobe para glicose; no jejum, o acetil-CoA da gordura poupa o piruvato para a gliconeogênese.",
        "El piruvato es una encrucijada: después de hidratos de carbono se vuelve acetil-CoA (energía o grasa); con poca glucosa viene de los aminoácidos y sube a glucosa; en el ayuno, el acetil-CoA de la grasa preserva el piruvato para la gluconeogénesis."),
      resumo: [
        [T("Prato de macarrão (muito carboidrato)", "Plato de pastas (muchos hidratos de carbono)"), [
          T("O piruvato nasce na glicólise (citosol) e entra na matriz da mitocôndria. A piruvato desidrogenase o transforma em acetil-CoA. Comparação: a massa passa para a sala do forno e sai como pão.", "El piruvato nace en la glucólisis (citosol) y entra en la matriz de la mitocondria. La piruvato deshidrogenasa lo transforma en acetil-CoA. Comparación: la masa pasa a la sala del horno y sale como pan."),
          T("Com energia sobrando o Krebs fica cheio: o acetil-CoA se junta ao oxalacetato e vira citrato, que sai para o citosol (o citrato é o 'passaporte' do acetil-CoA).", "Con energía de sobra el Krebs se llena: el acetil-CoA se une al oxalacetato y forma citrato, que sale al citosol (el citrato es el 'pasaporte' del acetil-CoA)."),
          T("No citosol a citrato liase desmonta o citrato em acetil-CoA e oxalacetato, e o acetil-CoA vai para a lipogênese. Destinos do piruvato: energia (Krebs), gordura (via citrato) ou oxalacetato (piruvato carboxilase).", "En el citosol la citrato liasa desarma el citrato en acetil-CoA y oxalacetato, y el acetil-CoA va a la lipogénesis. Destinos del piruvato: energía (Krebs), grasa (vía citrato) u oxalacetato (piruvato carboxilasa).")]],
        [T("A volta do oxalacetato", "La vuelta del oxalacetato"), [
          T("O oxalacetato não atravessa a membrana sozinho: no citosol vira malato (malato desidrogenase), o malato vira piruvato (enzima málica) e o piruvato volta à mitocôndria. Esse passo gera NADPH para a lipogênese. Conhecimento geral: o foco do taller é a citrato liase e a acetil-CoA carboxilase.", "El oxalacetato no atraviesa la membrana solo: en el citosol pasa a malato (malato deshidrogenasa), el malato pasa a piruvato (enzima málica) y el piruvato vuelve a la mitocondria. Este paso genera NADPH para la lipogénesis. Conocimiento general: el foco del taller es la citrato liasa y la acetil-CoA carboxilasa.")]],
        [T("Bife com salada (muita proteína)", "Bife con ensalada (mucha proteína)"), [
          T("Quase não chega glicose. O piruvato vem sobretudo dos aminoácidos (por exemplo, a alanina), e o fígado o desvia para a gliconeogênese: piruvato carboxilase, depois PEPCK, terminando em glicose.", "Casi no llega glucosa. El piruvato viene sobre todo de los aminoácidos (por ejemplo, la alanina), y el hígado lo desvía a la gluconeogénesis: piruvato carboxilasa, luego PEPCK, terminando en glucosa."),
          T("Linha de montagem: aminoácido (peça bruta), piruvato (peça semipronta), glicose (produto final).", "Línea de montaje: aminoácido (pieza en bruto), piruvato (pieza semiterminada), glucosa (producto final).")]],
        [T("Jejum", "Ayuno"), [
          T("O acetil-CoA do jejum vem da beta-oxidação dos ácidos graxos, não da glicogenólise.", "El acetil-CoA del ayuno viene de la beta-oxidación de los ácidos grasos, no de la glucogenólisis."),
          T("Esse acetil-CoA inibe a piruvato desidrogenase e ativa a piruvato carboxilase: o piruvato é poupado para virar glicose, em vez de ser queimado. É o sinal de 'já tem energia, economize o piruvato'.", "Este acetil-CoA inhibe la piruvato deshidrogenasa y activa la piruvato carboxilasa: el piruvato se preserva para convertirse en glucosa, en vez de quemarse. Es la señal de 'ya hay energía, ahorrá el piruvato'."),
          T("O acetil-CoA da gordura não volta a ser piruvato nem vira glicose (ácidos graxos de cadeia par): é estrada de mão única. A beta-oxidação dá acetil-CoA, não oxalacetato.", "El acetil-CoA de la grasa no vuelve a ser piruvato ni se convierte en glucosa (ácidos grasos de cadena par): es calle de una sola mano. La beta-oxidación da acetil-CoA, no oxalacetato.")]]
      ],
      memo: [
        [T("Macarrão", "Pastas"), ">", T("piruvato", "piruvato"), ">", "acetil-CoA", ">", T("citrato", "citrato"), ">", T("citrato liase", "citrato liasa"), ">", T("gordura", "grasa")],
        [T("Bife", "Bife"), ">", T("aminoácidos", "aminoácidos"), ">", T("piruvato", "piruvato"), ">", T("piruvato carboxilase", "piruvato carboxilasa"), ">", "PEPCK", ">", T("glicose", "glucosa")],
        [T("Jejum", "Ayuno"), ">", T("beta-oxidação", "beta-oxidación"), ">", "acetil-CoA", ">", T("PDH inibida e piruvato carboxilase ativa", "PDH inhibida y piruvato carboxilasa activa")]],
      mapa: { c: T("Piruvato", "Piruvato"), r: [
        { t: T("Macarrão", "Pastas"), f: [T("Vem da glicólise", "Viene de la glucólisis"), T("Vira acetil-CoA", "Se vuelve acetil-CoA"), T("Citrato sai", "El citrato sale"), T("Vira gordura", "Se vuelve grasa")] },
        { t: T("Bife", "Bife"), f: [T("Vem de aminoácidos", "Viene de aminoácidos"), T("Piruvato carboxilase", "Piruvato carboxilasa"), T("Termina em glicose", "Termina en glucosa")] },
        { t: T("Jejum", "Ayuno"), f: [T("Acetil-CoA da gordura", "Acetil-CoA de la grasa"), T("Inibe a PDH", "Inhibe la PDH"), T("Ativa piruvato carboxilase", "Activa piruvato carboxilasa")] },
        { t: T("Enzimas", "Enzimas"), f: [T("Piruvato desidrogenase", "Piruvato deshidrogenasa"), T("Citrato liase", "Citrato liasa"), "ACC", "PEPCK"] }] },
      guiada: { q: T("No jejum, por que o piruvato não é queimado?", "En el ayuno, ¿por qué no se quema el piruvato?"),
        dicas: [T("De onde vem o acetil-CoA no jejum?", "¿De dónde viene el acetil-CoA en el ayuno?"), T("O que o acetil-CoA faz com a piruvato desidrogenase e com a piruvato carboxilase?", "¿Qué hace el acetil-CoA con la piruvato deshidrogenasa y con la piruvato carboxilasa?")],
        r: T("No jejum o acetil-CoA vem da beta-oxidação e inibe a piruvato desidrogenase, ao mesmo tempo que ativa a piruvato carboxilase. O piruvato é poupado e sobe pela gliconeogênese até virar glicose, que o cérebro e as hemácias precisam.", "En el ayuno el acetil-CoA viene de la beta-oxidación e inhibe la piruvato deshidrogenasa, a la vez que activa la piruvato carboxilasa. El piruvato se preserva y sube por la gluconeogénesis hasta convertirse en glucosa, que el cerebro y los glóbulos rojos necesitan.") },
      quiz: [
        { q: T("Qual enzima desmonta o citrato no citosol e libera acetil-CoA para a lipogênese?", "¿Qué enzima desarma el citrato en el citosol y libera acetil-CoA para la lipogénesis?"),
          o: [T("Citrato liase", "Citrato liasa"), T("Oxalacetato desidrogenase", "Oxalacetato deshidrogenasa"), T("Acetil-CoA carboxilase", "Acetil-CoA carboxilasa"), "PEPCK"], c: 0,
          e: T("A citrato liase quebra o citrato em acetil-CoA e oxalacetato. A acetil-CoA carboxilase vem depois: transforma o acetil-CoA em malonil-CoA.", "La citrato liasa rompe el citrato en acetil-CoA y oxalacetato. La acetil-CoA carboxilasa viene después: transforma el acetil-CoA en malonil-CoA."), d: 0 },
        { q: T("No jejum, de onde vem o acetil-CoA que regula o destino do piruvato?", "En el ayuno, ¿de dónde viene el acetil-CoA que regula el destino del piruvato?"),
          o: [T("Da beta-oxidação dos ácidos graxos", "De la beta-oxidación de los ácidos grasos"), T("Da glicogenólise", "De la glucogenólisis"), T("Da glicólise", "De la glucólisis"), T("Da síntese de ácidos graxos", "De la síntesis de ácidos grasos")], c: 0,
          e: T("No jejum a energia vem da gordura: a beta-oxidação dá acetil-CoA, que poupa o piruvato para a gliconeogênese.", "En el ayuno la energía viene de la grasa: la beta-oxidación da acetil-CoA, que preserva el piruvato para la gluconeogénesis."), d: 0 },
        { q: T("Uma pessoa comeu só bife e salada, quase sem carboidrato. Qual é o principal destino do piruvato no fígado?", "Una persona comió solo bife y ensalada, casi sin hidratos de carbono. ¿Cuál es el principal destino del piruvato en el hígado?"),
          o: [T("Gliconeogênese, pela piruvato carboxilase e PEPCK", "Gluconeogénesis, por la piruvato carboxilasa y la PEPCK"), T("Lipogênese pelo citrato", "Lipogénesis por el citrato"), T("Glicogênese a partir da glicose da dieta", "Glucogenogénesis a partir de la glucosa de la dieta"), T("Beta-oxidação", "Beta-oxidación")], c: 0,
          e: T("Sem glicose na refeição, o piruvato (vindo dos aminoácidos) é desviado para fabricar glicose. A lipogênese é o destino do macarrão, não do bife.", "Sin glucosa en la comida, el piruvato (que viene de los aminoácidos) se desvía para fabricar glucosa. La lipogénesis es el destino de las pastas, no del bife."), d: 1 }
      ],
      termos: [["citrato liase", "citrato liasa"], ["piruvato carboxilase", "piruvato carboxilasa"], ["beta-oxidação", "beta-oxidación"]],
      erro: T("Dizer que o acetil-CoA do jejum vem da glicogenólise ou que ele volta a ser piruvato: ele vem da gordura (beta-oxidação) e não volta. E a enzima do citrato é a citrato liase, não 'oxalacetato desidrogenase'.", "Decir que el acetil-CoA del ayuno viene de la glucogenólisis o que vuelve a ser piruvato: viene de la grasa (beta-oxidación) y no vuelve. Y la enzima del citrato es la citrato liasa, no 'oxalacetato deshidrogenasa'.") },

    { id: "citrato", n: "9.3", nome: T("Citrato e malonil-CoA: as tabelas do taller", "Citrato y malonil-CoA: las tablas del taller"), curto: T("Citrato", "Citrato"),
      sub: T("Regulação coordenada de glicose e gordura", "Regulación coordinada de glucosa y grasa"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("O citrato alto diz 'estoque cheio': freia a glicólise (PFK-1) e ativa a ACC; o malonil-CoA que ela faz trava a CPT-1, para não queimar gordura enquanto se fabrica.",
        "El citrato alto dice 'depósito lleno': frena la glucólisis (PFK-1) y activa la ACC; el malonil-CoA que ella produce traba la CPT-1, para no quemar grasa mientras se fabrica."),
      resumo: [
        [T("Citrato como sinal", "Citrato como señal"), [
          T("Citrato alto significa energia sobrando. Ele inibe a fosfofrutoquinase-1 (PFK-1), então a glicólise freia, e ativa a acetil-CoA carboxilase (ACC). Carboidrato e lipídio se regulam juntos por um único sinal.", "Citrato alto significa energía de sobra. Inhibe la fosfofructoquinasa-1 (PFK-1), así que la glucólisis frena, y activa la acetil-CoA carboxilasa (ACC). Hidratos de carbono y lípidos se regulan juntos por una única señal."),
          T("Comparação: despensa cheia. Para de comprar (glicólise) e manda guardar o que sobrou (gordura).", "Comparación: despensa llena. Deja de comprar (glucólisis) y manda guardar lo que sobró (grasa).")]],
        [T("Malonil-CoA e CPT-1 (CAT I)", "Malonil-CoA y CPT-1 (CAT I)"), [
          T("O malonil-CoA, produto da ACC, inibe a CPT-1 (também chamada CAT I), a porta que leva ácidos graxos longos à mitocôndria. Sem entrada, não há beta-oxidação.", "El malonil-CoA, producto de la ACC, inhibe la CPT-1 (también llamada CAT I), la puerta que lleva ácidos grasos largos a la mitocondria. Sin entrada, no hay beta-oxidación."),
          T("Fabricar e queimar gordura ao mesmo tempo seria um ciclo fútil: gasto de energia à toa. A insulina aumenta o malonil-CoA; o glucagon e a adrenalina o reduzem e liberam a CPT-1.", "Fabricar y quemar grasa al mismo tiempo sería un ciclo fútil: gasto de energía en vano. La insulina aumenta el malonil-CoA; el glucagón y la adrenalina lo reducen y liberan la CPT-1."),
          T("Deficiência de CPT-1: os ácidos graxos não entram na mitocôndria, a beta-oxidação para, os corpos cetônicos ficam baixos ou indetectáveis (hipoglicemia hipocetósica) e podem se acumular triglicerídeos no fígado.", "Deficiencia de CPT-1: los ácidos grasos no entran en la mitocondria, la beta-oxidación se detiene, los cuerpos cetónicos quedan bajos o indetectables (hipoglucemia hipocetósica) y pueden acumularse triglicéridos en el hígado.")]],
        [T("Tabela: malonil-CoA, piruvato e citrato depois de comer", "Tabla: malonil-CoA, piruvato y citrato después de comer"), [
          T("Fígado e tecido adiposo: os três aumentam.", "Hígado y tejido adiposo: los tres aumentan."),
          T("Músculo: o piruvato aumenta; o malonil-CoA 'não muda' (não fabrica gordura em quantidade relevante); o citrato pode subir pouco. Conferir com o gabarito: o músculo tem uma forma própria da ACC.", "Músculo: el piruvato aumenta; el malonil-CoA 'no cambia' (no fabrica grasa en cantidad relevante); el citrato puede subir poco. Verificar con el gabarito: el músculo tiene una forma propia de la ACC."),
          T("Hemácia (sem mitocôndria): só o piruvato aumenta; citrato e malonil-CoA 'não ocorrem'.", "Glóbulo rojo (sin mitocondria): solo aumenta el piruvato; citrato y malonil-CoA 'no ocurren'.")]],
        [T("Tabela: enzimas depois de comer", "Tabla: enzimas después de comer"), [
          T("Fígado e adiposo: citrato liase aumenta, ACC aumenta, CAT (CPT-1) diminui, LHS diminui.", "Hígado y adiposo: citrato liasa aumenta, ACC aumenta, CAT (CPT-1) disminuye, LSH disminuye."),
          T("Músculo: citrato liase e ACC não mudam; CAT e LHS diminuem (prefere a glicose; a insulina inibe a LHS).", "Músculo: citrato liasa y ACC no cambian; CAT y LSH disminuyen (prefiere la glucosa; la insulina inhibe la LSH)."),
          T("SNC: as quatro sem mudança (vive de glicose; a gordura do cérebro é estrutural, não combustível). Hemácia: 'não ocorre'. Conferir com o gabarito se pede 'não muda' ou 'não ocorre' no SNC.", "SNC: las cuatro sin cambio (vive de glucosa; la grasa del cerebro es estructural, no combustible). Glóbulo rojo: 'no ocurre'. Verificar con el gabarito si pide 'no cambia' o 'no ocurre' en el SNC.")]]
      ],
      memo: [
        [T("Citrato alto", "Citrato alto"), ">", T("PFK-1 inibida", "PFK-1 inhibida"), ">", T("glicólise freia", "glucólisis frena")],
        [T("Citrato alto", "Citrato alto"), ">", T("ACC ativa", "ACC activa"), ">", "malonil-CoA ↑", ">", T("CPT-1 travada", "CPT-1 trabada")],
        [T("Insulina", "Insulina"), ">", "malonil-CoA ↑", ">", T("fabrica gordura, não queima", "fabrica grasa, no quema")]],
      mapa: { c: T("Citrato", "Citrato"), r: [
        { t: T("Sinal", "Señal"), f: [T("Energia sobrando", "Energía de sobra"), T("Estoque cheio", "Depósito lleno")] },
        { t: T("Glicose", "Glucosa"), f: [T("PFK-1 inibida", "PFK-1 inhibida"), T("Glicólise freia", "Glucólisis frena")] },
        { t: T("Gordura", "Grasa"), f: [T("ACC ativa", "ACC activa"), "Malonil-CoA ↑", T("Lipogênese", "Lipogénesis")] },
        { t: "CPT-1", f: [T("Travada pelo malonil-CoA", "Trabada por el malonil-CoA"), T("Sem beta-oxidação", "Sin beta-oxidación")] }] },
      guiada: { q: T("Por que o malonil-CoA trava a CPT-1 depois de comer?", "¿Por qué el malonil-CoA traba la CPT-1 después de comer?"),
        dicas: [T("Depois de comer, a célula fabrica ou queima gordura?", "Después de comer, ¿la célula fabrica o quema grasa?"), T("O que aconteceria se fabricasse e queimasse a mesma gordura ao mesmo tempo?", "¿Qué pasaría si fabricara y quemara la misma grasa al mismo tiempo?")],
        r: T("Depois de comer a célula fabrica gordura. O malonil-CoA, produto da ACC, trava a CPT-1 e impede a entrada de ácidos graxos na mitocôndria, evitando um ciclo fútil: fabricar e destruir a mesma coisa ao mesmo tempo.", "Después de comer la célula fabrica grasa. El malonil-CoA, producto de la ACC, traba la CPT-1 e impide la entrada de ácidos grasos en la mitocondria, evitando un ciclo fútil: fabricar y destruir lo mismo al mismo tiempo.") },
      quiz: [
        { q: T("O citrato alto no citosol faz o quê?", "¿Qué hace el citrato alto en el citosol?"),
          o: [T("Inibe a PFK-1 e ativa a ACC", "Inhibe la PFK-1 y activa la ACC"), T("Ativa a PFK-1 e inibe a ACC", "Activa la PFK-1 e inhibe la ACC"), T("Ativa a CPT-1", "Activa la CPT-1"), T("Inibe a citrato liase", "Inhibe la citrato liasa")], c: 0,
          e: T("Citrato alto é sinal de energia sobrando: freia a glicólise e liga a síntese de gordura.", "Citrato alto es señal de energía de sobra: frena la glucólisis y enciende la síntesis de grasa."), d: 0 },
        { q: T("Depois de comer, como ficam a CAT (CPT-1) e a ACC no fígado?", "Después de comer, ¿cómo quedan la CAT (CPT-1) y la ACC en el hígado?"),
          o: [T("CAT diminui e ACC aumenta", "CAT disminuye y ACC aumenta"), T("CAT aumenta e ACC aumenta", "CAT aumenta y ACC aumenta"), T("CAT diminui e ACC diminui", "CAT disminuye y ACC disminuye"), T("CAT aumenta e ACC diminui", "CAT aumenta y ACC disminuye")], c: 0,
          e: T("A ACC fabrica malonil-CoA, que trava a CPT-1: uma sobe, a outra cai.", "La ACC fabrica malonil-CoA, que traba la CPT-1: una sube, la otra baja."), d: 0 },
        { q: T("Na hemácia, depois de comer, qual conjunto está certo?", "En el glóbulo rojo, después de comer, ¿qué conjunto es correcto?"),
          o: [T("Só o piruvato aumenta; citrato e malonil-CoA não ocorrem", "Solo aumenta el piruvato; citrato y malonil-CoA no ocurren"), T("Os três aumentam", "Los tres aumentan"), T("O citrato aumenta e os outros não mudam", "El citrato aumenta y los otros no cambian"), T("Só o malonil-CoA aumenta", "Solo aumenta el malonil-CoA")], c: 0,
          e: T("Sem mitocôndria não há citrato mitocondrial nem acetil-CoA para exportar, então citrato e malonil-CoA não ocorrem. O piruvato aumenta porque a glicólise anda.", "Sin mitocondria no hay citrato mitocondrial ni acetil-CoA para exportar, así que citrato y malonil-CoA no ocurren. El piruvato aumenta porque la glucólisis funciona."), d: 1 },
        { q: T("Um paciente tem deficiência de CPT-1. O que se espera dos corpos cetônicos e da glicemia no jejum?", "Un paciente tiene deficiencia de CPT-1. ¿Qué se espera de los cuerpos cetónicos y de la glucemia en el ayuno?"),
          o: [T("Cetônicos baixos e hipoglicemia", "Cetónicos bajos e hipoglucemia"), T("Cetônicos altos e glicemia alta", "Cetónicos altos y glucemia alta"), T("Cetônicos altos e glicemia baixa", "Cetónicos altos y glucemia baja"), T("Tudo normal", "Todo normal")], c: 0,
          e: T("Sem entrada de ácidos graxos na mitocôndria não há beta-oxidação nem acetil-CoA para a cetogênese; o corpo depende só da glicose e a glicemia cai (hipoglicemia hipocetósica).", "Sin entrada de ácidos grasos en la mitocondria no hay beta-oxidación ni acetil-CoA para la cetogénesis; el cuerpo depende solo de la glucosa y la glucemia cae (hipoglucemia hipocetósica)."), d: 1 }
      ],
      termos: [["fosfofrutoquinase-1 (PFK-1)", "fosfofructoquinasa-1 (PFK-1)"], ["lipase hormônio-sensível (LHS)", "lipasa sensible a hormonas (LSH)"], ["acetil-CoA carboxilase", "acetil-CoA carboxilasa"]],
      erro: T("Dizer que a CAT 'aumenta no citosol' ou que o malonil-CoA entra na gliconeogênese. O malonil-CoA inibe a CPT-1 (CAT I), na membrana externa da mitocôndria, e só serve para a síntese de gordura; o que se acumula no citosol é o ácido graxo que não entra.", "Decir que la CAT 'aumenta en el citosol' o que el malonil-CoA entra en la gluconeogénesis. El malonil-CoA inhibe la CPT-1 (CAT I), en la membrana externa de la mitocondria, y solo sirve para la síntesis de grasa; lo que se acumula en el citosol es el ácido graso que no entra.") },

    { id: "nadh", n: "9.4", nome: T("A relação NADH/NAD", "La relación NADH/NAD"), curto: "NADH/NAD",
      sub: T("Quem precisa de NADH alto e quem precisa de NAD", "Quién necesita NADH alto y quién necesita NAD"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("A relação NADH/NAD alta combina com o jejum (beta-oxidação, Krebs, gliconeogênese); a baixa combina com a glicólise e a cadeia respiratória.",
        "La relación NADH/NAD alta combina con el ayuno (beta-oxidación, Krebs, gluconeogénesis); la baja combina con la glucólisis y la cadena respiratoria."),
      resumo: [
        [T("A van de entrega", "La camioneta de reparto"), [
          T("O NAD é uma van vazia que recebe hidrogênios e elétrons e vira NADH (van cheia). Oxidar é entregar hidrogênios: a glicose na glicólise, os ácidos graxos na beta-oxidação e os intermediários do Krebs enchem a van.", "El NAD es una camioneta vacía que recibe hidrógenos y electrones y se vuelve NADH (camioneta llena). Oxidar es entregar hidrógenos: la glucosa en la glucólisis, los ácidos grasos en la beta-oxidación y los intermediarios del Krebs llenan la camioneta."),
          T("A cadeia respiratória esvazia a van: o NADH entrega elétrons, vira NAD, e isso bombeia prótons que geram ATP.", "La cadena respiratoria vacía la camioneta: el NADH entrega electrones, se vuelve NAD, y eso bombea protones que generan ATP.")]],
        [T("Quem precisa de quê", "Quién necesita qué"), [
          T("Relação NADH/NAD alta: oxidação de ácidos graxos, ciclo de Krebs e gliconeogênese. A gliconeogênese consome NADH, mas só anda se houver muito NADH disponível.", "Relación NADH/NAD alta: oxidación de ácidos grasos, ciclo de Krebs y gluconeogénesis. La gluconeogénesis consume NADH, pero solo funciona si hay mucho NADH disponible."),
          T("Relação NADH/NAD baixa: glicólise (precisa de NAD livre para receber hidrogênios) e cadeia respiratória (descarrega o NADH).", "Relación NADH/NAD baja: glucólisis (necesita NAD libre para recibir hidrógenos) y cadena respiratoria (descarga el NADH).")]],
        [T("Regulação coordenada", "Regulación coordinada"), [
          T("Com NADH alto (jejum, gordura sendo queimada) a glicólise freia e a gliconeogênese é favorecida: um mesmo sinal desliga uma via e liga a outra. Beta-oxidação, Krebs e gliconeogênese sobem juntas.", "Con NADH alto (ayuno, grasa quemándose) la glucólisis frena y la gluconeogénesis se favorece: una misma señal apaga una vía y enciende la otra. Beta-oxidación, Krebs y gluconeogénesis suben juntas."),
          T("A relação alta anda junto com glucagon alto e insulina baixa. Com muita glicose sendo queimada, manda a insulina e a relação tende a ser baixa. É uma simplificação do taller.", "La relación alta va junto con glucagón alto e insulina baja. Con mucha glucosa quemándose, manda la insulina y la relación tiende a ser baja. Es una simplificación del taller.")]]
      ],
      memo: [
        [T("NADH/NAD alta", "NADH/NAD alta"), ">", T("beta-oxidação, Krebs, gliconeogênese", "beta-oxidación, Krebs, gluconeogénesis")],
        [T("NADH/NAD baixa", "NADH/NAD baja"), ">", T("glicólise e cadeia respiratória", "glucólisis y cadena respiratoria")],
        [T("Relação alta", "Relación alta"), ">", T("jejum e glucagon", "ayuno y glucagón")]],
      mapa: { c: "NADH/NAD", r: [
        { t: T("Alta", "Alta"), f: [T("Beta-oxidação", "Beta-oxidación"), "Krebs", T("Gliconeogênese", "Gluconeogénesis")] },
        { t: T("Baixa", "Baja"), f: [T("Glicólise", "Glucólisis"), T("Cadeia respiratória", "Cadena respiratoria")] },
        { t: T("Alta = jejum", "Alta = ayuno"), f: [T("Glucagon alto", "Glucagón alto"), T("Glicólise freia", "Glucólisis frena")] },
        { t: T("Baixa = comer", "Baja = comer"), f: [T("Insulina alta", "Insulina alta"), T("Glicólise anda", "Glucólisis funciona")] }] },
      guiada: { q: T("Por que a glicólise precisa de NADH/NAD baixa e a gliconeogênese de NADH/NAD alta?", "¿Por qué la glucólisis necesita NADH/NAD baja y la gluconeogénesis NADH/NAD alta?"),
        dicas: [T("A glicólise entrega ou recebe hidrogênios do NAD?", "¿La glucólisis entrega o recibe hidrógenos del NAD?"), T("E a gliconeogênese: produz ou consome NADH?", "¿Y la gluconeogénesis: produce o consume NADH?")],
        r: T("A glicólise oxida a glicose e entrega hidrogênios ao NAD, então precisa de muito NAD livre (relação baixa). A gliconeogênese consome NADH, então só anda com muito NADH disponível (relação alta).", "La glucólisis oxida la glucosa y entrega hidrógenos al NAD, así que necesita mucho NAD libre (relación baja). La gluconeogénesis consume NADH, así que solo funciona con mucho NADH disponible (relación alta).") },
      quiz: [
        { q: T("Qual via precisa de relação NADH/NAD baixa?", "¿Qué vía necesita relación NADH/NAD baja?"),
          o: [T("Glicólise", "Glucólisis"), T("Gliconeogênese", "Gluconeogénesis"), T("Beta-oxidação", "Beta-oxidación"), T("Ciclo de Krebs", "Ciclo de Krebs")], c: 0,
          e: T("A glicólise recebe NAD para entregar hidrogênios; as outras três enchem a van de NADH.", "La glucólisis recibe NAD para entregar hidrógenos; las otras tres llenan la camioneta de NADH."), d: 0 },
        { q: T("O que a cadeia respiratória faz com o NADH?", "¿Qué hace la cadena respiratoria con el NADH?"),
          o: [T("Descarrega: NADH vira NAD", "Descarga: el NADH pasa a NAD"), T("Carrega: NAD vira NADH", "Carga: el NAD pasa a NADH"), T("Não usa NADH", "No usa NADH"), T("Usa NADH só no jejum", "Usa NADH solo en el ayuno")], c: 0,
          e: T("O NADH entrega elétrons, vira NAD, e o fluxo bombeia prótons que geram ATP: a relação cai.", "El NADH entrega electrones, pasa a NAD, y el flujo bombea protones que generan ATP: la relación baja."), d: 0 },
        { q: T("No jejum, a relação NADH/NAD alta (pela beta-oxidação) tem qual efeito coordenado?", "En el ayuno, la relación NADH/NAD alta (por la beta-oxidación) tiene ¿qué efecto coordinado?"),
          o: [T("Freia a glicólise e favorece a gliconeogênese", "Frena la glucólisis y favorece la gluconeogénesis"), T("Ativa a glicólise e freia a gliconeogênese", "Activa la glucólisis y frena la gluconeogénesis"), T("Ativa a lipogênese", "Activa la lipogénesis"), T("Freia a beta-oxidação", "Frena la beta-oxidación")], c: 0,
          e: T("Um mesmo sinal desliga a glicólise (que precisa de NAD) e liga a gliconeogênese (que precisa de NADH).", "Una misma señal apaga la glucólisis (que necesita NAD) y enciende la gluconeogénesis (que necesita NADH)."), d: 1 }
      ],
      termos: [["relação NADH/NAD", "relación NADH/NAD"], ["cadeia respiratória", "cadena respiratoria"], ["oxidação", "oxidación"]],
      erro: T("Concluir que a gliconeogênese, por consumir NADH, acontece com a relação baixa: ela só anda com NADH alto (jejum).", "Concluir que la gluconeogénesis, por consumir NADH, ocurre con la relación baja: solo funciona con NADH alto (ayuno).") },

    { id: "jejum", n: "9.5", nome: T("Jejum curto, prolongado e inanição", "Ayuno corto, prolongado e inanición"), curto: T("Jejum", "Ayuno"),
      sub: T("Vias e enzimas em cada fase", "Vías y enzimas en cada fase"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("Jejum curto: a glicogenólise paga a conta e a gliconeogênese só aquece. Prolongado: gliconeogênese forte, lipólise, cetogênese e cetólise (o cérebro usa corpos cetônicos). Inanição: a gordura acaba e a proteólise assume.",
        "Ayuno corto: la glucogenólisis paga la cuenta y la gluconeogénesis solo calienta. Prolongado: gluconeogénesis fuerte, lipólisis, cetogénesis y cetólisis (el cerebro usa cuerpos cetónicos). Inanición: la grasa se agota y la proteólisis toma el relevo."),
      resumo: [
        [T("Jejum curto (5 a 7 h)", "Ayuno corto (5 a 7 h)"), [
          T("A insulina cai e o glucagon sobe. No fígado a glicogenólise sobe forte (glicogênio fosforilase), a gliconeogênese e a PEPCK sobem devagar e a lipogênese cai. Comparação: sacar da poupança antes de ir trabalhar.", "La insulina baja y el glucagón sube. En el hígado la glucogenólisis sube fuerte (glucógeno fosforilasa), la gluconeogénesis y la PEPCK suben despacio y la lipogénesis baja. Comparación: sacar de los ahorros antes de ir a trabajar."),
          T("O glucagon liga a PEPCK aumentando a transcrição do gene dela (receptor com proteína G, AMPc e PKA); por isso ela sobe devagar. A PEPCK (fosfoenolpiruvato carboxiquinase) transforma o oxalacetato em PEP, na gliconeogênese; não atua na glicogenólise.", "El glucagón enciende la PEPCK aumentando la transcripción de su gen (receptor con proteína G, AMPc y PKA); por eso sube despacio. La PEPCK (fosfoenolpiruvato carboxiquinasa) transforma el oxalacetato en PEP, en la gluconeogénesis; no actúa en la glucogenólisis."),
          T("Tecido adiposo: LHS e lipólise sobem, lipogênese cai. Músculo: glicogenólise e proteólise não mudam (o glicogênio do músculo é para uso próprio e só é gasto no exercício; sem glicose-6-fosfatase ele não solta glicose no sangue).", "Tejido adiposo: LSH y lipólisis suben, lipogénesis baja. Músculo: glucogenólisis y proteólisis no cambian (el glucógeno del músculo es para uso propio y solo se gasta en el ejercicio; sin glucosa-6-fosfatasa no libera glucosa a la sangre)."),
          T("Cetogênese: ainda quase não muda, porque há glicogênio. Conferir com o gabarito se a resposta é 'não muda' ou 'aumenta pouco'.", "Cetogénesis: todavía casi no cambia, porque hay glucógeno. Verificar con el gabarito si la respuesta es 'no cambia' o 'aumenta poco'.")]],
        [T("Glicogênio: a gangorra", "Glucógeno: el subibaja"), [
          T("No jejum o glucagon fosforila as duas enzimas: o fosfato liga a glicogênio fosforilase (abre o cofre) e desliga a glicogênio sintase (para de guardar). Depois de comer, a insulina tira os fosfatos e inverte. Assim as duas não brigam.", "En el ayuno el glucagón fosforila las dos enzimas: el fosfato enciende la glucógeno fosforilasa (abre la caja fuerte) y apaga la glucógeno sintasa (deja de guardar). Después de comer, la insulina quita los fosfatos e invierte. Así las dos no pelean."),
          T("A fosforilase usa fosfato inorgânico para quebrar o glicogênio e solta glicose-1-fosfato.", "La fosforilasa usa fosfato inorgánico para romper el glucógeno y libera glucosa-1-fosfato.")]],
        [T("Fontes de glicose nova", "Fuentes de glucosa nueva"), [
          T("Lactato (músculo em esforço e hemácias), aminoácidos (principalmente alanina) e glicerol (da lipólise). O glicerol entra mais adiante na via, sem passar pelo oxalacetato.", "Lactato (músculo en esfuerzo y glóbulos rojos), aminoácidos (principalmente alanina) y glicerol (de la lipólisis). El glicerol entra más adelante en la vía, sin pasar por el oxalacetato.")]],
        [T("Jejum prolongado e inanição", "Ayuno prolongado e inanición"), [
          T("Prolongado: o glicogênio do fígado acabou; gliconeogênese forte e lipólise alta; cetogênese e cetólise sobem e o cérebro passa a usar corpos cetônicos. Lipólise e cetogênese sobem juntas: mais ácido graxo no fígado, mais corpos cetônicos.", "Prolongado: el glucógeno del hígado se acabó; gluconeogénesis fuerte y lipólisis alta; cetogénesis y cetólisis suben y el cerebro pasa a usar cuerpos cetónicos. Lipólisis y cetogénesis suben juntas: más ácido graso en el hígado, más cuerpos cetónicos."),
          T("Inanição: a gordura se esgota e a proteólise em grande escala é o sinal. Os corpos cetônicos seguem altos enquanto houver gordura. Comparação: jejum curto queima a lenha; prolongado, os móveis e a gordura; inanição, o assoalho (proteína).", "Inanición: la grasa se agota y la proteólisis a gran escala es la señal. Los cuerpos cetónicos siguen altos mientras haya grasa. Comparación: ayuno corto quema la leña; prolongado, los muebles y la grasa; inanición, el piso (proteína)."),
          T("Fontes de energia: jejum curto, glicose e ácidos graxos; prolongado, glicose, ácidos graxos e aminoácidos; diabetes, glicose (que não entra) e corpos cetônicos.", "Fuentes de energía: ayuno corto, glucosa y ácidos grasos; prolongado, glucosa, ácidos grasos y aminoácidos; diabetes, glucosa (que no entra) y cuerpos cetónicos."),
          T("Jejum prolongado x diabetes sem insulina: o jejum é um estado controlado e fisiológico; na diabetes não controlada a produção de corpos cetônicos é excessiva e há risco de cetoacidose.", "Ayuno prolongado x diabetes sin insulina: el ayuno es un estado controlado y fisiológico; en la diabetes no controlada la producción de cuerpos cetónicos es excesiva y hay riesgo de cetoacidosis.")]]
      ],
      memo: [
        [T("Glucagon", "Glucagón"), ">", "AMPc", ">", "PKA", ">", T("fosforilase liga, sintase desliga", "fosforilasa se enciende, sintasa se apaga")],
        [T("Jejum curto", "Ayuno corto"), ">", T("glicogenólise forte, PEPCK devagar", "glucogenólisis fuerte, PEPCK despacio")],
        [T("Prolongado", "Prolongado"), ">", T("lipólise + cetogênese + cetólise", "lipólisis + cetogénesis + cetólisis")],
        [T("Inanição", "Inanición"), ">", T("gordura acaba", "la grasa se acaba"), ">", T("proteólise", "proteólisis")]],
      mapa: { c: T("Jejum", "Ayuno"), r: [
        { t: T("Curto", "Corto"), f: [T("Glicogenólise forte", "Glucogenólisis fuerte"), T("PEPCK devagar", "PEPCK despacio"), T("Cetogênese ainda não", "Cetogénesis todavía no")] },
        { t: T("Prolongado", "Prolongado"), f: [T("Gliconeogênese forte", "Gluconeogénesis fuerte"), T("Lipólise alta", "Lipólisis alta"), T("Cetogênese e cetólise", "Cetogénesis y cetólisis")] },
        { t: T("Inanição", "Inanición"), f: [T("Gordura acaba", "La grasa se acaba"), T("Proteólise", "Proteólisis")] },
        { t: T("Glicose nova", "Glucosa nueva"), f: [T("Lactato", "Lactato"), T("Aminoácidos", "Aminoácidos"), T("Glicerol", "Glicerol")] }] },
      guiada: { q: T("Por que no jejum curto a PEPCK sobe devagar e a glicogenólise sobe forte?", "¿Por qué en el ayuno corto la PEPCK sube despacio y la glucogenólisis sube fuerte?"),
        dicas: [T("O glucagon ativa uma enzima pronta ou liga o gene dela?", "¿El glucagón activa una enzima lista o enciende su gen?"), T("De onde vem a glicose nas primeiras horas: do estoque ou de fabricar?", "¿De dónde viene la glucosa en las primeras horas: del depósito o de fabricarla?")],
        r: T("A glicogenólise age por fosforilação de enzimas já prontas, então é rápida. A PEPCK depende de o glucagon aumentar a transcrição do gene, e isso leva tempo. Nas primeiras horas o glicogênio paga a conta.", "La glucogenólisis actúa por fosforilación de enzimas ya listas, así que es rápida. La PEPCK depende de que el glucagón aumente la transcripción del gen, y eso lleva tiempo. En las primeras horas el glucógeno paga la cuenta.") },
      quiz: [
        { q: T("No jejum, o fosfato do glucagon faz o quê com as enzimas do glicogênio?", "En el ayuno, ¿qué hace el fosfato del glucagón con las enzimas del glucógeno?"),
          o: [T("Liga a fosforilase e desliga a sintase", "Enciende la fosforilasa y apaga la sintasa"), T("Liga a sintase e desliga a fosforilase", "Enciende la sintasa y apaga la fosforilasa"), T("Liga as duas", "Enciende las dos"), T("Desliga as duas", "Apaga las dos")], c: 0,
          e: T("No jejum o glicogênio é quebrado, então a fosforilase liga e a sintase desliga. Depois de comer é o contrário.", "En el ayuno el glucógeno se rompe, así que la fosforilasa se enciende y la sintasa se apaga. Después de comer es al revés."), d: 0 },
        { q: T("Qual enzima da gliconeogênese o glucagon sobe pela transcrição do gene?", "¿Qué enzima de la gluconeogénesis sube el glucagón por la transcripción del gen?"),
          o: ["PEPCK", T("Glicogênio fosforilase", "Glucógeno fosforilasa"), T("Citrato liase", "Citrato liasa"), T("Acetil-CoA carboxilase", "Acetil-CoA carboxilasa")], c: 0,
          e: T("A PEPCK (fosfoenolpiruvato carboxiquinase) transforma o oxalacetato em PEP. A glicogênio fosforilase é da glicogenólise.", "La PEPCK (fosfoenolpiruvato carboxiquinasa) transforma el oxalacetato en PEP. La glucógeno fosforilasa es de la glucogenólisis."), d: 0 },
        { q: T("Qual é a grande novidade da inanição em relação ao jejum prolongado?", "¿Cuál es la gran novedad de la inanición respecto del ayuno prolongado?"),
          o: [T("Proteólise em grande escala, porque a gordura acaba", "Proteólisis a gran escala, porque la grasa se acaba"), T("Início da glicogenólise", "Inicio de la glucogenólisis"), T("Início da cetogênese", "Inicio de la cetogénesis"), T("Aumento da lipogênese", "Aumento de la lipogénesis")], c: 0,
          e: T("A ordem é glicogênio, depois gordura, depois proteína. A proteólise em grande escala marca a inanição avançada.", "El orden es glucógeno, luego grasa, luego proteína. La proteólisis a gran escala marca la inanición avanzada."), d: 1 }
      ],
      termos: [["jejum", "ayuno"], ["inanição", "inanición"], ["proteólise", "proteólisis"], ["glicogenólise", "glucogenólisis"]],
      erro: T("Misturar glucagon (hormônio) com glicogênio (estoque), ou dizer que a PEPCK atua na glicogenólise: ela é da gliconeogênese (oxalacetato em PEP); a enzima da glicogenólise é a glicogênio fosforilase. E o nome é carboxiquinase, não carboxilase.", "Mezclar glucagón (hormona) con glucógeno (depósito), o decir que la PEPCK actúa en la glucogenólisis: es de la gluconeogénesis (oxalacetato a PEP); la enzima de la glucogenólisis es la glucógeno fosforilasa. Y el nombre es carboxiquinasa, no carboxilasa.") },

    { id: "glut", n: "9.6", nome: T("Tecidos, insulina e curva de glicose", "Tejidos, insulina y curva de glucosa"), curto: "GLUT",
      sub: T("Quem depende da insulina e como a glicemia volta ao basal", "Quién depende de la insulina y cómo la glucemia vuelve a la basal"),
      aviso: AV,
      estudado: "2026-11-30", figuras: [],
      chave: T("Só músculo e tecido adiposo dependem da insulina (GLUT4); o fígado usa GLUT2 e o cérebro e a hemácia usam GLUT1 e GLUT3. Depois de comer, músculo, fígado e adiposo guardam a glicose e a glicemia volta ao basal.",
        "Solo músculo y tejido adiposo dependen de la insulina (GLUT4); el hígado usa GLUT2 y el cerebro y el glóbulo rojo usan GLUT1 y GLUT3. Después de comer, músculo, hígado y adiposo guardan la glucosa y la glucemia vuelve a la basal."),
      resumo: [
        [T("Quem depende da insulina", "Quién depende de la insulina"), [
          T("Dependentes: músculo e tecido adiposo, pelo GLUT4, que fica guardado dentro da célula e vai à membrana quando a insulina chama. Comparação: loja com a porta trancada; o GLUT4 é a porta e a insulina tem a chave.", "Dependientes: músculo y tejido adiposo, por el GLUT4, que está guardado dentro de la célula y va a la membrana cuando la insulina lo llama. Comparación: tienda con la puerta cerrada con llave; el GLUT4 es la puerta y la insulina tiene la llave."),
          T("Independentes: fígado (GLUT2, alta capacidade e baixa afinidade, trabalha com muita glicose), cérebro e hemácia (GLUT1 e GLUT3, alta afinidade, sempre abertos).", "Independientes: hígado (GLUT2, alta capacidad y baja afinidad, trabaja con mucha glucosa), cerebro y glóbulo rojo (GLUT1 y GLUT3, alta afinidad, siempre abiertos)."),
          T("O fígado não depende da insulina para captar glicose, mas depende dela para usá-la: a insulina ativa a glicoquinase e a glicogênio sintase.", "El hígado no depende de la insulina para captar glucosa, pero sí para usarla: la insulina activa la glucoquinasa y la glucógeno sintasa.")]],
        [T("Como a insulina age", "Cómo actúa la insulina"), [
          T("A insulina liga ao receptor da membrana e dispara uma cascata (com PI3K e PKB) que leva o GLUT4 à membrana. O GLUT4 é o próprio transportador que chega à membrana.", "La insulina se une al receptor de la membrana y dispara una cascada (con PI3K y PKB) que lleva el GLUT4 a la membrana. El GLUT4 es el propio transportador que llega a la membrana."),
          T("A PKB fosforila a GSK3 e a inativa; com a GSK3 inativa, a glicogênio sintase fica ativa e sintetiza glicogênio.", "La PKB fosforila la GSK3 y la inactiva; con la GSK3 inactiva, la glucógeno sintasa queda activa y sintetiza glucógeno."),
          T("Em ratos sem PI3K (KO), depois de comer a insulina não funciona: glicólise e lipogênese ficam diminuídas, e as vias de jejum se mantêm.", "En ratones sin PI3K (KO), después de comer la insulina no funciona: glucólisis y lipogénesis quedan disminuidas, y las vías de ayuno se mantienen.")]],
        [T("A curva de glicose depois de comer", "La curva de glucosa después de comer"), [
          T("A glicose sobe com a absorção, o pico dispara a insulina, ela cai e volta ao basal. Se cair demais, o glucagon entra.", "La glucosa sube con la absorción, el pico dispara la insulina, baja y vuelve a la basal. Si baja demasiado, entra el glucagón."),
          T("Quem tira glicose do sangue: o músculo (maior massa), o fígado (glicogênio) e o tecido adiposo (triglicerídeo). Fígado e músculo guardam glicogênio; o adiposo guarda triglicerídeo.", "Quién saca glucosa de la sangre: el músculo (mayor masa), el hígado (glucógeno) y el tejido adiposo (triglicérido). Hígado y músculo guardan glucógeno; el adiposo guarda triglicérido."),
          T("Os trechos A, B e C da curva do taller ainda não foram estudados.", "Los tramos A, B y C de la curva del taller todavía no se estudiaron.")]]
      ],
      memo: [
        [T("Insulina", "Insulina"), ">", T("receptor", "receptor"), ">", "PI3K e PKB", ">", T("GLUT4 na membrana", "GLUT4 en la membrana")],
        ["GLUT4", "=", T("músculo e adiposo (precisa de insulina)", "músculo y adiposo (necesita insulina)")],
        ["GLUT2", "=", T("fígado", "hígado")],
        [T("GLUT1 e GLUT3", "GLUT1 y GLUT3"), "=", T("cérebro e hemácia", "cerebro y glóbulo rojo")]],
      mapa: { c: T("Glicose e insulina", "Glucosa e insulina"), r: [
        { t: T("Dependentes", "Dependientes"), f: [T("Músculo", "Músculo"), T("Adiposo", "Adiposo"), "GLUT4"] },
        { t: T("Independentes", "Independientes"), f: [T("Fígado: GLUT2", "Hígado: GLUT2"), T("Cérebro: GLUT1 e 3", "Cerebro: GLUT1 y 3"), T("Hemácia: GLUT1", "Glóbulo rojo: GLUT1")] },
        { t: T("Cascata", "Cascada"), f: [T("Receptor", "Receptor"), "PI3K e PKB", T("GLUT4 na membrana", "GLUT4 en la membrana")] },
        { t: T("Onde guarda", "Dónde guarda"), f: [T("Músculo: glicogênio", "Músculo: glucógeno"), T("Fígado: glicogênio", "Hígado: glucógeno"), T("Adiposo: triglicerídeo", "Adiposo: triglicérido")] }] },
      guiada: { q: T("Por que o cérebro e a hemácia não usam o GLUT4?", "¿Por qué el cerebro y el glóbulo rojo no usan el GLUT4?"),
        dicas: [T("Eles dependem da glicose o tempo todo ou só depois de comer?", "¿Dependen de la glucosa todo el tiempo o solo después de comer?"), T("Que tipo de porta eles precisam: sempre aberta ou com chave?", "¿Qué tipo de puerta necesitan: siempre abierta o con llave?")],
        r: T("Cérebro e hemácia dependem da glicose o tempo todo, inclusive no jejum, então precisam de transportadores sempre abertos e de alta afinidade (GLUT1 e GLUT3). O GLUT4 só aparece na membrana com insulina, e eles ficariam sem glicose quando a insulina cai.", "Cerebro y glóbulo rojo dependen de la glucosa todo el tiempo, incluso en el ayuno, así que necesitan transportadores siempre abiertos y de alta afinidad (GLUT1 y GLUT3). El GLUT4 solo aparece en la membrana con insulina, y se quedarían sin glucosa cuando la insulina baja.") },
      quiz: [
        { q: T("Qual é o único transportador da lista que depende da insulina?", "¿Cuál es el único transportador de la lista que depende de la insulina?"),
          o: ["GLUT4", "GLUT1", "GLUT2", "GLUT3"], c: 0,
          e: T("O GLUT4 fica guardado na célula e só vai à membrana com insulina (músculo e adiposo).", "El GLUT4 está guardado en la célula y solo va a la membrana con insulina (músculo y adiposo)."), d: 0 },
        { q: T("Quais tecidos dependem da insulina para captar glicose?", "¿Qué tejidos dependen de la insulina para captar glucosa?"),
          o: [T("Músculo e tecido adiposo", "Músculo y tejido adiposo"), T("Fígado e cérebro", "Hígado y cerebro"), T("Hemácia e fígado", "Glóbulo rojo e hígado"), T("Cérebro e músculo", "Cerebro y músculo")], c: 0,
          e: T("Músculo e adiposo usam GLUT4. Fígado, cérebro e hemácia captam sem depender da insulina.", "Músculo y adiposo usan GLUT4. Hígado, cerebro y glóbulo rojo captan sin depender de la insulina."), d: 0 },
        { q: T("Uma mutação impede a insulina de levar o GLUT4 à membrana. Depois de comer, o que fica mais prejudicado?", "Una mutación impide que la insulina lleve el GLUT4 a la membrana. Después de comer, ¿qué queda más perjudicado?"),
          o: [T("A captação de glicose no músculo e no adiposo", "La captación de glucosa en el músculo y el adiposo"), T("A captação de glicose no cérebro", "La captación de glucosa en el cerebro"), T("A captação de glicose na hemácia", "La captación de glucosa en el glóbulo rojo"), T("A captação no fígado, que usa GLUT2", "La captación en el hígado, que usa GLUT2")], c: 0,
          e: T("O GLUT4 é o transportador de músculo e adiposo; cérebro e hemácia (GLUT1 e GLUT3) e o fígado (GLUT2) captam sem insulina. A glicemia fica alta depois de comer.", "El GLUT4 es el transportador de músculo y adiposo; cerebro y glóbulo rojo (GLUT1 y GLUT3) y el hígado (GLUT2) captan sin insulina. La glucemia queda alta después de comer."), d: 1 }
      ],
      termos: [["glicoquinase", "glucoquinasa"], ["cascata", "cascada"], ["ratos", "ratones"]],
      erro: T("Confundir o GLP-1 (hormônio do intestino que estimula a insulina) com o GLUT1 (transportador do cérebro e da hemácia), ou dizer que o GLUT4 'abre canais': ele é o transportador que chega à membrana.", "Confundir el GLP-1 (hormona del intestino que estimula la insulina) con el GLUT1 (transportador del cerebro y del glóbulo rojo), o decir que el GLUT4 'abre canales': es el transportador que llega a la membrana.") }
  ];

  const cartoes = [
    ["pos", 0, T("Depois de comer, insulina e glucagon: sobem ou caem?", "Después de comer, insulina y glucagón: ¿suben o bajan?"), T("A insulina sobe e o glucagon cai.", "La insulina sube y el glucagón baja.")],
    ["pos", 1, T("Depois de comer, o fígado faz glicogenólise ou glicogênese?", "Después de comer, ¿el hígado hace glucogenólisis o glucogenogénesis?"), T("Glicogênese: guarda glicogênio, com a glicogênio sintase ativa. Glicogenólise é no jejum.", "Glucogenogénesis: guarda glucógeno, con la glucógeno sintasa activa. La glucogenólisis es en el ayuno.")],
    ["pos", 0, T("Depois de comer, a gliconeogênese sobe ou cai? Por quê?", "Después de comer, ¿la gluconeogénesis sube o baja? ¿Por qué?"), T("Cai: a PEPCK diminui porque a glicose já chega pronta.", "Baja: la PEPCK disminuye porque la glucosa ya llega lista.")],
    ["pos", 1, T("Depois de comer, a conversão de ácido graxo em triglicerídeo sobe ou cai?", "Después de comer, ¿la conversión de ácido graso en triglicérido sube o baja?"), T("Sobe (lipogênese e reesterificação no adiposo). O que cai é a lipólise.", "Sube (lipogénesis y reesterificación en el adiposo). Lo que baja es la lipólisis.")],
    ["pos", 0, T("Cérebro x hemácia: até onde cada um oxida a glicose?", "Cerebro x glóbulo rojo: ¿hasta dónde oxida cada uno la glucosa?"), T("Cérebro: CO2 e água (tem mitocôndria). Hemácia: lactato (sem mitocôndria).", "Cerebro: CO2 y agua (tiene mitocondria). Glóbulo rojo: lactato (sin mitocondria).")],
    ["pos", 0, T("Qual enzima descarrega ácidos graxos dos quilomícrons no adiposo?", "¿Qué enzima descarga ácidos grasos de los quilomicrones en el adiposo?"), T("A lipase lipoproteica (não é a LHS).", "La lipasa lipoproteica (no es la LSH).")],
    ["pos", 1, T("Depois de comer, a LHS aumenta ou diminui?", "Después de comer, ¿la LSH aumenta o disminuye?"), T("Diminui: a insulina a inibe (esvazia menos o estoque).", "Disminuye: la insulina la inhibe (vacía menos el depósito).")],

    ["piruvato", 0, T("Onde nasce o piruvato do macarrão e para onde ele vai?", "¿Dónde nace el piruvato de las pastas y adónde va?"), T("Nasce na glicólise (citosol) e entra na matriz da mitocôndria.", "Nace en la glucólisis (citosol) y entra en la matriz de la mitocondria.")],
    ["piruvato", 0, T("O que faz a piruvato desidrogenase?", "¿Qué hace la piruvato deshidrogenasa?"), T("Transforma o piruvato em acetil-CoA, dentro da mitocôndria.", "Transforma el piruvato en acetil-CoA, dentro de la mitocondria.")],
    ["piruvato", 1, T("Como o acetil-CoA sai da mitocôndria para fazer gordura?", "¿Cómo sale el acetil-CoA de la mitocondria para hacer grasa?"), T("Vira citrato (com o oxalacetato) e o citrato sai para o citosol.", "Se vuelve citrato (con el oxalacetato) y el citrato sale al citosol.")],
    ["piruvato", 1, T("Qual enzima desmonta o citrato no citosol?", "¿Qué enzima desarma el citrato en el citosol?"), T("Citrato liase: libera acetil-CoA e oxalacetato.", "Citrato liasa: libera acetil-CoA y oxalacetato.")],
    ["piruvato", 1, T("Qual enzima transforma acetil-CoA em malonil-CoA?", "¿Qué enzima transforma acetil-CoA en malonil-CoA?"), T("Acetil-CoA carboxilase (ACC): adiciona um carbono (CO2). Faz a lipogênese andar.", "Acetil-CoA carboxilasa (ACC): agrega un carbono (CO2). Pone en marcha la lipogénesis.")],
    ["piruvato", 0, T("De onde vem o piruvato no bife com salada e para onde vai?", "¿De dónde viene el piruvato en el bife con ensalada y adónde va?"), T("Dos aminoácidos; vai para a gliconeogênese e termina em glicose.", "De los aminoácidos; va a la gluconeogénesis y termina en glucosa.")],
    ["piruvato", 1, T("De onde vem o acetil-CoA no jejum?", "¿De dónde viene el acetil-CoA en el ayuno?"), T("Da beta-oxidação dos ácidos graxos, não da glicogenólise.", "De la beta-oxidación de los ácidos grasos, no de la glucogenólisis.")],
    ["piruvato", 0, T("No jejum, o que o acetil-CoA faz com a piruvato desidrogenase e com a piruvato carboxilase?", "En el ayuno, ¿qué hace el acetil-CoA con la piruvato deshidrogenasa y con la piruvato carboxilasa?"), T("Inibe a PDH e ativa a piruvato carboxilase: poupa o piruvato para virar glicose.", "Inhibe la PDH y activa la piruvato carboxilasa: preserva el piruvato para convertirse en glucosa.")],

    ["citrato", 0, T("Citrato alto: o que acontece com a glicólise e com a ACC?", "Citrato alto: ¿qué pasa con la glucólisis y con la ACC?"), T("A PFK-1 é inibida (glicólise freia) e a ACC é ativada.", "La PFK-1 se inhibe (la glucólisis frena) y la ACC se activa.")],
    ["citrato", 0, T("O que o malonil-CoA faz com a CPT-1 (CAT I)?", "¿Qué hace el malonil-CoA con la CPT-1 (CAT I)?"), T("Trava: os ácidos graxos não entram na mitocôndria e não há beta-oxidação.", "La traba: los ácidos grasos no entran en la mitocondria y no hay beta-oxidación.")],
    ["citrato", 1, T("Por que fabricar e queimar gordura ao mesmo tempo não faz sentido?", "¿Por qué fabricar y quemar grasa al mismo tiempo no tiene sentido?"), T("É um ciclo fútil: gasta energia à toa. O malonil-CoA evita isso.", "Es un ciclo fútil: gasta energía en vano. El malonil-CoA lo evita.")],
    ["citrato", 1, T("Onde fica a CAT (CPT-1) e o que ela leva para dentro?", "¿Dónde está la CAT (CPT-1) y qué lleva adentro?"), T("Na membrana externa da mitocôndria; leva ácidos graxos longos (como acil-carnitina) para dentro.", "En la membrana externa de la mitocondria; lleva ácidos grasos largos (como acil-carnitina) hacia adentro.")],
    ["citrato", 0, T("Depois de comer, no fígado: citrato liase, ACC, CAT e LHS?", "Después de comer, en el hígado: ¿citrato liasa, ACC, CAT y LSH?"), T("Citrato liase aumenta, ACC aumenta, CAT diminui, LHS diminui.", "Citrato liasa aumenta, ACC aumenta, CAT disminuye, LSH disminuye.")],
    ["citrato", 0, T("Hemácia, depois de comer: citrato liase, CAT, LHS e ACC?", "Glóbulo rojo, después de comer: ¿citrato liasa, CAT, LSH y ACC?"), T("Todas 'não ocorrem': sem mitocôndria não há citrato, acetil-CoA para exportar nem beta-oxidação.", "Todas 'no ocurren': sin mitocondria no hay citrato, acetil-CoA para exportar ni beta-oxidación.")],
    ["citrato", 0, T("Músculo, depois de comer: citrato liase e ACC?", "Músculo, después de comer: ¿citrato liasa y ACC?"), T("Não mudam (não fabrica gordura em quantidade relevante). Conferir com o gabarito.", "No cambian (no fabrica grasa en cantidad relevante). Verificar con el gabarito.")],
    ["citrato", 0, T("Deficiência de CPT-1: o que esperar dos corpos cetônicos?", "Deficiencia de CPT-1: ¿qué esperar de los cuerpos cetónicos?"), T("Baixos ou indetectáveis (hipoglicemia hipocetósica): sem beta-oxidação não há acetil-CoA para a cetogênese.", "Bajos o indetectables (hipoglucemia hipocetósica): sin beta-oxidación no hay acetil-CoA para la cetogénesis.")],

    ["nadh", 0, T("Na glicólise a célula produz ou consome NADH?", "En la glucólisis, ¿la célula produce o consume NADH?"), T("Produz: oxida a glicose e entrega hidrogênios ao NAD.", "Produce: oxida la glucosa y entrega hidrógenos al NAD.")],
    ["nadh", 1, T("Gliconeogênese: relação NADH/NAD alta ou baixa?", "Gluconeogénesis: ¿relación NADH/NAD alta o baja?"), T("Alta: consome NADH, então só anda com muito NADH disponível.", "Alta: consume NADH, así que solo funciona con mucho NADH disponible.")],
    ["nadh", 0, T("Glicólise: relação NADH/NAD alta ou baixa?", "Glucólisis: ¿relación NADH/NAD alta o baja?"), T("Baixa: precisa de NAD livre para receber hidrogênios.", "Baja: necesita NAD libre para recibir hidrógenos.")],
    ["nadh", 0, T("Beta-oxidação e Krebs: a relação NADH/NAD sobe ou desce?", "Beta-oxidación y Krebs: ¿la relación NADH/NAD sube o baja?"), T("Sobe: oxidam e entregam hidrogênios (NADH e FADH2).", "Sube: oxidan y entregan hidrógenos (NADH y FADH2).")],
    ["nadh", 0, T("O que a cadeia respiratória faz com o NADH?", "¿Qué hace la cadena respiratoria con el NADH?"), T("Descarrega: o NADH vira NAD, bombeia prótons e gera ATP.", "Descarga: el NADH pasa a NAD, bombea protones y genera ATP.")],
    ["nadh", 0, T("Que vias a relação NADH/NAD alta regula de forma coordenada?", "¿Qué vías regula de forma coordinada la relación NADH/NAD alta?"), T("Freia a glicólise e favorece a gliconeogênese; beta-oxidação, Krebs e gliconeogênese sobem juntas (jejum).", "Frena la glucólisis y favorece la gluconeogénesis; beta-oxidación, Krebs y gluconeogénesis suben juntas (ayuno).")],

    ["jejum", 0, T("Jejum curto: a glicogenólise do fígado sobe ou cai?", "Ayuno corto: ¿la glucogenólisis del hígado sube o baja?"), T("Sobe forte (glicogênio fosforilase).", "Sube fuerte (glucógeno fosforilasa).")],
    ["jejum", 1, T("Qual é o nome completo da PEPCK e o que ela faz?", "¿Cuál es el nombre completo de la PEPCK y qué hace?"), T("Fosfoenolpiruvato carboxiquinase: transforma oxalacetato em fosfoenolpiruvato (PEP), na gliconeogênese.", "Fosfoenolpiruvato carboxiquinasa: transforma oxalacetato en fosfoenolpiruvato (PEP), en la gluconeogénesis.")],
    ["jejum", 1, T("A PEPCK atua na glicogenólise?", "¿La PEPCK actúa en la glucogenólisis?"), T("Não: é da gliconeogênese. A glicogenólise é da glicogênio fosforilase.", "No: es de la gluconeogénesis. La glucogenólisis es de la glucógeno fosforilasa.")],
    ["jejum", 0, T("Como o glucagon aciona a PEPCK?", "¿Cómo activa el glucagón la PEPCK?"), T("Receptor com proteína G, AMPc e PKA aumentam a transcrição do gene: por isso ela sobe devagar.", "Receptor con proteína G, AMPc y PKA aumentan la transcripción del gen: por eso sube despacio.")],
    ["jejum", 1, T("No jejum, o fosfato do glucagon liga ou desliga a fosforilase e a sintase?", "En el ayuno, ¿el fosfato del glucagón enciende o apaga la fosforilasa y la sintasa?"), T("Liga a fosforilase e desliga a sintase.", "Enciende la fosforilasa y apaga la sintasa.")],
    ["jejum", 0, T("As três fontes de glicose nova no jejum?", "¿Las tres fuentes de glucosa nueva en el ayuno?"), T("Lactato, aminoácidos (alanina) e glicerol.", "Lactato, aminoácidos (alanina) y glicerol.")],
    ["jejum", 0, T("Jejum curto: cetogênese e proteólise do músculo?", "Ayuno corto: ¿cetogénesis y proteólisis del músculo?"), T("Quase não mudam. Conferir o critério no gabarito.", "Casi no cambian. Verificar el criterio en el gabarito.")],
    ["jejum", 1, T("Lipólise e cetogênese no jejum prolongado: mesma direção?", "Lipólisis y cetogénesis en el ayuno prolongado: ¿misma dirección?"), T("Sim, sobem juntas: mais ácido graxo chega ao fígado, mais corpos cetônicos.", "Sí, suben juntas: llega más ácido graso al hígado, más cuerpos cetónicos.")],
    ["jejum", 0, T("Qual é o sinal da inanição?", "¿Cuál es la señal de la inanición?"), T("Proteólise em grande escala, porque a gordura acabou.", "Proteólisis a gran escala, porque la grasa se agotó.")],
    ["jejum", 0, T("Jejum prolongado x diabetes sem insulina?", "Ayuno prolongado x diabetes sin insulina?"), T("Jejum: estado controlado e fisiológico. Diabetes: produção excessiva de corpos cetônicos e risco de cetoacidose.", "Ayuno: estado controlado y fisiológico. Diabetes: producción excesiva de cuerpos cetónicos y riesgo de cetoacidosis.")],

    ["glut", 0, T("Quais tecidos dependem da insulina para captar glicose?", "¿Qué tejidos dependen de la insulina para captar glucosa?"), T("Músculo e tecido adiposo, pelo GLUT4.", "Músculo y tejido adiposo, por el GLUT4.")],
    ["glut", 1, T("Transportador de glicose do fígado?", "¿Transportador de glucosa del hígado?"), T("GLUT2 (alta capacidade, baixa afinidade; trabalha com muita glicose).", "GLUT2 (alta capacidad, baja afinidad; trabaja con mucha glucosa).")],
    ["glut", 1, T("Transportadores do cérebro e da hemácia?", "¿Transportadores del cerebro y del glóbulo rojo?"), T("GLUT1 e GLUT3, sempre abertos. GLP-1 não é transportador: é um hormônio do intestino.", "GLUT1 y GLUT3, siempre abiertos. El GLP-1 no es un transportador: es una hormona del intestino.")],
    ["glut", 0, T("O fígado depende da insulina para captar ou para usar a glicose?", "¿El hígado depende de la insulina para captar o para usar la glucosa?"), T("Para usar: a insulina ativa a glicoquinase e a glicogênio sintase.", "Para usarla: la insulina activa la glucoquinasa y la glucógeno sintasa.")],
    ["glut", 0, T("O que a insulina faz para a glicose sair do sangue?", "¿Qué hace la insulina para que la glucosa salga de la sangre?"), T("Liga ao receptor, dispara a cascata e leva o GLUT4 à membrana do músculo e do adiposo; o fígado capta pelo GLUT2.", "Se une al receptor, dispara la cascada y lleva el GLUT4 a la membrana del músculo y del adiposo; el hígado capta por el GLUT2.")],
    ["glut", 0, T("Onde cada tecido guarda a glicose depois de comer?", "¿Dónde guarda la glucosa cada tejido después de comer?"), T("Fígado e músculo: glicogênio. Adiposo: triglicerídeo.", "Hígado y músculo: glucógeno. Adiposo: triglicérido.")],
    ["glut", 0, T("PKB ativada: o que acontece com a GSK3 e com a glicogênio sintase?", "PKB activada: ¿qué pasa con la GSK3 y con la glucógeno sintasa?"), T("A PKB fosforila e inativa a GSK3; a glicogênio sintase fica ativa e sintetiza glicogênio.", "La PKB fosforila e inactiva la GSK3; la glucógeno sintasa queda activa y sintetiza glucógeno.")]
  ];

  return { figuras, cartoes, unidade: { id: "integracao", nome: T("Integração metabólica", "Integración metabólica"), curto: T("Integração", "Integración"), fonte: "Taller de integração metabólica (UCES 2026)", temas,
    pendentes: [
      T("Curva de glicose com os trechos A, B e C (questão 13 do taller)", "Curva de glucosa con los tramos A, B y C (pregunta 13 del taller)"),
      T("Fígado lipogênico e fígado glucogênico: vias e produtos", "Hígado lipogénico e hígado glucogénico: vías y productos"),
      T("Diabetes e hipoglicemia", "Diabetes e hipoglucemia"),
      T("Músculo em exercício e ratos KO de PI3K", "Músculo en ejercicio y ratones KO de PI3K")],
    nota: T("Pontos a confirmar com o gabarito: quilomícrons depois das bolachas, malonil-CoA e ACC no músculo, 'não muda' ou 'não ocorre' no SNC, cetogênese e proteólise no jejum curto. A questão 13 do taller (curva A, B e C) ficou sem desenho. Primeira versão sem figuras.",
      "Puntos a confirmar con el gabarito: quilomicrones después de las galletitas, malonil-CoA y ACC en el músculo, 'no cambia' o 'no ocurre' en el SNC, cetogénesis y proteólisis en el ayuno corto. La pregunta 13 del taller (curva A, B y C) quedó sin dibujo. Primera versión sin figuras.") } };
});
