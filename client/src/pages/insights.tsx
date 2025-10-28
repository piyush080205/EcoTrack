import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AVERAGE_USER_EMISSIONS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";
import { Badge as BadgeType, UserStats, Insight } from "@shared/schema";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

export default function Insights() {
  const { data: badges, isLoading: badgesLoading } = useQuery<BadgeType[]>({
    queryKey: ["/api/badges"],
  });

  const { data: insights, isLoading: insightsLoading } = useQuery<Insight[]>({
    queryKey: ["/api/insights"],
  });

  const { data: stats } = useQuery<UserStats>({
    queryKey: ["/api/stats", "week"],
  });

  // Calculate user emissions for comparison
  const userEmissions = {
    daily: stats?.today || 0,
    weekly: stats?.week || 0,
    monthly: stats?.month || 0,
  };

  const comparisonData = [
    {
      period: "Daily",
      user: userEmissions.daily,
      average: AVERAGE_USER_EMISSIONS.daily,
      reduction: ((1 - userEmissions.daily / AVERAGE_USER_EMISSIONS.daily) * 100).toFixed(0),
    },
    {
      period: "Weekly",
      user: userEmissions.weekly,
      average: AVERAGE_USER_EMISSIONS.weekly,
      reduction: ((1 - userEmissions.weekly / AVERAGE_USER_EMISSIONS.weekly) * 100).toFixed(0),
    },
    {
      period: "Monthly",
      user: userEmissions.monthly,
      average: AVERAGE_USER_EMISSIONS.monthly,
      reduction: ((1 - userEmissions.monthly / AVERAGE_USER_EMISSIONS.monthly) * 100).toFixed(0),
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
      case "medium":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20";
      case "low":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Insights</h1>
        <p className="text-muted-foreground text-lg">
          Personalized recommendations and achievements
        </p>
      </div>

      {/* Recommendations */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Recommendations</h2>
        {insightsLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="space-y-4">
                  <div className="flex justify-between">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : insights && insights.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {insights.map((insight) => {
              const IconComponent = LucideIcons[insight.icon as keyof typeof LucideIcons] as any;
              
              return (
                <Card key={insight.id} className="hover-elevate" data-testid={`insight-${insight.id}`}>
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                      </div>
                      <Badge variant="outline" className={cn("capitalize", getPriorityColor(insight.priority))}>
                        {insight.priority}
                      </Badge>
                    </div>
                    <div>
                      <CardTitle className="text-lg mb-2">{insight.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {insight.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-primary">
                          {insight.potentialSavings} kg
                        </p>
                        <p className="text-xs text-muted-foreground">CO₂ saved/month</p>
                      </div>
                      <Button variant="outline" size="sm" data-testid={`button-learn-${insight.id}`}>
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No recommendations available
          </div>
        )}
      </div>

      {/* Achievements */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Achievements</h2>
        {badgesLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="text-center space-y-4">
                  <Skeleton className="h-20 w-20 rounded-full mx-auto" />
                  <Skeleton className="h-6 w-32 mx-auto" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : badges && badges.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((badge) => {
              const IconComponent = LucideIcons[badge.icon as keyof typeof LucideIcons] as any;
              
              return (
                <Card
                  key={badge.id}
                  className={cn(
                    "hover-elevate transition-all",
                    badge.unlocked ? "bg-card" : "opacity-75"
                  )}
                  data-testid={`badge-${badge.id}`}
                >
                  <CardHeader className="text-center space-y-4">
                    <div className="mx-auto relative">
                      <div
                        className={cn(
                          "flex h-20 w-20 items-center justify-center rounded-full transition-all",
                          badge.unlocked
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {IconComponent && <IconComponent className="h-10 w-10" />}
                      </div>
                      {!badge.unlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-full">
                          <LucideIcons.Lock className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-lg mb-1">{badge.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {badge.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {badge.unlocked ? (
                      <Badge variant="default" className="w-full justify-center">
                        Unlocked!
                      </Badge>
                    ) : (
                      <>
                        <Progress value={badge.progress} className="h-2" />
                        <p className="text-xs text-center text-muted-foreground">
                          {badge.progress}% complete
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No badge data available
          </div>
        )}
      </div>

      {/* Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Your Impact vs. Average User</CardTitle>
          <CardDescription className="text-base">
            See how your emissions compare to the average user
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {comparisonData.map((data) => (
              <div key={data.period} className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-medium">{data.period}</span>
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-sm text-muted-foreground">
                      You: <span className="font-semibold text-foreground">{data.user.toFixed(1)} kg</span>
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Avg: <span className="font-semibold text-foreground">{data.average} kg</span>
                    </span>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                      {data.reduction}% {parseFloat(data.reduction) >= 0 ? 'less' : 'more'}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                      Your Emissions
                    </div>
                  </div>
                  <div className="relative">
                    <div
                      className="h-8 rounded-md bg-muted flex items-center justify-center text-sm font-medium"
                      style={{
                        width: data.user > 0 ? `${Math.min(100, (data.average / data.user) * 100)}%` : "100%",
                      }}
                    >
                      {data.user > 0 && data.average / data.user <= 1 ? "Average" : ""}
                    </div>
                    {data.user > 0 && data.average / data.user > 1 && (
                      <div className="absolute top-0 left-0 h-8 rounded-md bg-muted flex items-center justify-center text-sm font-medium" style={{ width: "100%" }}>
                        Average
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
