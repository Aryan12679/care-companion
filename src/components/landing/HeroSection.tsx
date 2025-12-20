import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soil texture morphing into data grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[hsl(30,40%,15%)] to-transparent" />
        </div>
        
        {/* Particle motion - roots to data lines */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20" 
          style={{ background: 'radial-gradient(ellipse at center, hsl(145 70% 45% / 0.15), transparent 70%)' }} />
        
        {/* Data flow lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(145, 70%, 45%)" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(145, 70%, 45%)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(145, 70%, 45%)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="30%" x2="100%" y2="45%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse-slow" />
          <line x1="0" y1="60%" x2="100%" y2="50%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
          <line x1="0" y1="70%" x2="100%" y2="65%" stroke="url(#line-gradient)" strokeWidth="1" className="animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </svg>

        {/* Timeline Fork Visual */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-32 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 600 120">
            <path d="M0,60 L200,60" stroke="hsl(145, 70%, 45%)" strokeWidth="2" fill="none" className="animate-timeline" />
            <path d="M200,60 L400,20" stroke="hsl(145, 70%, 45%)" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.7" />
            <path d="M200,60 L400,60" stroke="hsl(35, 90%, 55%)" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.7" />
            <path d="M200,60 L400,100" stroke="hsl(0, 75%, 55%)" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.7" />
            <circle cx="200" cy="60" r="6" fill="hsl(145, 70%, 45%)" className="animate-glow" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl animate-fade-in-slow">
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 animate-float">
          <span className="text-xl">👑</span>
          <span className="text-sm text-muted-foreground font-medium tracking-wide">Agritech Crown Module</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
          <span className="text-gradient glow-text">Choose your future</span>
          <br />
          <span className="text-foreground">before it happens.</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed">
          Future-simulation intelligence for farms — powered by UQE.
        </p>

        {/* Secondary Text */}
        <p className="text-sm text-muted-foreground/70 mb-12 italic">
          Not advice. Not prediction. <span className="text-primary">Simulation.</span>
        </p>

        {/* CTA Button */}
        <Button
          onClick={() => navigate("/features")}
          size="lg"
          className="group px-10 py-7 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 glow-emerald"
        >
          Choose Your Feature
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};
