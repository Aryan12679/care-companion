import { useState } from "react";
import { Clock, Skull, AlertCircle, Sprout } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { TimelineChart } from "./TimelineChart";

const timePoints = [
  { week: 0, label: "Now", date: "Today" },
  { week: 2, label: "Week 2", date: "Jan 3" },
  { week: 4, label: "Week 4", date: "Jan 17" },
  { week: 6, label: "Week 6", date: "Jan 31" },
  { week: 8, label: "Week 8", date: "Feb 14" },
  { week: 10, label: "Week 10", date: "Feb 28" },
  { week: 12, label: "Week 12", date: "Mar 14" },
];

const futureData = {
  failure: [
    { week: 0, yield: 100, stress: 10, cost: 0 },
    { week: 2, yield: 95, stress: 25, cost: 0 },
    { week: 4, yield: 82, stress: 45, cost: 0 },
    { week: 6, yield: 65, stress: 65, cost: 2000 },
    { week: 8, yield: 45, stress: 80, cost: 8000 },
    { week: 10, yield: 30, stress: 90, cost: 14000 },
    { week: 12, yield: 20, stress: 95, cost: 18000 },
  ],
  survival: [
    { week: 0, yield: 100, stress: 10, cost: 0 },
    { week: 2, yield: 98, stress: 15, cost: 500 },
    { week: 4, yield: 95, stress: 20, cost: 1200 },
    { week: 6, yield: 92, stress: 25, cost: 1800 },
    { week: 8, yield: 95, stress: 22, cost: 2200 },
    { week: 10, yield: 100, stress: 18, cost: 2500 },
    { week: 12, yield: 105, stress: 12, cost: 2500 },
  ],
  growth: [
    { week: 0, yield: 100, stress: 10, cost: 0 },
    { week: 2, yield: 102, stress: 8, cost: 1500 },
    { week: 4, yield: 108, stress: 5, cost: 2800 },
    { week: 6, yield: 115, stress: 4, cost: 3500 },
    { week: 8, yield: 122, stress: 5, cost: 4000 },
    { week: 10, yield: 128, stress: 6, cost: 4200 },
    { week: 12, yield: 135, stress: 8, cost: 4200 },
  ],
};

export const FutureTimeline = () => {
  const [selectedWeek, setSelectedWeek] = useState([6]);
  const weekIndex = Math.floor(selectedWeek[0] / 2);

  const getDataAtWeek = (future: keyof typeof futureData) => {
    return futureData[future][weekIndex] || futureData[future][futureData[future].length - 1];
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Future Timeline</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Time-Forking Engine
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Scroll through time to see how different decisions create different futures. 
          One question, multiple destinies.
        </p>
      </div>

      {/* Recharts Timeline */}
      <div className="mb-8 animate-scale-in">
        <TimelineChart />
      </div>

      {/* Timeline Slider */}
      <div className="glass-card p-8 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6">
          Scroll Through Time
        </h2>
        <div className="space-y-4">
          <Slider
            value={selectedWeek}
            onValueChange={setSelectedWeek}
            max={12}
            step={2}
            className="py-4"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            {timePoints.map((point) => (
              <span 
                key={point.week}
                className={selectedWeek[0] >= point.week ? "text-primary" : ""}
              >
                {point.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center">
          <span className="text-lg font-semibold text-foreground">
            Viewing: Week {selectedWeek[0]}
          </span>
        </div>
      </div>

      {/* Forked Futures */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Failure Path */}
        <div className="glass-card fate-red p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-fate-red/20 flex items-center justify-center">
              <Skull className="w-5 h-5 text-fate-red" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Path A: Collapse</h3>
              <p className="text-xs text-muted-foreground">No intervention</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Yield</span>
                <span className="font-semibold text-fate-red">{getDataAtWeek("failure").yield}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-red rounded-full transition-all duration-500"
                  style={{ width: `${getDataAtWeek("failure").yield}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Stress</span>
                <span className="font-semibold text-fate-red">{getDataAtWeek("failure").stress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-red/70 rounded-full transition-all duration-500"
                  style={{ width: `${getDataAtWeek("failure").stress}%` }}
                />
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Projected Loss</span>
                <span className="font-bold text-fate-red">₹{getDataAtWeek("failure").cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Survival Path */}
        <div className="glass-card fate-amber p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-fate-amber/20 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-fate-amber" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Path B: Survive</h3>
              <p className="text-xs text-muted-foreground">Minimal action</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Yield</span>
                <span className="font-semibold text-fate-amber">{getDataAtWeek("survival").yield}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-amber rounded-full transition-all duration-500"
                  style={{ width: `${getDataAtWeek("survival").yield}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Stress</span>
                <span className="font-semibold text-fate-amber">{getDataAtWeek("survival").stress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-amber/70 rounded-full transition-all duration-500"
                  style={{ width: `${getDataAtWeek("survival").stress}%` }}
                />
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Investment</span>
                <span className="font-bold text-fate-amber">₹{getDataAtWeek("survival").cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Path */}
        <div className="glass-card fate-green p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-fate-green/20 flex items-center justify-center">
              <Sprout className="w-5 h-5 text-fate-green" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Path C: Growth</h3>
              <p className="text-xs text-muted-foreground">Optimal action</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Yield</span>
                <span className="font-semibold text-fate-green">{getDataAtWeek("growth").yield}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-green rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(getDataAtWeek("growth").yield, 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Stress</span>
                <span className="font-semibold text-fate-green">{getDataAtWeek("growth").stress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-green/70 rounded-full transition-all duration-500"
                  style={{ width: `${getDataAtWeek("growth").stress}%` }}
                />
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Investment</span>
                <span className="font-bold text-fate-green">₹{getDataAtWeek("growth").cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Every decision creates a future."
      </div>
    </div>
  );
};
