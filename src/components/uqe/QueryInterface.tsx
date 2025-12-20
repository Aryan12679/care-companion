import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Send, Loader2, Skull, AlertCircle, Sprout } from "lucide-react";
import { useFarm } from "@/contexts/FarmContext";

interface FutureCard {
  type: "failure" | "survival" | "growth";
  title: string;
  yield: string;
  cost: string;
  risk: string;
  label: string;
  description: string;
}

const generateFutures = (query: string, cropType: string): FutureCard[] => {
  const cropName = cropType.charAt(0).toUpperCase() + cropType.slice(1);
  
  return [
    {
      type: "failure",
      title: "Failure Future",
      yield: "-45%",
      cost: "₹18,000 loss",
      risk: "87%",
      label: "Collapse",
      description: `${cropName} failure due to delayed action. Stress compounds over 3 weeks leading to irreversible damage.`,
    },
    {
      type: "survival",
      title: "Survival Future",
      yield: "+5%",
      cost: "₹2,500 investment",
      risk: "42%",
      label: "Survive",
      description: `Minimal intervention maintains current ${cropName} yield. High effort required with narrow profit margin.`,
    },
    {
      type: "growth",
      title: "Optimized Future",
      yield: "+28%",
      cost: "₹4,200 investment",
      risk: "12%",
      label: "Grow",
      description: `Strategic intervention in next 5 days. Optimal ${cropName} recovery path with sustainable benefits.`,
    },
  ];
};

const suggestedQueries = [
  "What if I delay irrigation by 2 weeks?",
  "Should I switch to organic this season?",
  "What's my farm's survival probability?",
];

export const QueryInterface = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [futures, setFutures] = useState<FutureCard[]>([]);

  const handleSubmit = () => {
    if (!query.trim()) return;
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      setFutures(generateFutures(query, profile?.cropType || "crop"));
      setIsLoading(false);
      setShowResults(true);
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
  };

  const getCardStyles = (type: FutureCard["type"]) => {
    switch (type) {
      case "failure":
        return "border-l-4 border-l-fate-red";
      case "survival":
        return "border-l-4 border-l-fate-amber";
      case "growth":
        return "border-l-4 border-l-fate-green";
    }
  };

  const getIcon = (type: FutureCard["type"]) => {
    switch (type) {
      case "failure":
        return <Skull className="w-5 h-5 text-fate-red" />;
      case "survival":
        return <AlertCircle className="w-5 h-5 text-fate-amber" />;
      case "growth":
        return <Sprout className="w-5 h-5 text-fate-green" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 md:p-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Brain className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            UQE Query
          </h1>
          <p className="text-sm text-muted-foreground">
            Ask one question. Simulate multiple futures.
          </p>
        </div>
      </div>

      {/* Farm Context Banner */}
      {profile && (
        <div className="mb-6 px-4 py-2 rounded-lg bg-primary/5 border border-primary/20 animate-fade-in">
          <p className="text-sm text-muted-foreground">
            Analyzing: <span className="text-foreground font-medium">{profile.cropType}</span> in{" "}
            <span className="text-foreground font-medium">{profile.location}, {profile.state}</span>
            {analysis && (
              <span className="ml-2 text-primary">• Fate Score: {analysis.fateScore}/100</span>
            )}
          </p>
        </div>
      )}

      {/* Query Box - Matching the reference image */}
      <div className="max-w-3xl w-full mb-8">
        <div className="glass-card p-1 animate-scale-in">
          <div className="flex items-center gap-2">
            <Textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What will happen to my farm if I do nothing this season?"
              className="flex-1 min-h-[60px] max-h-[100px] bg-transparent border-none text-lg text-foreground placeholder:text-muted-foreground/50 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 py-4 px-4"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
            <Button
              onClick={handleSubmit}
              disabled={!query.trim() || isLoading}
              size="lg"
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 mr-2 px-6"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Simulate Futures
                  <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground/60 mt-3 text-center">
          UQE will simulate multiple futures before answering.
        </p>
      </div>

      {/* Suggested Queries */}
      {!showResults && (
        <div className="flex flex-wrap gap-3 justify-center mb-8 animate-fade-in">
          {suggestedQueries.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              className="px-4 py-2 rounded-full glass text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {showResults && (
        <div className="max-w-6xl w-full animate-slide-up">
          <h2 className="font-display text-xl font-semibold text-foreground mb-6">
            Three Possible Futures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {futures.map((future, index) => (
              <div
                key={future.type}
                className={`glass-card p-6 ${getCardStyles(future.type)} animate-scale-in`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  {getIcon(future.type)}
                  <h3 className="font-display font-semibold text-foreground">
                    {future.title}
                  </h3>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Yield Impact</span>
                    <span className="font-semibold text-foreground">{future.yield}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Cost</span>
                    <span className="font-semibold text-foreground">{future.cost}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Risk Level</span>
                    <span className="font-semibold text-foreground">{future.risk}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                      future.type === "failure"
                        ? "bg-fate-red/20 text-fate-red"
                        : future.type === "survival"
                        ? "bg-fate-amber/20 text-fate-amber"
                        : "bg-fate-green/20 text-fate-green"
                    }`}
                  >
                    {future.label}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {future.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8 italic">
            "The future is not predicted. It is chosen."
          </p>
        </div>
      )}
    </div>
  );
};
