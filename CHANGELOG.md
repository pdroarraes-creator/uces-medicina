# Histórico de versões

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). A versão é `ANO-LETIVO.N`: o ano letivo a que a versão se destina e um número que sobe a cada publicação que quem usa vai notar. A versão aparece no rodapé do app.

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
- Regras do banco (Firestore): proposta em `docs/firestore-regras-proposta.md`, a conferir no console.
- Fisiologia (parciais 2, 3 e 4) e Microbiologia em rascunho nos PRs #2 a #5.
