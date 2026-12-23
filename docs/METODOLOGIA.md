# Metodologia do conteúdo

Como o conteúdo do Atlas é escrito, conferido e mantido. Vale para quem escreve um tema novo, revisa um existente ou prepara material com IA.

## 1. Princípios

1. **O conteúdo de estudo é o protagonista.** Interface, conta e avisos ficam fora do caminho.
2. **Fonte primeiro.** Cada tema parte do material da cátedra (guias, aulas, slides) e do livro adotado. Para Fisiologia, a referência é o Costanzo, *Fisiología* (6ª ed.).
3. **Nada inventado.** Valor, dose, número ou referência que não está na fonte não entra. Na dúvida, o tema leva um aviso e a pergunta vai para quem estuda conferir com a aula.
4. **Bilíngue desde o início.** Todo texto nasce em português e espanhol.
5. **Simples, não simplista.** Resumo curto, com a ideia-chave, os termos e o erro comum; o detalhe fica nas fontes.

## 2. Estrutura de um tema

Cada tema (arquivos em `materias/<ano>/<matéria>/*.js`) tem, quando se aplica:

| Campo | Uso |
|---|---|
| `nome`, `curto`, `sub` | Título, rótulo curto e subtítulo. |
| `chave` | A frase que resume o tema. |
| `resumo` | Tópicos do resumo. |
| `termos` | Vocabulário com definição. |
| `erro` | Erro comum de prova. |
| `aviso` | O que pode variar com a cátedra e deve ser conferido. |
| figura | Ilustração própria em SVG (ver seção 3). |
| cartões | Pares pergunta e resposta usados na revisão espaçada. |

O Atlas AI usa exatamente esses campos como base das respostas. Tema bem escrito é resposta boa no Atlas AI.

## 3. Figuras e imagens

### Padrão: ilustração própria
Estrutura real (histologia, anatomia, órgãos) é desenhada pelo projeto em SVG, no estilo de ilustração médica: bloco em corte, camadas com volume, localizador de onde é o corte, rótulos bilíngues com linha de chamada. Formas são aproximadas e a legenda diz que é ilustração própria e simplificada. Esquemas abstratos (fluxos, ciclos, comparações) também são SVG próprio.

### Referências de consulta
Ao desenhar, consulte atlas confiáveis para conferir forma, proporção e nomenclatura. Referência recomendada:

- **Atlas de Anatomia da UNEB** (https://atlasanatomia.uneb.br/): fotos de peças, desenhos, mapas conceituais e exercícios por sistema.

Regras para qualquer referência:
- **Consultar não é copiar.** O desenho é feito do zero; a referência é citada na legenda ("Referência: Atlas de Anatomia da UNEB") com link para a página consultada.
- **Imagem de terceiros só com licença.** O site da UNEB traz aviso de copyright e não indica licença aberta: nenhuma foto dele entra no Atlas sem autorização por escrito da UNEB. Até lá, o Atlas só cita e põe link para a página deles.
- **Foto com licença aberta** (domínio público, CC0, CC BY, CC BY-SA), conferida na página de origem, pode entrar quando o desenho não basta. A legenda traz autor, licença e link. Exemplo no repositório: o atlas de parasitas (`paginas/microbiologia/parasitos-helmintos.html`) usa fotos do Wikimedia Commons com autor e licença.
- Rótulos ficam por cima, em HTML ou SVG, nunca dentro da imagem.

## 4. Questões no estilo ENAMED e Revalida

Desde 06/11/2026, por lei, o ENAMED substitui a etapa teórica do Revalida; a etapa prática continua. O Atlas prepara para os dois com o botão **Revalida** em cada tema.

**Regra: toda questão tem a origem marcada.**

| Origem | Quando | O que vem junto |
|---|---|---|
| **Prova real** | Questão de prova anterior do Revalida ou do ENAMED. | Prova, ano, número da questão e link da fonte oficial (Inep). Enunciado e gabarito conferidos no documento oficial. |
| **Simulado** | Questão de simulado ou banco de questões. | Nome do simulado. O texto é resumido, não copiado, porque costuma ter dono. |
| **Criada por IA** | Questão escrita pelo Claude, pelo Atlas AI ou por outra IA. | O rótulo, sempre. |

- Sempre procure primeiro questões reais. Só depois, se não houver, crie no estilo da prova.
- Questão sem fonte conferida nunca aparece como "Prova real".
- O botão Revalida do app gera um pedido com essa regra para o Claude da pessoa. Hoje o app não guarda questões próprias; se um dia guardar, cada questão leva o campo de origem.

## 5. Revisão espaçada e progresso

- Ao abrir um tema, ele entra na revisão em **1, 3 e 7 dias**. Depois da terceira revisão, sai da fila.
- Matéria aprovada sai da revisão, a menos que a pessoa escolha "Continuar para ENAMED e Revalida" depois da final; aí os cartões continuam em ritmo leve. Há também "Revisar 1 vez por mês" e "Pausar".
- A Agenda mostra só compromissos (aulas, provas, visitas técnicas e o que a pessoa adiciona). Revisões ficam em Revisar.

## 6. Medalhas e números

Regras fixas, iguais para todos, calculadas no aparelho a partir do histórico da pessoa:

| Medalha | Bronze | Prata | Ouro | Conta |
|---|---|---|---|---|
| Constância | 3 | 7 | 30 | maior sequência de dias estudando cartões |
| Revisão | 100 | 500 | 1000 | cartões respondidos |
| Acerto | 70 | 80 | 90 | % de acerto em 7 dias seguidos com 50 cartões ou mais |
| Domínio | 1 | 3 | 7 | unidades com todos os temas vistos |
| Final | 1 | 2 | 4 | finais aprovadas |
| Revalida | 5 | 20 | 50 | treinos ENAMED/Revalida levados ao Claude |

## 7. Atlas AI: como ele usa o conteúdo

1. O app procura, no próprio Atlas, os temas que tratam da pergunta (até 5, incluindo temas ligados de outras matérias).
2. Só o texto desses temas, a pergunta, a data e a lista de matérias vão ao servidor. Nada pessoal.
3. O modelo responde só com esse texto, lista os temas usados e diz quando o assunto não está no Atlas.
4. Pedidos de ação (agendar, guardar nota, ver números, abrir matéria) viram um cartão de confirmação; nada é gravado sem o toque da pessoa.

Detalhes técnicos em [ARQUITETURA.md](ARQUITETURA.md).

## 8. Ciclo de um tema

1. **Material novo** chega (guia, slides, transcrição) e é lido inteiro.
2. **Rascunho** num ramo próprio, com pull request em rascunho.
3. **Conferência**: valores e nomes contra a fonte; dúvidas viram perguntas para a Raquel conferir com a aula.
4. **Testes** do CI passam (sintaxe e navegador).
5. **Publicação** com o OK do Pedro.
6. **Retorno de uso**: comentários da Raquel viram ajustes na versão seguinte.
