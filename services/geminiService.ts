
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the API key is provided.
  console.warn("API key not found. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getTroubleshootingHelp = async (problem: string, context: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key non configurata. Impossibile contattare l'assistente AI.");
  }

  const model = 'gemini-2.5-flash';
  
  const prompt = `
    Sei un esperto di decoder basati su Linux, in particolare modelli AZBox con firmware Enigma2.
    Un utente sta cercando di effettuare un backup completo del suo decoder e ha riscontrato un problema.

    Contesto dell'operazione: "${context}"

    Problema descritto dall'utente: "${problem}"

    Il tuo compito è fornire una soluzione chiara, concisa e in formato Markdown. Segui queste istruzioni:
    1.  Parla in italiano.
    2.  Inizia con una breve diagnosi del possibile problema.
    3.  Fornisci una serie di passaggi numerati o puntati per risolvere il problema.
    4.  Se il problema descritto è vago, fai delle domande per aiutare l'utente a fornire maggiori dettagli.
    5.  Sii amichevole e incoraggiante. Usa un tono di supporto.
    6.  Non inventare comandi o procedure se non sei sicuro. È meglio dire "Non sono sicuro, ma potresti provare a cercare..." che dare informazioni sbagliate.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Si è verificato un errore durante la comunicazione con l'assistente AI: ${error.message}`;
    }
    return "Si è verificato un errore sconosciuto durante la comunicazione con l'assistente AI.";
  }
};
