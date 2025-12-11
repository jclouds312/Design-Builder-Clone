import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertProjectSchema, insertPromptSchema, insertAssetSchema, insertNocodeExportSchema } from "@shared/schema";
import { z } from "zod";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// Simple session store for demo (in production use proper session management)
const sessions = new Map<string, string>();

function generateSessionId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function hashPassword(password: string): string {
  // Simple hash for demo - in production use bcrypt
  return Buffer.from(password).toString('base64');
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth middleware
  const requireAuth = async (req: any, res: any, next: any) => {
    const sessionId = req.headers.authorization?.replace('Bearer ', '');
    if (!sessionId || !sessions.has(sessionId)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    req.userId = sessions.get(sessionId);
    next();
  };

  // ==================== AUTH ROUTES ====================
  
  // Signup
  app.post('/api/auth/signup', async (req, res) => {
    try {
      const schema = insertUserSchema.extend({
        username: z.string().min(3).max(50),
        email: z.string().email(),
        password: z.string().min(6),
      });
      
      const data = schema.parse(req.body);
      
      // Check if user exists
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ error: 'Email already registered' });
      }
      
      const existingUsername = await storage.getUserByUsername(data.username);
      if (existingUsername) {
        return res.status(400).json({ error: 'Username already taken' });
      }
      
      // Create user with hashed password
      const user = await storage.createUser({
        ...data,
        password: hashPassword(data.password),
      });
      
      // Create session
      const sessionId = generateSessionId();
      sessions.set(sessionId, user.id);
      
      res.json({ 
        user: { id: user.id, username: user.username, email: user.email },
        token: sessionId 
      });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Failed to create account' });
    }
  });
  
  // Login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const schema = z.object({
        email: z.string().email(),
        password: z.string(),
      });
      
      const { email, password } = schema.parse(req.body);
      
      const user = await storage.getUserByEmail(email);
      if (!user || !verifyPassword(password, user.password)) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const sessionId = generateSessionId();
      sessions.set(sessionId, user.id);
      
      res.json({ 
        user: { id: user.id, username: user.username, email: user.email },
        token: sessionId 
      });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Login failed' });
    }
  });
  
  // Logout
  app.post('/api/auth/logout', (req, res) => {
    const sessionId = req.headers.authorization?.replace('Bearer ', '');
    if (sessionId) {
      sessions.delete(sessionId);
    }
    res.json({ success: true });
  });
  
  // Get current user
  app.get('/api/users/me', requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json({ id: user.id, username: user.username, email: user.email, avatarUrl: user.avatarUrl, role: user.role });
    } catch {
      res.status(500).json({ error: 'Failed to get user' });
    }
  });

  // ==================== PROJECTS ROUTES ====================
  
  // Get all projects for user
  app.get('/api/projects', requireAuth, async (req: any, res) => {
    try {
      const projects = await storage.getProjectsByUserId(req.userId);
      res.json(projects);
    } catch {
      res.status(500).json({ error: 'Failed to get projects' });
    }
  });
  
  // Get single project
  app.get('/api/projects/:id', requireAuth, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(project);
    } catch {
      res.status(500).json({ error: 'Failed to get project' });
    }
  });
  
  // Create project
  app.post('/api/projects', requireAuth, async (req: any, res) => {
    try {
      const data = insertProjectSchema.parse(req.body);
      const project = await storage.createProject({ ...data, userId: req.userId });
      res.json(project);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Failed to create project' });
    }
  });
  
  // Update project
  app.patch('/api/projects/:id', requireAuth, async (req: any, res) => {
    try {
      const existing = await storage.getProject(req.params.id);
      if (!existing || existing.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const project = await storage.updateProject(req.params.id, req.body);
      res.json(project);
    } catch {
      res.status(500).json({ error: 'Failed to update project' });
    }
  });
  
  // Delete project
  app.delete('/api/projects/:id', requireAuth, async (req: any, res) => {
    try {
      const existing = await storage.getProject(req.params.id);
      if (!existing || existing.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      await storage.deleteProject(req.params.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete project' });
    }
  });

  // ==================== ASSETS (AI Image Generation) ROUTES ====================
  
  // Get assets for project
  app.get('/api/projects/:projectId/assets', requireAuth, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const assets = await storage.getAssetsByProjectId(req.params.projectId);
      res.json(assets);
    } catch {
      res.status(500).json({ error: 'Failed to get assets' });
    }
  });
  
  // Generate asset with DALL-E
  app.post('/api/assets/generate', requireAuth, async (req: any, res) => {
    try {
      const schema = insertAssetSchema.extend({
        projectId: z.string(),
        name: z.string().min(1),
        prompt: z.string().min(10),
        style: z.string().optional(),
        size: z.enum(['1024x1024', '1024x1792', '1792x1024']).optional(),
      });
      
      const data = schema.parse(req.body);
      
      // Verify project ownership
      const project = await storage.getProject(data.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      let imageUrl: string;
      
      if (openai) {
        // Generate with DALL-E 3
        const response = await openai.images.generate({
          model: 'dall-e-3',
          prompt: `${data.style ? data.style + ' style: ' : ''}${data.prompt}`,
          n: 1,
          size: data.size || '1024x1024',
          quality: 'standard',
        });
        
        imageUrl = response.data[0].url!;
      } else {
        // Mock fallback - generate placeholder
        imageUrl = `https://placehold.co/${data.size?.replace('x', 'x') || '1024x1024'}/333/fff?text=${encodeURIComponent(data.name)}`;
      }
      
      const asset = await storage.createAsset({
        ...data,
        url: imageUrl,
      });
      
      res.json(asset);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      console.error('Asset generation error:', error);
      res.status(500).json({ error: 'Failed to generate asset' });
    }
  });
  
  // Delete asset
  app.delete('/api/assets/:id', requireAuth, async (req: any, res) => {
    try {
      const asset = await storage.getAsset(req.params.id);
      if (!asset) {
        return res.status(404).json({ error: 'Asset not found' });
      }
      
      const project = await storage.getProject(asset.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Asset not found' });
      }
      
      await storage.deleteAsset(req.params.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete asset' });
    }
  });

  // ==================== PROMPTS ROUTES ====================
  
  // Get user's prompts
  app.get('/api/prompts', requireAuth, async (req: any, res) => {
    try {
      const prompts = await storage.getPromptsByUserId(req.userId);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: 'Failed to get prompts' });
    }
  });
  
  // Get public prompts
  app.get('/api/prompts/public', async (req, res) => {
    try {
      const prompts = await storage.getPublicPrompts();
      res.json(prompts);
    } catch {
      res.status(500).json({ error: 'Failed to get public prompts' });
    }
  });
  
  // Create prompt
  app.post('/api/prompts', requireAuth, async (req: any, res) => {
    try {
      const data = insertPromptSchema.parse(req.body);
      const prompt = await storage.createPrompt({ ...data, userId: req.userId });
      res.json(prompt);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Failed to create prompt' });
    }
  });
  
  // Update prompt
  app.patch('/api/prompts/:id', requireAuth, async (req: any, res) => {
    try {
      const existing = await storage.getPrompt(req.params.id);
      if (!existing || existing.userId !== req.userId) {
        return res.status(404).json({ error: 'Prompt not found' });
      }
      
      const prompt = await storage.updatePrompt(req.params.id, req.body);
      res.json(prompt);
    } catch {
      res.status(500).json({ error: 'Failed to update prompt' });
    }
  });
  
  // Delete prompt
  app.delete('/api/prompts/:id', requireAuth, async (req: any, res) => {
    try {
      const existing = await storage.getPrompt(req.params.id);
      if (!existing || existing.userId !== req.userId) {
        return res.status(404).json({ error: 'Prompt not found' });
      }
      
      await storage.deletePrompt(req.params.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete prompt' });
    }
  });

  // ==================== FIGMA AGENT ROUTES ====================
  
  // Render Figma frames (mock implementation)
  app.post('/api/figma/render', requireAuth, async (req: any, res) => {
    try {
      const schema = z.object({
        projectId: z.string(),
        figmaFileId: z.string(),
        frameIds: z.array(z.string()).optional(),
      });
      
      const { projectId, figmaFileId, frameIds } = schema.parse(req.body);
      
      const project = await storage.getProject(projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      // Update project with Figma file ID
      await storage.updateProject(projectId, { figmaFileId });
      
      // Mock frame data - in real implementation would call Figma API
      const mockFrames = [
        { frameId: 'frame-1', name: 'Hero Section', pageName: 'Home' },
        { frameId: 'frame-2', name: 'Navigation', pageName: 'Home' },
        { frameId: 'frame-3', name: 'Feature Cards', pageName: 'Home' },
      ];
      
      const frames = [];
      for (const frame of mockFrames) {
        const created = await storage.createFigmaFrame({
          projectId,
          frameId: frame.frameId,
          name: frame.name,
          pageName: frame.pageName,
        });
        frames.push(created);
      }
      
      res.json({ frames, message: 'Frames rendered successfully' });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Failed to render Figma frames' });
    }
  });
  
  // Get Figma frames for project
  app.get('/api/projects/:projectId/figma-frames', requireAuth, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const frames = await storage.getFigmaFramesByProjectId(req.params.projectId);
      res.json(frames);
    } catch {
      res.status(500).json({ error: 'Failed to get Figma frames' });
    }
  });

  // ==================== NOCODE EXPORT ROUTES ====================
  
  // Create export
  app.post('/api/nocode/export', requireAuth, async (req: any, res) => {
    try {
      const schema = insertNocodeExportSchema.extend({
        projectId: z.string(),
        platform: z.enum(['bubble', 'flutterflow', 'weweb', 'appsmith']),
      });
      
      const data = schema.parse(req.body);
      
      const project = await storage.getProject(data.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const fileName = `${project.name.toLowerCase().replace(/\s+/g, '-')}-${data.platform}-export.zip`;
      
      const exportRecord = await storage.createNocodeExport({
        ...data,
        fileName,
      });
      
      // Simulate export processing
      setTimeout(async () => {
        await storage.updateNocodeExport(exportRecord.id, {
          status: 'completed',
          downloadUrl: `/api/nocode/download/${exportRecord.id}`,
        });
      }, 2000);
      
      res.json(exportRecord);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: 'Failed to create export' });
    }
  });
  
  // Get exports for project
  app.get('/api/projects/:projectId/exports', requireAuth, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const exports = await storage.getNocodeExportsByProjectId(req.params.projectId);
      res.json(exports);
    } catch {
      res.status(500).json({ error: 'Failed to get exports' });
    }
  });
  
  // Download export (mock - returns placeholder content)
  app.get('/api/nocode/download/:id', requireAuth, async (req: any, res) => {
    try {
      const exportRecord = await storage.getNocodeExport(req.params.id);
      if (!exportRecord) {
        return res.status(404).json({ error: 'Export not found' });
      }
      
      const project = await storage.getProject(exportRecord.projectId);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Export not found' });
      }
      
      // In production, would return actual ZIP file
      res.json({ 
        message: 'Download ready',
        fileName: exportRecord.fileName,
        platform: exportRecord.platform,
      });
    } catch {
      res.status(500).json({ error: 'Failed to download export' });
    }
  });

  // ==================== DESIGN TOKENS ROUTES ====================
  
  // Get default design tokens
  app.get('/api/tokens', (req, res) => {
    const defaultTokens = {
      colors: {
        primary: '#6366f1',
        secondary: '#a855f7',
        accent: '#14b8a6',
        background: '#ffffff',
        foreground: '#0f172a',
        muted: '#64748b',
        destructive: '#ef4444',
      },
      typography: {
        fontFamily: {
          sans: 'Inter, system-ui, sans-serif',
          serif: 'Georgia, serif',
          mono: 'JetBrains Mono, monospace',
        },
        fontSize: {
          xs: '0.75rem',
          sm: '0.875rem',
          base: '1rem',
          lg: '1.125rem',
          xl: '1.25rem',
          '2xl': '1.5rem',
          '3xl': '1.875rem',
          '4xl': '2.25rem',
        },
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
      },
      borderRadius: {
        sm: '0.125rem',
        md: '0.375rem',
        lg: '0.5rem',
        full: '9999px',
      },
    };
    
    res.json(defaultTokens);
  });
  
  // Update project design tokens
  app.patch('/api/projects/:id/tokens', requireAuth, async (req: any, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project || project.userId !== req.userId) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      const updated = await storage.updateProject(req.params.id, {
        designTokens: req.body,
      } as any);
      
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Failed to update tokens' });
    }
  });

  return httpServer;
}
