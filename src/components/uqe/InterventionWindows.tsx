import { useState, useMemo } from "react";
import { Timer, Zap, TrendingUp, Clock, ArrowRight, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFarm } from "@/contexts/FarmContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface QueryInput {
  budget: string;
  laborAvailable: string;
  priorityArea: string;
}

export const InterventionWindows = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState<QueryInput>({
    budget: "",
    laborAvailable: "",
    priorityArea: "",
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 1500);
  };

  const interventions = useMemo(() => {
    if (!hasAnalyzed || !profile) return [];

    const budget = parseFloat(query.budget) || 5000;
    const farmSize = parseFloat(profile.farmSize) || 5;
    const costMultiplier = farmSize / 5;

    const allInterventions = [
      {
        action: `${profile.cropType} Soil Nutrient Treatment`,
        window: "5 days",
        urgency: "high" as const,
        costNow: `₹${Math.round(2500 * costMultiplier).toLocaleString()}`,
        costLater: `₹${Math.round(12000 * costMultiplier).toLocaleString()}`,
        costNowNum: Math.round(2500 * costMultiplier),
        recovery: "92%",
        description: `Apply balanced NPK with micronutrients to reverse early deficiency signs in your ${profile.cropType} crop.`,
        multiplier: "4.8×",
      },
      {
        action: "Irrigation Optimization",
        window: "8 days",
        urgency: "medium" as const,
        costNow: `₹${Math.round(800 * costMultiplier).toLocaleString()}`,
        costLater: `₹${Math.round(6500 * costMultiplier).toLocaleString()}`,
        costNowNum: Math.round(800 * costMultiplier),
        recovery: "88%",
        description: `Adjust watering schedule for ${profile.farmSize} acres to match crop stress patterns detected.`,
        multiplier: "8.1×",
      },
      {
        action: `${profile.cropType} Pest Prevention Spray`,
        window: "12 days",
        urgency: "medium" as const,
        costNow: `₹${Math.round(1200 * costMultiplier).toLocaleString()}`,
        costLater: `₹${Math.round(8000 * costMultiplier).toLocaleString()}`,
        costNowNum: Math.round(1200 * costMultiplier),
        recovery: "95%",
        description: `Preventive organic treatment before predicted infestation window in ${profile.location || "your area"}.`,
        multiplier: "6.7×",
      },
      {
        action: "Cover Crop Planting",
        window: "21 days",
        urgency: "low" as const,
        costNow: `₹${Math.round(3000 * costMultiplier).toLocaleString()}`,
        costLater: `₹${Math.round(15000 * costMultiplier).toLocaleString()}`,
        costNowNum: Math.round(3000 * costMultiplier),
        recovery: "78%",
        description: "Long-term soil health investment for next season preparation.",
        multiplier: "5×",
      },
    ];

    // Filter by budget and priority
    let filtered = allInterventions.filter(i => i.costNowNum <= budget);
    
    if (query.priorityArea.toLowerCase().includes("soil")) {
      filtered = filtered.sort((a, b) => a.action.includes("Soil") ? -1 : 1);
    } else if (query.priorityArea.toLowerCase().includes("pest")) {
      filtered = filtered.sort((a, b) => a.action.includes("Pest") ? -1 : 1);
    } else if (query.priorityArea.toLowerCase().includes("water") || query.priorityArea.toLowerCase().includes("irrig")) {
      filtered = filtered.sort((a, b) => a.action.includes("Irrigation") ? -1 : 1);
    }

    return filtered.length > 0 ? filtered : allInterventions.slice(0, 2);
  }, [hasAnalyzed, profile, query]);

  const totalSavings = useMemo(() => {
    if (!interventions.length) return { now: 0, later: 0 };
    return interventions.reduce((acc, i) => {
      const now = parseInt(i.costNow.replace(/[₹,]/g, '')) || 0;
      const later = parseInt(i.costLater.replace(/[₹,]/g, '')) || 0;
      return { now: acc.now + now, later: acc.later + later };
    }, { now: 0, later: 0 });
  }, [interventions]);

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
          Identifies small windows where action has maximum impact for your {profile?.cropType || "crop"}.
          This is decision science, not advisory.
        </p>
      </div>

      {/* Query Input Section */}
      <div className="glass-card p-6 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Your Resources & Priorities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="budget">Available Budget (₹)</Label>
            <Input
              id="budget"
              type="number"
              placeholder="e.g., 10000"
              value={query.budget}
              onChange={(e) => setQuery({ ...query, budget: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="laborAvailable">Labor Available (workers)</Label>
            <Input
              id="laborAvailable"
              type="number"
              placeholder="e.g., 3"
              value={query.laborAvailable}
              onChange={(e) => setQuery({ ...query, laborAvailable: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="priorityArea">Priority Area</Label>
            <Input
              id="priorityArea"
              placeholder="e.g., soil, pest, irrigation"
              value={query.priorityArea}
              onChange={(e) => setQuery({ ...query, priorityArea: e.target.value })}
            />
          </div>
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Finding Windows...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Find Intervention Windows
            </>
          )}
        </Button>
      </div>

      {/* Summary Card */}
      {hasAnalyzed && (
        <div className="glass-card p-6 mb-8 bg-primary/5 border border-primary/20 animate-scale-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground mb-1">
                  {interventions.length} Active Intervention Windows
                </h2>
                <p className="text-muted-foreground">
                  Total potential savings: <span className="text-primary font-bold">₹{(totalSavings.later - totalSavings.now).toLocaleString()}</span> 
                  {" "}if actions taken within windows.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary">
              <Clock className="w-4 h-4" />
              <span>Nearest deadline: {interventions[0]?.window || "5 days"}</span>
            </div>
          </div>
        </div>
      )}

      {/* Cost Comparison Visual */}
      {hasAnalyzed && (
        <div className="glass-card p-8 mb-8 animate-slide-up">
          <h2 className="font-display text-lg font-semibold text-foreground mb-6">
            Cost: Now vs Later for {profile?.farmSize || "Your"} Acres
          </h2>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-fate-green/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-fate-green">₹{(totalSavings.now / 1000).toFixed(1)}K</span>
              </div>
              <p className="text-sm text-muted-foreground">Total if acted now</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-fate-red/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-fate-red">₹{(totalSavings.later / 1000).toFixed(1)}K</span>
              </div>
              <p className="text-sm text-muted-foreground">Total if delayed</p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-secondary/50 text-center">
            <span className="text-lg font-semibold text-foreground">
              Acting within windows saves <span className="text-primary">₹{(totalSavings.later - totalSavings.now).toLocaleString()}</span> ({totalSavings.now > 0 ? ((totalSavings.later / totalSavings.now).toFixed(1)) : "0"}× multiplier)
            </span>
          </div>
        </div>
      )}

      {/* Intervention Cards */}
      {hasAnalyzed ? (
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
      ) : (
        <div className="text-center p-8 glass-card animate-fade-in">
          <Timer className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Enter Your Resources
          </h3>
          <p className="text-muted-foreground">
            Provide your budget, labor availability, and priority area to find optimal intervention windows.
          </p>
        </div>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Farmers don't need more advice. They need timing intelligence."
      </div>
    </div>
  );
};
