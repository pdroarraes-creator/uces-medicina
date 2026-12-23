# Dados e privacidade

Descreve o que o Atlas faz hoje com os dados, conferido no código desta versão (2027.2). O texto que a pessoa aceita no app fica em `textoPriv()` no `index.html`. Este documento não é parecer jurídico.

## Resumo

| Dado | Onde fica | Quem vê | Vai para terceiros? |
|---|---|---|---|
| Progresso (cartões, revisões, quiz, histórico, agenda, notas, resultado das finais, medalhas) | Aparelho; com conta Google, também no Firestore (`usuarios/<uid>`) | A própria pessoa | Firebase (Google) guarda, em São Paulo. |
| Nome e e-mail da conta Google | Firebase Authentication | Administradores do Firebase | Firebase (Google). |
| Perfil (nome, telefone, ano de início, resumo da evolução) | Só com aceite na tela Você: `perfis/<uid>` | A pessoa e os administradores | Firebase (Google). |
| Presença (primeiro nome e tema aberto, enquanto online) | `online`, `online_nomes` | Nomes: só administradores. Contagem: todos. | Firebase (Google). |
| Contadores de uso por dia (aberturas do Atlas e de cada tema) | `uso/<dia>` | Administradores | Firebase (Google). Sem nome, e-mail nem horário. |
| Pergunta ao Atlas AI e texto dos temas escolhidos | Passa pelo Worker do Cloudflare e vai ao Google Gemini | Não fica guardada no Worker | Google (Gemini). No plano gratuito do Gemini, o Google pode usar o conteúdo para melhorar os produtos dele e pode haver revisão humana. |
| Comentários do botão Comentário (texto, versão, tela, idioma, data) | `comentarios` no Firestore | Administradores, pelo console | Firebase (Google). Sem nome, e-mail nem uid. |
| Contadores de limite do Atlas AI (por IP a cada 10 minutos e total do dia) | KV do Cloudflare, com validade curta | Ninguém lê como dado pessoal | Cloudflare. |

O que **não** vai ao Atlas AI: nome, e-mail, notas, agenda, progresso, medalhas. Os números e medalhas que ele mostra são calculados no aparelho.

## Conta e aparelho

- Sem conta, tudo fica só no navegador daquele aparelho.
- Com conta Google, cada conta tem a sua cópia no aparelho e na nuvem. Outra pessoa que entre no mesmo aparelho não vê os dados de quem saiu.
- Antes da primeira junção de uma conta num aparelho, o app guarda uma cópia de segurança local do que havia (`atlas-medicina-copia:<uid>`).

## Apagar dados

Na tela Você, a pessoa apaga os dados da nuvem. Sair da conta não apaga nada: a cópia fica guardada no aparelho para a próxima entrada.

## Aceite

O aceite fica em `S.aceite` (`v`, data, escolha online ou só no aparelho). Mudança de finalidade exige texto novo, com versão nova do aceite, e a pessoa vê a mudança e aceita de novo. A versão 2 do aceite (`ACEITE_V = 2`, versão 2027.2 do app) traz o Atlas AI e o uso das contagens e dos comentários para melhorar o app. Não treinamos IA com os dados.

## Bases legais consultadas

- Argentina, **Ley 25.326**: art. 4 (dados não podem ser usados para finalidade diferente da que motivou a coleta), art. 5 (consentimento livre, expresso e informado) e art. 6 (informar finalidade e destinatários antes de coletar). Fonte: InfoLEG.
- Brasil, **LGPD (Lei 13.709/2018)**: art. 6, I (finalidade específica e informada), art. 8, §4 (autorizações genéricas são nulas), art. 8, §6 e art. 9, §2 (mudança de finalidade deve ser informada com destaque; a pessoa pode revogar). Fonte: Planalto.

## Segurança

- A chave do Gemini fica só como segredo no Cloudflare. Nunca no repositório, no site ou em conversa.
- A configuração do Firebase no `nuvem.js` é pública por natureza; a proteção vem das regras do Firestore, que ficam no console.
- O repositório é público: nada de chave, senha ou dado pessoal em código, documentação ou PR.
