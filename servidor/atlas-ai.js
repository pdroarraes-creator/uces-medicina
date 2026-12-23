/* Atlas AI: servidor pequeno entre o Atlas e o Gemini.
 *
 * A chave do Gemini fica SÓ aqui, numa variável secreta do servidor (nunca no site, no repositório ou no chat).
 * Variáveis que o Pedro coloca no painel do servidor:
 *   GEMINI_API_KEY  (obrigatória) chave do Google AI Studio
 *   ATLAS_CODIGO    (obrigatória) código de acesso que a Raquel digita uma vez no app
 *   MODELO          (opcional) padrão: gemini-3.5-flash-lite
 *   LIMITE_DIA      (opcional) perguntas por dia neste servidor, padrão 100
 *   ORIGENS         (opcional) endereços do site que podem chamar, separados por vírgula
 *
 * O app manda a pergunta e o texto de até 5 temas do próprio Atlas. O Gemini responde só com esse texto
 * e diz de quais temas tirou a resposta. Se a resposta não estiver nos temas, ele tem que dizer isso.
 */
const MODELO_PADRAO = "gemini-3.5-flash-lite";
const ORIGENS_PADRAO = ["https://pdroarraes-creator.github.io"];
const MAX_PERGUNTA = 500, MAX_TEMAS = 5, MAX_TEXTO = 4000;
const JANELA_MS = 10 * 60 * 1000, MAX_JANELA = 20;

/* limites em memória: valem enquanto a instância está acordada (proteção extra, não a principal) */
const porIp = new Map();
let dia = "", noDia = 0;

const SISTEMA = [
  "Você é o Atlas AI, ajudante de estudo de uma estudante de medicina.",
  "Responda SOMENTE com base nos TEMAS DO ATLAS enviados na mensagem. Não use conhecimento de fora deles.",
  "Se os temas não trazem a resposta, ou trazem só parte dela, diga isso claramente em \"resposta\", marque \"encontrou\" como false e não complete com informação de fora.",
  "Nunca invente valores, doses, números ou referências.",
  "Em \"temas\", liste os ids exatos dos temas de onde tirou a resposta. Se não encontrou, liste os temas mais próximos.",
  "Responda em no máximo 6 frases curtas, no idioma da pergunta (português ou espanhol), em texto simples, sem markdown.",
].join("\n");

const ESQUEMA = {
  type: "object",
  properties: {
    encontrou: { type: "boolean", description: "true só se a resposta está nos temas enviados" },
    resposta: { type: "string", description: "resposta curta, só com base nos temas" },
    temas: { type: "array", items: { type: "string" }, description: "ids dos temas usados" },
  },
  required: ["encontrou", "resposta", "temas"],
};

function iguais(a, b) { /* comparação de tempo constante */
  a = String(a || ""); b = String(b || ""); let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0 && a.length > 0;
}

function limpa(x, max) { return String(x == null ? "" : x).replace(/\s+/g, " ").trim().slice(0, max); }

function textoDaResposta(r) { /* Interactions API: steps[].type "model_output" com content[].text */
  const out = [];
  (r && r.steps || []).forEach(s => { if (s && s.type === "model_output") (s.content || []).forEach(c => { if (c && c.type === "text" && c.text) out.push(c.text); }); });
  if (!out.length && r && typeof r.output_text === "string") out.push(r.output_text);
  return out.join("");
}

async function perguntaAoGemini({ chave, modelo, pergunta, temas, fetchFn }) {
  const blocos = temas.map(t => "### id: " + t.id + "\nMatéria: " + t.materia + "\nTema: " + t.titulo + "\n" + t.texto).join("\n\n");
  const corpo = {
    model: modelo,
    store: false,
    system_instruction: SISTEMA,
    input: "TEMAS DO ATLAS:\n\n" + blocos + "\n\nPERGUNTA: " + pergunta,
    response_format: { type: "text", mime_type: "application/json", schema: ESQUEMA },
    generation_config: { max_output_tokens: 900 },
  };
  const r = await fetchFn("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "x-goog-api-key": chave, "Content-Type": "application/json", "Api-Revision": "2026-05-20" },
    body: JSON.stringify(corpo),
  });
  if (!r.ok) { const e = new Error("gemini " + r.status); e.status = r.status; throw e; }
  const j = await r.json(), txt = textoDaResposta(j);
  let o; try { o = JSON.parse(txt); } catch (e) { const er = new Error("resposta fora do formato"); er.status = 502; throw er; }
  return o;
}

async function atender(req, env, fetchFn) {
  const origens = (env.ORIGENS ? env.ORIGENS.split(",") : ORIGENS_PADRAO).map(s => s.trim()).filter(Boolean);
  const origem = req.headers.origin || "";
  const cab = { "Content-Type": "application/json; charset=utf-8", "Vary": "Origin", "Cache-Control": "no-store" };
  if (origens.includes(origem)) { cab["Access-Control-Allow-Origin"] = origem; cab["Access-Control-Allow-Methods"] = "POST, OPTIONS"; cab["Access-Control-Allow-Headers"] = "Content-Type"; }
  const fim = (status, obj) => ({ status, cab, corpo: obj == null ? "" : JSON.stringify(obj) });
  if (req.method === "OPTIONS") return fim(origens.includes(origem) ? 204 : 403, null);
  if (req.method !== "POST") return fim(405, { erro: "metodo" });
  if (!origens.includes(origem)) return fim(403, { erro: "origem" });
  if (!env.GEMINI_API_KEY || !env.ATLAS_CODIGO) return fim(503, { erro: "nao_configurado" });

  const b = req.body || {};
  if (!iguais(b.codigo, env.ATLAS_CODIGO)) return fim(401, { erro: "codigo" });

  const agora = Date.now(), ip = String(req.headers["x-forwarded-for"] || req.ip || "?").split(",")[0].trim();
  const l = (porIp.get(ip) || []).filter(t => agora - t < JANELA_MS); if (l.length >= MAX_JANELA) return fim(429, { erro: "limite" });
  const hoje = new Date().toISOString().slice(0, 10); if (dia !== hoje) { dia = hoje; noDia = 0; }
  if (noDia >= (+env.LIMITE_DIA || 100)) return fim(429, { erro: "limite_dia" });

  const pergunta = limpa(b.pergunta, MAX_PERGUNTA);
  const temas = (Array.isArray(b.temas) ? b.temas : []).slice(0, MAX_TEMAS).map(t => ({ id: limpa(t && t.id, 80), titulo: limpa(t && t.titulo, 120), materia: limpa(t && t.materia, 60), texto: limpa(t && t.texto, MAX_TEXTO) })).filter(t => t.id && t.texto);
  if (pergunta.length < 3) return fim(400, { erro: "pergunta" });
  if (!temas.length) return fim(400, { erro: "temas" });

  l.push(agora); porIp.set(ip, l); noDia++;
  try {
    const o = await perguntaAoGemini({ chave: env.GEMINI_API_KEY, modelo: env.MODELO || MODELO_PADRAO, pergunta, temas, fetchFn });
    const ids = new Set(temas.map(t => t.id));
    const usados = (Array.isArray(o.temas) ? o.temas : []).map(String).filter(x => ids.has(x));
    return fim(200, { encontrou: o.encontrou === true && usados.length > 0, resposta: limpa(o.resposta, 1500), temas: usados.length ? usados : temas.map(t => t.id) });
  } catch (e) {
    return fim(e.status === 429 ? 429 : 502, { erro: e.status === 429 ? "limite_google" : "gemini" });
  }
}

/* formato de função da Vercel: para ligar, mover para api/atlas-ai.js */
module.exports = async (req, res) => {
  let body = req.body; if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const r = await atender({ method: req.method, headers: req.headers || {}, body, ip: req.socket && req.socket.remoteAddress }, process.env, fetch);
  res.statusCode = r.status; for (const k in r.cab) res.setHeader(k, r.cab[k]); res.end(r.corpo);
};
module.exports.atender = atender;
module.exports.textoDaResposta = textoDaResposta;
