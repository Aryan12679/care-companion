import { useState, useMemo } from "react";
import { Store, Scale, MapPin, Leaf, ShieldCheck, ArrowRight, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFarm } from "@/contexts/FarmContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface QueryInput {
  issue: string;
  maxBudget: string;
  preferOrganic: boolean;
  maxDistance: string;
}

export const PredictiveDukaan = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState<QueryInput>({
    issue: "",
    maxBudget: "",
    preferOrganic: false,
    maxDistance: "",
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

  const recommendations = useMemo(() => {
    if (!hasAnalyzed || !profile) return [];

    const maxBudget = parseFloat(query.maxBudget) || 5000;
    const maxDist = parseFloat(query.maxDistance) || 10;
    const farmSize = parseFloat(profile.farmSize) || 5;
    const priceMultiplier = farmSize / 5;

    const allProducts = [
      {
        product: `Balanced NPK Fertilizer for ${profile.cropType}`,
        vendor: "Kisan Agro Center",
        distance: 2.3,
        price: Math.round(1450 * priceMultiplier),
        preventedLoss: Math.round(8500 * priceMultiplier),
        roi: "5.9×",
        urgency: 5,
        eco: false,
        description: `Addresses nutrient deficiency detected in your ${profile.cropType} field before yield impact.`,
        relevance: query.issue.toLowerCase().includes("nutri") || query.issue.toLowerCase().includes("fertil") ? 100 : 50,
      },
      {
        product: "Organic Neem Pesticide",
        vendor: "Green Earth Supplies",
        distance: 4.1,
        price: Math.round(890 * priceMultiplier),
        preventedLoss: Math.round(6200 * priceMultiplier),
        roi: "7×",
        urgency: 12,
        eco: true,
        description: `Preventive treatment for predicted pest window in ${profile.location || "your area"}.`,
        relevance: query.issue.toLowerCase().includes("pest") || query.issue.toLowerCase().includes("insect") ? 100 : 40,
      },
      {
        product: "Micro-nutrient Spray (Zinc + Boron)",
        vendor: "Agri Solutions",
        distance: 1.8,
        price: Math.round(620 * priceMultiplier),
        preventedLoss: Math.round(3800 * priceMultiplier),
        roi: "6.1×",
        urgency: 8,
        eco: false,
        description: `Corrects micro-nutrient imbalance affecting ${profile.cropType} growth.`,
        relevance: query.issue.toLowerCase().includes("yellow") || query.issue.toLowerCase().includes("growth") ? 100 : 45,
      },
      {
        product: "Soil Conditioner",
        vendor: "Bhumi Organic Farm",
        distance: 6.5,
        price: Math.round(2100 * priceMultiplier),
        preventedLoss: Math.round(12000 * priceMultiplier),
        roi: "5.7×",
        urgency: 21,
        eco: true,
        description: `Long-term soil health improvement for your ${profile.farmSize} acre farm.`,
        relevance: query.issue.toLowerCase().includes("soil") || query.issue.toLowerCase().includes("compact") ? 100 : 30,
      },
      {
        product: "Drip Irrigation Kit",
        vendor: "Water Smart Systems",
        distance: 3.2,
        price: Math.round(3500 * priceMultiplier),
        preventedLoss: Math.round(15000 * priceMultiplier),
        roi: "4.3×",
        urgency: 14,
        eco: true,
        description: `Water-efficient irrigation solution for ${profile.cropType} cultivation.`,
        relevance: query.issue.toLowerCase().includes("water") || query.issue.toLowerCase().includes("irrig") ? 100 : 25,
      },
    ];

    let filtered = allProducts
      .filter(p => p.price <= maxBudget)
      .filter(p => p.distance <= maxDist)
      .filter(p => !query.preferOrganic || p.eco);

    // Sort by relevance to issue
    filtered = filtered.sort((a, b) => b.relevance - a.relevance);

    return filtered.length > 0 ? filtered.slice(0, 4) : allProducts.slice(0, 2);
  }, [hasAnalyzed, profile, query]);

  const totalInvestment = useMemo(() => {
    if (!recommendations.length) return { invest: 0, save: 0 };
    return recommendations.reduce((acc, r) => ({
      invest: acc.invest + r.price,
      save: acc.save + r.preventedLoss,
    }), { invest: 0, save: 0 });
  }, [recommendations]);

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Store className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Predictive Dukaan</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Spend Now vs Lose Later Analysis
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          This is not e-commerce. This is decision economics for your {profile?.cropType || "crop"}.
          Connects future loss to present action with local, safe, affordable options.
        </p>
      </div>

      {/* Query Input Section */}
      <div className="glass-card p-6 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          What Do You Need?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="issue">Current Issue/Need</Label>
            <Input
              id="issue"
              placeholder="e.g., pest problem, soil health"
              value={query.issue}
              onChange={(e) => setQuery({ ...query, issue: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxBudget">Max Budget (₹)</Label>
            <Input
              id="maxBudget"
              type="number"
              placeholder="e.g., 5000"
              value={query.maxBudget}
              onChange={(e) => setQuery({ ...query, maxBudget: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxDistance">Max Distance (km)</Label>
            <Input
              id="maxDistance"
              type="number"
              placeholder="e.g., 10"
              value={query.maxDistance}
              onChange={(e) => setQuery({ ...query, maxDistance: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Prefer Organic?</Label>
            <div className="flex items-center gap-2 h-10">
              <input
                type="checkbox"
                id="preferOrganic"
                checked={query.preferOrganic}
                onChange={(e) => setQuery({ ...query, preferOrganic: e.target.checked })}
                className="w-4 h-4"
              />
              <label htmlFor="preferOrganic" className="text-sm text-muted-foreground">
                Eco-safe products only
              </label>
            </div>
          </div>
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Finding Products...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Find Recommendations
            </>
          )}
        </Button>
      </div>

      {/* Scale Visual */}
      {hasAnalyzed && (
        <div className="glass-card p-8 mb-8 animate-scale-in">
          <h2 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
            The Decision Scale for {profile?.farmSize || "Your"} Acres
          </h2>
          
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-fate-green/20 flex items-center justify-center mb-3 mx-auto">
                <span className="text-xl font-bold text-fate-green">₹{(totalInvestment.invest / 1000).toFixed(1)}K</span>
              </div>
              <p className="text-sm font-medium text-foreground">Invest Today</p>
              <p className="text-xs text-muted-foreground">Prevention cost</p>
            </div>

            <div className="flex flex-col items-center">
              <Scale className="w-12 h-12 text-primary mb-2" />
              <span className="text-xs text-primary font-semibold">vs</span>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-fate-red/20 flex items-center justify-center mb-3 mx-auto">
                <span className="text-xl font-bold text-fate-red">₹{(totalInvestment.save / 1000).toFixed(1)}K</span>
              </div>
              <p className="text-sm font-medium text-foreground">Lose Later</p>
              <p className="text-xs text-muted-foreground">Recovery cost</p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold">
              Potential savings: ₹{(totalInvestment.save - totalInvestment.invest).toLocaleString()} ({totalInvestment.invest > 0 ? ((totalInvestment.save / totalInvestment.invest).toFixed(1)) : "0"}× ROI)
            </span>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {hasAnalyzed ? (
        <>
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Personalized Recommendations for {profile?.cropType || "Your Crop"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            No brand bias. Local vendors only. {query.preferOrganic ? "Showing eco-safe alternatives." : "Eco-safe alternatives prioritized."}
          </p>

          <div className="space-y-4">
            {recommendations.map((item, index) => (
              <div
                key={item.product}
                className="glass-card p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <h3 className="font-display font-semibold text-foreground">{item.product}</h3>
                      {item.eco && (
                        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-fate-green/20 text-fate-green">
                          <Leaf className="w-3 h-3" />
                          Eco-safe
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {item.vendor} ({item.distance} km)
                      </div>
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                        Verified
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 lg:items-end">
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <span className="text-xl font-bold text-fate-green">₹{item.price.toLocaleString()}</span>
                        <p className="text-xs text-muted-foreground">Cost now</p>
                      </div>
                      <div className="text-center">
                        <span className="text-xl font-bold text-fate-red">₹{item.preventedLoss.toLocaleString()}</span>
                        <p className="text-xs text-muted-foreground">Prevented loss</p>
                      </div>
                      <div className="text-center">
                        <span className="text-xl font-bold text-primary">{item.roi}</span>
                        <p className="text-xs text-muted-foreground">ROI</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.urgency <= 7 ? "bg-fate-red/20 text-fate-red" :
                        item.urgency <= 14 ? "bg-fate-amber/20 text-fate-amber" :
                        "bg-fate-green/20 text-fate-green"
                      }`}>
                        {item.urgency} days window
                      </span>
                      <Button size="sm" className="gap-2">
                        Buy Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center p-8 glass-card animate-fade-in">
          <Store className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Tell Us What You Need
          </h3>
          <p className="text-muted-foreground">
            Describe your current issue, budget, and preferences to get personalized product recommendations.
          </p>
        </div>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Decisions, not advertisements."
      </div>
    </div>
  );
};
