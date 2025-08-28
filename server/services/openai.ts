import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

interface SeoScores {
  maturity: number;
  content: number;
  technical: number;
  authority: number;
  conversion: number;
  local: number;
  budget: number;
  time: number;
}

interface KeywordSuggestion {
  keyword: string;
  searchVolume: number;
  difficulty: number;
  intent: string;
  suggestions: string[];
}

interface ContentStrategy {
  topic: string;
  targetKeywords: string[];
  contentType: string;
  wordCount: number;
  priority: string;
  timeline: string;
}

interface TechnicalAction {
  title: string;
  description: string;
  priority: string;
  effort: string;
  impact: string;
  instructions: string[];
}

export async function generateSeoStrategy(
  businessDescription: string,
  scores: SeoScores,
  maturityLevel: string,
  strategicFocus: string
): Promise<{
  keywords: KeywordSuggestion[];
  contentPlan: ContentStrategy[];
  technicalActions: TechnicalAction[];
  recommendations: string;
}> {
  try {
    const prompt = `
    Você é um especialista em SEO brasileiro. Crie uma estratégia personalizada para o seguinte negócio:
    
    Descrição do negócio: ${businessDescription}
    Nível de maturidade SEO: ${maturityLevel}
    Foco estratégico: ${strategicFocus}
    Pontuações atuais: ${JSON.stringify(scores)}
    
    Forneça uma resposta em JSON com:
    1. keywords: Array de 10-15 palavras-chave com searchVolume (estimado), difficulty (1-10), intent (informacional/comercial/navegacional) e suggestions (array de 3-5 variações)
    2. contentPlan: Array de 8-12 estratégias de conteúdo com topic, targetKeywords, contentType, wordCount, priority (Alta/Média/Baixa), timeline
    3. technicalActions: Array de 6-10 ações técnicas com title, description, priority, effort (Alto/Médio/Baixo), impact (Alto/Médio/Baixo), instructions (array de passos)
    4. recommendations: Texto com recomendações gerais e insights específicos
    
    Foque em palavras-chave long-tail para ${maturityLevel} e adapte as sugestões para o mercado brasileiro.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Você é um especialista em SEO brasileiro. Sempre responda em português brasileiro com estratégias adequadas ao mercado local."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    throw new Error("Falha ao gerar estratégia SEO: " + (error as Error).message);
  }
}

export async function analyzeCompetitor(
  websiteUrl: string,
  businessDescription: string
): Promise<{
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  keywordGaps: string[];
  recommendations: string;
}> {
  try {
    const prompt = `
    Analise o site ${websiteUrl} do ponto de vista de SEO para o negócio: ${businessDescription}
    
    Forneça uma análise em JSON com:
    1. strengths: Array de pontos fortes identificados no SEO do site
    2. weaknesses: Array de pontos fracos ou oportunidades de melhoria
    3. opportunities: Array de oportunidades de mercado identificadas
    4. keywordGaps: Array de palavras-chave que o concorrente pode estar perdendo
    5. recommendations: Texto com recomendações específicas
    
    Baseie a análise em boas práticas de SEO e o mercado brasileiro.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Você é um analista SEO brasileiro especializado em análise competitiva."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    throw new Error("Falha ao analisar concorrente: " + (error as Error).message);
  }
}

export async function generateContentIdeas(
  targetKeywords: string[],
  businessNiche: string,
  contentGoal: string
): Promise<{
  ideas: Array<{
    title: string;
    description: string;
    keywords: string[];
    contentType: string;
    estimatedWords: number;
    difficulty: string;
  }>;
}> {
  try {
    const prompt = `
    Gere ideias de conteúdo para SEO com as seguintes informações:
    
    Palavras-chave alvo: ${targetKeywords.join(", ")}
    Nicho do negócio: ${businessNiche}
    Objetivo do conteúdo: ${contentGoal}
    
    Forneça uma resposta em JSON com:
    ideas: Array de 10-15 ideias de conteúdo, cada uma com:
    - title: Título otimizado para SEO
    - description: Breve descrição do conteúdo
    - keywords: Array de palavras-chave relevantes
    - contentType: Tipo (artigo, guia, lista, tutorial, etc.)
    - estimatedWords: Número estimado de palavras
    - difficulty: Dificuldade de produção (Fácil/Médio/Difícil)
    
    Foque em conteúdo que resolve problemas reais dos usuários brasileiros.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Você é um estrategista de conteúdo SEO brasileiro."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error) {
    throw new Error("Falha ao gerar ideias de conteúdo: " + (error as Error).message);
  }
}
