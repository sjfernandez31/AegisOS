const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

function readJsonBody(req) {
  if (!req || req.body == null) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  if (Buffer.isBuffer(req.body)) {
    try {
      return JSON.parse(req.body.toString("utf8"));
    } catch {
      return null;
    }
  }
  if (typeof req.body === "object") {
    return req.body;
  }
  return null;
}

function applyCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function categoryInstruction(category) {
  const categoryMap = {
    "threat-analysis": "Prioritize adversary behavior, indicators of compromise, MITRE ATT&CK mapping, and containment guidance.",
    "network-security": "Prioritize network exposure, service posture, hardening guidance, and operational risk.",
    "business-security": "Prioritize business operations, documentation quality, response planning, and security-program guidance.",
    "personal-security": "Prioritize non-technical clarity, account safety, privacy, and practical defensive next steps."
  };
  return categoryMap[category] || "Provide a polished, security-focused response grounded in the supplied evidence.";
}

module.exports = async (req, res) => {
  applyCors(res);

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "AegisOS is not fully configured yet. Please try again shortly." });
  }

  const body = readJsonBody(req);
  if (body === null) {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  const { systemPrompt, userContent, toolType, toolCategory } = body;
  if (!systemPrompt || !userContent || !toolType) {
    return res.status(400).json({ error: "Missing required analysis details." });
  }

  const finalSystemPrompt = [
    "You are AegisOS, a premium cybersecurity operations platform assistant.",
    `Current tool: ${toolType}.`,
    categoryInstruction(toolCategory),
    systemPrompt
  ].join("\n");

  try {
    const response = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        temperature: 0.2,
        messages: [
          { role: "system", content: finalSystemPrompt },
          { role: "user", content: userContent }
        ]
      })
    });

    const payload = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: payload?.error?.message || "AegisOS could not complete the analysis right now."
      });
    }

    const content = payload?.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ error: "The AI response was empty. Please try again." });
    }

    return res.status(200).json({ content });
  } catch (error) {
    return res.status(500).json({
      error: "AegisOS hit a secure backend issue while contacting the analysis service. Please try again shortly."
    });
  }
};
