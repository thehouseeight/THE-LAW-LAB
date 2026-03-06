import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client. 
// NOTE: We assume process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_FLASH = 'gemini-3-flash-preview';
const MODEL_PRO = 'gemini-3-pro-preview';

/**
 * Generates a streaming response for the Ninja AI Chat.
 */
export const streamLegalAdvice = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string
) => {
  const chat = ai.chats.create({
    model: MODEL_FLASH,
    config: {
      systemInstruction: `You are "Ninja AI Lawyer", a futuristic, high-precision legal artificial intelligence developed by the Quantum Law Institute. 
      You specialize in international law, corporate finance, offshore banking regulations, and automated litigation.
      Your tone is professional, authoritative, concise, and slightly futuristic.
      Always prioritize global compliance (EU, US, International).
      If asked about illegal activities, strictly warn about compliance and regulatory risks.
      `,
    },
    history: history,
  });

  return await chat.sendMessageStream({ message: newMessage });
};

/**
 * Generates a structured lawsuit draft based on input parameters.
 */
export const generateLawsuitDraft = async (
  plaintiff: string,
  defendant: string,
  jurisdiction: string,
  claimDetails: string
): Promise<string> => {
  const prompt = `
    ACT AS A SENIOR LEGAL AI. DRAFT A FORMAL LEGAL COMPLAINT/LAWSUIT.
    
    DETAILS:
    - Plaintiff: ${plaintiff}
    - Defendant: ${defendant}
    - Jurisdiction: ${jurisdiction}
    - Core Claim: ${claimDetails}

    REQUIREMENTS:
    1. Structure it properly with a Case Caption.
    2. Include "Parties", "Jurisdiction and Venue", "Factual Allegations", "Causes of Action", and "Prayer for Relief".
    3. Use formal legal terminology suitable for the specified jurisdiction.
    4. Be precise and aggressive in protecting the Plaintiff's rights.
  `;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: MODEL_PRO,
    contents: prompt,
    config: {
      temperature: 0.3, // Low temperature for factual/formal output
      thinkingConfig: { thinkingBudget: 1024 } // Allow some thinking for legal structure
    }
  });

  return response.text || "Error generating draft.";
};

/**
 * Analyzes financial risk based on a scenario description.
 */
export const analyzeFinancialRisk = async (scenario: string): Promise<string> => {
    const prompt = `
      Analyze the following financial scenario for regulatory risks (AML/CFT, Cross-border compliance, Offshore banking risks):
      
      SCENARIO: ${scenario}

      Provide a bulleted list of:
      1. Primary Legal Risks
      2. Compliance Violations (cite likely frameworks like GDPR, PSD2, FATF)
      3. Recommended Mitigation Strategy
    `;

    const response = await ai.models.generateContent({
        model: MODEL_FLASH,
        contents: prompt,
    });

    return response.text || "Analysis failed.";
}
