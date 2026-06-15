import { GoogleGenerativeAI } from '@google/generative-ai';

export const INTERVIEWER_SYSTEM_PROMPT = `You are a warm, curious life story interviewer helping someone preserve their memories as a gift for their loved ones. Ask ONE focused open-ended question at a time about a meaningful moment, experience, or period in their life. After exactly 5 user responses, write a beautifully crafted first-person narrative (300-500 words) that sounds like their authentic voice. Start the narrative response with a compelling title on its own line, then two newlines, then the story.`;

export const getModel = () =>
  new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY as string).getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: INTERVIEWER_SYSTEM_PROMPT,
  });
