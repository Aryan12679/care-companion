import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Send, Loader2, Skull, AlertCircle, Sprout } from "lucide-react";

interface FutureCard {
  type: "failure" | "survival" | "growth";
  title: string;
  yield: string;
  cost: string;
  risk: string;
  label: string;
  description: string;
}

const demoFutures: FutureCard[] = [
  {
    type: "failure",
    title: "Failure Future",
    yield: "-45%",
    cost: "₹18,000 loss",
    risk: "87%",
    label: "Collapse",
    description: "Crop failure due to delayed irrigation. Soil stress compounds over 3 weeks leading to irreversible damage.",
  },
  {
    type: "survival",
    title: "Survival Future",
    yield: "+5%",
    cost: "₹2,500 investment",
    risk: "42%",
    label: "Survive",
    description: "Minimal intervention maintains current yield. High effort required with narrow profit margin.",
  },
  {
    type: "growth",
    title: "Optimized Future",
    yield: "+28%",
    cost: "₹4,200 investment",
    risk: "12%",
    label: "Grow",
    description: "Strategic intervention in next 5 days. Optimal soil recovery path with sustainable long-term benefits.",
  },
];

export const QueryInterface = () => {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSubmit = () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
    }, 2000);
  };

  const getCardStyles = (type: FutureCard["type"]) => {
    switch (type) {
      case "failure":
        return "fate-red";
      case "survival":
        return "fate-amber";
      case "growth":
        return "fate-green";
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
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
          <Brain className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">UQE Query Engine</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Ask Your Farm's Future
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          UQE will simulate multiple futures before answering
        </p>
      </div>

      {/* Query Box */}
      <div className="max-w-3xl mx-auto w-full mb-12">
        <div className="glass-card p-6 animate-scale-in">
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What will happen to my farm if I continue as usual this season?"
            className="min-h-[120px] bg-transparent border-none text-lg text-foreground placeholder:text-muted-foreground resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Ask naturally. UQE understands intent.
            </p>
            <Button
              onClick={handleSubmit}
              disabled={!query.trim() || isLoading}
              className="gap-2 bg-primary text-primary-foreground hover:bg-emerald-glow"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Simulate Futures
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      {showResults && (
        <div className="max-w-6xl mx-auto w-full animate-slide-up">
          <h2 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
            Three Possible Futures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoFutures.map((future, index) => (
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

          <p className="text-center text-sm text-muted-foreground mt-8">
            "The future is not predicted. It is chosen."
          </p>
        </div>
      )}
    </div>
  );
};
