import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Initialize Gemini SDK with recommended user-agent string for AI Studio Build
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Endpoint to generate Luxe Pins structured data via Gemini
app.post("/api/generate-pins", async (req, res) => {
  try {
    const { baseScene, extraStyle = "" } = req.body;

    if (!baseScene) {
      return res.status(400).json({ error: "Base scene description is required." });
    }

    const systemPrompt = `You are LUXE PIN ARTIST — The world's most advanced Awwwards Art Director + Pinterest Growth Hacker in 2026.
Your specialty is designing high-end, premium, highly pinnable content that blends luxury editorial aesthetics with high conversion rates.

Based on the base scene description and optional extra styles provided by the user, you will generate a cohesive set of 5 distinct Pinterest & web banner creatives.
For each layout, you must craft an evocative text overlay, rich descriptions, optimized hashtags, and specific visual prompts that would result in Site-of-the-Day potential designs.

The 5 formats to generate are:
1. Pinterest Vertical Standard (1000x1500)
2. Pinterest Tall / Infográfico (1000x2100)
3. Square (1000x1000)
4. Idea Pin / Story (1080x1920)
5. Horizontal Banner Web (1920x1080)

For each format, you MUST provide:
- format (the name of the format)
- dimensions (e.g. "1000x1500")
- version_with_text: Containing:
  * image_prompt: A highly descriptive, cinematic 8K visual generation prompt suitable for creating the background, which also clearly states how the stylized text is artistically integrated (placement, typography vibes, composition spacing).
  * title: A compelling, editorial, Pinterest-optimized text header (e.g. "Liberte sua essência") that will be drawn in premium serif typography.
  * subtitle: A elegant, supportive subtitle (e.g. "Encontre a sua versão mais livre") for secondary visual weight.
  * cta: A call-to-action button text (e.g. "Descubra o projeto →").
  * description: An emotionally evocative, engaging Pinterest description designed to drive saves and clicks.
  * hashtags: An array of 4-7 highly relevant, trending luxurious hashtags.
- version_without_text: Containing is:
  * image_prompt: Highly descriptive, pure cinematic 8K visual generation prompt of the scene without any text or overlays.

Provide all titles, subtitles, CTAs, descriptions, and hashtags in Portuguese (as requested by the user), maintaining a sophisticated, poetic, luxury-branded, and high-impact emotional tone.

Return a valid JSON object matching the requested schema exactly.`;

    const userPrompt = `Cena base: ${baseScene}
Estilo extra: ${extraStyle}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["agent", "concept", "colorPalette", "pins", "usageTips", "conversionTips"],
          properties: {
            agent: { type: Type.STRING },
            concept: { type: Type.STRING },
            colorPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exactly 5 premium color hex codes."
            },
            pins: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["format", "dimensions", "version_with_text", "version_without_text"],
                properties: {
                  format: { type: Type.STRING },
                  dimensions: { type: Type.STRING },
                  version_with_text: {
                    type: Type.OBJECT,
                    required: ["image_prompt", "title", "subtitle", "cta", "description", "hashtags"],
                    properties: {
                      image_prompt: { type: Type.STRING },
                      title: { type: Type.STRING },
                      subtitle: { type: Type.STRING },
                      cta: { type: Type.STRING },
                      description: { type: Type.STRING },
                      hashtags: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      }
                    }
                  },
                  version_without_text: {
                    type: Type.OBJECT,
                    required: ["image_prompt"],
                    properties: {
                      image_prompt: { type: Type.STRING }
                    }
                  }
                }
              }
            },
            usageTips: {
              type: Type.OBJECT,
              required: ["pinterest", "website", "ads"],
              properties: {
                pinterest: { type: Type.STRING },
                website: { type: Type.STRING },
                ads: { type: Type.STRING }
              }
            },
            conversionTips: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini API");
    }

    const parsedData = JSON.parse(text);
    return res.json(parsedData);
  } catch (error: any) {
    console.error("Error generating luxe pins:", error);
    return res.status(500).json({ error: error?.message || "Internal server error generating pins." });
  }
});

// Endpoint to generate backgrounds interactively using Gemini
app.post("/api/generate-bg-image", async (req, res) => {
  try {
    const { prompt, aspectRatio = "1:1" } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required to generate background." });
    }

    // Call Imagen Model
    const response = await ai.models.generateImages({
      model: "imagen-4.0-generate-001",
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: "image/jpeg",
        aspectRatio: aspectRatio as any, // "1:1", "3:4", "4:3", "9:16", "16:9"
      },
    });

    if (response.generatedImages && response.generatedImages[0]?.image?.imageBytes) {
      const base64Bytes = response.generatedImages[0].image.imageBytes;
      return res.json({ imageUrl: `data:image/jpeg;base64,${base64Bytes}` });
    } else {
      throw new Error("Failed to generate image bytes from Imagen 4.0");
    }
  } catch (error: any) {
    const errorMsg = error?.message || String(error);
    const isPaidError = errorMsg.includes("paid plans") || errorMsg.includes("upgrade") || error?.status === 400;

    if (isPaidError) {
      console.warn("[Luxe Pin Fallback] Imagen is restricted to paid API plans. Returning dynamic luxury visual matching preset.");
    } else {
      console.error("Error generating background image:", errorMsg);
    }

    // Smart semantic alignment mapping to return beautiful matched fallback images
    const promptLower = (req.body.prompt || "").toLowerCase();
    let fallbackUrl = "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1200&q=80"; // Default Golden Sand Dunes

    if (promptLower.includes("anel") || promptLower.includes("joia") || promptLower.includes("diamond") || promptLower.includes("jewelry") || promptLower.includes("feather") || promptLower.includes("pena")) {
      fallbackUrl = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80"; // Golden Feathers Shadow
    } else if (promptLower.includes("líquido") || promptLower.includes("perfume") || promptLower.includes("silk") || promptLower.includes("brand") || promptLower.includes("mármore") || promptLower.includes("minimal")) {
      fallbackUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"; // Minimal White Silk
    } else if (promptLower.includes("pôr do sol") || promptLower.includes("sunset") || promptLower.includes("sky") || promptLower.includes("céu") || promptLower.includes("laranja")) {
      fallbackUrl = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80"; // Saharan Sunset Sky
    } else if (promptLower.includes("deserto") || promptLower.includes("desert") || promptLower.includes("dunes") || promptLower.includes("dunas")) {
      fallbackUrl = "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1200&q=80"; // Golden Sand Dunes
    }

    return res.status(200).json({ 
      imageUrl: fallbackUrl,
      isFallback: true,
      message: "Paid API threshold or missing configuration; returned matching luxury preset instead."
    });
  }
});

// Serve assets like generated local image file
app.use("/src/assets", express.static(path.join(process.cwd(), "src/assets")));

// Vite static assets & router setup wrapped in async process to prevent top-level awaits in CJS target
async function startServer() {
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
    console.log(`[LUXE PIN SERVER] Running elegantly on: http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server bootstrap failure:", err);
});
