# Atlas AI: Worker do Cloudflare

O Atlas é um site público, então a chave do Gemini não pode ficar nele. Este Worker guarda a chave e conversa com o Gemini. Segue o modelo do Worker do site da viagem (GitHub Pages + Worker com segredo no painel + KV para limites), mas é um Worker novo, só do Atlas. Os Workers que já existem não mudam.

## Como funciona

1. No app, a Raquel escreve a pergunta.
2. O app procura os temas do Atlas que tratam do assunto (até 5) e manda ao Worker só: a pergunta, o texto desses temas, a data de hoje e a lista de matérias (ids e nomes). Nada pessoal vai junto: nem nome, nem notas, nem agenda, nem progresso.
3. O Gemini responde só com o texto dos temas e mostra de onde tirou. Se não estiver lá, diz que não está.
4. Ele também pode sugerir uma ação: guardar um compromisso na Agenda, guardar uma nota de prova, mostrar os números dela ou abrir uma matéria. Quem executa é o app, e só depois do toque da Raquel em "Salvar". Números e medalhas são calculados no próprio aparelho.

## Proteções (sem senha, por decisão do Pedro)

- Chave só como segredo do Worker (`GEMINI_API_KEY`).
- Só aceita chamadas do endereço do site (`ALLOWED_ORIGIN`).
- Com o KV `ATLAS`: 20 perguntas a cada 10 minutos por aparelho e 100 por dia no total (`LIMITE_DIA`). O KV guarda só esses contadores. Nenhuma pergunta ou resposta fica guardada no Worker.
- Pergunta com no máximo 500 caracteres e no máximo 5 temas de até 4.000 caracteres cada.
- `store: false`: pede ao Google para não guardar a conversa. No plano grátis, o Google ainda pode usar o conteúdo para melhorar os produtos.

## Para ligar

1. No Cloudflare, o Worker `uces-medicina` está ligado a este repositório. Em Configurações > Build, o Diretório raiz é `servidor`: cada mudança nesta pasta na `main` publica o Worker sozinha. O KV `ATLAS` já vem do `wrangler.toml`.
2. Em Configurações > Variáveis e segredos: segredo `GEMINI_API_KEY` (só no painel, nunca no repositório).
3. Abrir `/health` no endereço do Worker: deve mostrar `chave: true` e `kv: true` (nunca mostra a chave).
4. Preencher `IA_URL` no `index.html` com o endereço do Worker e publicar o Atlas.
