# Operação

Como publicar, conferir e consertar o Atlas.

## Publicar

1. Pull request para `main`, com o CI verde ("sintaxe" e "navegador").
2. OK do Pedro.
3. Merge. Em seguida:
   - **GitHub Pages** publica o site (alguns minutos; o celular pode precisar recarregar).
   - **Workers Builds** publica o servidor do Atlas AI a partir de `servidor/`.
4. Conferir no site: abrir o Atlas, um tema, e fazer uma pergunta ao Atlas AI.

## Versões

- Formato `ANO-LETIVO.N` (ex.: `2027.1`).
- Ao publicar algo que quem usa vai notar: subir `VERSAO` e `VERSAO_DATA` no `index.html`, trocar `NOVIDADES` e escrever a entrada no [CHANGELOG.md](../CHANGELOG.md).
- A versão aparece no rodapé, com o botão Novidades.

## Servidor do Atlas AI

| Item | Valor |
|---|---|
| Worker | `uces-medicina` (Cloudflare), ligado a este repositório |
| Diretório raiz da build | `servidor` |
| Saúde | `GET /health` deve mostrar `chave: true` e `kv: true` |
| Segredo | `GEMINI_API_KEY`, em Configurações > **Variáveis e segredos** (o de cima, fora de Compilações) |
| Variáveis | `ALLOWED_ORIGIN`, `GEMINI_MODEL`, `LIMITE_DIA` (vêm do `wrangler.toml`) |
| KV | `ATLAS` → namespace `atlas-ai` |

O Worker é separado dos Workers de outros projetos da conta; não reaproveitar chave nem KV de outro projeto.

### Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| `/health` com `chave: false` | Segredo salvo em Compilações, com outro nome, ou sem implantar | Adicionar `GEMINI_API_KEY` como Segredo em Variáveis e segredos e implantar. |
| "Se terminó el límite de preguntas de hoy" | Teto diário atingido | Volta no dia seguinte; para subir, mudar `LIMITE_DIA` no `wrangler.toml`. |
| "No se pudo responder ahora" | Erro do Google ou formato inesperado | Tentar de novo; se repetir, ver os logs do Worker no Cloudflare. |
| Prévia do Workers Builds falha num PR | Build de prévia de ramo | Não afeta o que está no ar; o que vale é a build da `main`. |

## Dados

- Mudança nas regras do Firestore ou qualquer passo que possa apagar histórico só com o OK do Pedro.
- Antes de mudar como o progresso é guardado, testar junção, troca de conta e troca de aparelho (ver a seção Progresso por conta em [ARQUITETURA.md](ARQUITETURA.md)).

## Rascunhos que não vão ao ar sem revisão

- Conteúdo novo de matéria (Fisiologia e Microbiologia nos PRs #2 a #5).
- Texto novo dos termos de privacidade.
