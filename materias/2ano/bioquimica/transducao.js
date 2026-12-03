window.registrarUnidade("bioquimica", "transducao", 4, (T, U, H) => {
  const figuras = {};

  const temas = [
    {
      id: "ligante", n: "4.1",
      nome: T("Ligante e receptor", "Ligando y receptor"),
      curto: T("Ligante", "Ligando"),
      sub: T("Afinidade, eficácia, tempo de residência e tipos de ligante", "Afinidad, eficacia, tiempo de residencia y tipos de ligando"),
      estudado: "2026-12-01",
      figuras: [],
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
      figuras: [],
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
