import { Users, TrendingUp, MapPin, Sprout, ArrowUpRight } from "lucide-react";

const insights = [
  {
    pattern: "Delayed Irrigation Recovery",
    farms: 23,
    success: 87,
    action: "Shifted to morning irrigation + reduced frequency",
    result: "+18% yield recovery within 4 weeks",
    region: "Similar soil type, same crop",
  },
  {
    pattern: "Pest Prevention Timing",
    farms: 45,
    success: 92,
    action: "Applied neem treatment 5 days before predicted infestation",
    result: "Zero pest damage vs 35% loss in delayed farms",
    region: "Same climate zone",
  },
  {
    pattern: "Soil Degradation Reversal",
    farms: 18,
    success: 78,
    action: "Cover cropping + organic matter addition",
    result: "Soil health score improved 25 points in 2 seasons",
    region: "Similar degradation pattern",
  },
  {
    pattern: "Financial Stress Management",
    farms: 31,
    success: 85,
    action: "Diversified crop mix + reduced input dependency",
    result: "30% reduction in seasonal risk exposure",
    region: "Comparable farm size",
  },
];

export const CollectiveDestiny = () => {
  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Users className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Collective Destiny</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Insights from Similar Farms
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Farmers trust farmers more than machines. Learn anonymously from farms with 
          similar soil, climate, and challenges.
        </p>
      </div>

      {/* Network Visualization */}
      <div className="glass-card p-8 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
          Your Farm Network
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
            <span className="text-2xl font-bold text-foreground">117</span>
            <p className="text-xs text-muted-foreground">Similar Farms</p>
          </div>
          <div>
            <span className="text-2xl font-bold text-primary">86%</span>
            <p className="text-xs text-muted-foreground">Avg Success Rate</p>
          </div>
          <div>
            <span className="text-2xl font-bold text-foreground">4</span>
            <p className="text-xs text-muted-foreground">Active Insights</p>
          </div>
        </div>
      </div>

      {/* Insights */}
      <h2 className="font-display text-lg font-semibold text-foreground mb-4">
        What Similar Farms Did Right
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

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Intelligence grows faster together."
      </div>
    </div>
  );
};
