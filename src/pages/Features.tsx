import { useNavigate } from "react-router-dom";
import { Sprout, Crown, ArrowRight, Leaf, Sun, Droplets } from "lucide-react";

const Features = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-emerald/5 blur-3xl animate-pulse-slow" />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-16 animate-fade-in-slow">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          Select Your Module
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          UQE's intelligence modules designed for domain-specific future simulation
        </p>
      </div>

      {/* Feature Card */}
      <div
        onClick={() => navigate("/query")}
        className="relative z-10 group cursor-pointer max-w-2xl w-full animate-scale-in"
      >
        <div className="glass-card p-8 md:p-12 transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_60px_hsl(145_70%_45%_/_0.2)]">
          {/* Crown Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center animate-glow">
              <Sprout className="w-7 h-7 text-primary" />
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10">
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-primary">Crown Module</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            🌾 Agritech Crown Module
          </h2>

          {/* Tagline */}
          <p className="text-xl text-primary font-medium mb-4">
            Future Simulation Enabled
          </p>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mb-8">
            The most advanced agricultural intelligence system. Predicts farm destiny, 
            simulates multiple futures, and empowers farmers to choose optimal outcomes 
            before reality unfolds.
          </p>

          {/* Feature Tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { icon: Leaf, label: "Farm Digital Twin" },
              { icon: Sun, label: "Future Timeline" },
              { icon: Droplets, label: "Intervention Windows" },
            ].map((tag) => (
              <div
                key={tag.label}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 text-sm text-secondary-foreground"
              >
                <tag.icon className="w-4 h-4 text-primary" />
                {tag.label}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center text-primary font-semibold group-hover:gap-4 gap-2 transition-all">
            <span>Enter Agritech Intelligence</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Bottom Note */}
      <p className="relative z-10 text-sm text-muted-foreground mt-12 text-center">
        More modules coming soon: Healthcare • Edutech • Fintech
      </p>
    </div>
  );
};

export default Features;
