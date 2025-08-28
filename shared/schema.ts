import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name"),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const seoAnalyses = pgTable("seo_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  answers: jsonb("answers").notNull(), // Quiz answers
  scores: jsonb("scores").notNull(), // Calculated scores
  maturityLevel: text("maturity_level").notNull(),
  strategicFocus: text("strategic_focus").notNull(),
  estimatedTime: text("estimated_time").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const seoStrategies = pgTable("seo_strategies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  analysisId: varchar("analysis_id").references(() => seoAnalyses.id),
  keywords: jsonb("keywords"), // AI-generated keywords
  contentPlan: jsonb("content_plan"), // Content strategy
  technicalActions: jsonb("technical_actions"), // Technical improvements
  timeline: jsonb("timeline"), // Implementation timeline
  aiRecommendations: text("ai_recommendations"), // AI-generated recommendations
  createdAt: timestamp("created_at").defaultNow(),
});

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  module: text("module").notNull(), // learning module name
  completed: boolean("completed").default(false),
  progress: integer("progress").default(0), // percentage
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const seoTasks = pgTable("seo_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  strategyId: varchar("strategy_id").references(() => seoStrategies.id),
  title: text("title").notNull(),
  description: text("description"),
  priority: text("priority").notNull(), // Alta, Média, Baixa
  status: text("status").default("pending"), // pending, in_progress, completed
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  email: true,
});

export const insertSeoAnalysisSchema = createInsertSchema(seoAnalyses).pick({
  userId: true,
  answers: true,
  scores: true,
  maturityLevel: true,
  strategicFocus: true,
  estimatedTime: true,
});

export const insertSeoStrategySchema = createInsertSchema(seoStrategies).pick({
  analysisId: true,
  keywords: true,
  contentPlan: true,
  technicalActions: true,
  timeline: true,
  aiRecommendations: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).pick({
  userId: true,
  module: true,
  completed: true,
  progress: true,
});

export const insertSeoTaskSchema = createInsertSchema(seoTasks).pick({
  userId: true,
  strategyId: true,
  title: true,
  description: true,
  priority: true,
  status: true,
  dueDate: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSeoAnalysis = z.infer<typeof insertSeoAnalysisSchema>;
export type SeoAnalysis = typeof seoAnalyses.$inferSelect;
export type InsertSeoStrategy = z.infer<typeof insertSeoStrategySchema>;
export type SeoStrategy = typeof seoStrategies.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertSeoTask = z.infer<typeof insertSeoTaskSchema>;
export type SeoTask = typeof seoTasks.$inferSelect;
