import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSeoAnalysisSchema, insertSeoStrategySchema, insertSeoTaskSchema } from "@shared/schema";
import { generateSeoStrategy, analyzeCompetitor, generateContentIdeas } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create SEO Analysis
  app.post("/api/seo-analysis", async (req, res) => {
    try {
      const validatedData = insertSeoAnalysisSchema.parse(req.body);
      const analysis = await storage.createSeoAnalysis(validatedData);
      res.json(analysis);
    } catch (error) {
      res.status(400).json({ error: "Dados inválidos para análise SEO" });
    }
  });

  // Get user's SEO analyses
  app.get("/api/seo-analysis/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const analyses = await storage.getUserSeoAnalyses(userId);
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar análises SEO" });
    }
  });

  // Get specific SEO analysis
  app.get("/api/seo-analysis/detail/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const analysis = await storage.getSeoAnalysis(id);
      if (!analysis) {
        return res.status(404).json({ error: "Análise não encontrada" });
      }
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar análise SEO" });
    }
  });

  // Generate AI strategy
  app.post("/api/generate-strategy", async (req, res) => {
    try {
      const { analysisId, businessDescription } = req.body;
      
      const analysis = await storage.getSeoAnalysis(analysisId);
      if (!analysis) {
        return res.status(404).json({ error: "Análise não encontrada" });
      }

      const strategy = await generateSeoStrategy(
        businessDescription,
        analysis.scores as any,
        analysis.maturityLevel,
        analysis.strategicFocus
      );

      const savedStrategy = await storage.createSeoStrategy({
        analysisId,
        keywords: strategy.keywords,
        contentPlan: strategy.contentPlan,
        technicalActions: strategy.technicalActions,
        timeline: null,
        aiRecommendations: strategy.recommendations
      });

      res.json(savedStrategy);
    } catch (error) {
      res.status(500).json({ error: "Erro ao gerar estratégia: " + (error as Error).message });
    }
  });

  // Get strategy by analysis ID
  app.get("/api/strategy/:analysisId", async (req, res) => {
    try {
      const { analysisId } = req.params;
      const strategy = await storage.getStrategyByAnalysisId(analysisId);
      if (!strategy) {
        return res.status(404).json({ error: "Estratégia não encontrada" });
      }
      res.json(strategy);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar estratégia" });
    }
  });

  // Analyze competitor
  app.post("/api/analyze-competitor", async (req, res) => {
    try {
      const { websiteUrl, businessDescription } = req.body;
      const analysis = await analyzeCompetitor(websiteUrl, businessDescription);
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Erro ao analisar concorrente: " + (error as Error).message });
    }
  });

  // Generate content ideas
  app.post("/api/content-ideas", async (req, res) => {
    try {
      const { targetKeywords, businessNiche, contentGoal } = req.body;
      const ideas = await generateContentIdeas(targetKeywords, businessNiche, contentGoal);
      res.json(ideas);
    } catch (error) {
      res.status(500).json({ error: "Erro ao gerar ideias de conteúdo: " + (error as Error).message });
    }
  });

  // Create SEO task
  app.post("/api/seo-tasks", async (req, res) => {
    try {
      const validatedData = insertSeoTaskSchema.parse(req.body);
      const task = await storage.createSeoTask(validatedData);
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: "Dados inválidos para tarefa SEO" });
    }
  });

  // Get user tasks
  app.get("/api/seo-tasks/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const tasks = await storage.getUserTasks(userId);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar tarefas SEO" });
    }
  });

  // Update task status
  app.patch("/api/seo-tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, completedAt } = req.body;
      const updated = await storage.updateSeoTask(id, { 
        status, 
        completedAt: completedAt ? new Date(completedAt) : undefined 
      });
      if (!updated) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar tarefa" });
    }
  });

  // Get user progress
  app.get("/api/progress/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar progresso" });
    }
  });

  // Update user progress
  app.patch("/api/progress/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { progress, completed, completedAt } = req.body;
      const updated = await storage.updateUserProgress(id, {
        progress,
        completed,
        completedAt: completedAt ? new Date(completedAt) : undefined
      });
      if (!updated) {
        return res.status(404).json({ error: "Progresso não encontrado" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar progresso" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
