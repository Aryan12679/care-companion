import { Sprout, Layers, Activity, TrendingDown, MapPin, Calendar } from "lucide-react";
import { useFarm } from "@/contexts/FarmContext";

export const FarmDigitalTwin = () => {
  const { profile, analysis } = useFarm();

  const layers = [
    {
      icon: Layers,
      name: "Soil Memory",
      status: analysis ? (analysis.soilHealth > 70 ? "Healthy" : analysis.soilHealth > 50 ? "Monitoring" : "At Risk") : "Loading",
      value: `${analysis?.weeksSinceSowing || 0} weeks tracked`,
      description: "Tracking soil fatigue patterns and nutrient cycles",
      health: analysis?.soilHealth || 0,
    },
    {
      icon: Sprout,
      name: "Crop Stress History",
      status: analysis ? (analysis.yieldTrajectory > 75 ? "Low Stress" : "Monitoring") : "Loading",
      value: profile?.cropType ? `${profile.cropType.charAt(0).toUpperCase() + profile.cropType.slice(1)} planted` : "No crop",
      description: "Recording crop response patterns to environmental stress",
      health: analysis?.yieldTrajectory || 0,
    },
    {
      icon: Activity,
      name: "Farmer Behavior",
      status: "Learning",
      value: analysis ? `Risk: ${analysis.financialResilience > 70 ? "Low" : analysis.financialResilience > 50 ? "Moderate" : "High"}` : "Analyzing",
      description: "Understanding irrigation patterns and input decisions",
      health: analysis?.financialResilience || 0,
    },
    {
      icon: TrendingDown,
      name: "Climate Volatility",
      status: analysis?.climateAdaptability ? (analysis.climateAdaptability > 60 ? "Moderate" : "High") : "Unknown",
      value: `${100 - (analysis?.climateAdaptability || 50)}% variance`,
      description: "Tracking unusual weather patterns affecting yield",
      health: analysis?.climateAdaptability || 0,
    },
  ];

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
          and your decision behavior.
        </p>
      </div>

      {/* Farm Profile Summary */}
      {profile && (
        <div className="glass-card p-6 mb-8 animate-scale-in">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Your Farm Profile</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium text-foreground">{profile.location}, {profile.state}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Sprout className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Crop</p>
                <p className="text-sm font-medium text-foreground capitalize">{profile.cropType}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Sowing Date</p>
                <p className="text-sm font-medium text-foreground">
                  {profile.sowingDate ? new Date(profile.sowingDate).toLocaleDateString() : "Not set"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Farm Size</p>
                <p className="text-sm font-medium text-foreground">{profile.farmSize} acres</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Layer Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    layer.status === "Healthy" || layer.status === "Low Stress" 
                      ? "bg-fate-green/20 text-fate-green"
                      : layer.status === "At Risk" || layer.status === "High"
                      ? "bg-fate-red/20 text-fate-red"
                      : "bg-secondary text-secondary-foreground"
                  }`}>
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
                      className={`h-full rounded-full transition-all duration-1000 ${
                        layer.health > 70 ? "bg-fate-green" : layer.health > 50 ? "bg-fate-amber" : "bg-fate-red"
                      }`}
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
  );
};
