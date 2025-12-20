import { useState, useMemo } from "react";
import { CloudRain, TrendingDown, Eye, AlertTriangle, Activity, Send, Loader2 } from "lucide-react";
import { useFarm } from "@/contexts/FarmContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface QueryInput {
  soilCondition: string;
  chemicalUsage: string;
  yieldTrend: string;
  observations: string;
}

export const SilentFailure = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState<QueryInput>({
    soilCondition: "",
    chemicalUsage: "",
    yieldTrend: "",
    observations: "",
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

  const silentThreats = useMemo(() => {
    if (!hasAnalyzed || !profile) return [];

    const threats = [];
    const soilScore = analysis?.soilHealth || 70;
    const farmSize = parseFloat(profile.farmSize) || 5;

    // Generate threats based on user input
    if (query.soilCondition.toLowerCase().includes("hard") || query.soilCondition.toLowerCase().includes("compact") || soilScore < 60) {
      threats.push({
        name: "Gradual Soil Compaction",
        severity: Math.min(90, 72 + (farmSize * 2)),
        trend: "Worsening",
        detection: "Early Stage",
        description: `Soil compaction detected in your ${profile.farmSize} acre ${profile.cropType} field. Root development being restricted.`,
        projectedImpact: `-${Math.round(23 + farmSize)}% yield in 4 seasons if unaddressed`,
      });
    }

    if (query.chemicalUsage.toLowerCase().includes("high") || query.chemicalUsage.toLowerCase().includes("increase")) {
      threats.push({
        name: "Chemical Dependency Spiral",
        severity: 68,
        trend: "Increasing",
        detection: "Active",
        description: `Increasing chemical doses detected for ${profile.cropType}. Soil biome disruption likely.`,
        projectedImpact: `+${Math.round(40 + farmSize * 3)}% input costs within 2 seasons`,
      });
    }

    if (query.yieldTrend.toLowerCase().includes("declin") || query.yieldTrend.toLowerCase().includes("less")) {
      threats.push({
        name: "Invisible Yield Decline",
        severity: 55,
        trend: "Stable",
        detection: "Monitoring",
        description: `Micro-nutrient imbalance in ${profile.cropType} causing sub-optimal growth. Pattern matches your described trend.`,
        projectedImpact: `-${Math.round(12 + farmSize)}% yield efficiency per season`,
      });
    }

    if (query.observations) {
      threats.push({
        name: "User-Reported Anomaly",
        severity: 45,
        trend: "Under Analysis",
        detection: "New",
        description: `Based on your observation: "${query.observations.slice(0, 100)}"`,
        projectedImpact: "Requires further monitoring - potential early warning sign",
      });
    }

    // Add financial stress if farm is large
    if (farmSize > 8) {
      threats.push({
        name: "Financial Stress Trajectory",
        severity: 60 + Math.round(farmSize),
        trend: "Accelerating",
        detection: "Warning",
        description: `Large farm operations (${profile.farmSize} acres) have higher debt exposure. One bad season could trigger crisis.`,
        projectedImpact: "Liquidity risk in 2-3 seasons",
      });
    }

    return threats.length > 0 ? threats : [{
      name: "Low Risk Profile",
      severity: 25,
      trend: "Stable",
      detection: "Clear",
      description: `Based on your inputs, your ${profile.cropType} field shows no major silent threats.`,
      projectedImpact: "Continue monitoring - preventive measures recommended",
    }];
  }, [hasAnalyzed, profile, analysis, query]);

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <CloudRain className="w-5 h-5 text-fate-amber" />
          <span className="text-sm font-medium text-foreground">Silent Failure Detection</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Hidden Degradation & Risk Indicators
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          The most dangerous failures are invisible. These threats don't show symptoms until 
          it's too late. UQE sees them early for your {profile?.cropType || "farm"}.
        </p>
      </div>

      {/* Query Input Section */}
      <div className="glass-card p-6 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Describe Your Farm Conditions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="soilCondition">Soil Condition</Label>
            <Input
              id="soilCondition"
              placeholder="e.g., hard, crumbly, waterlogged"
              value={query.soilCondition}
              onChange={(e) => setQuery({ ...query, soilCondition: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="chemicalUsage">Chemical/Fertilizer Usage</Label>
            <Input
              id="chemicalUsage"
              placeholder="e.g., high, moderate, organic only"
              value={query.chemicalUsage}
              onChange={(e) => setQuery({ ...query, chemicalUsage: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="yieldTrend">Recent Yield Trend</Label>
            <Input
              id="yieldTrend"
              placeholder="e.g., declining, stable, improving"
              value={query.yieldTrend}
              onChange={(e) => setQuery({ ...query, yieldTrend: e.target.value })}
            />
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <Label htmlFor="observations">Any Unusual Observations</Label>
          <Textarea
            id="observations"
            placeholder="Describe anything unusual you've noticed on your farm..."
            value={query.observations}
            onChange={(e) => setQuery({ ...query, observations: e.target.value })}
            rows={2}
          />
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Scanning for Hidden Threats...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Detect Silent Failures
            </>
          )}
        </Button>
      </div>

      {/* Warning Banner */}
      {hasAnalyzed && (
        <div className="glass-card p-6 mb-8 bg-fate-amber/5 border border-fate-amber/20 animate-scale-in">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-fate-amber/20 flex items-center justify-center">
              <Eye className="w-6 h-6 text-fate-amber" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground mb-2">
                {silentThreats.length} Silent Threat{silentThreats.length !== 1 ? 's' : ''} Detected
              </h2>
              <p className="text-muted-foreground">
                These issues may show no immediate symptoms but could be compounding in the background. 
                Early awareness enables prevention for your {profile?.farmSize || ""} acre {profile?.cropType || "farm"}.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Degradation Visualization */}
      <div className="glass-card p-8 mb-8 animate-slide-up">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6">
          Silent Degradation Over Time
        </h2>
        
        <div className="relative h-48">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
          </div>

          {/* Graph area */}
          <div className="ml-12 h-full relative border-l border-b border-border">
            {/* Gradual decline line (simulated with gradient) */}
            <div className="absolute inset-0 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="declineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(145, 70%, 45%)" />
                    <stop offset="50%" stopColor="hsl(35, 90%, 55%)" />
                    <stop offset="100%" stopColor="hsl(0, 75%, 55%)" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0,20 C 20,22 40,30 60,45 S 80,65 100,80"
                  fill="none"
                  stroke="url(#declineGradient)"
                  strokeWidth="2"
                  className="animate-timeline"
                />
              </svg>
            </div>

            {/* Collapse point */}
            <div className="absolute right-0 bottom-1/4 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-fate-red animate-pulse-slow" />
              <span className="text-xs text-fate-red mt-1">Collapse</span>
            </div>

            {/* X-axis labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground -mb-6">
              <span>Season 1</span>
              <span>Season 2</span>
              <span>Season 3</span>
              <span>Season 4</span>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground italic">
          "Failure rarely announces itself."
        </p>
      </div>

      {/* Threats List */}
      {hasAnalyzed ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {silentThreats.map((threat, index) => (
            <div
              key={threat.name}
              className="glass-card p-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    threat.severity > 60 ? "bg-fate-red/20" : "bg-fate-amber/20"
                  }`}>
                    {threat.severity > 60 ? (
                      <AlertTriangle className="w-5 h-5 text-fate-red" />
                    ) : (
                      <Activity className="w-5 h-5 text-fate-amber" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{threat.name}</h3>
                    <span className={`text-xs ${
                      threat.trend === "Accelerating" || threat.trend === "Worsening" 
                        ? "text-fate-red" 
                        : threat.trend === "Increasing" 
                        ? "text-fate-amber"
                        : "text-muted-foreground"
                    }`}>
                      {threat.trend}
                    </span>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  threat.detection === "Warning" ? "bg-fate-amber/20 text-fate-amber" :
                  threat.detection === "Active" ? "bg-fate-red/20 text-fate-red" :
                  "bg-secondary text-secondary-foreground"
                }`}>
                  {threat.detection}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{threat.description}</p>

              {/* Severity bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Severity Level</span>
                  <span className={threat.severity > 60 ? "text-fate-red" : "text-fate-amber"}>
                    {threat.severity}%
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      threat.severity > 60 ? "bg-fate-red" : "bg-fate-amber"
                    }`}
                    style={{ width: `${threat.severity}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingDown className="w-4 h-4 text-fate-amber" />
                  <span className="text-muted-foreground">Projected:</span>
                  <span className="text-foreground font-medium">{threat.projectedImpact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center p-8 glass-card animate-fade-in">
          <Eye className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Describe Your Farm Conditions
          </h3>
          <p className="text-muted-foreground">
            Enter details about your soil, chemical usage, and any observations to detect hidden threats.
          </p>
        </div>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "The most dangerous failures are quiet."
      </div>
    </div>
  );
};
