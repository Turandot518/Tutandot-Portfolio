import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";
import * as fs from "fs";
import { DEFAULT_PORTFOLIO } from "./src/data/defaultPortfolio";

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

  // Use higher express limits for base64 image uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Synchronously ensure uploads and data dirs exist
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use("/uploads", express.static(uploadsDir));

  const dbPath = path.join(process.cwd(), "src", "data", "db.json");
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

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

  // Get portfolio data (fallback to default if file does not exist)
  app.get("/api/portfolio-data", (req, res) => {
    try {
      if (fs.existsSync(dbPath)) {
        const raw = fs.readFileSync(dbPath, "utf8");
        return res.json(JSON.parse(raw));
      } else {
        fs.writeFileSync(dbPath, JSON.stringify(DEFAULT_PORTFOLIO, null, 2), "utf8");
        return res.json(DEFAULT_PORTFOLIO);
      }
    } catch (err: any) {
      console.error("Failed to read database schema", err);
      return res.status(500).json({ error: "Failed to read database", details: err.message });
    }
  });

  // Save portfolio data with tldcooest validation
  app.post("/api/portfolio-data", (req, res) => {
    const { password, data } = req.body;
    if (password !== "tldcooest") {
      return res.status(401).json({ error: "Unauthorized: Incorrect passcode" });
    }
    if (!data) {
      return res.status(400).json({ error: "Missing dataset payload" });
    }

    try {
      fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf8");
      return res.json({ success: true, message: "Portfolio parameters updated successfully on server." });
    } catch (err: any) {
      console.error("Failed to write database schema", err);
      return res.status(500).json({ error: "Failed to save portfolio configuration", details: err.message });
    }
  });

  // Upload an image via Base64 with tldcooest protection
  app.post("/api/upload-image", (req, res) => {
    const { password, base64Data, fileName } = req.body;
    if (password !== "tldcooest") {
      return res.status(401).json({ error: "Unauthorized" });
    }
    if (!base64Data || !fileName) {
      return res.status(400).json({ error: "Missing base64Data or fileName parameters" });
    }

    try {
      const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let fileBuffer: Buffer;
      let cleanFileName = fileName.replace(/[^a-zA-Z0-9\.\-_]/g, "_");
      
      if (matches && matches.length === 3) {
        fileBuffer = Buffer.from(matches[2], "base64");
      } else {
        fileBuffer = Buffer.from(base64Data, "base64");
      }

      const uniqueName = `upload_${Date.now()}_${cleanFileName}`;
      const destPath = path.join(uploadsDir, uniqueName);
      
      fs.writeFileSync(destPath, fileBuffer);
      return res.json({ 
        success: true, 
        url: `/uploads/${uniqueName}` 
      });
    } catch (err: any) {
      console.error("Failed handling asset upload on backend", err);
      return res.status(500).json({ error: "Failed to write raw image asset", details: err.message });
    }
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
