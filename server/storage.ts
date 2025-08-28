import { 
  type User, 
  type InsertUser, 
  type SeoAnalysis, 
  type InsertSeoAnalysis,
  type SeoStrategy,
  type InsertSeoStrategy,
  type UserProgress,
  type InsertUserProgress,
  type SeoTask,
  type InsertSeoTask
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // SEO Analysis operations
  createSeoAnalysis(analysis: InsertSeoAnalysis): Promise<SeoAnalysis>;
  getSeoAnalysis(id: string): Promise<SeoAnalysis | undefined>;
  getUserSeoAnalyses(userId: string): Promise<SeoAnalysis[]>;
  
  // SEO Strategy operations
  createSeoStrategy(strategy: InsertSeoStrategy): Promise<SeoStrategy>;
  getSeoStrategy(id: string): Promise<SeoStrategy | undefined>;
  getStrategyByAnalysisId(analysisId: string): Promise<SeoStrategy | undefined>;
  
  // User Progress operations
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  updateUserProgress(id: string, progress: Partial<UserProgress>): Promise<UserProgress | undefined>;
  
  // SEO Tasks operations
  createSeoTask(task: InsertSeoTask): Promise<SeoTask>;
  getUserTasks(userId: string): Promise<SeoTask[]>;
  updateSeoTask(id: string, task: Partial<SeoTask>): Promise<SeoTask | undefined>;
  getTasksByStrategyId(strategyId: string): Promise<SeoTask[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private seoAnalyses: Map<string, SeoAnalysis>;
  private seoStrategies: Map<string, SeoStrategy>;
  private userProgress: Map<string, UserProgress>;
  private seoTasks: Map<string, SeoTask>;

  constructor() {
    this.users = new Map();
    this.seoAnalyses = new Map();
    this.seoStrategies = new Map();
    this.userProgress = new Map();
    this.seoTasks = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      name: insertUser.name || null,
      email: insertUser.email || null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async createSeoAnalysis(insertAnalysis: InsertSeoAnalysis): Promise<SeoAnalysis> {
    const id = randomUUID();
    const analysis: SeoAnalysis = {
      ...insertAnalysis,
      id,
      userId: insertAnalysis.userId || null,
      createdAt: new Date()
    };
    this.seoAnalyses.set(id, analysis);
    return analysis;
  }

  async getSeoAnalysis(id: string): Promise<SeoAnalysis | undefined> {
    return this.seoAnalyses.get(id);
  }

  async getUserSeoAnalyses(userId: string): Promise<SeoAnalysis[]> {
    return Array.from(this.seoAnalyses.values()).filter(
      (analysis) => analysis.userId === userId
    );
  }

  async createSeoStrategy(insertStrategy: InsertSeoStrategy): Promise<SeoStrategy> {
    const id = randomUUID();
    const strategy: SeoStrategy = {
      ...insertStrategy,
      id,
      analysisId: insertStrategy.analysisId || null,
      keywords: insertStrategy.keywords || null,
      contentPlan: insertStrategy.contentPlan || null,
      technicalActions: insertStrategy.technicalActions || null,
      timeline: insertStrategy.timeline || null,
      aiRecommendations: insertStrategy.aiRecommendations || null,
      createdAt: new Date()
    };
    this.seoStrategies.set(id, strategy);
    return strategy;
  }

  async getSeoStrategy(id: string): Promise<SeoStrategy | undefined> {
    return this.seoStrategies.get(id);
  }

  async getStrategyByAnalysisId(analysisId: string): Promise<SeoStrategy | undefined> {
    return Array.from(this.seoStrategies.values()).find(
      (strategy) => strategy.analysisId === analysisId
    );
  }

  async createUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = {
      ...insertProgress,
      id,
      userId: insertProgress.userId || null,
      completed: insertProgress.completed || null,
      progress: insertProgress.progress || null,
      completedAt: null,
      createdAt: new Date()
    };
    this.userProgress.set(id, progress);
    return progress;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(
      (progress) => progress.userId === userId
    );
  }

  async updateUserProgress(id: string, updateData: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const existing = this.userProgress.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.userProgress.set(id, updated);
    return updated;
  }

  async createSeoTask(insertTask: InsertSeoTask): Promise<SeoTask> {
    const id = randomUUID();
    const task: SeoTask = {
      ...insertTask,
      id,
      userId: insertTask.userId || null,
      strategyId: insertTask.strategyId || null,
      description: insertTask.description || null,
      status: insertTask.status || null,
      dueDate: insertTask.dueDate || null,
      completedAt: null,
      createdAt: new Date()
    };
    this.seoTasks.set(id, task);
    return task;
  }

  async getUserTasks(userId: string): Promise<SeoTask[]> {
    return Array.from(this.seoTasks.values()).filter(
      (task) => task.userId === userId
    );
  }

  async updateSeoTask(id: string, updateData: Partial<SeoTask>): Promise<SeoTask | undefined> {
    const existing = this.seoTasks.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.seoTasks.set(id, updated);
    return updated;
  }

  async getTasksByStrategyId(strategyId: string): Promise<SeoTask[]> {
    return Array.from(this.seoTasks.values()).filter(
      (task) => task.strategyId === strategyId
    );
  }
}

export const storage = new MemStorage();
