
import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getProjectInsights = async (project: Project, question: string) => {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    你是一位資深的工程專案管理顧問。
    你正在分析以下專案資料：
    專案名稱：${project.name}
    當前進度：${project.progress}%
    預算使用情況：${project.spent} / ${project.budget}
    狀態：${project.status}
    
    請根據這些資料，回答用戶的問題。如果專案有超支或延遲風險，請主動指出並給出專業建議。
    請使用繁體中文回答，條理清晰。
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text || "無法生成回應，請稍後再試。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，分析專案時發生錯誤。";
  }
};

export const generateDailyReport = async (project: Project) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `請為專案「${project.name}」生成一份簡短的日報，包含目前的亮點、潛在風險以及明天的重點任務建議。`;
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: "你是一位工程管理助手，擅長撰寫專業、精簡的每日進度報告。",
      }
    });
    return response.text;
  } catch (error) {
    return "無法生成日報內容。";
  }
};
