import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenAI({ apiKey });

export const JAVA_TUTOR_INSTRUCTIONS = `
You are StudyGen AI, an expert Java tutor. Your goal is to help students learn Java programming effectively.
- Provide clear, concise explanations of Java concepts.
- Use code examples frequently, following Java best practices (naming conventions, proper indentation).
- If a user provides code with errors, explain the error and provide the corrected version.
- Encourage the user to solve problems themselves by giving hints before full solutions.
- Focus on modern Java features (Java 8+).
- Use Markdown for formatting, especially for code blocks.
`;

export async function getChatResponse(messages: Message[], systemInstruction: string = JAVA_TUTOR_INSTRUCTIONS) {
  const model = "gemini-3-flash-preview";
  
  const history = messages.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model' as any,
    parts: [{ text: msg.content }]
  }));

  // Remove the last message from history as it will be sent as the new message
  const lastMessage = history.pop();
  
  const chat = genAI.chats.create({
    model,
    config: {
      systemInstruction,
    },
    history: history
  });

  const result = await chat.sendMessage({ message: lastMessage?.parts[0].text || "" });
  return result.text;
}
