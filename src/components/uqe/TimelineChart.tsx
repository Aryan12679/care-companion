import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";

const timelineData = [
  { week: "Now", failure: 100, survival: 100, growth: 100 },
  { week: "W2", failure: 95, survival: 98, growth: 102 },
  { week: "W4", failure: 82, survival: 95, growth: 108 },
  { week: "W6", failure: 65, survival: 92, growth: 115 },
  { week: "W8", failure: 45, survival: 95, growth: 122 },
  { week: "W10", failure: 30, survival: 100, growth: 128 },
  { week: "W12", failure: 20, survival: 105, growth: 135 },
];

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
      </div>
    );
  }
  return null;
};

export const TimelineChart = () => {
  return (
    <div className="glass-card p-6 h-[350px]">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Yield Trajectory Over Time
      </h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={timelineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorFailure" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(0, 75%, 55%)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorSurvival" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(35, 90%, 55%)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(145, 70%, 45%)" stopOpacity={0.3}/>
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
            domain={[0, 140]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ 
              paddingTop: "10px",
              fontSize: "12px"
            }}
          />
          <Area
            type="monotone"
            dataKey="failure"
            name="Collapse"
            stroke="hsl(0, 75%, 55%)"
            fillOpacity={1}
            fill="url(#colorFailure)"
            strokeWidth={2}
            animationDuration={1500}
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
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
