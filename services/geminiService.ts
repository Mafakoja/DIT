
import { GoogleGenAI } from "@google/genai";
import type { Project } from '../types';

// IMPORTANT: This is a placeholder for a real API key, which should be
// handled securely and not hardcoded. For this example, we assume it's
// configured in the environment.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("Gemini API key not found. AI features will be disabled. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({apiKey: API_KEY});

export const summarizeProject = async (project: Project): Promise<string> => {
  if (!API_KEY) {
    return "Функция AI недоступна. Пожалуйста, настройте API ключ Gemini.";
  }
  
  const model = 'gemini-2.5-flash';

  const prompt = `
    Ты — системный аналитик. Проанализируй следующую информацию об ИТ-проекте и составь краткую, ясную и структурированную сводку для руководителя.
    Сводка должна включать:
    1.  **Ключевое назначение проекта** (1-2 предложения).
    2.  **Текущий статус** и что он означает.
    3.  **Ключевые технологические компоненты** (серверы, основные подключения).

    **Данные о проекте:**
    - **Название:** ${project.name}
    - **Описание:** ${project.description}
    - **Статус:** ${project.status}
    - **Серверы:** ${project.servers.map(s => `${s.hostname} (${s.ip_address}) - ${s.environment}`).join(', ') || 'Нет данных'}
    - **Технологическая карта (подключения):** ${project.connections.map(c => `${c.source_system} -> ${c.target_system} (${c.protocol})`).join(', ') || 'Нет данных'}

    Сгенерируй ответ в формате Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error('Error generating summary with Gemini:', error);
    return 'Произошла ошибка при генерации AI-сводки. Пожалуйста, проверьте консоль для получения дополнительной информации.';
  }
};
