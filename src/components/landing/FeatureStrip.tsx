import { Brain, Sprout, Clock, BarChart3, AlertTriangle, Wind, Timer, Store, Users } from "lucide-react";

const features = [
  { icon: Brain, title: "UQE Query", desc: "Ask one question. Simulate multiple futures." },
  { icon: Sprout, title: "Farm Digital Twin", desc: "Soil memory, crop stress, farmer behavior." },
  { icon: Clock, title: "Future Timeline", desc: "Scroll into the future. See consequences." },
  { icon: BarChart3, title: "Farm Fate Score", desc: "Survival and sustainability outlook." },
  { icon: AlertTriangle, title: "Point of No Return", desc: "Last possible recovery date." },
  { icon: Wind, title: "Silent Failure", desc: "Invisible degradation alerts." },
  { icon: Timer, title: "Intervention Windows", desc: "Act at the exact right moment." },
  { icon: Store, title: "Predictive Dukaan", desc: "Spend now vs lose later analysis." },
  { icon: Users, title: "Collective Destiny", desc: "Learn from similar farms." },
];

export const FeatureStrip = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6 mb-10">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
          Intelligence Modules
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto">
          Every tool designed to give farmers control over their future
        </p>
      </div>

      {/* Scrolling Cards */}
      <div className="relative">
        <div className="flex gap-6 animate-scroll-left px-6">
          {[...features, ...features].map((feature, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-72 glass-card p-6 hover:bg-secondary/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
