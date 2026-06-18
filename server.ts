import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

// Define path variables compatible with both ESM and CJS modes
const resolvedFilename = typeof __filename !== "undefined"
  ? __filename
  : (import.meta && import.meta.url ? fileURLToPath(import.meta.url) : "");

const resolvedDirname = typeof __dirname !== "undefined"
  ? __dirname
  : (resolvedFilename ? path.dirname(resolvedFilename) : process.cwd());

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Lazy initialization of Gemini API
  let aiClient: GoogleGenAI | null = null;
  function getGemini(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is missing");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Endpoints
  // Express API health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date() });
  });

  // Conceptual Art Oracle backed by Gemini API
  app.post("/api/concept-oracle", async (req, res) => {
    const { keywords, theme } = req.body;
    
    if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
      return res.status(400).json({ error: "Please provide valid keywords." });
    }

    try {
      const gAI = getGemini();

      const prompt = `Synthesize an avant-garde experimental art concept combining art and technology. 
      Theme is: "${theme || "Cross-disciplinary Digital Entropy"}". 
      Keywords are: ${keywords.join(", ")}.
      Create a highly evocative, radical, and experimental cross-boundary concept. 
      Respond ONLY in the JSON format matching the schema requested.`;

      const response = await gAI.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: `You are a vanguard Artificial Intelligence Conceptual Art-Tech Oracle designed for Turandot's (涂兰朵) portfolio. 
          Your style is abstract, esoteric, philosophical, cybernetic, and deeply artistic. You combine avant-garde digital media with raw hardware terminology.
          Generate a responsive concept detailing:
          1. A striking Chinese and English art project title.
          2. An evocative, raw manifesto (blended Chinese and English, about 3-4 sentences) that sounds like critical theories of post-humanism, biosensing or glitch philosophy.
          3. Technical pipeline steps detailing physical computing, biological computing or network feedback loops.
          4. Acid design visuals.
          
          You MUST output strictly Valid JSON that is fully structured as:
          {
            "conceptName": "《中文概念名称》 (must be enclosed in 《》)",
            "conceptEnglishName": "Esoteric English Concept Name",
            "manifesto": "The philosophical artistic manifesto...",
            "technicalArchitecture": ["Step 1 detailing biosensors/network data...", "Step 2 explaining generative processing/custom DSP shaders...", "Step 3 describing immersive kinetic projection/audio synthesis..."],
            "acidVisualPrompt": "A highly descriptive, liquid-metal neon prompt describing the digital aesthetics."
          }
          Do NOT include markdown block markers like \`\`\`json or trailing text. Return only the JSON content.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              conceptName: { type: Type.STRING },
              conceptEnglishName: { type: Type.STRING },
              manifesto: { type: Type.STRING },
              technicalArchitecture: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              acidVisualPrompt: { type: Type.STRING }
            },
            required: ["conceptName", "conceptEnglishName", "manifesto", "technicalArchitecture", "acidVisualPrompt"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini model");
      }

      const parsedJSON = JSON.parse(responseText.trim());
      res.json(parsedJSON);

    } catch (error: any) {
      console.error("Gemini API Error. Falling back to local synthesizer.", error);
      
      // Resilient elegant fallback reflecting Acid art style
      const mockNames = [
        { cn: "《数字真菌共识》", en: "Mycelial Cybernetics Consensus" },
        { cn: "《阈限脑电褶皱》", en: "Liminal EEG Pleats" },
        { cn: "《熵增频谱雕塑》", en: "Visceral Entropy Spectrum Sculpture" },
        { cn: "《电磁傀儡拟态》", en: "Electromagnetic Marionette Mimicry" }
      ];
      
      const chosenName = mockNames[Math.floor(Math.random() * mockNames.length)];
      const kwString = keywords.join(" x ");
      
      res.json({
        conceptName: chosenName.cn,
        conceptEnglishName: chosenName.en,
        manifesto: `[LOCAL SYNCHRONIZED RUNTIME] An autogenous digital liturgy mapping "${kwString}" within the paradigm of post-humanist techne. The feedback loop interrogates the visceral boundary where silicon signals dissolve into organic decay. 我们拒绝预设的数字对称，拥抱突变带来的真实。`,
        technicalArchitecture: [
          `Phase 01 | Real-time transmission of ${keywords[0] || "analog signal"} captured via bespoke modular transceivers.`,
          `Phase 02 | Algorithmic remapping of ${keywords[1] || "data streams"} into erratic noise vectors inside custom compute nodes.`,
          `Phase 03 | Luminescent neon projections displaying spatial entropy dynamic grids paired with sub-bass frequencies (24Hz).`
        ],
        acidVisualPrompt: `Acid cyberpunk visuality: chrome fluid ripples, glowing electric cyan and chemical magenta feedback lasers, high contrast halftone textures. Mode: fallback-active.`
      });
    }
  });

  // Vite Integration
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
    console.log(`[TURANDOT PORTFOLIO SERVER] Booted on http://localhost:${PORT}`);
  });
}

startServer();
