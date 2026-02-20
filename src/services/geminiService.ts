import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function simulateToolOutput(toolName: string, category: string, input?: string) {
  const prompt = `
    You are a cybersecurity simulation engine. 
    The user is interacting with a tool called "${toolName}" in the category "${category}".
    ${input ? `The user provided input: "${input}"` : 'The user just launched the tool.'}
    
    Generate a realistic, educational, and safe terminal output for this tool.
    If it's a scan (like nmap), show a progress bar and then some mock results.
    If it's OSINT, provide general information about how such a search would look.
    
    IMPORTANT: 
    - Keep it professional and technical.
    - Use ASCII art where appropriate.
    - DO NOT provide real exploits or harmful data.
    - Use Indonesian for explanations if the context suggests it, but keep technical terms in English.
    - Format the output as it would appear in a Linux terminal.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Error generating output.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to connect to simulation engine.";
  }
}

export async function performOSINT(query: string) {
  const prompt = `Perform a safe, educational OSINT reconnaissance for the following query: "${query}". 
  Provide publicly available information, explain the methodology, and list sources. 
  Focus on domain info, IP reputation, or public social profiles if applicable. 
  DO NOT perform illegal tracking or provide private sensitive data.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    return response.text || "No information found.";
  } catch (error) {
    console.error("OSINT Error:", error);
    return "OSINT engine offline.";
  }
}
