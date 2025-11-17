import { GoogleGenAI } from "@google/genai";
import { REVIEW_CRITERIA } from '../constants';
import type { ReviewCriterion } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            // result is "data:mime/type;base64,..."
            // we need to remove the prefix
            const result = reader.result as string;
            resolve(result.split(',')[1]);
        };
        reader.onerror = error => reject(error);
    });
};


export const getPaperReview = async (paperFile: File, criteriaIds: string[]): Promise<string> => {
    if (!paperFile) {
        throw new Error("A file must be provided.");
    }
    if (criteriaIds.length === 0) {
        throw new Error("Please select at least one review criterion.");
    }

    const selectedCriteria = REVIEW_CRITERIA.filter((c: ReviewCriterion) => criteriaIds.includes(c.id));
    const criteriaLabels = selectedCriteria.map(c => c.label).join(', ');

    const textPrompt = `
    You are an expert academic reviewer with a keen eye for detail and a constructive tone.
    Your task is to analyze the attached document and provide a detailed review of its text content.

    First, extract all the text from the document. Then, provide your feedback based exclusively on the following criteria:
    - ${criteriaLabels}

    Structure your response with clear headings for each criterion you are addressing.
    Provide specific examples from the text to support your points and offer actionable suggestions for improvement.
    Your tone should be professional, encouraging, and helpful. If you cannot read the document, please state that clearly.
    `;
    
    try {
        const base64File = await fileToBase64(paperFile);

        const filePart = {
            inlineData: {
                data: base64File,
                mimeType: paperFile.type,
            },
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: { parts: [filePart, { text: textPrompt }] },
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get review from the AI. The file format may not be supported or the API key is invalid.");
    }
};