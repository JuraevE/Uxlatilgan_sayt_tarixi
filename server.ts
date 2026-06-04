import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    try {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI client:", e);
      return null;
    }
  }
  return aiClient;
}

// API Route for CENER Smart AI Assistant
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    res.status(400).json({ error: "Message is required" });
    return;
  }

  const ai = getGeminiClient();

  if (!ai) {
    // Elegant fallback simulation when API key is missing during workspace construction
    setTimeout(() => {
      const isSpanish = /hola|energ|espa|cener/i.test(message);
      if (isSpanish) {
        res.json({
          text: `[Simulación de IA CENER] ¡Gracias por ponerse en contacto con el Centro Nacional de Energías Renovables! Su consulta sobre "${message}" ha sido recibida. CENER ofrece servicios avanzados globales en energía Eólica (LEA), Solar, Bioma (BIO2C) y Redes Inteligentes. Para habilitar respuestas reales de IA, por favor configure su GEMINI_API_KEY en los Secretos.`,
        });
      } else {
        res.json({
          text: `[CENER AI Advisor Simulation] Thank you for contacting the National Renewable Energy Centre of Spain. Your query regarding "${message}" has been received. CENER provides world-class applied R&D and certification in Wind (LEA Test Bench), Solar energy, Biomass (BIO2C), and Smart Grids. Please provide a GEMINI_API_KEY in active Secrets to enable live AI responses.`,
        });
      }
    }, 1000);
    return;
  }

  try {
    const formattedHistory = Array.isArray(history)
      ? history.map((h: any) => ({
          role: h.role === "assistant" ? "model" as const : "user" as const,
          parts: [{ text: h.content }],
        }))
      : [];

    const systemInstruction = 
      "You are the CENER (National Renewable Energy Centre of Spain) Smart Energy Research Assistant. " +
      "You are a helpful, authoritative, and scientifically accurate public-private expert chatbot integrated into the CENER web platform. " +
      "You field inquiries about CENER's mission (founded in 2002, HQ in Sarriguren/Pamplona, Spain), its technical departments " +
      "(Wind Energy, Solar Thermal, Photovoltaics, Biomass, Smart Grids, Hydrogen), and its world-class test benches (LEA Wind Turbine Test " +
      "Laboratory and BIO2C Biorefinery in Sangüesa). Offer technical advice in a clear, academic and corporate tone. " +
      "Support Spanish and English seamlessly. Answer in the same language of the user's latest query. If the user asks general questions " +
      "about climate, solar calculators, wind loads, or bio-fuels, relate them to CENER's research and testing capabilities.";

    const contents = [...formattedHistory, { role: "user" as const, parts: [{ text: message }] }];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Error contacting Gemini Brain",
      details: error.message || error,
    });
  }
});

// API Route for energy assessment parameters lookup
app.get("/api/energy-rates", (req, res) => {
  // Returns representative regional renewable potentials for Spanish cities (CENER Solar/Wind databases)
  res.json({
    pamplona: { wind: 6.2, solar: 1350, biomass: 80 },
    madrid: { wind: 4.1, solar: 1650, biomass: 50 },
    sevilla: { wind: 3.2, solar: 1900, biomass: 60 },
    barcelona: { wind: 4.8, solar: 1450, biomass: 40 },
    zaragoza: { wind: 7.2, solar: 1550, biomass: 75 },
    bilbao: { wind: 5.5, solar: 1150, biomass: 90 },
  });
});

// Setup Vite Dev server or Serve static files
async function init() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CENER Server successfully booted on http://0.0.0.0:${PORT}`);
  });
}

init();
