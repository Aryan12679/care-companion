import { Target, GitBranch, Eye } from "lucide-react";

const panels = [
  {
    icon: Target,
    title: "Understand",
    description: "UQE understands intent, not keywords.",
    detail: "Natural language processing that comprehends context, history, and farmer behavior patterns.",
  },
  {
    icon: GitBranch,
    title: "Simulate",
    description: "It runs parallel futures before answering.",
    detail: "Time-forking engine creates multiple possible outcomes based on different decisions.",
  },
  {
    icon: Eye,
    title: "Explain",
    description: "Every outcome is explainable and transparent.",
    detail: "No black boxes. Full visibility into assumptions, confidence levels, and alternatives.",
  },
];

export const HowUQEThinks = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How UQE Thinks
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three principles that make UQE fundamentally different from any other agritech system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {panels.map((panel, i) => (
            <div
              key={panel.title}
              className="glass-card p-8 text-center animate-slide-up relative overflow-hidden group"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {/* Icon with drawing animation effect */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <panel.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
                </div>
                {/* Animated ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="38"
                    fill="none"
                    stroke="hsl(145, 70%, 45%)"
                    strokeWidth="2"
                    strokeDasharray="239"
                    strokeDashoffset="239"
                    className="group-hover:animate-draw-circle"
                    style={{
                      transition: "stroke-dashoffset 0.8s ease-out",
                    }}
                  />
                </svg>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {panel.title}
              </h3>
              <p className="text-primary font-medium mb-3">
                {panel.description}
              </p>
              <p className="text-sm text-muted-foreground">
                {panel.detail}
              </p>

              {/* Subtle glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
