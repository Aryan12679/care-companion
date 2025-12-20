import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";

const metricsData = [
  { name: "Yield", value: 68, color: "hsl(35, 90%, 55%)" },
  { name: "Soil", value: 45, color: "hsl(0, 75%, 55%)" },
  { name: "Finance", value: 72, color: "hsl(145, 70%, 45%)" },
  { name: "Climate", value: 58, color: "hsl(35, 90%, 55%)" },
];

const radialData = [
  { name: "Score", value: 42, fill: "hsl(0, 75%, 55%)" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-border/50">
        <p className="font-semibold text-foreground">{payload[0].payload.name}</p>
        <p className="text-sm text-muted-foreground">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export const FateScoreRadial = () => {
  return (
    <div className="relative w-48 h-48 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={12}
          data={radialData}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: "hsl(220, 18%, 12%)" }}
            dataKey="value"
            cornerRadius={10}
            animationDuration={1500}
            animationEasing="ease-out"
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-foreground">42</span>
        <span className="text-sm text-muted-foreground">out of 100</span>
      </div>
    </div>
  );
};

export const MetricsBarChart = () => {
  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Score Breakdown
      </h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={metricsData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 18%)" horizontal={false} />
          <XAxis 
            type="number" 
            domain={[0, 100]} 
            stroke="hsl(150, 10%, 60%)"
            fontSize={12}
          />
          <YAxis 
            type="category" 
            dataKey="name" 
            stroke="hsl(150, 10%, 60%)"
            fontSize={12}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="value" 
            radius={[0, 4, 4, 0]}
            animationDuration={1500}
            animationEasing="ease-out"
          >
            {metricsData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
