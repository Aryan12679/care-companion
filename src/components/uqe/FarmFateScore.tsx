import { BarChart3, TrendingUp, TrendingDown, AlertTriangle, Shield } from "lucide-react";

const metrics = [
  {
    label: "Yield Trajectory",
    value: 68,
    trend: "declining",
    change: "-12%",
    description: "Expected yield compared to optimal conditions",
  },
  {
    label: "Soil Sustainability",
    value: 45,
    trend: "warning",
    change: "-8%",
    description: "Long-term soil health and nutrient balance",
  },
  {
    label: "Financial Resilience",
    value: 72,
    trend: "stable",
    change: "+2%",
    description: "Ability to absorb unexpected costs",
  },
  {
    label: "Climate Adaptability",
    value: 58,
    trend: "declining",
    change: "-5%",
    description: "Farm's response to weather volatility",
  },
];

export const FarmFateScore = () => {
  const overallScore = 42;
  const riskLevel = overallScore < 40 ? "High" : overallScore < 60 ? "Medium" : "Low";

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <BarChart3 className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Farm Fate Score</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Sustainability & Survival Outlook
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          A single score that answers: "Is my farm going to survive if I continue like this?"
          This converts complexity into clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Score */}
        <div className="lg:col-span-1">
          <div className="glass-card p-8 text-center animate-scale-in">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6">
              Overall Fate Score
            </h2>
            
            {/* Score Ring */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="12"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke={overallScore < 40 ? "hsl(var(--fate-red))" : overallScore < 60 ? "hsl(var(--fate-amber))" : "hsl(var(--fate-green))"}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${overallScore * 5.53} 553`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-foreground">{overallScore}</span>
                <span className="text-sm text-muted-foreground">out of 100</span>
              </div>
            </div>

            {/* Risk Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              riskLevel === "High" ? "bg-fate-red/20 text-fate-red" :
              riskLevel === "Medium" ? "bg-fate-amber/20 text-fate-amber" :
              "bg-fate-green/20 text-fate-green"
            }`}>
              {riskLevel === "High" ? (
                <AlertTriangle className="w-4 h-4" />
              ) : (
                <Shield className="w-4 h-4" />
              )}
              <span className="font-semibold">{riskLevel} Risk</span>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              High risk of long-term collapse if no changes are made within the next 3 seasons.
            </p>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Score Breakdown
          </h2>
          
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="glass-card p-5 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">{metric.label}</h3>
                  <p className="text-sm text-muted-foreground">{metric.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  {metric.trend === "declining" ? (
                    <TrendingDown className="w-4 h-4 text-fate-red" />
                  ) : metric.trend === "warning" ? (
                    <AlertTriangle className="w-4 h-4 text-fate-amber" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-fate-green" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.trend === "declining" ? "text-fate-red" :
                    metric.trend === "warning" ? "text-fate-amber" :
                    "text-fate-green"
                  }`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex-1 h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      metric.value < 50 ? "bg-fate-red" :
                      metric.value < 70 ? "bg-fate-amber" :
                      "bg-fate-green"
                    }`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-foreground w-12 text-right">
                  {metric.value}
                </span>
              </div>
            </div>
          ))}

          {/* Survival Probability */}
          <div className="glass-card p-6 mt-6 fate-amber animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  3-Season Survival Probability
                </h3>
                <p className="text-sm text-muted-foreground">
                  Likelihood of economic viability without intervention
                </p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-fate-amber">38%</span>
                <p className="text-xs text-muted-foreground">probability</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Complexity converted into clarity."
      </div>
    </div>
  );
};
