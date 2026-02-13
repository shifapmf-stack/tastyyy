import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const generateRecipe = async (ingredients, complexity) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `
      Create a ${complexity} difficulty recipe using these ingredients: ${ingredients.join(', ')}.
      You can add common pantry items (oil, salt, spices, flour, etc.).
      
      Return ONLY a JSON object with this structure:
      {
        "title": "Recipe Title",
        "description": "Short description",
        "ingredients": ["Item 1", "Item 2"],
        "instructions": ["Step 1", "Step 2"],
        "tips": ["Tip 1", "Tip 2"]
      }
      Do not include markdown formatting like \`\`\`json or \`\`\`. Just the raw JSON string.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up if model adds markdown despite instructions
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate recipe. Please try again.");
  }
};
