import { useState } from "react";
import { Clock, Skull, AlertCircle, Sprout } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { InteractiveTimelineChart } from "./InteractiveTimelineChart";
import { useFarm } from "@/contexts/FarmContext";

const timePoints = [
  { week: 0, label: "Now", date: "Today" },
  { week: 2, label: "Week 2", date: "Jan 3" },
  { week: 4, label: "Week 4", date: "Jan 17" },
  { week: 6, label: "Week 6", date: "Jan 31" },
  { week: 8, label: "Week 8", date: "Feb 14" },
  { week: 10, label: "Week 10", date: "Feb 28" },
  { week: 12, label: "Week 12", date: "Mar 14" },
];

export const FutureTimeline = () => {
  const { profile, analysis } = useFarm();
  const [selectedWeek, setSelectedWeek] = useState([6]);
  const weekIndex = Math.floor(selectedWeek[0] / 2);

  // Generate dynamic data based on farm profile
  const generateFutureData = () => {
    const baseYield = analysis?.yieldTrajectory || 75;
    const riskFactor = analysis?.fateScore ? (100 - analysis.fateScore) / 100 : 0.3;
    
    return {
      failure: [
        { week: 0, yield: 100, stress: 10, cost: 0 },
        { week: 2, yield: 100 - (5 * riskFactor * 2), stress: 10 + (15 * riskFactor * 2), cost: 0 },
        { week: 4, yield: 100 - (18 * riskFactor * 2), stress: 10 + (35 * riskFactor * 2), cost: 0 },
        { week: 6, yield: 100 - (35 * riskFactor * 2), stress: 10 + (55 * riskFactor * 2), cost: 2000 },
        { week: 8, yield: 100 - (55 * riskFactor * 2), stress: 10 + (70 * riskFactor * 2), cost: 8000 },
        { week: 10, yield: 100 - (70 * riskFactor * 2), stress: 10 + (80 * riskFactor * 2), cost: 14000 },
        { week: 12, yield: 100 - (80 * riskFactor * 2), stress: 10 + (85 * riskFactor * 2), cost: 18000 },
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
  };

  const futureData = generateFutureData();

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
          {profile && (
            <span className="text-primary"> Analyzing {profile.cropType} trajectory.</span>
          )}
        </p>
      </div>

      {/* Interactive Recharts Timeline */}
      <div className="mb-8 animate-scale-in">
        <InteractiveTimelineChart />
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
        <div className="glass-card border-l-4 border-l-fate-red p-6 animate-slide-up">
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
                <span className="font-semibold text-fate-red">{Math.round(getDataAtWeek("failure").yield)}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-fate-red rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(0, getDataAtWeek("failure").yield)}%` }}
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
        <div className="glass-card border-l-4 border-l-fate-amber p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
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
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Investment</span>
                <span className="font-bold text-fate-amber">₹{getDataAtWeek("survival").cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Path */}
        <div className="glass-card border-l-4 border-l-fate-green p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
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
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Investment</span>
                <span className="font-bold text-fate-green">₹{getDataAtWeek("growth").cost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
