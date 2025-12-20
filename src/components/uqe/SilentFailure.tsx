import { CloudRain, TrendingDown, Eye, AlertTriangle, Activity } from "lucide-react";

const silentThreats = [
  {
    name: "Gradual Soil Death",
    severity: 72,
    trend: "Worsening",
    detection: "Early Stage",
    description: "Organic matter depletion detected over last 18 months. Currently invisible to yield but compounding.",
    projectedImpact: "-23% yield in 4 seasons if unaddressed",
  },
  {
    name: "Invisible Yield Decline",
    severity: 45,
    trend: "Stable",
    detection: "Monitoring",
    description: "Micro-nutrient imbalance causing sub-optimal growth. Not visible in current harvest.",
    projectedImpact: "-12% yield efficiency per season",
  },
  {
    name: "Chemical Dependency Spiral",
    severity: 58,
    trend: "Increasing",
    detection: "Active",
    description: "Increasing pesticide doses needed for same effect. Soil biome disruption detected.",
    projectedImpact: "+40% input costs within 2 seasons",
  },
  {
    name: "Financial Stress Trajectory",
    severity: 65,
    trend: "Accelerating",
    detection: "Warning",
    description: "Debt-to-income ratio trending unfavorably. One bad season could trigger crisis.",
    projectedImpact: "Liquidity risk in 2-3 seasons",
  },
];

export const SilentFailure = () => {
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
          it's too late. UQE sees them early.
        </p>
      </div>

      {/* Warning Banner */}
      <div className="glass-card p-6 mb-8 bg-fate-amber/5 border border-fate-amber/20 animate-scale-in">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-fate-amber/20 flex items-center justify-center">
            <Eye className="w-6 h-6 text-fate-amber" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground mb-2">
              4 Silent Threats Detected
            </h2>
            <p className="text-muted-foreground">
              These issues show no immediate symptoms but are compounding in the background. 
              Early awareness enables prevention.
            </p>
          </div>
        </div>
      </div>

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

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "The most dangerous failures are quiet."
      </div>
    </div>
  );
};
