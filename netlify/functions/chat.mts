// Runs on Netlify's server, so the API key is never sent to visitors
import * as site from '../../src/data/platformData';
import { generateAIResponse } from '../../src/data/aiEngine';

const MODELS = [process.env.GEMINI_MODEL, 'gemini-3.1-flash-lite', 'gemini-3.8-flash'].filter(Boolean);

const facts = JSON.stringify(site, (key, value) => (/price|image/i.test(key) ? undefined : value));
const guides = ['maintenance schedule', "won't power on", 'charger not charging', 'brake squeal']
  .map((q) => JSON.stringify(generateAIResponse(q).card))
  .join('\n');

const RULES = `You are the ESJEC Racing website assistant for the Beetle 8.0, STAG and RHYNO electric ATVs.
Answer only about these vehicles, the team and this website, using the information below.
Never invent specifications. If the information is not there, say you do not know and suggest the Support form.
Never state a price or running cost; say pricing is available on request.
STAG, RHYNO and Beetle 8.0 figures are proposed, not tested results.
For safety problems tell the user to stop riding and contact the team.
Reply in short plain sentences, under 90 words, without headings or tables.

WEBSITE INFORMATION:
${facts}

SUPPORT GUIDES:
${guides}`;

export default async (req: Request) => {
  const key = process.env.GEMINI_API_KEY;
  if (req.method !== 'POST' || !key) return new Response('Unavailable', { status: 503 });

  const body = await req.json().catch(() => null);
  const message = String(body?.message ?? '').slice(0, 500);
  if (!message) return new Response('Empty', { status: 400 });

  const past = (Array.isArray(body.history) ? body.history.slice(-6) : [])
    .map((m: { sender?: string; text?: string }) => `${m.sender === 'user' ? 'Visitor' : 'Assistant'}: ${String(m.text ?? '').slice(0, 500)}`)
    .join('\n');

  for (const [i, model] of MODELS.entries()) {
    try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      signal: AbortSignal.timeout(i === 0 ? 5500 : 3500),
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: RULES }] },
        contents: [{ role: 'user', parts: [{ text: `Chat so far:\n${past}\n\nVisitor's new question: ${message}` }] }],
      }),
    });
    if (!res.ok) {
      console.log(model, res.status, await res.text());
      continue;
    }
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string; thought?: boolean }) => (p.thought ? '' : p.text ?? ''))
      .join('')
      .trim();
    if (text) return Response.json({ text });
    } catch (error) {
      console.log(model, String(error));
    }
  }
  return new Response('AI unavailable', { status: 502 });
};

export const config = { path: '/api/chat' };
