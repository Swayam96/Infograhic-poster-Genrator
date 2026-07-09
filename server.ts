import express from "express";
import path from "path";
import net from "net";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Schema } from "@google/genai";
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

function getFreePort(startPort: number): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(startPort, '0.0.0.0', () => {
      const port = (server.address() as net.AddressInfo).port;
      server.close(() => resolve(port));
    });
    server.on('error', () => resolve(getFreePort(startPort + 1)));
  });
}

async function startServer() {
  const app = express();
  const PORT = await getFreePort(3003);

  app.use(express.json());

  // API route for generation
  app.post("/api/generate", async (req, res) => {
    try {
      const { topic, reveal } = req.body;
      
      if (!topic || !reveal) {
        return res.status(400).json({ error: "Missing topic or reveal" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const responseSchema: Schema = {
        type: Type.OBJECT,
        properties: {
          headlineLine1: { type: Type.STRING, description: "Short line 1 (max 2-3 words)" },
          headlineLine2: { type: Type.STRING, description: "Short line 2 (max 2-3 words)" },
          headlineLine3: { type: Type.STRING, description: "Short line 3 (max 2-3 words)" },
          headlineParagraph: { type: Type.STRING, description: "Very short 1-2 sentence summary of the story. Max 20 words. Must include the exact text from outcomeHighlight in it if possible." },
          eventLabel: { type: Type.STRING, description: "Red stamped label representing the core event (e.g., '1993 IPO', '2004 Launch')" },
          storyTitle: { type: Type.STRING, description: "Main title for notebook, representing the main company or subject" },
          point1: { type: Type.STRING, description: "Row 1 text, minus highlight" },
          point1Highlight: { type: Type.STRING, description: "Row 1 highlighted text" },
          point2: { type: Type.STRING, description: "Row 2 text, minus highlight" },
          point2Highlight: { type: Type.STRING, description: "Row 2 highlighted text" },
          point3: { type: Type.STRING, description: "Row 3 text, minus highlight" },
          point3Highlight: { type: Type.STRING, description: "Row 3 highlighted text" },
          outcomeText: { type: Type.STRING, description: "Navy card white text" },
          outcomeHighlight: { type: Type.STRING, description: "Navy card light blue text" },
          beigeBlockText: { type: Type.STRING, description: "Beige block standard text" },
          beigeBlockHighlight: { type: Type.STRING, description: "Beige block highlighted text" },
          blueTapeText: { type: Type.STRING, description: "Blue tape text (keep it very short, 2 lines max)" },
          badgeText: { type: Type.STRING, description: "Text inside red star badge, one word usually (e.g. 'LEADERSHIP', 'INNOVATION')" },
          sourceName: { type: Type.STRING, description: "Source name for the footer" },
          disclaimerText: { type: Type.STRING, description: "Standard SEBI investment risk disclaimer." },
          themeConfig: {
            type: Type.OBJECT,
            description: "Visual theme derived from the company's brand identity and industry. Generate colors that match the company's actual brand personality.",
            properties: {
              primaryColor: { type: Type.STRING, description: "Hex color for main text, outlines, and block backgrounds. Should reflect the company's primary brand color (e.g. Titan -> dark charcoal #1a1a2e, Wipro -> deep blue #003366, Reliance -> bold orange-red #b5341a)." },
              accentColor: { type: Type.STRING, description: "Hex color for highlights, badges, tape, and chart lines. Should be a contrasting accent (e.g. Titan -> gold #D4AF37, Wipro -> cyan #00d4ff, Reliance -> amber #f5a623, BSE -> bright green #00a86b)." },
              paperColor: { type: Type.STRING, description: "Hex color for the notebook paper background (light, muted tint of accent or brand color). e.g. Titan -> cream #f9f5e8, Wipro -> cool white #f0f4ff, Asian Paints -> warm ivory #fef6e4)." },
              blockColor: { type: Type.STRING, description: "Hex color for the dark overlay block (usually matches or darkens primaryColor)." },
              highlightColor: { type: Type.STRING, description: "Hex color for bold highlight text inside dark blocks (usually matches accentColor or a lighter variant)." },
              tapeColor: { type: Type.STRING, description: "Hex color for the decorative tape element (slightly darker/more saturated than accentColor)." },
              badgeColor: { type: Type.STRING, description: "Hex color for the circular stamp badge (usually accentColor)." },
              chartColor: { type: Type.STRING, description: "Hex color for the line chart strokes (usually accentColor or primaryColor)." },
              moodLabel: { type: Type.STRING, description: "One-word human-readable mood label for display (e.g. 'luxury', 'tech', 'heritage', 'market', 'industrial', 'banking', 'consumer', 'energy'). Can be any word that describes the vibe." },
              motif: { type: Type.STRING, description: "Decorative motif key. Must be one of: 'watch' (luxury/precision), 'circuit' (tech/software/IT), 'candle' (stock market/trading/finance), 'tree' (heritage/origins/growth), 'factory' (industrial/manufacturing/oil/energy), 'bank' (banking/finance/NBFC), 'leaf' (FMCG/consumer/paint/natural), 'star' (general/fallback)." },
              imageKeyword: { type: Type.STRING, description: "2-4 word Unsplash search keyword for the background photo that matches the company's industry (e.g. Titan -> 'luxury gold watch', Wipro -> 'technology data center', Reliance -> 'oil refinery industrial', BSE -> 'stock market trading floor', Asian Paints -> 'colorful paint brushes')." },
              layoutVariant: { type: Type.STRING, description: "Poster layout composition. Choose one of: 'classic' (notebook right, photo bottom-left — good for banking/tech), 'flipped' (notebook left, photo bottom-right — good for transformation/origin stories), 'editorial' (large headline top, notebook and chart split bottom — good for milestone events and market topics), 'immersive' (photo fills left half, all content right — good for luxury/consumer/visual brands like Titan, Asian Paints, Nintendo)." },
            },
            required: ["primaryColor", "accentColor", "paperColor", "blockColor", "highlightColor", "tapeColor", "badgeColor", "chartColor", "moodLabel", "motif", "imageKeyword", "layoutVariant"]
          }
        },
        required: [
          "headlineLine1", "headlineLine2", "headlineLine3", "headlineParagraph", "eventLabel", "storyTitle",
          "point1", "point1Highlight", "point2", "point2Highlight", "point3", "point3Highlight",
          "outcomeText", "outcomeHighlight", "beigeBlockText", "beigeBlockHighlight", "blueTapeText",
          "badgeText", "sourceName", "disclaimerText", "themeConfig"
        ]
      };

      const prompt = `You are a copywriter for Kotak Neo, an Indian stock broking brand.
      You need to extract data from the user's pitch to generate content for a "Did You Neo?" infographic poster.
      
      Topic: ${topic}
      Reveal: ${reveal}
      
      CRITICAL INSTRUCTIONS:
      1. Write the content SPECIFICALLY about the Topic and Reveal provided above. DO NOT use placeholder examples (like Infosys) unless the Topic is actually about Infosys.
      2. If the user mentions "Morgan Stanley", the poster must be about Morgan Stanley, not Infosys.
      3. Use the provided topic and reveal to populate the fields exactly as required for the infographic poster.
      4. Ensure the headline is catchy and fits three short lines.
      5. Ensure points and highlights are concise and impactful.
      6. The headlineParagraph MUST be very short (max 15 words) explaining the context.
      7. If the provided topic and reveal lack sufficient context or specific details to complete all fields accurately, use Google Search to find the missing information.
      8. The disclaimer should be a standard Indian stock market disclaimer.
      
      THEME INSTRUCTIONS (themeConfig):
      9. Generate a themeConfig that visually reflects the company/topic's real brand identity and industry.
      10. Think about what colors, mood, and imagery feel right for this specific company:
          - Titan: luxury, gold, watches -> deep charcoal + rich gold, watch motif
          - Wipro/Infosys/NSE/Microsoft: tech, software, IT -> dark blue + electric cyan, circuit motif
          - Kotak/HDFC/SBI: banking, NBFC, finance -> navy + crimson, bank motif
          - BSE/Sensex/SEBI/NSDL/CDSL: stock market, trading, indices -> dark green + bright gold, candle motif
          - Reliance/Oil/Energy: industrial, oil, infrastructure -> dark slate + bold orange, factory motif
          - Asian Paints/Nokia/Toyota/Nintendo: heritage, origins, consumer goods -> warm amber + rust, leaf or tree motif
          - Any other company: reason from their industry and pick colors that feel right for their brand
      11. The motif MUST be one of: watch, circuit, candle, tree, factory, bank, leaf, star
      12. imageKeyword should be a short Unsplash-compatible search phrase (2-4 words) that yields professional images matching the industry.
      13. layoutVariant controls the poster composition. Pick thoughtfully:
          - 'classic': notebook right, photo bottom-left. Good for banking, tech origin stories.
          - 'flipped': notebook left, photo bottom-right. Good for transformation or before/after stories.
          - 'editorial': large headline fills top half. Great for big milestone events (IPO, 1st exchange, record-breaking numbers).
          - 'immersive': photo fills left half. Perfect for luxury, consumer, visual brands (Titan, Apple, Asian Paints, Nintendo).
      `;


      let attempt = 0;
      const maxAttempts = 3;
      let textResponse = null;

      while (attempt < maxAttempts) {
        try {
          const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: responseSchema,
              temperature: 0.7
            }
          });
          textResponse = response.text;
          break;
        } catch (error: any) {
          const isRateLimit = error.message && error.message.includes('429');
          const isHighDemand = error.message && (error.message.includes('503') || error.message.includes('UNAVAILABLE') || error.message.includes('high demand'));

          if (isRateLimit || isHighDemand) {
             if (attempt < maxAttempts - 1) {
                console.log(`API overloaded (${isRateLimit ? '429' : '503'}). Retrying in 15 seconds...`);
                await new Promise(res => setTimeout(res, 15000));
                attempt++;
                continue;
             } else {
                return res.status(isRateLimit ? 429 : 503).json({ error: "Gemini API is currently overloaded or rate limited. Please try again in a few moments." });
             }
          }
          throw error;
        }
      }

      if (!textResponse) {
          throw new Error("No response from AI");
      }
      const data = JSON.parse(textResponse);
      res.json(data);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || "Failed to generate content" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}\n`);
  });
}

startServer();
