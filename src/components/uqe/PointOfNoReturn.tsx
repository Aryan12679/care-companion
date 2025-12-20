import { AlertTriangle, Calendar, Clock, XCircle, CheckCircle } from "lucide-react";

const criticalDates = [
  {
    date: "Dec 28, 2024",
    daysLeft: 8,
    action: "Irrigation Decision",
    status: "actionable",
    impact: "Delay beyond this date increases recovery cost by 2×",
  },
  {
    date: "Jan 5, 2025",
    daysLeft: 16,
    action: "Soil Treatment Window",
    status: "warning",
    impact: "After this date, soil degradation becomes semi-permanent",
  },
  {
    date: "Jan 15, 2025",
    daysLeft: 26,
    action: "Point of No Return",
    status: "critical",
    impact: "No action can prevent yield loss after this date",
  },
];

export const PointOfNoReturn = () => {
  const criticalDate = "January 15, 2025";
  const daysUntilCritical = 26;

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <AlertTriangle className="w-5 h-5 text-fate-red" />
          <span className="text-sm font-medium text-foreground">Point of No Return</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Irreversible Loss Date Warning
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Identifies the last possible date where intervention can still save the crop. 
          After this point, no amount of action can prevent the loss.
        </p>
      </div>

      {/* Critical Alert */}
      <div className="glass-card fate-red p-8 mb-8 animate-scale-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-fate-red/20 flex items-center justify-center animate-pulse-slow">
              <XCircle className="w-8 h-8 text-fate-red" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                Critical Threshold Approaching
              </h2>
              <p className="text-muted-foreground">
                After {criticalDate}, recovery cost triples and yield loss becomes irreversible.
              </p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <div className="text-5xl font-bold text-fate-red">{daysUntilCritical}</div>
            <div className="text-sm text-muted-foreground">days remaining</div>
          </div>
        </div>
      </div>

      {/* Timeline Visualization */}
      <div className="glass-card p-8 mb-8 animate-slide-up">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6">
          Decision Timeline
        </h2>
        
        <div className="relative">
          {/* Timeline bar */}
          <div className="h-2 bg-secondary rounded-full overflow-hidden mb-8">
            <div className="h-full w-2/3 bg-gradient-to-r from-fate-green via-fate-amber to-fate-red rounded-full animate-timeline" />
          </div>

          {/* Red line marker */}
          <div className="absolute top-0 left-2/3 -translate-x-1/2 flex flex-col items-center">
            <div className="w-1 h-8 bg-fate-red" />
            <div className="w-4 h-4 rounded-full bg-fate-red animate-pulse-slow" />
            <span className="mt-2 text-xs text-fate-red font-semibold whitespace-nowrap">Point of No Return</span>
          </div>

          {/* Now marker */}
          <div className="absolute top-0 left-0 flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-fate-green" />
            <span className="mt-2 text-xs text-fate-green font-semibold">Now</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          <div className="text-center p-4 rounded-lg bg-fate-green/10">
            <CheckCircle className="w-6 h-6 text-fate-green mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">Recovery Zone</p>
            <p className="text-xs text-muted-foreground">Full reversal possible</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-fate-amber/10">
            <AlertTriangle className="w-6 h-6 text-fate-amber mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">Warning Zone</p>
            <p className="text-xs text-muted-foreground">Partial recovery with cost</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-fate-red/10">
            <XCircle className="w-6 h-6 text-fate-red mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">No Return Zone</p>
            <p className="text-xs text-muted-foreground">Loss is permanent</p>
          </div>
        </div>
      </div>

      {/* Critical Dates List */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Upcoming Critical Dates
        </h2>
        
        {criticalDates.map((item, index) => (
          <div
            key={item.date}
            className={`glass-card p-5 animate-slide-up ${
              item.status === "critical" ? "fate-red" :
              item.status === "warning" ? "fate-amber" :
              "fate-green"
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                item.status === "critical" ? "bg-fate-red/20" :
                item.status === "warning" ? "bg-fate-amber/20" :
                "bg-fate-green/20"
              }`}>
                {item.status === "critical" ? (
                  <XCircle className="w-6 h-6 text-fate-red" />
                ) : item.status === "warning" ? (
                  <AlertTriangle className="w-6 h-6 text-fate-amber" />
                ) : (
                  <Clock className="w-6 h-6 text-fate-green" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-foreground">{item.action}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.status === "critical" ? "bg-fate-red/20 text-fate-red" :
                    item.status === "warning" ? "bg-fate-amber/20 text-fate-amber" :
                    "bg-fate-green/20 text-fate-green"
                  }`}>
                    {item.daysLeft} days left
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  {item.date}
                </div>
                <p className="text-sm text-muted-foreground">{item.impact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Some moments don't come twice."
      </div>
    </div>
  );
};
