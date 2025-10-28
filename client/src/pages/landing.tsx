import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Lightbulb, Award, TrendingDown, Leaf, Zap, Apple, Bus } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: BarChart3,
      title: "Track Your Impact",
      description: "Monitor daily, weekly, and monthly carbon emissions across all activities.",
    },
    {
      icon: Lightbulb,
      title: "Get Insights",
      description: "Receive personalized recommendations to reduce your carbon footprint effectively.",
    },
    {
      icon: Award,
      title: "Earn Achievements",
      description: "Unlock badges and track milestones as you progress on your eco journey.",
    },
  ];

  const steps = [
    { number: 1, title: "Sign Up", description: "Create your account in seconds", icon: Leaf },
    { number: 2, title: "Log Activities", description: "Track transport, energy, food & shopping", icon: Bus },
    { number: 3, title: "View Analytics", description: "See your carbon footprint visualized", icon: BarChart3 },
    { number: 4, title: "Reduce Impact", description: "Follow personalized recommendations", icon: TrendingDown },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] items-center">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left content */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl font-bold leading-tight text-foreground md:text-6xl">
                  Track your habits.{" "}
                  <span className="text-primary">Reduce your impact.</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-xl">
                  EcoTrack helps you measure, visualize, and reduce your personal carbon emissions with daily tracking, insights, and actionable recommendations.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => setLocation("/dashboard")}
                  className="text-base"
                  data-testid="button-get-started"
                >
                  Start Tracking
                  <Zap className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setLocation("/log")}
                  className="text-base"
                  data-testid="button-learn-more"
                >
                  Log Activity
                </Button>
              </div>
              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span>10,000+ users tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span>2M kg CO₂ saved</span>
                </div>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="relative grid grid-cols-2 gap-4">
                  <Card className="hover-elevate">
                    <CardHeader className="pb-3">
                      <Apple className="h-8 w-8 text-primary mb-2" />
                      <CardTitle className="text-2xl">15kg</CardTitle>
                      <CardDescription>Food emissions saved</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="hover-elevate mt-8">
                    <CardHeader className="pb-3">
                      <Bus className="h-8 w-8 text-primary mb-2" />
                      <CardTitle className="text-2xl">8kg</CardTitle>
                      <CardDescription>Transport reduced</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="hover-elevate">
                    <CardHeader className="pb-3">
                      <Zap className="h-8 w-8 text-primary mb-2" />
                      <CardTitle className="text-2xl">12kg</CardTitle>
                      <CardDescription>Energy optimized</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="hover-elevate mt-8">
                    <CardHeader className="pb-3">
                      <TrendingDown className="h-8 w-8 text-primary mb-2" />
                      <CardTitle className="text-2xl">35%</CardTitle>
                      <CardDescription>Total reduction</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose EcoTrack?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand and reduce your carbon footprint
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start reducing your carbon footprint in four simple steps
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="hover-elevate h-full">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                        {step.number}
                      </div>
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2M kg</div>
              <div className="text-muted-foreground">CO₂ Emissions Prevented</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500K+</div>
              <div className="text-muted-foreground">Activities Logged</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <Card className="bg-primary text-primary-foreground border-primary">
            <CardHeader className="text-center space-y-4 py-12">
              <CardTitle className="text-3xl md:text-4xl">
                Ready to Make a Difference?
              </CardTitle>
              <CardDescription className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
                Join thousands of users who are already tracking and reducing their carbon footprint. Start your eco journey today.
              </CardDescription>
              <div className="pt-4">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => setLocation("/dashboard")}
                  data-testid="button-cta-start"
                  className="text-base"
                >
                  Get Started Now
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  );
}
