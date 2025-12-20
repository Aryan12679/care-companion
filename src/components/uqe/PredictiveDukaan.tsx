import { Store, Scale, MapPin, Leaf, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const recommendations = [
  {
    product: "Balanced NPK Fertilizer (10-26-26)",
    vendor: "Kisan Agro Center",
    distance: "2.3 km",
    price: "₹1,450",
    preventedLoss: "₹8,500",
    roi: "5.9×",
    urgency: 5,
    eco: true,
    description: "Addresses detected phosphorus deficiency before yield impact.",
  },
  {
    product: "Organic Neem Pesticide",
    vendor: "Green Earth Supplies",
    distance: "4.1 km",
    price: "₹890",
    preventedLoss: "₹6,200",
    roi: "7×",
    urgency: 12,
    eco: true,
    description: "Preventive treatment for predicted pest window.",
  },
  {
    product: "Micro-nutrient Spray (Zinc + Boron)",
    vendor: "Agri Solutions",
    distance: "1.8 km",
    price: "₹620",
    preventedLoss: "₹3,800",
    roi: "6.1×",
    urgency: 8,
    eco: false,
    description: "Corrects micro-nutrient imbalance affecting growth.",
  },
  {
    product: "Soil Conditioner",
    vendor: "Bhumi Organic Farm",
    distance: "6.5 km",
    price: "₹2,100",
    preventedLoss: "₹12,000",
    roi: "5.7×",
    urgency: 21,
    eco: true,
    description: "Long-term soil health improvement for compaction issues.",
  },
];

export const PredictiveDukaan = () => {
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
          This is not e-commerce. This is decision economics. 
          Connects future loss to present action with local, safe, affordable options.
        </p>
      </div>

      {/* Scale Visual */}
      <div className="glass-card p-8 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
          The Decision Scale
        </h2>
        
        <div className="flex items-center justify-center gap-8">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-fate-green/20 flex items-center justify-center mb-3 mx-auto">
              <span className="text-xl font-bold text-fate-green">₹5K</span>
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
              <span className="text-xl font-bold text-fate-red">₹30K</span>
            </div>
            <p className="text-sm font-medium text-foreground">Lose Later</p>
            <p className="text-xs text-muted-foreground">Recovery cost</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold">
            Potential savings: ₹25,000 (6× ROI)
          </span>
        </div>
      </div>

      {/* Recommendations */}
      <h2 className="font-display text-lg font-semibold text-foreground mb-4">
        Outcome-Driven Recommendations
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        No brand bias. Local vendors only. Eco-safe alternatives prioritized.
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
                    {item.vendor} ({item.distance})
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
                    <span className="text-xl font-bold text-fate-green">{item.price}</span>
                    <p className="text-xs text-muted-foreground">Cost now</p>
                  </div>
                  <div className="text-center">
                    <span className="text-xl font-bold text-fate-red">{item.preventedLoss}</span>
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

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Decisions, not advertisements."
      </div>
    </div>
  );
};
