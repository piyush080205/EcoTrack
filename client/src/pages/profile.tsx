import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, FileText, Calendar } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const { data: activities, isLoading } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const handleExportCSV = async () => {
    try {
      setIsExporting(true);
      
      const response = await fetch("/api/export/csv");
      if (!response.ok) {
        throw new Error("Failed to export data");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ecotrack-export-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Export successful!",
        description: "Your data has been downloaded as a CSV file",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export your data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const totalCO2 = activities?.reduce((sum, a) => sum + a.co2Amount, 0) || 0;
  const uniqueDates = new Set(activities?.map(a => new Date(a.date).toDateString()) || []);
  const daysActive = uniqueDates.size;
  const avgDaily = daysActive > 0 ? totalCO2 / daysActive : 0;

  const stats = [
    { label: "Total Activities Logged", value: isLoading ? <Skeleton className="h-8 w-16" /> : activities?.length.toString() || "0" },
    { label: "Total CO₂ Tracked", value: isLoading ? <Skeleton className="h-8 w-24" /> : `${totalCO2.toFixed(0)} kg` },
    { label: "Days Active", value: isLoading ? <Skeleton className="h-8 w-16" /> : daysActive.toString() },
    { label: "Average Daily Emissions", value: isLoading ? <Skeleton className="h-8 w-24" /> : `${avgDaily.toFixed(1)} kg` },
  ];

  // Calculate account age
  const oldestActivity = activities?.reduce((oldest, a) => {
    return new Date(a.date) < new Date(oldest.date) ? a : oldest;
  }, activities[0]);
  
  const accountAge = oldestActivity 
    ? Math.floor((Date.now() - new Date(oldestActivity.date).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const latestActivity = activities?.[0];
  const lastActivityTime = latestActivity ? getTimeAgo(new Date(latestActivity.date)) : "Never";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-muted-foreground text-lg">
          Manage your account and export data
        </p>
      </div>

      {/* Profile Stats */}
      <div className="grid gap-6 md:grid-cols-2">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Export Data */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Export Your Data</CardTitle>
          </div>
          <CardDescription className="text-base">
            Download your activity history and carbon footprint reports
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-2 hover-elevate">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  CSV Export
                </CardTitle>
                <CardDescription>
                  Download all activities as a CSV file for spreadsheet analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  onClick={handleExportCSV}
                  disabled={isExporting || isLoading}
                  data-testid="button-export-csv"
                >
                  {isExporting ? "Exporting..." : "Export as CSV"}
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover-elevate">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Monthly Report
                </CardTitle>
                <CardDescription>
                  Generate a comprehensive monthly carbon footprint report
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  data-testid="button-monthly-report"
                  onClick={() => toast({
                    title: "Coming Soon",
                    description: "Monthly reports will be available in a future update",
                  })}
                >
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="p-4 rounded-lg bg-muted space-y-2">
            <p className="text-sm font-medium">About Your Data</p>
            <p className="text-xs text-muted-foreground">
              Your data is stored securely and you can export it at any time. 
              The CSV export includes all your logged activities with timestamps, 
              categories, and calculated CO₂ emissions.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Account Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Account Information</CardTitle>
          <CardDescription className="text-base">
            Your EcoTrack account details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex justify-between py-3 border-b">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="flex justify-between py-3 border-b">
                <span className="text-muted-foreground">Account Created</span>
                <span className="font-medium">
                  {accountAge > 0 ? `${accountAge} day${accountAge > 1 ? 's' : ''} ago` : "Today"}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-muted-foreground">Last Activity</span>
                <span className="font-medium">{lastActivityTime}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-muted-foreground">Tracking Since</span>
                <span className="font-medium">{daysActive} day{daysActive !== 1 ? 's' : ''}</span>
              </div>
            </>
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
