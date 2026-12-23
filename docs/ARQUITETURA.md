# Arquitetura

## Visão geral

```
 Celular / navegador
 ┌───────────────────────────────────────────┐
 │ index.html (app)                          │
 │  ├─ conteúdo: materias/*.js               │
 │  ├─ progresso: localStorage (por conta)   │
 │  └─ nuvem.js ───────────────┐             │
 └──────────┬──────────────────┼─────────────┘
            │ pergunta + texto  │ login Google, progresso,
            │ dos temas         │ contadores sem nome
            ▼                   ▼
 Cloudflare Worker         Firebase (Google)
 servidor/worker.js        Auth + Firestore (São Paulo)
            │
            ▼
 Google Gemini (API Interactions)
```

| Peça | Onde roda | Publicação |
|---|---|---|
| App (`index.html`, `materias/`, `paginas/`) | GitHub Pages | Automática a cada merge na `main`. |
| Login e banco (`nuvem.js`) | Firebase, projeto `uces-medicina` | Regras do banco no console do Firebase. |
| Servidor do Atlas AI (`servidor/`) | Cloudflare Workers, Worker `uces-medicina` | Automática pelo Workers Builds a cada merge na `main` (diretório raiz `servidor`). |

## App

- **Um arquivo, sem build.** `index.html` traz HTML, CSS e JavaScript. O conteúdo de cada matéria é carregado dos arquivos listados em `materias/indice.js`.
- **Rotas por hash:** `#inicio`, `#explorar`, `#ia`, `#cartoes`, `#agenda`, `#perfil`, `#m-<matéria>`, `#m-<matéria>-<unidade>`, `#t-<matéria>-<tema>`.
- **Estado** num objeto `S` (cartões, revisões, quiz, histórico, agenda, notas, grade, idioma). `save()` grava no aparelho e, com conta Google, agenda a gravação na nuvem.
- **Versão:** `VERSAO`, `VERSAO_DATA` e `NOVIDADES` no início do script; aparecem no rodapé.

## Progresso por conta

| Situação | Onde fica |
|---|---|
| Sem conta | `localStorage["atlas-medicina-v1"]`, só neste aparelho. |
| Com conta Google | `localStorage["atlas-medicina-v1:<uid>"]` e Firestore `usuarios/<uid>` (`{ json, ts }`). |

- **Entrar:** `trocaConta()` lê a cópia local da conta e a da nuvem e junta as duas com `juntaEstados()`: une temas vistos, histórico, revisões, agenda e notas; no conflito, fica o mais novo. Na primeira entrada da conta no aparelho, o uso sem conta entra nela uma vez só, e uma cópia de segurança do que havia antes vai para `atlas-medicina-copia:<uid>`.
- **Gravar:** só vai para a nuvem depois da leitura inicial, e só se a mesma conta ainda estiver ativa.
- **Sair:** o aparelho volta para o uso sem conta. A cópia da conta fica guardada no aparelho e entra na próxima junção. Nada é apagado.
- **Nuvem fora do ar:** nada é gravado por cima dela.

## Atlas AI

**No app (`vIA`, `perguntarIA`, `temasParaIA`, `acaoIA`, `cartaoAcao`):**
1. `temasParaIA()` pontua os temas pelo nome, subtítulo e corpo e pega até 4, mais temas ligados de outras matérias (até 5).
2. Envia ao servidor `{ pergunta, idioma, hoje, materias, temas }`. Nenhum dado da pessoa vai junto.
3. Mostra a resposta em conversa, com botões para os temas de origem. Ações voltam conferidas por `acaoIA()` e só gravam depois do toque em Guardar.
4. A conversa fica só na memória da tela; não é guardada.

**No servidor (`servidor/worker.js`):**
- Rotas `GET /health` (diz se a chave e o armazenamento estão ligados, sem mostrar a chave) e `POST /ask`.
- Aceita só a origem do site (`ALLOWED_ORIGIN`).
- Limites no KV `ATLAS`: 20 perguntas a cada 10 minutos por IP e `LIMITE_DIA` (100) por dia no total. O KV guarda só esses contadores.
- Chama o Gemini (`GEMINI_MODEL`, padrão `gemini-3.5-flash-lite`) com `store: false`, instruções fixas e resposta em JSON com esquema. Tenta de novo em 429 e 503.
- Confere a ação de novo (`acaoValida`) antes de devolver.
- Não guarda pergunta nem resposta.

Segredo `GEMINI_API_KEY`: só no painel do Cloudflare, em Configurações > Variáveis e segredos (não em Compilações).

## Banco (Firestore)

| Coleção | Conteúdo | Quem lê |
|---|---|---|
| `usuarios/<uid>` | Progresso da conta (`json`, `ts`). | A própria conta. |
| `perfis/<uid>` | Perfil, só com aceite na tela Você. | A pessoa e os administradores. |
| `online`, `online_nomes` | Presença enquanto a pessoa está no app. | Contagem para todos; nomes só para administradores. |
| `uso/<dia>` | Contadores diários de aberturas, sem nome. | Administradores. |

As regras ficam no console do Firebase. Proposta de conferência em [firestore-regras-proposta.md](firestore-regras-proposta.md).

## Testes

| Teste | Onde | O que confere |
|---|---|---|
| Sintaxe | CI (`sintaxe`) | Todo `.js` de conteúdo compila e todo arquivo do índice existe. |
| Navegador | CI (`navegador`, `tests/smoke.js`) | Abre o Atlas sem conta, cada matéria e cada tema, sem erro de JavaScript nem tela vazia. |
| Workers Builds | Cloudflare | Publica o Worker a partir de `servidor/` na `main`. As prévias de outros ramos podem falhar sem afetar o que está no ar. |

Antes de publicar uma mudança grande, vale abrir o site e fazer uma pergunta ao Atlas AI e um agendamento de teste (e cancelar).
