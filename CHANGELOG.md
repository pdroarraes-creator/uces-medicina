# Histórico de versões

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). A versão é `ANO-LETIVO.N`: o ano letivo a que a versão se destina e um número que sobe a cada publicação que quem usa vai notar. A versão aparece no rodapé do app.

## 2027.13 · 24/12/2026

### Mudou
- **Férias sem contagem até a prova** (pedido do Pedro): de dezembro a fevereiro, a contagem de dias até a prova só aparece quando faltam menos de 20 dias. Vale para o cartão "Próxima prova" do Início, a Agenda e as sugestões do Atlas AI. A data continua à vista, e a final pendente segue na matéria e no Boletim. Em período de aula, conta como antes. Compromisso que não é prova continua com a contagem.

## 2027.12 · 23/12/2026

### Corrigido
- **Notas entre aparelhos:** a junção de dois aparelhos na mesma conta passou a ser feita campo a campo em cada matéria (situação, nota da final, tentativas, janela, "responder depois"). Antes, se um aparelho tinha a nota da final e o outro mexia depois em qualquer coisa da mesma matéria, ficava só a versão do segundo e a nota sumia. Cada campo agora guarda a própria hora; o dado antigo, sem essa hora, usa a hora da matéria, então nada do que já existe se perde. Nota de prova do calendário editada num aparelho também não volta mais ao valor antigo do outro.

### Novo
- **Aviso de aparelho fora da conta:** no Boletim e no Você, quando o aparelho não está na conta, aparece "Este aparelho está fora da sua conta", com o botão Entrar com Google. Na conta, o Boletim diz que as notas aparecem nos outros aparelhos.

## 2027.11 · 23/12/2026

### Mudou
- **Recado de férias em destaque:** "Você está de férias, aproveite!" agora fica numa faixa azul clara, com letra maior e um emoji de praia (pedido do Pedro). O emoji acena duas vezes ao abrir, depois da abertura; com movimento reduzido ligado no aparelho, fica parado. As palavras e as opções são as mesmas.

### Corrigido
- **Título do mês no calendário:** saía "Dezembro De 2026"; agora só a primeira letra é maiúscula ("Dezembro de 2026", "Diciembre de 2026").

## 2027.10 · 23/12/2026

### Novo
- **"Vou cursar de novo":** nova resposta ao fim da matéria, para quem não passou nos parciais ou abandonou (como o Inglês). Não pergunta final, sai do destaque e aparece no Boletim como "Cursar de novo". Dá para desfazer na página da matéria. Guardada como "a repetir" com marca própria, então nada que já foi respondido muda.
- **Chances de final:** final não passada fica registrada, mesmo sem nota, e o Boletim mostra "A repetir · 1 de 3 finais". Não aparece no Início. "Não fiz" não conta como chance, e o app não diz o que acontece depois da 3ª: as duas regras ainda não estão decididas.

- **Calendário com o que já passou:** provas e aulas que já passaram continuam no calendário e em "Já passaram", também de matéria aprovada, arquivada, a repetir ou de ano anterior. Só matéria oculta sai. Prova que já passou fica cinza e mostra a nota, se houver. Aula só dentro do período da matéria; sem período cadastrado, só no ano atual e de março a novembro. Próxima prova, contagem e destaques continuam só com o que vem pela frente e sem matéria aprovada.

### Mudou
- **Férias sem meta:** de dezembro a fevereiro o topo do Início não mostra os cartões do dia nem os dias seguidos.
- **"Rever" nas férias:** a matéria a repetir só aparece como convite quando a nova final tem data na Agenda (pedido da Raquel).

## 2027.9 · 23/12/2026

### Mudou
- **Início sem matéria terminada:** o destaque e "Continuar de onde parou" só mostram matéria em andamento, com tema ainda por ver. Saem as aprovadas, arquivadas, ocultas, com a final feita esperando resposta e a repetir sem data nova na Agenda. Elas continuam em Explorar, na busca e em Revisar. Sem nada a continuar, as seções somem.
- **Início nas férias (dezembro a fevereiro):** no lugar do destaque, um recado ("Você está de férias, aproveite! Se quiser, use um pouquinho do dia para aquecer o cérebro.") e opções para escolher: "Questão do dia" (uma questão real do Inep com a fonte, a mesma o dia todo em qualquer aparelho, aberta no topo do ENAMED e Revalida), "Tenho 5 minutos", "Só os que errei" quando houver cartão marcado, "Rever" a matéria a repetir e as matérias novas do próximo ano, essas duas só quando houver conteúdo no Atlas. O convite para rever não fala de prova nem de data. Sem meta, contagem nem sequência nessa área. Final a repetir só aparece com a nova data na Agenda. Em março volta o Início de aulas.

## 2027.8 · 23/12/2026

### Mudou
- **Boletim editável no lugar:** cada parcial e a final viram um campo na própria tabela. Toque, escreva e saia do campo: fica salvo. Campo vazio no fim da linha para o próximo parcial; esvaziar um campo apaga a nota (sem voltar pelo outro aparelho). Saiu o botão "Lançar nota" com formulário. Nota de final pergunta "Você passou?" logo abaixo da matéria, como antes. Recuperatório e trabalho entram ao tocar na matéria, em "Outra nota". Notas vindas da Agenda ou da final da matéria são editadas no lugar de origem, sem duplicar.

## 2027.7 · 23/12/2026

### Corrigido
- **Vários aparelhos na mesma conta:** antes de gravar, o app lê a nuvem e junta (transação do Firestore), e lê de novo ao voltar para o app ou quando a internet volta. Um aparelho desatualizado não apaga mais o que o outro fez. Cartões, notas, agenda e situação das matérias guardam a hora da mudança, e vale a mais recente. Item apagado num aparelho não volta pelo outro.

### Novo
- **Boletim:** tocar na matéria abre as notas com edição no lugar de origem, excluir e incluir. O 1º ano entra. Nota de final pergunta se passou e segue o mesmo caminho da final na matéria.
- **Atlas AI:** "minhas notas" e "próxima prova" mostram os dados do aparelho na conversa, com botão para o Boletim ou a Agenda. Nada disso vai ao Google; cada pergunta sai sozinha.

### Mudou
- **Sem cobrança:** o dia mostra até 3 revisões (as mais recentes) e a rodada de Revisar tem até 20 cartões. Tirados "vencidas" e contagens de pendência. Nada é marcado como feito nem apagado.

## 2027.6 · conteúdo de Fisiologia · 23/12/2026

### Novo
- **Fisiologia, parcial 4 completo:** 5 temas novos: sistema sensorial, sentidos especiais, sistema motor, escala de Glasgow e casos clínicos de endócrino. 46 cartões novos, sempre no fim da lista de cada tema, para não mexer no progresso dos antigos.
- **Neuro II:** receptores com dupla inervação e fármacos, líquor na meningite, medidas para baixar a pressão intracraniana.
- **Endócrino e Reprodutivo:** complementos do apunte de Endocrinologia 1 em tireoide, pâncreas, GH, suprarrenal, hipófise posterior, masculino e ciclo.

### Mudou
- Valores que mudam entre fontes (ureia na osmolaridade, PIC, Glasgow, receptor da bexiga) aparecem em "Para confirmar com o professor".

## 2027.6 · 23/12/2026

### Mudou
- **Boletim:** no Você virou um botão com o resumo (matérias, finais a responder); o boletim completo abre numa página própria, com voltar.

### Corrigido
- **Topo:** "Medicina · UCES" não quebra mais em duas linhas no celular, então o logo fica alinhado com o nome. Em telas estreitas, letras um pouco menores.
- **Abertura:** depois de cada atualização ela aparece completa de novo, mesmo que o app já tenha sido aberto naquele dia. Os 4 s agora contam a partir de quando ela aparece na tela, não do carregamento.

## 2027.5 · logo novo · 23/12/2026

### Mudou
- **Logo:** livro aberto com um coração formado pelo tubo do estetoscópio (olivas no alto, campânula ao lado), no lugar do globo. Versão de traço mais grosso e coração maior para o ícone do app; o mesmo desenho no topo e no rodapé.
- **Abertura:** o coração com pulso e o estetoscópio entram pelos lados, se juntam no livro e o coração-estetoscópio é traçado; depois aparece "Atlas". Cerca de 3,5 s de movimento, some aos 4 s, continua completa só na primeira abertura do dia, um toque pula, "reduzir movimento" não mostra. `?abertura` na URL força a abertura para conferir.
- **Ícone:** `icone-192.png` e `icone-512.png` refeitos, com `?v=2027.5` no manifest e nos links para o navegador buscar de novo.

## 2027.4 · 23/12/2026

### Novo
- **ENAMED e Revalida:** seção própria, com entrada pelo Explorar, com 155 questões de provas reais do Inep (2021 a 2026). Enunciado em português, sem alteração (licença CC BY-ND 3.0), com crédito, link da prova e do gabarito definitivo. Explicação marcada como nossa, aviso quando a conduta é do protocolo da época e quando a questão vai além do 2º ano. Filtro por matéria e tema, ordem por tema, nunca por frequência. O Atlas AI não usa essas questões.

### Mudou
- **Boletim** abre primeiro em Você, com todas as matérias até o ano atual, do ano mais recente ao mais antigo, e a situação de cada uma. Nas férias (dezembro a fevereiro), matéria sem nota aparece como "Sem nota lançada".
- **Início:** as unidades só aparecem quando uma matéria está escolhida no filtro.

## 2027.3 · regras do Atlas AI · 23/12/2026
- Atlas AI não dá palpite sobre prova: não fala em chance de cair, no que é mais importante nem que dá para pular um tema.
- Sem pesquisa fora do Atlas e sem completar o que falta: quando não acha, diz isso e mostra temas próximos; texto com aviso pede conferência com a professora ou o livro.
- Não concorda com afirmação que contradiz o Atlas, não orienta casos reais e ignora pedidos para mudar as regras.
- Sugestão pronta "O que é mais importante... para a final?" trocada por "Quais temas o Atlas tem de...?"; frase "o que costuma cair" retirada da Bioquímica.

## 2027.3 · 23/12/2026

Primeiros comentários da Raquel.

### Mudou
- **Cores:** azul claro (tons pastel) no lugar do bordô no logo, na abertura, no avatar, na capa da Fisiologia e nos botões principais, que deixaram de ser pretos. Texto e botões seguem com contraste AA, no claro e no escuro.
- **Ícone do app** novo (globo azul), com o manifest e os links com versão para o navegador buscar de novo.
- **Matéria aprovada fica arquivada** por padrão: abre, lê e busca, sem cartões, revisões nem lembretes. ENAMED e Revalida ou revisão mensal ficam como escolha. Quem tinha "pausar" passa a ver "arquivada".
- **Depois de responder uma final,** o app segue para a próxima que ainda espera resposta.
- **Boletim** (antes "Notas", em Você) guarda a nota de cada tentativa de final, inclusive quando não passou.
- **Final a refazer** sem data: escolhe-se só a janela (mês e ano). Sem contagem nem destaque no Início até a data entrar na Agenda.
- **Atlas AI:** busca nos 168 temas e manda ao Gemini os 12 mais próximos (antes 5) e o índice de todos os títulos. Sugestões de pergunta saem das pendências, calculadas no aparelho. Botão de enviar azul.
- **Computador:** setas e barra de rolagem nos carrosséis.
- **Documentação:** no repositório fica só o resumo (README). A versão completa foi para um lugar privado.

## 2027.2 · 23/12/2026

### Novo
- **Termos de privacidade, versão 2 do aceite:** explicam o Atlas AI (a pergunta vai ao Google Gemini sem nome, e-mail, notas nem agenda; no plano gratuito o Google pode usar o conteúdo) e o uso das contagens sem nome e dos comentários para melhorar o app. Não treinamos IA com os dados. Quem aceitou a versão anterior vê o que mudou e aceita de novo (PR #20).
- **Botão Comentário** no rodapé: grava só o texto, a versão, a tela e o idioma, sem nome, e-mail nem conta. Só aparece o campo para quem aceitou a conexão online; depende da regra de `comentarios` no Firestore (PR #20).

## 2027.1 · 23/12/2026

Atualização para o ano letivo de 2027. As próximas mudanças vêm dos comentários da Raquel no uso.

### Novo
- **Atlas AI** em formato de conversa: responde só com o texto dos temas do Atlas, mostra de onde tirou a resposta e diz quando o assunto não está no Atlas. Também marca compromissos na Agenda, guarda notas de prova, mostra números e medalhas e abre matérias; nada é gravado sem o toque em Guardar. Servidor no Cloudflare, com limite por aparelho e teto diário (PR #11, #15, #16, #17, #18).
- **Progresso por conta:** cada conta Google tem a sua cópia no aparelho; ao entrar, aparelho e nuvem são juntados sem perder nada, com cópia de segurança antes da primeira junção; ao sair, o aparelho volta vazio para a próxima pessoa (PR #14).
- **Organização nova** (PR #6 a #10): barra com Início, Explorar, Atlas AI, Revisar e Agenda; Você na bolinha com a inicial; abertura animada; temas novos com bolinha vermelha; "Perto da prova" e "Continuar"; busca com ligações entre matérias; medalhas com regras fixas; desafios em abas.
- **Depois da final:** o app pergunta se passou, a nota e como seguir (ENAMED e Revalida, revisão mensal ou pausa).
- **Agenda** só com compromissos (aulas, provas, visitas técnicas e o que a pessoa adiciona), sem revisões.
- **Topo** com o logo do Atlas e "Medicina · UCES"; **rodapé** de aplicativo com a versão, as novidades e o aviso de projeto independente.
- **Revalida:** o pedido de treino exige a origem de cada questão (prova real com ano e link do Inep, simulado ou criada por IA).
- Indicador de quantas pessoas estão estudando agora, só na tela Você (PR #13).

### Corrigido
- Atlas AI tratava "agendá el final…" como dúvida de conteúdo e respondia "No está en el Atlas" (PR #16).
- Atlas AI respondia em português com o app em espanhol.
- Palavra "null" aparecia na tela do Atlas AI antes da primeira pergunta (PR #16).
- Caixa de escrever do Atlas AI herdava um estilo de outra parte do app (PR #18).

### Pendente, fora desta versão
- Regras do banco (Firestore): conferidas e mantidas no console.
- Fisiologia (parciais 2, 3 e 4) e Microbiologia em rascunho nos PRs #2 a #5.
