import { useState, useMemo } from "react";
import { Users, TrendingUp, MapPin, Sprout, ArrowUpRight, Send, Loader2 } from "lucide-react";
import { useFarm } from "@/contexts/FarmContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface QueryInput {
  challenge: string;
  successMetric: string;
  farmingStyle: string;
}

export const CollectiveDestiny = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState<QueryInput>({
    challenge: "",
    successMetric: "",
    farmingStyle: "",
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

  const insights = useMemo(() => {
    if (!hasAnalyzed || !profile) return [];

    const farmSize = parseFloat(profile.farmSize) || 5;
    const baseFarms = Math.floor(15 + farmSize * 3);

    const allInsights = [
      {
        pattern: `${profile.cropType} Irrigation Recovery`,
        farms: baseFarms + Math.floor(Math.random() * 10),
        success: 87,
        action: "Shifted to morning irrigation + reduced frequency",
        result: `+${18 + Math.floor(Math.random() * 5)}% yield recovery within 4 weeks`,
        region: `Similar soil type, same crop (${profile.cropType})`,
        relevance: query.challenge.toLowerCase().includes("water") || query.challenge.toLowerCase().includes("irrig") ? 100 : 40,
      },
      {
        pattern: `${profile.cropType} Pest Prevention Timing`,
        farms: baseFarms + Math.floor(Math.random() * 20),
        success: 92,
        action: "Applied neem treatment 5 days before predicted infestation",
        result: "Zero pest damage vs 35% loss in delayed farms",
        region: `Same climate zone as ${profile.location || "your area"}`,
        relevance: query.challenge.toLowerCase().includes("pest") || query.challenge.toLowerCase().includes("insect") ? 100 : 50,
      },
      {
        pattern: "Soil Degradation Reversal",
        farms: baseFarms - 5,
        success: 78,
        action: "Cover cropping + organic matter addition",
        result: `Soil health score improved ${25 + Math.floor(farmSize)} points in 2 seasons`,
        region: "Similar degradation pattern",
        relevance: query.challenge.toLowerCase().includes("soil") ? 100 : 35,
      },
      {
        pattern: "Financial Stress Management",
        farms: baseFarms + 10,
        success: 85,
        action: "Diversified crop mix + reduced input dependency",
        result: `${30 + Math.floor(farmSize * 2)}% reduction in seasonal risk exposure`,
        region: `Comparable farm size (${profile.farmSize} acres)`,
        relevance: query.challenge.toLowerCase().includes("cost") || query.challenge.toLowerCase().includes("money") ? 100 : 30,
      },
      {
        pattern: `${profile.cropType} Yield Optimization`,
        farms: baseFarms + 15,
        success: 89,
        action: "Precision nutrient application based on soil testing",
        result: `+${22 + Math.floor(Math.random() * 8)}% yield improvement`,
        region: `Same crop variety in ${profile.state || "region"}`,
        relevance: query.successMetric.toLowerCase().includes("yield") ? 100 : 45,
      },
    ];

    // Sort by relevance
    return allInsights.sort((a, b) => b.relevance - a.relevance).slice(0, 4);
  }, [hasAnalyzed, profile, query]);

  const networkStats = useMemo(() => {
    if (!profile) return { farms: 0, success: 0, insights: 0 };
    const farmSize = parseFloat(profile.farmSize) || 5;
    return {
      farms: Math.floor(100 + farmSize * 5 + Math.random() * 20),
      success: 86,
      insights: insights.length,
    };
  }, [profile, insights]);

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Users className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Collective Destiny</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Insights from Similar {profile?.cropType || "Crop"} Farms
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Farmers trust farmers more than machines. Learn anonymously from farms with 
          similar soil, climate, and challenges to your {profile?.farmSize || ""} acre farm.
        </p>
      </div>

      {/* Query Input Section */}
      <div className="glass-card p-6 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          What Would You Like to Learn From Others?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="challenge">Your Main Challenge</Label>
            <Input
              id="challenge"
              placeholder="e.g., water management, pest control"
              value={query.challenge}
              onChange={(e) => setQuery({ ...query, challenge: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="successMetric">Success You Want</Label>
            <Input
              id="successMetric"
              placeholder="e.g., higher yield, lower costs"
              value={query.successMetric}
              onChange={(e) => setQuery({ ...query, successMetric: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="farmingStyle">Farming Style</Label>
            <Input
              id="farmingStyle"
              placeholder="e.g., organic, traditional, mixed"
              value={query.farmingStyle}
              onChange={(e) => setQuery({ ...query, farmingStyle: e.target.value })}
            />
          </div>
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Finding Similar Farms...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Learn From Others
            </>
          )}
        </Button>
      </div>

      {/* Network Visualization */}
      <div className="glass-card p-8 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
          Your {profile?.cropType || "Farm"} Network in {profile?.state || "India"}
        </h2>
        
        <div className="relative h-64 flex items-center justify-center">
          {/* Central node */}
          <div className="absolute w-16 h-16 rounded-full bg-primary flex items-center justify-center z-10">
            <Sprout className="w-8 h-8 text-primary-foreground" />
          </div>

          {/* Connected nodes */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const radius = 100;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <div
                key={i}
                className="absolute w-8 h-8 rounded-full bg-secondary flex items-center justify-center animate-pulse-slow"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                <Sprout className="w-4 h-4 text-muted-foreground" />
              </div>
            );
          })}

          {/* Connection lines (simplified) */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45) * (Math.PI / 180);
              const radius = 100;
              const x = Math.cos(angle) * radius + 128;
              const y = Math.sin(angle) * radius + 128;
              
              return (
                <line
                  key={i}
                  x1="128"
                  y1="128"
                  x2={x}
                  y2={y}
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                />
              );
            })}
          </svg>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div>
            <span className="text-2xl font-bold text-foreground">{networkStats.farms}</span>
            <p className="text-xs text-muted-foreground">Similar {profile?.cropType || "Crop"} Farms</p>
          </div>
          <div>
            <span className="text-2xl font-bold text-primary">{networkStats.success}%</span>
            <p className="text-xs text-muted-foreground">Avg Success Rate</p>
          </div>
          <div>
            <span className="text-2xl font-bold text-foreground">{hasAnalyzed ? insights.length : 0}</span>
            <p className="text-xs text-muted-foreground">Active Insights</p>
          </div>
        </div>
      </div>

      {/* Insights */}
      {hasAnalyzed ? (
        <>
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            What Similar {profile?.cropType || "Crop"} Farms Did Right
          </h2>

          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div
                key={insight.pattern}
                className="glass-card p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-foreground">{insight.pattern}</h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {insight.farms} farms
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-4 h-4" />
                      {insight.region}
                    </div>

                    <div className="p-4 rounded-lg bg-secondary/50 mb-3">
                      <p className="text-sm text-muted-foreground mb-1">Action Taken:</p>
                      <p className="text-sm text-foreground">{insight.action}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ArrowUpRight className="w-4 h-4 text-fate-green" />
                        <span className="text-sm text-fate-green font-medium">{insight.result}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Success rate:</span>
                        <span className="text-sm font-bold text-foreground">{insight.success}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center p-8 glass-card animate-fade-in">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Share Your Challenges
          </h3>
          <p className="text-muted-foreground">
            Tell us what you're facing to find insights from farms with similar conditions.
          </p>
        </div>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Intelligence grows faster together."
      </div>
    </div>
  );
};
