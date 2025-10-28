import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertActivitySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Activities endpoints
  app.get("/api/activities", async (req, res) => {
    try {
      const activities = await storage.getActivities();
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ error: "Failed to fetch activities" });
    }
  });

  app.get("/api/activities/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const activity = await storage.getActivity(id);
      
      if (!activity) {
        return res.status(404).json({ error: "Activity not found" });
      }
      
      res.json(activity);
    } catch (error) {
      console.error("Error fetching activity:", error);
      res.status(500).json({ error: "Failed to fetch activity" });
    }
  });

  app.post("/api/activities", async (req, res) => {
    try {
      const validatedData = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(validatedData);
      res.status(201).json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid activity data", details: error.errors });
      }
      console.error("Error creating activity:", error);
      res.status(500).json({ error: "Failed to create activity" });
    }
  });

  app.delete("/api/activities/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const activity = await storage.getActivity(id);
      
      if (!activity) {
        return res.status(404).json({ error: "Activity not found" });
      }
      
      await storage.deleteActivity(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting activity:", error);
      res.status(500).json({ error: "Failed to delete activity" });
    }
  });

  // Statistics endpoints
  app.get("/api/stats", async (req, res) => {
    try {
      const timeRange = (req.query.timeRange as "day" | "week" | "month") || "week";
      const stats = await storage.getStats(timeRange);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  app.get("/api/stats/trend", async (req, res) => {
    try {
      const timeRange = (req.query.timeRange as "day" | "week" | "month") || "week";
      const trend = await storage.getTrendData(timeRange);
      res.json(trend);
    } catch (error) {
      console.error("Error fetching trend data:", error);
      res.status(500).json({ error: "Failed to fetch trend data" });
    }
  });

  app.get("/api/stats/category", async (req, res) => {
    try {
      const breakdown = await storage.getCategoryBreakdown();
      res.json(breakdown);
    } catch (error) {
      console.error("Error fetching category breakdown:", error);
      res.status(500).json({ error: "Failed to fetch category breakdown" });
    }
  });

  // Badges endpoint
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getBadgeProgress();
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ error: "Failed to fetch badges" });
    }
  });

  // Export CSV endpoint
  app.get("/api/export/csv", async (req, res) => {
    try {
      const activities = await storage.getActivities();
      
      // Generate CSV content
      const headers = ["Date", "Category", "Type", "Amount", "Unit", "CO2 (kg)", "Description"];
      const rows = activities.map(activity => [
        new Date(activity.date).toLocaleDateString(),
        activity.category,
        activity.type,
        activity.amount.toString(),
        activity.unit,
        activity.co2Amount.toFixed(2),
        activity.description || "",
      ]);
      
      const csv = [
        headers.join(","),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(",")),
      ].join("\n");
      
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="ecotrack-export-${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csv);
    } catch (error) {
      console.error("Error exporting CSV:", error);
      res.status(500).json({ error: "Failed to export data" });
    }
  });

  // Insights endpoint (returns recommendation templates)
  app.get("/api/insights", async (req, res) => {
    try {
      // Import insights from constants
      const { INSIGHT_TEMPLATES } = await import("../client/src/lib/constants");
      res.json(INSIGHT_TEMPLATES);
    } catch (error) {
      console.error("Error fetching insights:", error);
      res.status(500).json({ error: "Failed to fetch insights" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
