import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sprout, Zap, Eye, ArrowRight } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-emerald/5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20" 
          style={{ background: 'radial-gradient(ellipse at center, hsl(145 70% 45% / 0.1), transparent 70%)' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl animate-fade-in-slow">
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float">
          <span className="text-xl">👑</span>
          <span className="text-sm text-muted-foreground font-medium tracking-wide">Agritech Crown Module</span>
        </div>

        {/* Logo / Title */}
        <div className="mb-6">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            <span className="text-gradient">UQE</span>
          </h1>
          <p className="font-display text-xl md:text-2xl text-muted-foreground">
            Unified Query Engine
          </p>
        </div>

        {/* Tagline */}
        <h2 className="font-display text-2xl md:text-4xl font-semibold text-foreground mb-6 leading-tight">
          The future of farming is not predicted.
          <br />
          <span className="text-gradient glow-text">It is chosen.</span>
        </h2>

        {/* Description */}
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          The world's first AI system that predicts the fate of a farm — 
          not just crops — weeks or months before reality unfolds, 
          and lets the farmer change that fate in advance.
        </p>

        {/* CTA Button */}
        <Button
          onClick={() => navigate("/features")}
          size="lg"
          className="group px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-emerald-glow transition-all duration-300 glow-emerald"
        >
          Choose Your Feature
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {[
            { icon: Sprout, title: "Farm Digital Twin", desc: "Living memory of your land" },
            { icon: Zap, title: "Future Simulation", desc: "See consequences before acting" },
            { icon: Eye, title: "Fate Prediction", desc: "Know what will happen next" },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card p-6 text-center animate-slide-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </div>
  );
};

export default Landing;
