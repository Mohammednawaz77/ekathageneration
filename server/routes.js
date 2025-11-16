import { createServer } from "http";
import { storage } from "./storage.js";
import { insertKathaSchema } from "../shared/schema.js";
import { z } from "zod";

export async function registerRoutes(app) {
  app.post("/api/katha", async (req, res) => {
    try {
      const validatedData = insertKathaSchema.parse(req.body);
      
      const existingKatha = await storage.getKathaByNumber(validatedData.kathaNumber);
      if (existingKatha) {
        return res.status(409).json({ 
          error: "Katha number already exists. Please regenerate." 
        });
      }
      
      const katha = await storage.createKatha(validatedData);
      
      res.status(201).json(katha);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      
      console.error("Error creating katha:", error);
      res.status(500).json({ error: "Failed to create katha" });
    }
  });

  app.get("/api/katha/:id", async (req, res) => {
    try {
      const katha = await storage.getKatha(req.params.id);
      
      if (!katha) {
        return res.status(404).json({ error: "Katha not found" });
      }
      
      res.json(katha);
    } catch (error) {
      console.error("Error fetching katha:", error);
      res.status(500).json({ error: "Failed to fetch katha" });
    }
  });

  app.get("/api/kathas", async (req, res) => {
    try {
      const kathas = await storage.getAllKathas();
      res.json(kathas);
    } catch (error) {
      console.error("Error fetching kathas:", error);
      res.status(500).json({ error: "Failed to fetch kathas" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
