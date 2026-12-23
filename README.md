# Atlas · Medicina UCES

Atlas de estudo de Medicina feito por estudantes da UCES (Buenos Aires), em português e espanhol. Reúne resumos, figuras próprias, perguntas guiadas, mini-quiz, cartões de revisão espaçada, agenda de provas e um assistente (Atlas AI) que responde só com o conteúdo do próprio Atlas.

**Abrir:** https://pdroarraes-creator.github.io/uces-medicina/
**Versão atual:** 2027.1 (23/12/2026). Histórico em [CHANGELOG.md](CHANGELOG.md).

> Projeto independente de estudantes, sem vínculo oficial com a UCES. Material de estudo: não substitui o livro, as aulas nem o material oficial da cátedra.

Para instalar no celular: abra o link no Chrome → menu ⋮ → "Adicionar à tela inicial" (no iPhone, Safari → Compartilhar → "Adicionar à Tela de Início").

## O que tem

| Área | O que faz |
|---|---|
| Início | Semana, próxima prova, "Continuar" do último tema, "Perto da prova", temas novos marcados com bolinha vermelha. |
| Explorar | Matérias por ano, unidades e temas; busca que mostra ligações entre matérias. |
| Tema | Ler, Praticar, Cartões e Revalida (pedido pronto para treinar no Claude, com a origem de cada questão marcada). |
| Revisar | Cartões com revisão em 1, 3 e 7 dias; desafios em abas (Todos, Semana, Prova). |
| Agenda | Aulas, provas, visitas técnicas e compromissos que a pessoa adiciona. Revisões não entram na agenda. |
| Atlas AI | Conversa sobre os temas do Atlas, com a fonte de cada resposta; marca compromissos, guarda notas de prova, mostra números e medalhas, sempre com confirmação. |
| Você | Números, notas, medalhas (6 tipos × 3 níveis), conta, aparência e indicador de quantas pessoas estão estudando agora. |

## Documentação

| Documento | Para quem | Conteúdo |
|---|---|---|
| [docs/METODOLOGIA.md](docs/METODOLOGIA.md) | Quem escreve conteúdo | Fontes, padrão das figuras, referências de imagem, regra das questões ENAMED/Revalida, revisão espaçada, medalhas. |
| [docs/ARQUITETURA.md](docs/ARQUITETURA.md) | Quem mexe no código | Peças do sistema, fluxo de dados, Atlas AI, testes. |
| [docs/DADOS-E-PRIVACIDADE.md](docs/DADOS-E-PRIVACIDADE.md) | Todos | O que é guardado, onde, quem lê e como apagar. |
| [docs/OPERACAO.md](docs/OPERACAO.md) | Quem publica | Publicação, servidor do Atlas AI, limites, versões, o que fazer quando algo falha. |
| [servidor/LEIA-ME.md](servidor/LEIA-ME.md) | Quem mexe no servidor | Worker do Atlas AI no Cloudflare. |
| [docs/firestore-regras-proposta.md](docs/firestore-regras-proposta.md) | Administradores | Regra do banco para conferir no console (não aplicada por este repositório). |

## Estrutura do repositório

```
index.html                     app inteiro (HTML, CSS e JavaScript, sem etapa de build)
nuvem.js                       login Google e banco (Firebase)
materias/indice.js             catálogo: anos, matérias, provas e arquivos de conteúdo
materias/<ano>/<matéria>/*.js  conteúdo de cada matéria
paginas/                       atlas completos em página própria (ex.: bactérias, fungos, parasitas)
servidor/                      Worker do Atlas AI (Cloudflare)
tests/smoke.js                 teste de navegador usado no CI
docs/                          documentação
```

## Rodar localmente

```bash
python3 -m http.server 8766
# abrir http://localhost:8766/index.html
```

Teste de navegador (o mesmo do CI):

```bash
npm install --no-save playwright@1.49.1 && npx playwright install chromium
node tests/smoke.js
```

## Contribuir

1. Crie um ramo a partir de `main` e abra um pull request.
2. O CI ("Checar arquivos") confere a sintaxe de todo o conteúdo e abre cada matéria e cada tema num navegador.
3. Publicar é decisão do Pedro: o merge na `main` publica o site e o servidor.
4. Mudança que quem usa vai notar sobe a versão em `index.html` (`VERSAO`, `VERSAO_DATA`, `NOVIDADES`) e ganha uma entrada no [CHANGELOG.md](CHANGELOG.md).
