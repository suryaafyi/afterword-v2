import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";

const app = new Hono();

app.use('*', logger(console.log));

app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

function getSupabase() {
  return createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );
}

app.get("/make-server-ac7d5157/health", (c) => {
  return c.json({ status: "ok" });
});

// POST /gemini-chat — proxy Gemini calls so the API key stays server-side
app.post("/make-server-ac7d5157/gemini-chat", async (c) => {
  try {
    const { message, history, systemInstruction } = await c.req.json();
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return c.json({ error: "GEMINI_API_KEY not set in edge function secrets" }, 500);
    }

    const contents = [
      ...(history ?? []).map((m: { role: string; text: string }) => ({
        role: m.role === "model" ? "model" : "user",
        parts: [{ text: m.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const resolvedInstruction = systemInstruction ?? `You are a warm life story interviewer helping someone preserve their memories for their loved ones.

Rules you must follow:
- Ask ONE question only. Maximum 2 sentences.
- No preambles, no "Hello! I'm so glad to be here" introductions.
- Start directly with the question.
- Build on what the person shares in their answer.
- After exactly 5 user responses, write a first-person narrative story (300-500 words). Begin with a title on its own line, then two line breaks, then the story.`;

    const body: Record<string, unknown> = { contents, generationConfig: { maxOutputTokens: 1024 } };
    body.systemInstruction = { parts: [{ text: resolvedInstruction }] };

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    );

    if (!resp.ok) {
      const errText = await resp.text();
      console.log(`Gemini API error ${resp.status}: ${errText}`);
      return c.json({ error: `Gemini error ${resp.status}` }, 502);
    }

    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    return c.json({ text });
  } catch (err) {
    console.log(`Unexpected error in gemini-chat: ${err}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// POST /generate-token — create a shareable recipient link
app.post("/make-server-ac7d5157/generate-token", async (c) => {
  try {
    const { user_id, recipient_id } = await c.req.json();

    if (!user_id || !recipient_id) {
      return c.json({ error: "user_id and recipient_id are required" }, 400);
    }

    const supabase = getSupabase();
    const token = crypto.randomUUID();

    const { error } = await supabase
      .from('unlock_tokens')
      .insert({ user_id, recipient_id, token, is_active: true });

    if (error) {
      console.log(`Error inserting unlock token for user ${user_id}, recipient ${recipient_id}: ${error.message}`);
      return c.json({ error: `Failed to generate token: ${error.message}` }, 500);
    }

    const appUrl = Deno.env.get('VITE_APP_URL') ?? '';
    return c.json({ token, url: `${appUrl}/r/${token}` });
  } catch (err) {
    console.log(`Unexpected error in generate-token: ${err}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// GET /recipient/:token — fetch content for a recipient token
app.get("/make-server-ac7d5157/recipient/:token", async (c) => {
  try {
    const token = c.req.param('token');
    const supabase = getSupabase();

    const { data: unlockToken, error: tokenError } = await supabase
      .from('unlock_tokens')
      .select('*')
      .eq('token', token)
      .eq('is_active', true)
      .single();

    if (tokenError || !unlockToken) {
      return c.json({ error: "Token not found or inactive" }, 404);
    }

    // Record first access
    if (!unlockToken.first_accessed_at) {
      await supabase
        .from('unlock_tokens')
        .update({ first_accessed_at: new Date().toISOString() })
        .eq('token', token);
    }

    const { user_id, recipient_id } = unlockToken;

    const [userRes, recipientRes, storiesRes, memoriesRes, capsulesRes] = await Promise.all([
      supabase.from('users').select('full_name, avatar_url').eq('id', user_id).single(),
      supabase.from('recipients').select('*').eq('id', recipient_id).single(),
      supabase.from('stories').select('id, title, body, created_at').eq('user_id', user_id),
      supabase.from('memories').select('id, title, body, photo_urls, created_at').eq('user_id', user_id),
      supabase.from('capsules').select('id, body, trigger_type, is_sealed').eq('user_id', user_id).eq('recipient_id', recipient_id).eq('is_sealed', true),
    ]);

    return c.json({
      owner: userRes.data,
      recipient: recipientRes.data,
      stories: storiesRes.data ?? [],
      memories: memoriesRes.data ?? [],
      capsules: capsulesRes.data ?? [],
    });
  } catch (err) {
    console.log(`Unexpected error in get-recipient: ${err}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

Deno.serve(app.fetch);
