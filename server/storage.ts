import { type Activity, type InsertActivity, type UserStats, type Badge, ActivityCategory } from "@shared/schema";
import { randomUUID } from "crypto";
import { CONVERSION_FACTORS, BADGE_DEFINITIONS, AVERAGE_USER_EMISSIONS } from "../client/src/lib/constants";

export interface IStorage {
  // Activities
  getActivities(): Promise<Activity[]>;
  getActivity(id: string): Promise<Activity | undefined>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  deleteActivity(id: string): Promise<void>;
  
  // Statistics
  getStats(timeRange?: "day" | "week" | "month"): Promise<UserStats>;
  getTrendData(timeRange: "day" | "week" | "month"): Promise<Array<{ date: string; amount: number }>>;
  getCategoryBreakdown(): Promise<Array<{ name: string; value: number; color: string }>>;
  
  // Badges
  getBadgeProgress(): Promise<Badge[]>;
}

export class MemStorage implements IStorage {
  private activities: Map<string, Activity>;

  constructor() {
    this.activities = new Map();
    this.seedData();
  }

  // Seed some initial data for demonstration
  private seedData() {
    const now = new Date();
    const seedActivities: InsertActivity[] = [
      {
        category: "transport",
        type: "car",
        amount: 25,
        unit: "km",
        co2Amount: 5.25,
        description: "Drive to work",
      },
      {
        category: "food",
        type: "beef",
        amount: 1,
        unit: "meals",
        co2Amount: 27.0,
        description: "Lunch",
      },
      {
        category: "energy",
        type: "electricity",
        amount: 15,
        unit: "kWh",
        co2Amount: 7.13,
        description: "Daily usage",
      },
      {
        category: "transport",
        type: "bus",
        amount: 12,
        unit: "km",
        co2Amount: 1.07,
        description: "Evening commute",
      },
      {
        category: "food",
        type: "chicken",
        amount: 1,
        unit: "meals",
        co2Amount: 4.2,
        description: "Dinner",
      },
      {
        category: "shopping",
        type: "clothing_new",
        amount: 1,
        unit: "items",
        co2Amount: 5.5,
        description: "New shirt",
      },
    ];

    seedActivities.forEach((activity, index) => {
      const id = randomUUID();
      const date = new Date(now.getTime() - index * 3600000 * 5); // Spread over last 30 hours
      this.activities.set(id, { ...activity, id, date });
    });
  }

  async getActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values()).sort(
      (a, b) => b.date.getTime() - a.date.getTime()
    );
  }

  async getActivity(id: string): Promise<Activity | undefined> {
    return this.activities.get(id);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      ...insertActivity,
      id,
      date: new Date(),
    };
    this.activities.set(id, activity);
    return activity;
  }

  async deleteActivity(id: string): Promise<void> {
    this.activities.delete(id);
  }

  async getStats(timeRange: "day" | "week" | "month" = "week"): Promise<UserStats> {
    const activities = await this.getActivities();
    const now = new Date();
    
    // Calculate time boundaries
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Filter activities by time period
    const todayActivities = activities.filter(a => a.date >= oneDayAgo);
    const weekActivities = activities.filter(a => a.date >= oneWeekAgo);
    const monthActivities = activities.filter(a => a.date >= oneMonthAgo);

    // Calculate totals
    const today = todayActivities.reduce((sum, a) => sum + a.co2Amount, 0);
    const week = weekActivities.reduce((sum, a) => sum + a.co2Amount, 0);
    const month = monthActivities.reduce((sum, a) => sum + a.co2Amount, 0);
    const total = activities.reduce((sum, a) => sum + a.co2Amount, 0);

    // Calculate category breakdown (last 7 days)
    const categoryBreakdown = {
      transport: 0,
      energy: 0,
      food: 0,
      shopping: 0,
    };

    weekActivities.forEach(activity => {
      const category = activity.category as ActivityCategory;
      if (category in categoryBreakdown) {
        categoryBreakdown[category] += activity.co2Amount;
      }
    });

    // Calculate reduction percentage vs average
    const avgComparison = timeRange === "day" ? AVERAGE_USER_EMISSIONS.daily :
                          timeRange === "week" ? AVERAGE_USER_EMISSIONS.weekly :
                          AVERAGE_USER_EMISSIONS.monthly;
    
    const currentEmissions = timeRange === "day" ? today :
                            timeRange === "week" ? week :
                            month;
    
    const reductionPercentage = ((avgComparison - currentEmissions) / avgComparison) * 100;

    // Generate trend data
    const trend = await this.getTrendData(timeRange);

    return {
      today,
      week,
      month,
      total,
      reductionPercentage: Math.max(0, reductionPercentage),
      categoryBreakdown,
      trend,
    };
  }

  async getTrendData(timeRange: "day" | "week" | "month"): Promise<Array<{ date: string; amount: number }>> {
    const activities = await this.getActivities();
    const now = new Date();
    
    if (timeRange === "week") {
      // Last 7 days
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const trendData = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(now.getTime() - (6 - i) * 24 * 60 * 60 * 1000);
        const dayActivities = activities.filter(a => {
          const activityDate = new Date(a.date);
          return activityDate.toDateString() === date.toDateString();
        });
        const amount = dayActivities.reduce((sum, a) => sum + a.co2Amount, 0);
        return {
          date: days[date.getDay()],
          amount: Math.round(amount * 100) / 100,
        };
      });
      return trendData;
    } else if (timeRange === "day") {
      // Last 24 hours in 4-hour blocks
      const blocks = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];
      const trendData = blocks.map((block, i) => {
        const startHour = i * 4;
        const endHour = startHour + 4;
        const blockActivities = activities.filter(a => {
          const hour = new Date(a.date).getHours();
          const hoursSinceNow = (now.getTime() - new Date(a.date).getTime()) / (1000 * 60 * 60);
          return hoursSinceNow <= 24 && hour >= startHour && hour < endHour;
        });
        const amount = blockActivities.reduce((sum, a) => sum + a.co2Amount, 0);
        return {
          date: block,
          amount: Math.round(amount * 100) / 100,
        };
      });
      return trendData;
    } else {
      // Last 30 days in weeks
      const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
      const trendData = weeks.map((week, i) => {
        const weekStart = new Date(now.getTime() - (4 - i) * 7 * 24 * 60 * 60 * 1000);
        const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
        const weekActivities = activities.filter(a => {
          const activityDate = new Date(a.date);
          return activityDate >= weekStart && activityDate < weekEnd;
        });
        const amount = weekActivities.reduce((sum, a) => sum + a.co2Amount, 0);
        return {
          date: week,
          amount: Math.round(amount * 100) / 100,
        };
      });
      return trendData;
    }
  }

  async getCategoryBreakdown(): Promise<Array<{ name: string; value: number; color: string }>> {
    const activities = await this.getActivities();
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weekActivities = activities.filter(a => a.date >= oneWeekAgo);

    const breakdown = {
      Transport: { value: 0, color: "hsl(var(--chart-1))" },
      Energy: { value: 0, color: "hsl(var(--chart-2))" },
      Food: { value: 0, color: "hsl(var(--chart-3))" },
      Shopping: { value: 0, color: "hsl(var(--chart-4))" },
    };

    weekActivities.forEach(activity => {
      const category = activity.category.charAt(0).toUpperCase() + activity.category.slice(1);
      if (category in breakdown) {
        breakdown[category as keyof typeof breakdown].value += activity.co2Amount;
      }
    });

    return Object.entries(breakdown).map(([name, data]) => ({
      name,
      value: Math.round(data.value * 100) / 100,
      color: data.color,
    }));
  }

  async getBadgeProgress(): Promise<Badge[]> {
    const activities = await this.getActivities();
    const totalCO2 = activities.reduce((sum, a) => sum + a.co2Amount, 0);
    const activitiesCount = activities.length;
    
    // Calculate days tracked (unique dates)
    const uniqueDates = new Set(
      activities.map(a => new Date(a.date).toDateString())
    );
    const daysTracked = uniqueDates.size;

    // Mock CO2 saved calculation (could be: average baseline - actual emissions)
    const avgWeeklyCO2 = AVERAGE_USER_EMISSIONS.weekly;
    const actualWeeklyCO2 = activities
      .filter(a => a.date >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
      .reduce((sum, a) => sum + a.co2Amount, 0);
    const co2Saved = Math.max(0, avgWeeklyCO2 - actualWeeklyCO2);

    return BADGE_DEFINITIONS.map(badge => {
      let progress = 0;
      let unlocked = false;

      switch (badge.requirementType) {
        case "activities_logged":
          progress = Math.min(100, (activitiesCount / badge.requirement) * 100);
          unlocked = activitiesCount >= badge.requirement;
          break;
        case "days_tracked":
          progress = Math.min(100, (daysTracked / badge.requirement) * 100);
          unlocked = daysTracked >= badge.requirement;
          break;
        case "co2_saved":
          progress = Math.min(100, (co2Saved / badge.requirement) * 100);
          unlocked = co2Saved >= badge.requirement;
          break;
      }

      return {
        ...badge,
        unlocked,
        progress: Math.round(progress),
      };
    });
  }
}

export const storage = new MemStorage();
