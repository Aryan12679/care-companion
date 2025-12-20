import { useState, useMemo } from "react";
import { AlertTriangle, Calendar, Clock, XCircle, CheckCircle, Send, Loader2 } from "lucide-react";
import { useFarm } from "@/contexts/FarmContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface QueryInput {
  cropStage: string;
  currentIssue: string;
  lastWatered: string;
}

export const PointOfNoReturn = () => {
  const { profile, analysis } = useFarm();
  const [query, setQuery] = useState<QueryInput>({
    cropStage: "",
    currentIssue: "",
    lastWatered: "",
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 1500);
  };

  const criticalDates = useMemo(() => {
    if (!hasAnalyzed || !profile) return [];

    const baseDate = new Date();
    const cropModifier = profile.cropType === "rice" ? 0.8 : profile.cropType === "wheat" ? 1.2 : 1;
    const stageModifier = query.cropStage === "flowering" ? 0.7 : query.cropStage === "vegetative" ? 1.3 : 1;
    
    const irrigationDays = Math.floor(8 * cropModifier * stageModifier);
    const soilDays = Math.floor(16 * cropModifier);
    const criticalDays = Math.floor((analysis?.pointOfNoReturn || 26) * stageModifier);

    return [
      {
        date: new Date(baseDate.getTime() + irrigationDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        daysLeft: irrigationDays,
        action: `${query.currentIssue || "Water Stress"} - Irrigation Decision`,
        status: irrigationDays <= 5 ? "critical" : irrigationDays <= 10 ? "warning" : "actionable",
        impact: `Delay beyond this date increases recovery cost by ${Math.round(2 * (1/stageModifier))}×`,
      },
      {
        date: new Date(baseDate.getTime() + soilDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        daysLeft: soilDays,
        action: "Soil Treatment Window",
        status: soilDays <= 10 ? "critical" : soilDays <= 18 ? "warning" : "actionable",
        impact: `After this date, soil degradation in your ${profile.cropType} field becomes semi-permanent`,
      },
      {
        date: new Date(baseDate.getTime() + criticalDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        daysLeft: criticalDays,
        action: "Point of No Return",
        status: "critical",
        impact: `No action can prevent yield loss for ${profile.cropType} after this date`,
      },
    ];
  }, [hasAnalyzed, profile, analysis, query]);

  const daysUntilCritical = criticalDates.length > 0 ? criticalDates[criticalDates.length - 1].daysLeft : (analysis?.pointOfNoReturn || 26);
  const criticalDate = criticalDates.length > 0 
    ? criticalDates[criticalDates.length - 1].date 
    : new Date(Date.now() + 26 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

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
          Identifies the last possible date where intervention can still save your {profile?.cropType || "crop"}. 
          After this point, no amount of action can prevent the loss.
        </p>
      </div>

      {/* Query Input Section */}
      <div className="glass-card p-6 mb-8 animate-scale-in">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Analyze Your Situation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="cropStage">Crop Growth Stage</Label>
            <Input
              id="cropStage"
              placeholder="e.g., flowering, vegetative, fruiting"
              value={query.cropStage}
              onChange={(e) => setQuery({ ...query, cropStage: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currentIssue">Current Issue/Concern</Label>
            <Input
              id="currentIssue"
              placeholder="e.g., yellowing leaves, pest signs"
              value={query.currentIssue}
              onChange={(e) => setQuery({ ...query, currentIssue: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastWatered">Days Since Last Irrigation</Label>
            <Input
              id="lastWatered"
              type="number"
              placeholder="e.g., 3"
              value={query.lastWatered}
              onChange={(e) => setQuery({ ...query, lastWatered: e.target.value })}
            />
          </div>
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-2">
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Calculate Critical Dates
            </>
          )}
        </Button>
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
                After {criticalDate}, recovery cost triples and yield loss for your {profile?.cropType || "crop"} becomes irreversible.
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
          Decision Timeline for {profile?.farmSize || "Your"} Acre {profile?.cropType || "Farm"}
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
      {hasAnalyzed && criticalDates.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Your Upcoming Critical Dates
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
      )}

      {!hasAnalyzed && (
        <div className="text-center p-8 glass-card animate-fade-in">
          <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Enter Your Details Above
          </h3>
          <p className="text-muted-foreground">
            Provide your current crop situation to calculate personalized critical dates.
          </p>
        </div>
      )}

      {/* Bottom Quote */}
      <div className="text-center mt-12 text-muted-foreground text-sm italic animate-fade-in">
        "Some moments don't come twice."
      </div>
    </div>
  );
};
