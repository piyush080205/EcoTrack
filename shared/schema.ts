import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Activity categories
export const activityCategories = ["transport", "energy", "food", "shopping"] as const;
export type ActivityCategory = typeof activityCategories[number];

// Activities table - stores user's carbon footprint activities
export const activities = pgTable("activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(),
  type: text("type").notNull(), // e.g., "car", "bus", "electricity", "beef", etc.
  amount: real("amount").notNull(), // distance in km, energy in kWh, meals count, items count
  unit: text("unit").notNull(), // km, kWh, meals, items
  co2Amount: real("co2_amount").notNull(), // calculated CO2 in kg
  description: text("description"),
  date: timestamp("date").notNull().defaultNow(),
});

export const insertActivitySchema = createInsertSchema(activities).omit({
  id: true,
  date: true,
});

export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activities.$inferSelect;

// Badge definitions
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  requirement: number; // CO2 saved in kg or days tracked
  requirementType: "co2_saved" | "days_tracked" | "activities_logged";
  unlocked: boolean;
  progress: number; // 0-100
}

// Insight/Recommendation
export interface Insight {
  id: string;
  category: ActivityCategory;
  title: string;
  description: string;
  potentialSavings: number; // kg CO2 per week/month
  priority: "high" | "medium" | "low";
  icon: string; // lucide icon name
}

// User stats summary
export interface UserStats {
  today: number;
  week: number;
  month: number;
  total: number;
  reductionPercentage: number;
  categoryBreakdown: {
    transport: number;
    energy: number;
    food: number;
    shopping: number;
  };
  trend: Array<{
    date: string;
    amount: number;
  }>;
}

// Carbon conversion factors (kg CO2 per unit)
export interface ConversionFactor {
  category: ActivityCategory;
  type: string;
  factor: number; // kg CO2 per unit
  unit: string;
  label: string;
}

// Export CSV data structure
export interface ExportData {
  activities: Activity[];
  stats: UserStats;
  period: string;
}
