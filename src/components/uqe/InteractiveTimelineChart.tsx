import { useState } from "react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend, ReferenceLine 
} from "recharts";
import { useFarm } from "@/contexts/FarmContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skull, AlertCircle, Sprout } from "lucide-react";

interface WeekDetail {
  week: string;
  failure: number;
  survival: number;
  growth: number;
  actions: string[];
  risks: string[];
}

const generateTimelineData = (weeksSinceSowing: number): WeekDetail[] => {
  const baseWeek = Math.max(0, weeksSinceSowing);
  return [
    { 
      week: "Now", 
      failure: 100, 
      survival: 100, 
      growth: 100,
      actions: ["Current state - baseline measurements"],
      risks: ["Monitor soil moisture levels"]
    },
    { 
      week: "W2", 
      failure: 95, 
      survival: 98, 
      growth: 102,
      actions: ["Check irrigation system", "Apply foliar spray"],
      risks: ["Pest activity increasing", "Temperature fluctuation expected"]
    },
    { 
      week: "W4", 
      failure: 82, 
      survival: 95, 
      growth: 108,
      actions: ["Fertilizer application window", "Weed management"],
      risks: ["Critical nutrient absorption period", "Fungal disease risk"]
    },
    { 
      week: "W6", 
      failure: 65, 
      survival: 92, 
      growth: 115,
      actions: ["Adjust water schedule", "Pest monitoring"],
      risks: ["Yield divergence point", "Soil stress accumulating"]
    },
    { 
      week: "W8", 
      failure: 45, 
      survival: 95, 
      growth: 122,
      actions: ["Recovery still possible with investment", "Organic boost recommended"],
      risks: ["Point of no return approaching", "Financial pressure building"]
    },
    { 
      week: "W10", 
      failure: 30, 
      survival: 100, 
      growth: 128,
      actions: ["Late intervention window", "Harvest preparation"],
      risks: ["Failure path nearly irreversible", "Market timing critical"]
    },
    { 
      week: "W12", 
      failure: 20, 
      survival: 105, 
      growth: 135,
      actions: ["Final outcome crystallizing", "Harvest planning"],
      risks: ["Collapse path locked in", "Storage preparation needed"]
    },
  ];
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-border/50">
        <p className="font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}%
          </p>
        ))}
        <p className="text-xs text-primary mt-2">Click for details →</p>
      </div>
    );
  }
  return null;
};

export const InteractiveTimelineChart = () => {
  const { analysis } = useFarm();
  const [selectedWeek, setSelectedWeek] = useState<WeekDetail | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const timelineData = generateTimelineData(analysis?.weeksSinceSowing || 0);

  const handleChartClick = (data: any) => {
    if (data?.activePayload?.[0]?.payload) {
      setSelectedWeek(data.activePayload[0].payload);
      setIsDialogOpen(true);
    }
  };

  return (
    <>
      <div className="glass-card p-6 h-[400px]">
        <h3 className="font-display text-lg font-semibold text-foreground mb-2">
          Yield Trajectory Over Time
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Click on any data point to see detailed predictions
        </p>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart 
            data={timelineData} 
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            onClick={handleChartClick}
            style={{ cursor: 'pointer' }}
          >
            <defs>
              <linearGradient id="colorFailure" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorSurvival" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(145, 70%, 45%)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(145, 70%, 45%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 18%)" />
            <XAxis 
              dataKey="week" 
              stroke="hsl(150, 10%, 60%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(150, 10%, 60%)"
              fontSize={12}
              domain={[0, 150]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine y={100} stroke="hsl(150, 10%, 40%)" strokeDasharray="5 5" />
            <Area
              type="monotone"
              dataKey="failure"
              name="Collapse"
              stroke="hsl(0, 75%, 55%)"
              fillOpacity={1}
              fill="url(#colorFailure)"
              strokeWidth={2}
              animationDuration={1500}
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'hsl(0, 75%, 55%)' }}
            />
            <Area
              type="monotone"
              dataKey="survival"
              name="Survive"
              stroke="hsl(35, 90%, 55%)"
              fillOpacity={1}
              fill="url(#colorSurvival)"
              strokeWidth={2}
              animationDuration={1500}
              animationBegin={300}
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'hsl(35, 90%, 55%)' }}
            />
            <Area
              type="monotone"
              dataKey="growth"
              name="Growth"
              stroke="hsl(145, 70%, 45%)"
              fillOpacity={1}
              fill="url(#colorGrowth)"
              strokeWidth={2}
              animationDuration={1500}
              animationBegin={600}
              activeDot={{ r: 8, strokeWidth: 2, stroke: 'hsl(145, 70%, 45%)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="glass-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-foreground">
              Predictions for {selectedWeek?.week}
            </DialogTitle>
          </DialogHeader>
          
          {selectedWeek && (
            <div className="space-y-6 mt-4">
              {/* Yield Projections */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-fate-red/10 border border-fate-red/30 text-center">
                  <Skull className="w-5 h-5 text-fate-red mx-auto mb-1" />
                  <p className="text-lg font-bold text-fate-red">{selectedWeek.failure}%</p>
                  <p className="text-xs text-muted-foreground">Collapse</p>
                </div>
                <div className="p-3 rounded-lg bg-fate-amber/10 border border-fate-amber/30 text-center">
                  <AlertCircle className="w-5 h-5 text-fate-amber mx-auto mb-1" />
                  <p className="text-lg font-bold text-fate-amber">{selectedWeek.survival}%</p>
                  <p className="text-xs text-muted-foreground">Survive</p>
                </div>
                <div className="p-3 rounded-lg bg-fate-green/10 border border-fate-green/30 text-center">
                  <Sprout className="w-5 h-5 text-fate-green mx-auto mb-1" />
                  <p className="text-lg font-bold text-fate-green">{selectedWeek.growth}%</p>
                  <p className="text-xs text-muted-foreground">Growth</p>
                </div>
              </div>

              {/* Recommended Actions */}
              <div>
                <h4 className="font-semibold text-foreground mb-2">Recommended Actions</h4>
                <ul className="space-y-2">
                  {selectedWeek.actions.map((action, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span className="text-muted-foreground">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks */}
              <div>
                <h4 className="font-semibold text-foreground mb-2">Active Risks</h4>
                <ul className="space-y-2">
                  {selectedWeek.risks.map((risk, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-fate-amber mt-1.5 shrink-0" />
                      <span className="text-muted-foreground">{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
