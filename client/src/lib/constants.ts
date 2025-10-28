import { ConversionFactor, Badge, Insight } from "@shared/schema";

// Carbon conversion factors (kg CO2 per unit)
export const CONVERSION_FACTORS: ConversionFactor[] = [
  // Transport
  { category: "transport", type: "car", factor: 0.21, unit: "km", label: "Car (gasoline)" },
  { category: "transport", type: "bus", factor: 0.089, unit: "km", label: "Bus" },
  { category: "transport", type: "train", factor: 0.041, unit: "km", label: "Train" },
  { category: "transport", type: "bicycle", factor: 0, unit: "km", label: "Bicycle" },
  { category: "transport", type: "walking", factor: 0, unit: "km", label: "Walking" },
  { category: "transport", type: "motorcycle", factor: 0.113, unit: "km", label: "Motorcycle" },
  { category: "transport", type: "flight_short", factor: 0.255, unit: "km", label: "Flight (short-haul)" },
  { category: "transport", type: "flight_long", factor: 0.195, unit: "km", label: "Flight (long-haul)" },
  
  // Energy
  { category: "energy", type: "electricity", factor: 0.475, unit: "kWh", label: "Electricity" },
  { category: "energy", type: "natural_gas", factor: 0.185, unit: "kWh", label: "Natural Gas" },
  { category: "energy", type: "heating_oil", factor: 0.267, unit: "liters", label: "Heating Oil" },
  
  // Food
  { category: "food", type: "beef", factor: 27.0, unit: "meals", label: "Beef" },
  { category: "food", type: "lamb", factor: 20.0, unit: "meals", label: "Lamb" },
  { category: "food", type: "pork", factor: 7.0, unit: "meals", label: "Pork" },
  { category: "food", type: "chicken", factor: 4.2, unit: "meals", label: "Chicken" },
  { category: "food", type: "fish", factor: 3.0, unit: "meals", label: "Fish" },
  { category: "food", type: "vegetables", factor: 0.4, unit: "meals", label: "Vegetables" },
  { category: "food", type: "dairy", factor: 1.4, unit: "servings", label: "Dairy" },
  
  // Shopping
  { category: "shopping", type: "clothing_new", factor: 5.5, unit: "items", label: "New Clothing" },
  { category: "shopping", type: "clothing_second_hand", factor: 0.5, unit: "items", label: "Second-hand Clothing" },
  { category: "shopping", type: "electronics", factor: 150.0, unit: "items", label: "Electronics" },
  { category: "shopping", type: "furniture", factor: 80.0, unit: "items", label: "Furniture" },
  { category: "shopping", type: "books", factor: 1.0, unit: "items", label: "Books" },
];

// Badge definitions
export const BADGE_DEFINITIONS: Omit<Badge, "unlocked" | "progress">[] = [
  {
    id: "eco_starter",
    name: "Eco Starter",
    description: "Log your first activity",
    icon: "Sprout",
    requirement: 1,
    requirementType: "activities_logged",
  },
  {
    id: "week_warrior",
    name: "Week Warrior",
    description: "Track for 7 consecutive days",
    icon: "Calendar",
    requirement: 7,
    requirementType: "days_tracked",
  },
  {
    id: "green_champion",
    name: "Green Champion",
    description: "Save 50kg of CO₂",
    icon: "Award",
    requirement: 50,
    requirementType: "co2_saved",
  },
  {
    id: "carbon_crusher",
    name: "Carbon Crusher",
    description: "Save 100kg of CO₂",
    icon: "Trophy",
    requirement: 100,
    requirementType: "co2_saved",
  },
  {
    id: "eco_master",
    name: "Eco Master",
    description: "Track for 30 consecutive days",
    icon: "Star",
    requirement: 30,
    requirementType: "days_tracked",
  },
  {
    id: "planet_hero",
    name: "Planet Hero",
    description: "Save 500kg of CO₂",
    icon: "Zap",
    requirement: 500,
    requirementType: "co2_saved",
  },
];

// Insight/Recommendation templates
export const INSIGHT_TEMPLATES: Insight[] = [
  {
    id: "public_transport",
    category: "transport",
    title: "Switch to Public Transport",
    description: "Use public transport instead of driving twice a week to reduce emissions significantly.",
    potentialSavings: 2.0,
    priority: "high",
    icon: "Bus",
  },
  {
    id: "reduce_beef",
    category: "food",
    title: "Reduce Beef Consumption",
    description: "Replace one beef meal with chicken or vegetables per week.",
    potentialSavings: 20.0,
    priority: "high",
    icon: "Apple",
  },
  {
    id: "energy_efficiency",
    category: "energy",
    title: "Use Energy Efficient Appliances",
    description: "Switch to LED bulbs and unplug devices when not in use.",
    potentialSavings: 5.0,
    priority: "medium",
    icon: "Lightbulb",
  },
  {
    id: "bike_commute",
    category: "transport",
    title: "Bike for Short Trips",
    description: "Use a bicycle for trips under 5km instead of driving.",
    potentialSavings: 3.5,
    priority: "high",
    icon: "Bike",
  },
  {
    id: "second_hand",
    category: "shopping",
    title: "Buy Second-hand",
    description: "Choose second-hand clothing and furniture when possible.",
    potentialSavings: 10.0,
    priority: "medium",
    icon: "Recycle",
  },
  {
    id: "plant_based",
    category: "food",
    title: "Try Plant-based Meals",
    description: "Have at least 3 plant-based meals per week.",
    potentialSavings: 15.0,
    priority: "high",
    icon: "Leaf",
  },
  {
    id: "reduce_heating",
    category: "energy",
    title: "Optimize Home Heating",
    description: "Lower thermostat by 1°C to save energy without sacrificing comfort.",
    potentialSavings: 8.0,
    priority: "medium",
    icon: "Home",
  },
  {
    id: "carpool",
    category: "transport",
    title: "Carpool When Possible",
    description: "Share rides with colleagues or friends for work commutes.",
    potentialSavings: 4.0,
    priority: "medium",
    icon: "Users",
  },
];

// Average user emissions for comparison (kg CO₂ per time period)
export const AVERAGE_USER_EMISSIONS = {
  daily: 35.0,
  weekly: 245.0,
  monthly: 1050.0,
};
