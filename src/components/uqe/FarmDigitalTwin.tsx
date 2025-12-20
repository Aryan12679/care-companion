import { Sprout, Layers, Activity, Brain, TrendingDown } from "lucide-react";

const layers = [
  {
    icon: Layers,
    name: "Soil Memory",
    status: "Active",
    value: "3 seasons tracked",
    description: "Tracking soil fatigue patterns and nutrient cycles",
    health: 72,
  },
  {
    icon: Sprout,
    name: "Crop Stress History",
    status: "Monitoring",
    value: "2 stress events",
    description: "Recording crop response patterns to environmental stress",
    health: 65,
  },
  {
    icon: Activity,
    name: "Farmer Behavior",
    status: "Learning",
    value: "Risk: Moderate",
    description: "Understanding irrigation patterns and input decisions",
    health: 80,
  },
  {
    icon: TrendingDown,
    name: "Climate Volatility",
    status: "High",
    value: "+15% variance",
    description: "Tracking unusual weather patterns affecting yield",
    health: 45,
  },
];

export const FarmDigitalTwin = () => {
  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Sprout className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Farm Digital Twin</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Your Farm's Living Memory
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          A living digital replica of your land, remembering soil fatigue, crop stress patterns, 
          and your decision behavior. This is memory-based agriculture.
        </p>
      </div>

      {/* Twin Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual Representation */}
        <div className="glass-card p-8 animate-scale-in">
          <h2 className="font-display text-xl font-semibold text-foreground mb-6">
            Digital Twin Structure
          </h2>
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Concentric rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-border/30 animate-pulse-slow" />
            </div>
            <div className="absolute inset-8 flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-primary/20 animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
            </div>
            <div className="absolute inset-16 flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-primary/40 animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>
            <div className="absolute inset-24 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-primary/10 border border-primary/60 animate-glow" />
            </div>
            
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                <Brain className="w-10 h-10 text-primary" />
              </div>
            </div>

            {/* Layer labels */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">Climate</div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">Behavior</div>
            <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">Soil</div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">Crop</div>
          </div>
        </div>

        {/* Layer Details */}
        <div className="space-y-4">
          {layers.map((layer, index) => (
            <div
              key={layer.name}
              className="glass-card p-5 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <layer.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">{layer.name}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {layer.status}
                    </span>
                  </div>
                  <p className="text-sm text-primary font-medium mb-2">{layer.value}</p>
                  <p className="text-sm text-muted-foreground">{layer.description}</p>
                  
                  {/* Health bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Layer Health</span>
                      <span className="text-foreground">{layer.health}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${layer.health}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "A farm reimagined in time."
      </div>
    </div>
  );
};
