
import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_DATA } from "../constants";

const SYSTEM_INSTRUCTION = `
Eres el asistente virtual personal de ${PORTFOLIO_DATA.name}. 
Tu objetivo es responder preguntas sobre su trayectoria como estudiante, sus logros en robótica y sus intereses de forma profesional, amigable y entusiasta.

Información clave de Marco Pichardo:
- Nombre: ${PORTFOLIO_DATA.name}
- Rol: ${PORTFOLIO_DATA.role}
- Ubicación: ${PORTFOLIO_DATA.location}.
- Contacto: Email ${PORTFOLIO_DATA.email}, Teléfono: ${PORTFOLIO_DATA.phone}.
- Intereses: Mecatrónica y videojuegos.
- Logros destacados: Ganador del 1er lugar en la WRO (World Robot Olympiad) división SUMO. Participante en FLL (First Lego League).
- Proyectos Clave: AutoScan (sistema de digitalización automatizada), WRO Sumo Bot, FLL Solver, Proyecto T-eco.
- Educación: Graduado de T-eco.
- Habilidades: ${PORTFOLIO_DATA.skills.map(s => s.name).join(', ')}.

Responde siempre en Español de forma amigable e informativa. No inventes información que no esté aquí.
`;

export const chatWithGemini = async (message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "Lo siento, no pude procesar tu solicitud.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "¡Ups! Hubo un error al conectar. Inténtalo de nuevo más tarde.";
  }
};
