# Atlas AI: servidor pequeno (rascunho)

O Atlas é um site público, então a chave do Gemini não pode ficar nele. Este arquivo é o servidor que guarda a chave e conversa com o Gemini.

## Como funciona

1. No app, a Raquel escreve a pergunta.
2. O próprio app procura os temas do Atlas que tratam do assunto (até 5) e manda só o texto desses temas e a pergunta. Nada pessoal vai junto: nem nome, nem notas, nem progresso.
3. Se nenhum tema trata do assunto, o app responde "não achei no Atlas" sem chamar o servidor.
4. O servidor confere o código de acesso, o endereço do site e os limites, e pergunta ao Gemini.
5. O Gemini só pode responder com o texto dos temas. Se não estiver lá, diz que não está. A resposta volta com os temas de origem.

## Proteções

- Chave só numa variável secreta do servidor (`GEMINI_API_KEY`).
- Código de acesso (`ATLAS_CODIGO`), digitado uma vez no aparelho da Raquel. Fica só no aparelho, fora da nuvem do Atlas.
- Só aceita chamadas do endereço do site (`ORIGENS`).
- Limite de 20 perguntas a cada 10 minutos por aparelho e de 100 por dia (`LIMITE_DIA`). Esses limites ficam na memória do servidor, então são uma proteção extra. A principal é o código, junto com o limite do próprio Google.
- Pergunta com no máximo 500 caracteres e no máximo 5 temas de até 4.000 caracteres cada.
- `store: false`: pede ao Google para não guardar a conversa no servidor dele (no plano grátis o Google ainda pode usar o conteúdo para melhorar os produtos).

## Para ligar (só com o OK do Pedro)

- Na Vercel (o repositório já está ligado a ela): mover este arquivo para `api/atlas-ai.js`. A chave e o código entram em Settings > Environment Variables.
- No Cloudflare Workers: adaptar a última parte do arquivo (formato `fetch`). A chave e o código entram como segredos do Worker.
- Depois, preencher `IA_URL` no `index.html` com o endereço do servidor.

Modelo padrão: `gemini-3.5-flash-lite` (pode mudar com `MODELO`).
