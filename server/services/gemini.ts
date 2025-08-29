import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SeoStrategy {
  keywords: string[];
  contentPlan: Array<{
    title: string;
    type: string;
    priority: string;
    estimatedWords: number;
    targetKeywords: string[];
  }>;
  technicalActions: Array<{
    action: string;
    description: string;
    priority: string;
    estimatedTime: string;
    difficulty: string;
  }>;
  timeline: Array<{
    week: number;
    tasks: string[];
    expectedResults: string;
  }>;
  recommendations: string;
}

export async function generateSeoStrategy(
  answers: Record<string, any>,
  scores: Record<string, number>,
  maturityLevel: string
): Promise<SeoStrategy> {
  try {
    const prompt = `
Como especialista em SEO, analise os seguintes dados de um diagnóstico e crie uma estratégia personalizada:

DIAGNÓSTICO:
- Nível de Maturidade: ${maturityLevel}
- Pontuações por categoria: ${JSON.stringify(scores)}
- Respostas detalhadas: ${JSON.stringify(answers)}

Crie uma estratégia de SEO completa e didática em português brasileiro com:

1. PALAVRAS-CHAVE (5-10 sugestões relevantes para o negócio)
2. PLANO DE CONTEÚDO (3-5 conteúdos prioritários)
3. AÇÕES TÉCNICAS (5-8 melhorias técnicas específicas)
4. CRONOGRAMA (12 semanas de implementação)
5. RECOMENDAÇÕES GERAIS

Formate como JSON válido seguindo esta estrutura:
{
  "keywords": ["palavra1", "palavra2"],
  "contentPlan": [
    {
      "title": "Título do conteúdo",
      "type": "Artigo de blog",
      "priority": "Alta",
      "estimatedWords": 1500,
      "targetKeywords": ["palavra-chave1", "palavra-chave2"]
    }
  ],
  "technicalActions": [
    {
      "action": "Nome da ação",
      "description": "Descrição detalhada do que fazer",
      "priority": "Alta",
      "estimatedTime": "2-3 horas",
      "difficulty": "Intermediário"
    }
  ],
  "timeline": [
    {
      "week": 1,
      "tasks": ["Tarefa 1", "Tarefa 2"],
      "expectedResults": "Resultados esperados"
    }
  ],
  "recommendations": "Recomendações gerais personalizadas baseadas no diagnóstico"
}

Seja específico e prático. Adapte as recomendações ao nível de maturidade identificado.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            keywords: {
              type: "array",
              items: { type: "string" }
            },
            contentPlan: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  type: { type: "string" },
                  priority: { type: "string" },
                  estimatedWords: { type: "number" },
                  targetKeywords: {
                    type: "array",
                    items: { type: "string" }
                  }
                },
                required: ["title", "type", "priority", "estimatedWords", "targetKeywords"]
              }
            },
            technicalActions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  action: { type: "string" },
                  description: { type: "string" },
                  priority: { type: "string" },
                  estimatedTime: { type: "string" },
                  difficulty: { type: "string" }
                },
                required: ["action", "description", "priority", "estimatedTime", "difficulty"]
              }
            },
            timeline: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  week: { type: "number" },
                  tasks: {
                    type: "array",
                    items: { type: "string" }
                  },
                  expectedResults: { type: "string" }
                },
                required: ["week", "tasks", "expectedResults"]
              }
            },
            recommendations: { type: "string" }
          },
          required: ["keywords", "contentPlan", "technicalActions", "timeline", "recommendations"]
        }
      },
      contents: prompt,
    });

    const rawJson = response.text;
    
    if (rawJson) {
      const strategy: SeoStrategy = JSON.parse(rawJson);
      return strategy;
    } else {
      throw new Error("Empty response from Gemini model");
    }
  } catch (error) {
    console.error("Error generating SEO strategy:", error);
    throw new Error(`Failed to generate SEO strategy: ${error}`);
  }
}

export interface LearningContent {
  title: string;
  description: string;
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    tips?: string[];
  }>;
  resources: Array<{
    title: string;
    url: string;
    type: string;
  }>;
  estimatedTime: string;
  difficulty: string;
}

export async function generateLearningContent(topic: string): Promise<LearningContent> {
  try {
    const prompt = `
Como especialista em SEO e educação digital, crie um guia didático completo sobre: "${topic}"

O guia deve ser em português brasileiro e incluir:

1. DESCRIÇÃO: O que é e por que é importante para SEO
2. PASSOS DETALHADOS: Como implementar/configurar (máximo 8 passos)
3. DICAS PRÁTICAS: Tips importantes para cada etapa
4. RECURSOS: Links úteis oficiais e ferramentas
5. TEMPO ESTIMADO: Quanto tempo leva para implementar
6. DIFICULDADE: Iniciante, Intermediário ou Avançado

Formate como JSON válido seguindo esta estrutura:
{
  "title": "Título do tópico",
  "description": "Explicação clara do que é e sua importância para SEO",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Título do passo",
      "description": "Descrição detalhada do que fazer",
      "tips": ["Dica 1", "Dica 2"]
    }
  ],
  "resources": [
    {
      "title": "Nome do recurso",
      "url": "https://exemplo.com",
      "type": "Ferramenta oficial"
    }
  ],
  "estimatedTime": "30-45 minutos",
  "difficulty": "Iniciante"
}

Seja didático, prático e inclua URLs reais sempre que possível.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            steps: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  stepNumber: { type: "number" },
                  title: { type: "string" },
                  description: { type: "string" },
                  tips: {
                    type: "array",
                    items: { type: "string" }
                  }
                },
                required: ["stepNumber", "title", "description"]
              }
            },
            resources: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  url: { type: "string" },
                  type: { type: "string" }
                },
                required: ["title", "url", "type"]
              }
            },
            estimatedTime: { type: "string" },
            difficulty: { type: "string" }
          },
          required: ["title", "description", "steps", "resources", "estimatedTime", "difficulty"]
        }
      },
      contents: prompt,
    });

    const rawJson = response.text;
    
    if (rawJson) {
      const learningContent: LearningContent = JSON.parse(rawJson);
      return learningContent;
    } else {
      throw new Error("Empty response from Gemini model");
    }
  } catch (error) {
    console.error("Error generating learning content:", error);
    throw new Error(`Failed to generate learning content: ${error}`);
  }
}