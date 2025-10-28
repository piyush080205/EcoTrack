import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingDown, Calendar, Zap, Target, Car, Home, Apple, ShoppingBag } from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, UserStats } from "@shared/schema";

const categoryIcons = {
  transport: Car,
  Transport: Car,
  energy: Zap,
  Energy: Zap,
  food: Apple,
  Food: Apple,
  shopping: ShoppingBag,
  Shopping: ShoppingBag,
};

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState<"day" | "week" | "month">("week");

  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/stats", timeRange],
  });

  const { data: trendData, isLoading: trendLoading } = useQuery<Array<{ date: string; amount: number }>>({
    queryKey: ["/api/stats/trend", timeRange],
  });

  const { data: categoryData, isLoading: categoryLoading } = useQuery<Array<{ name: string; value: number; color: string }>>({
    queryKey: ["/api/stats/category"],
  });

  const { data: activities, isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const recentActivities = activities?.slice(0, 4) || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Track your carbon footprint and progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsLoading ? (
          <>
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-20" />
                </CardHeader>
              </Card>
            ))}
          </>
        ) : stats ? (
          <>
            <StatCard
              title="Today's Emissions"
              value={`${stats.today.toFixed(1)} kg`}
              icon={Calendar}
              trend={{ value: 15, isPositive: true }}
              testId="stat-today"
            />
            <StatCard
              title="This Week"
              value={`${stats.week.toFixed(1)} kg`}
              icon={TrendingDown}
              trend={{ value: 8, isPositive: true }}
              testId="stat-week"
            />
            <StatCard
              title="This Month"
              value={`${stats.month.toFixed(0)} kg`}
              icon={Target}
              trend={{ value: 12, isPositive: true }}
              testId="stat-month"
            />
            <StatCard
              title="Reduction"
              value={`${stats.reductionPercentage.toFixed(0)}%`}
              icon={Zap}
              description="vs. average user"
              testId="stat-reduction"
            />
          </>
        ) : null}
      </div>

      {/* Emissions Trend Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle className="text-2xl">Emissions Trend</CardTitle>
              <CardDescription className="text-base">
                Your carbon footprint over time
              </CardDescription>
            </div>
            <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
              <TabsList>
                <TabsTrigger value="day" data-testid="tab-day">Day</TabsTrigger>
                <TabsTrigger value="week" data-testid="tab-week">Week</TabsTrigger>
                <TabsTrigger value="month" data-testid="tab-month">Month</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          {trendLoading ? (
            <Skeleton className="h-[350px] w-full" />
          ) : trendData && trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="date"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'kg CO₂', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[350px] text-muted-foreground">
              No trend data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Category Breakdown</CardTitle>
            <CardDescription className="text-base">
              Emissions by category this week
            </CardDescription>
          </CardHeader>
          <CardContent>
            {categoryLoading ? (
              <Skeleton className="h-[300px] w-full" />
            ) : categoryData && categoryData.length > 0 && categoryData.some(c => c.value > 0) ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData.filter(c => c.value > 0)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={(entry) => `${entry.name}: ${entry.value}kg`}
                  >
                    {categoryData.filter(c => c.value > 0).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                No category data available
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Category Details</CardTitle>
            <CardDescription className="text-base">
              Individual category contributions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoryLoading ? (
              <>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-2 w-full" />
                  </div>
                ))}
              </>
            ) : categoryData && categoryData.length > 0 ? (
              categoryData.map((category, index) => {
                const Icon = categoryIcons[category.name as keyof typeof categoryIcons];
                const total = categoryData.reduce((acc, c) => acc + c.value, 0);
                const percentage = total > 0 ? ((category.value / total) * 100).toFixed(1) : "0.0";
                
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{percentage}%</span>
                        <span className="font-semibold">{category.value.toFixed(1)} kg</span>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: category.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            ) : null}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Recent Activities</CardTitle>
          <CardDescription className="text-base">
            Your latest logged emissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activitiesLoading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : recentActivities.length > 0 ? (
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = categoryIcons[activity.category as keyof typeof categoryIcons];
                const timeAgo = getTimeAgo(new Date(activity.date));
                
                return (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                    data-testid={`activity-${activity.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                        {Icon && <Icon className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-medium capitalize">{activity.type.replace(/_/g, ' ')}</p>
                        <p className="text-sm text-muted-foreground">
                          {activity.amount} {activity.unit} • {timeAgo}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-base font-semibold">
                      {activity.co2Amount.toFixed(2)} kg CO₂
                    </Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No activities logged yet. Start tracking to see your impact!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
}
