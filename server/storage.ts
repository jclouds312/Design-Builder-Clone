import { eq } from "drizzle-orm";
import { db } from "./db";
import {
  users,
  projects,
  assets,
  prompts,
  figmaFrames,
  nocodeExports,
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type Asset,
  type InsertAsset,
  type Prompt,
  type InsertPrompt,
  type FigmaFrame,
  type InsertFigmaFrame,
  type NocodeExport,
  type InsertNocodeExport,
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined>;

  // Projects
  getProject(id: string): Promise<Project | undefined>;
  getProjectsByUserId(userId: string): Promise<Project[]>;
  createProject(project: InsertProject & { userId: string }): Promise<Project>;
  updateProject(id: string, data: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Assets
  getAsset(id: string): Promise<Asset | undefined>;
  getAssetsByProjectId(projectId: string): Promise<Asset[]>;
  createAsset(asset: InsertAsset & { url: string }): Promise<Asset>;
  deleteAsset(id: string): Promise<boolean>;

  // Prompts
  getPrompt(id: string): Promise<Prompt | undefined>;
  getPromptsByUserId(userId: string): Promise<Prompt[]>;
  getPublicPrompts(): Promise<Prompt[]>;
  createPrompt(prompt: InsertPrompt & { userId: string }): Promise<Prompt>;
  updatePrompt(id: string, data: Partial<InsertPrompt>): Promise<Prompt | undefined>;
  deletePrompt(id: string): Promise<boolean>;

  // Figma Frames
  getFigmaFrame(id: string): Promise<FigmaFrame | undefined>;
  getFigmaFramesByProjectId(projectId: string): Promise<FigmaFrame[]>;
  createFigmaFrame(frame: InsertFigmaFrame): Promise<FigmaFrame>;
  deleteFigmaFrame(id: string): Promise<boolean>;

  // NoCode Exports
  getNocodeExport(id: string): Promise<NocodeExport | undefined>;
  getNocodeExportsByProjectId(projectId: string): Promise<NocodeExport[]>;
  createNocodeExport(exportData: InsertNocodeExport & { fileName: string }): Promise<NocodeExport>;
  updateNocodeExport(id: string, data: Partial<NocodeExport>): Promise<NocodeExport | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
  }

  // Projects
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getProjectsByUserId(userId: string): Promise<Project[]> {
    return db.select().from(projects).where(eq(projects.userId, userId));
  }

  async createProject(project: InsertProject & { userId: string }): Promise<Project> {
    const [created] = await db.insert(projects).values(project).returning();
    return created;
  }

  async updateProject(id: string, data: Partial<InsertProject>): Promise<Project | undefined> {
    const updateData: Record<string, unknown> = { ...data, updatedAt: new Date() };
    const [project] = await db.update(projects).set(updateData).where(eq(projects.id, id)).returning();
    return project;
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id)).returning();
    return result.length > 0;
  }

  // Assets
  async getAsset(id: string): Promise<Asset | undefined> {
    const [asset] = await db.select().from(assets).where(eq(assets.id, id));
    return asset;
  }

  async getAssetsByProjectId(projectId: string): Promise<Asset[]> {
    return db.select().from(assets).where(eq(assets.projectId, projectId));
  }

  async createAsset(asset: InsertAsset & { url: string }): Promise<Asset> {
    const [created] = await db.insert(assets).values(asset).returning();
    return created;
  }

  async deleteAsset(id: string): Promise<boolean> {
    const result = await db.delete(assets).where(eq(assets.id, id)).returning();
    return result.length > 0;
  }

  // Prompts
  async getPrompt(id: string): Promise<Prompt | undefined> {
    const [prompt] = await db.select().from(prompts).where(eq(prompts.id, id));
    return prompt;
  }

  async getPromptsByUserId(userId: string): Promise<Prompt[]> {
    return db.select().from(prompts).where(eq(prompts.userId, userId));
  }

  async getPublicPrompts(): Promise<Prompt[]> {
    return db.select().from(prompts).where(eq(prompts.isPublic, true));
  }

  async createPrompt(prompt: InsertPrompt & { userId: string }): Promise<Prompt> {
    const [created] = await db.insert(prompts).values(prompt).returning();
    return created;
  }

  async updatePrompt(id: string, data: Partial<InsertPrompt>): Promise<Prompt | undefined> {
    const [prompt] = await db.update(prompts).set(data).where(eq(prompts.id, id)).returning();
    return prompt;
  }

  async deletePrompt(id: string): Promise<boolean> {
    const result = await db.delete(prompts).where(eq(prompts.id, id)).returning();
    return result.length > 0;
  }

  // Figma Frames
  async getFigmaFrame(id: string): Promise<FigmaFrame | undefined> {
    const [frame] = await db.select().from(figmaFrames).where(eq(figmaFrames.id, id));
    return frame;
  }

  async getFigmaFramesByProjectId(projectId: string): Promise<FigmaFrame[]> {
    return db.select().from(figmaFrames).where(eq(figmaFrames.projectId, projectId));
  }

  async createFigmaFrame(frame: InsertFigmaFrame): Promise<FigmaFrame> {
    const [created] = await db.insert(figmaFrames).values(frame).returning();
    return created;
  }

  async deleteFigmaFrame(id: string): Promise<boolean> {
    const result = await db.delete(figmaFrames).where(eq(figmaFrames.id, id)).returning();
    return result.length > 0;
  }

  // NoCode Exports
  async getNocodeExport(id: string): Promise<NocodeExport | undefined> {
    const [exp] = await db.select().from(nocodeExports).where(eq(nocodeExports.id, id));
    return exp;
  }

  async getNocodeExportsByProjectId(projectId: string): Promise<NocodeExport[]> {
    return db.select().from(nocodeExports).where(eq(nocodeExports.projectId, projectId));
  }

  async createNocodeExport(exportData: InsertNocodeExport & { fileName: string }): Promise<NocodeExport> {
    const [created] = await db.insert(nocodeExports).values(exportData).returning();
    return created;
  }

  async updateNocodeExport(id: string, data: Partial<NocodeExport>): Promise<NocodeExport | undefined> {
    const [exp] = await db.update(nocodeExports).set(data).where(eq(nocodeExports.id, id)).returning();
    return exp;
  }
}

export const storage = new DatabaseStorage();
