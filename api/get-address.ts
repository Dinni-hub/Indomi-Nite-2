import { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  try {
    const { lat, lng } = req.body;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Berikan alamat lengkap untuk latitude ${lat} dan longitude ${lng}. Jawab singkat satu baris.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng
            }
          }
        }
      }
    });

    res.status(200).json({
      text: response.text
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error"
    });
  }
}