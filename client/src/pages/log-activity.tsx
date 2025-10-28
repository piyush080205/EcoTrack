import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Car, Zap, Apple, ShoppingBag, Plus, CheckCircle2 } from "lucide-react";
import { CONVERSION_FACTORS } from "@/lib/constants";
import { ActivityCategory } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const categoryConfig = {
  transport: { icon: Car, color: "hsl(var(--chart-1))" },
  energy: { icon: Zap, color: "hsl(var(--chart-2))" },
  food: { icon: Apple, color: "hsl(var(--chart-3))" },
  shopping: { icon: ShoppingBag, color: "hsl(var(--chart-4))" },
};

export default function LogActivity() {
  const [category, setCategory] = useState<ActivityCategory>("transport");
  const [activityType, setActivityType] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [calculatedCO2, setCalculatedCO2] = useState<number | null>(null);
  const { toast } = useToast();

  const categoryFactors = CONVERSION_FACTORS.filter((f) => f.category === category);
  const selectedFactor = CONVERSION_FACTORS.find((f) => f.type === activityType);

  const createActivityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/activities", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/trend"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats/category"] });
      queryClient.invalidateQueries({ queryKey: ["/api/badges"] });
      
      toast({
        title: "Activity logged successfully!",
        description: `Added ${calculatedCO2?.toFixed(2)} kg CO₂ to your footprint`,
      });

      // Reset form
      setActivityType("");
      setAmount("");
      setDescription("");
      setCalculatedCO2(null);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to log activity",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const calculateCO2 = () => {
    if (selectedFactor && amount) {
      const co2 = parseFloat(amount) * selectedFactor.factor;
      setCalculatedCO2(co2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFactor || !amount || calculatedCO2 === null) {
      return;
    }

    createActivityMutation.mutate({
      category,
      type: activityType,
      amount: parseFloat(amount),
      unit: selectedFactor.unit,
      co2Amount: calculatedCO2,
      description: description || undefined,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Log Activity</h1>
        <p className="text-muted-foreground text-lg">
          Track your daily carbon footprint
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Add New Activity</CardTitle>
              <CardDescription className="text-base">
                Select a category and enter your activity details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={category} onValueChange={(v) => {
                setCategory(v as ActivityCategory);
                setActivityType("");
                setAmount("");
                setCalculatedCO2(null);
              }}>
                <TabsList className="grid w-full grid-cols-4 mb-8">
                  {Object.entries(categoryConfig).map(([key, config]) => {
                    const Icon = config.icon;
                    return (
                      <TabsTrigger
                        key={key}
                        value={key}
                        data-testid={`tab-${key}`}
                        className="flex items-center gap-2"
                      >
                        <Icon className="h-4 w-4" />
                        <span className="hidden sm:inline capitalize">{key}</span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                {Object.keys(categoryConfig).map((cat) => (
                  <TabsContent key={cat} value={cat} className="space-y-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="activity-type">Activity Type *</Label>
                        <Select
                          value={activityType}
                          onValueChange={setActivityType}
                          required
                        >
                          <SelectTrigger id="activity-type" data-testid="select-activity-type">
                            <SelectValue placeholder="Select activity type" />
                          </SelectTrigger>
                          <SelectContent>
                            {categoryFactors.map((factor) => (
                              <SelectItem key={factor.type} value={factor.type}>
                                {factor.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="amount">
                          Amount * {selectedFactor && `(${selectedFactor.unit})`}
                        </Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder={`Enter amount in ${selectedFactor?.unit || "units"}`}
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          onBlur={calculateCO2}
                          required
                          data-testid="input-amount"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description (optional)</Label>
                        <Textarea
                          id="description"
                          placeholder="Add any additional notes..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          rows={3}
                          data-testid="input-description"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={!activityType || !amount || createActivityMutation.isPending}
                        data-testid="button-log-activity"
                      >
                        {createActivityMutation.isPending ? (
                          <>Logging...</>
                        ) : (
                          <>
                            <Plus className="mr-2 h-5 w-5" />
                            Log Activity
                          </>
                        )}
                      </Button>
                    </form>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-xl">CO₂ Calculator</CardTitle>
              <CardDescription>Real-time emission estimate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {calculatedCO2 !== null ? (
                <>
                  <div className="text-center space-y-2">
                    <div className="text-5xl font-bold text-primary">
                      {calculatedCO2.toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">kg CO₂</div>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="font-medium capitalize">{category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{selectedFactor?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium">{amount} {selectedFactor?.unit}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted space-y-2">
                    <p className="text-xs font-medium">Impact Comparison</p>
                    <p className="text-xs text-muted-foreground">
                      {calculatedCO2 < 5 ? "🌱 Low impact - Great choice!" :
                       calculatedCO2 < 15 ? "⚠️ Medium impact - Consider alternatives" :
                       "🔴 High impact - Try to reduce this activity"}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-sm">
                    Fill in the activity details to see the CO₂ estimate
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
