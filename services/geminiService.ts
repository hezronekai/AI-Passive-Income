
import { GoogleGenAI, Type } from "@google/genai";
import type { AutomationIdea } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            title: {
                type: Type.STRING,
                description: "A catchy title for the automation idea.",
            },
            description: {
                type: Type.STRING,
                description: "A brief, compelling summary of the idea.",
            },
            workflow: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A step-by-step breakdown of the automated workflow.",
            },
            income_potential: {
                type: Type.STRING,
                description: "Estimated passive income potential, rated as 'Low', 'Medium', or 'High'.",
            },
            tools: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A list of specific AI and automation tools required (e.g., Zapier, ChatGPT API, Midjourney).",
            },
        },
        required: ["title", "description", "workflow", "income_potential", "tools"],
    },
};

export const generateAutomationIdeas = async (userInput: string): Promise<AutomationIdea[]> => {
    const prompt = `Based on the following skills or interests: "${userInput}", generate 5 distinct AI workflow automation ideas for creating passive income streams immediately. For each idea, provide a detailed breakdown according to the specified JSON schema.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                systemInstruction: "You are an expert consultant specializing in AI-powered workflow automation and passive income strategies. Your goal is to provide creative, actionable, and realistic ideas in a structured JSON format.",
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8,
                topP: 0.9,
            },
        });

        const jsonText = response.text.trim();
        const ideas: AutomationIdea[] = JSON.parse(jsonText);
        return ideas;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to fetch ideas from Gemini API.");
    }
};
