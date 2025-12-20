import { Timer, Zap, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const interventions = [
  {
    action: "Soil Nutrient Treatment",
    window: "5 days",
    urgency: "high",
    costNow: "₹2,500",
    costLater: "₹12,000",
    recovery: "92%",
    description: "Apply balanced NPK with micronutrients to reverse early deficiency signs.",
    multiplier: "4.8×",
  },
  {
    action: "Irrigation Optimization",
    window: "8 days",
    urgency: "medium",
    costNow: "₹800",
    costLater: "₹6,500",
    recovery: "88%",
    description: "Adjust watering schedule to match crop stress patterns detected.",
    multiplier: "8.1×",
  },
  {
    action: "Pest Prevention Spray",
    window: "12 days",
    urgency: "medium",
    costNow: "₹1,200",
    costLater: "₹8,000",
    recovery: "95%",
    description: "Preventive organic treatment before predicted infestation window.",
    multiplier: "6.7×",
  },
  {
    action: "Cover Crop Planting",
    window: "21 days",
    urgency: "low",
    costNow: "₹3,000",
    costLater: "₹15,000",
    recovery: "78%",
    description: "Long-term soil health investment for next season preparation.",
    multiplier: "5×",
  },
];

export const InterventionWindows = () => {
  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Timer className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Intervention Windows</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Time-Bound Action Opportunities
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Identifies small windows where action has maximum impact. 
          This is decision science, not advisory.
        </p>
      </div>

      {/* Summary Card */}
      <div className="glass-card p-6 mb-8 bg-primary/5 border border-primary/20 animate-scale-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground mb-1">
                4 Active Intervention Windows
              </h2>
              <p className="text-muted-foreground">
                Total potential savings: <span className="text-primary font-bold">₹37,200</span> 
                {" "}if actions taken within windows.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary">
            <Clock className="w-4 h-4" />
            <span>Nearest deadline: 5 days</span>
          </div>
        </div>
      </div>

      {/* Cost Comparison Visual */}
      <div className="glass-card p-8 mb-8 animate-slide-up">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6">
          Cost: Now vs Later
        </h2>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-fate-green/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-fate-green">₹7.5K</span>
            </div>
            <p className="text-sm text-muted-foreground">Total if acted now</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-fate-red/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-fate-red">₹41.5K</span>
            </div>
            <p className="text-sm text-muted-foreground">Total if delayed</p>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-lg bg-secondary/50 text-center">
          <span className="text-lg font-semibold text-foreground">
            Acting within windows saves <span className="text-primary">₹34,000</span> (5.5× multiplier)
          </span>
        </div>
      </div>

      {/* Intervention Cards */}
      <div className="space-y-4">
        {interventions.map((item, index) => (
          <div
            key={item.action}
            className={`glass-card p-6 animate-slide-up ${
              item.urgency === "high" ? "border-l-4 border-l-fate-red" :
              item.urgency === "medium" ? "border-l-4 border-l-fate-amber" :
              "border-l-4 border-l-fate-green"
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display font-semibold text-foreground">{item.action}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.urgency === "high" ? "bg-fate-red/20 text-fate-red" :
                    item.urgency === "medium" ? "bg-fate-amber/20 text-fate-amber" :
                    "bg-fate-green/20 text-fate-green"
                  }`}>
                    {item.window} left
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block">Cost Now</span>
                    <span className="font-bold text-fate-green">{item.costNow}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Cost Later</span>
                    <span className="font-bold text-fate-red">{item.costLater}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Multiplier</span>
                    <span className="font-bold text-primary">{item.multiplier}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="text-center">
                  <span className="text-2xl font-bold text-foreground">{item.recovery}</span>
                  <p className="text-xs text-muted-foreground">Recovery Rate</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  Take Action
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Farmers don't need more advice. They need timing intelligence."
      </div>
    </div>
  );
};
