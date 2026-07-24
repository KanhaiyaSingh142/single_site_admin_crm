import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Gemini AI endpoint for generating content (Real Estate Descriptions, Copy, Lead Emails, SEO Titles)
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { type, prompt, contextData } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: "GEMINI_API_KEY environment variable is missing."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      let systemInstruction = "You are an expert luxury real estate & business digital agency copywriter and CRM growth advisor.";
      
      if (type === 'property_description') {
        systemInstruction = "You are a top-tier luxury real estate property marketer. Write an alluring, highly sophisticated property listing description based on the provided specifications. Highlight architectural details, key amenities, and lifestyle perks. Keep it under 200 words.";
      } else if (type === 'lead_email_reply') {
        systemInstruction = "You are an elite real estate & business concierge. Draft a professional, warm, and highly persuasive personal response email to a prospective client lead. Reference their specific message and offer next steps.";
      } else if (type === 'seo_meta') {
        systemInstruction = "You are an SEO specialist for high-converting websites. Generate compelling page title tag, meta description, and top 5 targeted keywords based on the prompt.";
      } else if (type === 'section_content') {
        systemInstruction = "You are a website content strategy director. Generate engaging section headings, body copy, and call-to-action text for business/real-estate websites.";
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `${prompt}\nContext: ${JSON.stringify(contextData || {})}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response." });
    }
  });

  // Vite middleware setup for development vs production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
