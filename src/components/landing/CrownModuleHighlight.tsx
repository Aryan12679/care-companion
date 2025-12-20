import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Crown, TrendingUp, TrendingDown, Minus } from "lucide-react";

export const CrownModuleHighlight = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="glass-card p-8 md:p-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Crown className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Agritech Crown Module</span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Future Simulation
                <br />
                <span className="text-gradient">Enabled</span>
              </h2>

              <p className="text-muted-foreground mb-8 leading-relaxed">
                The most advanced intelligence layer inside UQE — built to prevent crop failure, 
                financial loss, and long-term soil collapse before they happen.
              </p>

              <Button
                onClick={() => navigate("/onboarding")}
                size="lg"
                className="group px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-emerald"
              >
                Enter Crown Module
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Timeline Fork Visual */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative h-64">
                {/* Central timeline */}
                <div className="absolute left-0 top-1/2 w-1/3 h-0.5 bg-primary" />
                
                {/* Fork point */}
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary animate-glow z-10" />
                
                {/* Three paths */}
                {/* Growth path - top */}
                <div className="absolute left-1/3 top-1/2 w-2/3 h-px origin-left -rotate-30 bg-gradient-to-r from-primary via-fate-green to-fate-green" style={{ transform: 'rotate(-25deg)' }}>
                  <div className="absolute right-0 -top-3 flex items-center gap-2 transform translate-x-full px-2">
                    <div className="w-8 h-8 rounded-full bg-fate-green/20 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-fate-green" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-fate-green">Growth</p>
                      <p className="text-xs text-muted-foreground">+28% yield</p>
                    </div>
                  </div>
                </div>
                
                {/* Survival path - middle */}
                <div className="absolute left-1/3 top-1/2 w-2/3 h-px bg-gradient-to-r from-primary via-fate-amber to-fate-amber">
                  <div className="absolute right-0 -top-3 flex items-center gap-2 transform translate-x-full px-2">
                    <div className="w-8 h-8 rounded-full bg-fate-amber/20 flex items-center justify-center">
                      <Minus className="w-4 h-4 text-fate-amber" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-fate-amber">Survive</p>
                      <p className="text-xs text-muted-foreground">Stable</p>
                    </div>
                  </div>
                </div>
                
                {/* Collapse path - bottom */}
                <div className="absolute left-1/3 top-1/2 w-2/3 h-px origin-left rotate-30 bg-gradient-to-r from-primary via-fate-red to-fate-red" style={{ transform: 'rotate(25deg)' }}>
                  <div className="absolute right-0 -top-3 flex items-center gap-2 transform translate-x-full px-2">
                    <div className="w-8 h-8 rounded-full bg-fate-red/20 flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 text-fate-red" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-fate-red">Collapse</p>
                      <p className="text-xs text-muted-foreground">-80% yield</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
