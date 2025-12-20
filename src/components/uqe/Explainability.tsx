import { Search, HelpCircle, CheckCircle, AlertTriangle, Settings, Brain } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

const assumptions = [
  {
    category: "Soil Data",
    items: [
      { label: "Soil type inference", source: "Satellite + region data", confidence: 85 },
      { label: "Nutrient depletion rate", source: "Historical patterns", confidence: 72 },
      { label: "Water retention estimate", source: "Soil texture model", confidence: 78 },
    ],
  },
  {
    category: "Crop Behavior",
    items: [
      { label: "Growth stage estimation", source: "Sowing date + climate", confidence: 91 },
      { label: "Stress response prediction", source: "Variety database", confidence: 68 },
      { label: "Yield potential calculation", source: "Regional benchmarks", confidence: 82 },
    ],
  },
  {
    category: "Climate Factors",
    items: [
      { label: "Rainfall probability", source: "Weather models", confidence: 75 },
      { label: "Temperature stress events", source: "Historical + forecast", confidence: 80 },
      { label: "Pest pressure index", source: "Seasonal patterns", confidence: 65 },
    ],
  },
];

const outcomeModifiers = [
  {
    factor: "Early irrigation intervention",
    impact: "+15% yield potential",
    direction: "positive",
  },
  {
    factor: "Soil treatment within 7 days",
    impact: "+22% recovery probability",
    direction: "positive",
  },
  {
    factor: "Delayed pest control",
    impact: "-30% success rate",
    direction: "negative",
  },
  {
    factor: "Organic input switch",
    impact: "+12% long-term sustainability",
    direction: "positive",
  },
];

export const Explainability = () => {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Search className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Explainability Mode</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Why This Prediction Was Made
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Every output answers: Why this will happen, what assumptions were used, 
          and what could change the outcome. So AI fear disappears.
        </p>
      </div>

      {/* Toggle */}
      <div className="glass-card p-4 mb-8 flex items-center justify-between animate-scale-in">
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-muted-foreground" />
          <span className="font-medium text-foreground">Show Detailed Explanations</span>
        </div>
        <Switch checked={showDetails} onCheckedChange={setShowDetails} />
      </div>

      {showDetails && (
        <>
          {/* Current Prediction Summary */}
          <div className="glass-card p-6 mb-8 animate-slide-up">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground mb-1">
                  Current Prediction
                </h2>
                <p className="text-muted-foreground">
                  Farm Fate Score: 42/100 | Risk Level: High | 3-Season Survival: 38%
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50">
              <h3 className="font-medium text-foreground mb-2">Why This Score?</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Based on detected soil nutrient depletion pattern (18 months), combined with 
                current crop stress indicators and your irrigation frequency, the model 
                predicts compounding yield decline. The 38% survival probability accounts 
                for financial buffer exhaustion if yields drop 25% for 2 consecutive seasons.
              </p>
            </div>
          </div>

          {/* Assumptions Used */}
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Assumptions Used
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {assumptions.map((category, categoryIndex) => (
              <div
                key={category.category}
                className="glass-card p-5 animate-slide-up"
                style={{ animationDelay: `${categoryIndex * 0.1}s` }}
              >
                <h3 className="font-semibold text-foreground mb-4">{category.category}</h3>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-foreground">{item.label}</span>
                        <span className={`text-xs font-medium ${
                          item.confidence >= 80 ? "text-fate-green" :
                          item.confidence >= 70 ? "text-fate-amber" :
                          "text-fate-red"
                        }`}>
                          {item.confidence}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden mb-1">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${
                            item.confidence >= 80 ? "bg-fate-green" :
                            item.confidence >= 70 ? "bg-fate-amber" :
                            "bg-fate-red"
                          }`}
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{item.source}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* What Could Change the Outcome */}
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            What Could Change the Outcome
          </h2>

          <div className="space-y-3">
            {outcomeModifiers.map((modifier, index) => (
              <div
                key={modifier.factor}
                className="glass-card p-4 flex items-center justify-between animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center gap-3">
                  {modifier.direction === "positive" ? (
                    <CheckCircle className="w-5 h-5 text-fate-green" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-fate-red" />
                  )}
                  <span className="text-foreground">{modifier.factor}</span>
                </div>
                <span className={`font-semibold ${
                  modifier.direction === "positive" ? "text-fate-green" : "text-fate-red"
                }`}>
                  {modifier.impact}
                </span>
              </div>
            ))}
          </div>

          {/* Trust Statement */}
          <div className="glass-card p-6 mt-8 text-center animate-fade-in">
            <HelpCircle className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground mb-2">
              Questions About This Prediction?
            </h3>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Every prediction is based on data, not guesswork. If something seems 
              off, your local knowledge matters. Use the query to ask "What if..." 
              questions and see how different scenarios change the outcome.
            </p>
          </div>
        </>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "AI fear disappears when understanding appears."
      </div>
    </div>
  );
};
