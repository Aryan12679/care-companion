import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, MapPin, Sprout, ArrowRight, ArrowLeft } from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const states = [
  "Andhra Pradesh", "Assam", "Bihar", "Gujarat", "Haryana", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Rajasthan",
  "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal"
];

const crops = [
  { value: "wheat", label: "Wheat (गेहूं)", season: "Rabi" },
  { value: "rice", label: "Rice (धान)", season: "Kharif" },
  { value: "cotton", label: "Cotton (कपास)", season: "Kharif" },
  { value: "sugarcane", label: "Sugarcane (गन्ना)", season: "Year-round" },
  { value: "soybean", label: "Soybean (सोयाबीन)", season: "Kharif" },
  { value: "maize", label: "Maize (मक्का)", season: "Both" },
  { value: "groundnut", label: "Groundnut (मूंगफली)", season: "Kharif" },
  { value: "mustard", label: "Mustard (सरसों)", season: "Rabi" },
];

export interface FarmProfile {
  location: string;
  state: string;
  cropType: string;
  sowingDate: Date | undefined;
  farmSize: string;
}

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<FarmProfile>({
    location: "",
    state: "",
    cropType: "",
    sowingDate: undefined,
    farmSize: "",
  });

  const handleComplete = () => {
    localStorage.setItem("farmProfile", JSON.stringify(profile));
    navigate("/query");
  };

  const canProceed = () => {
    if (step === 1) return profile.state && profile.location;
    if (step === 2) return profile.cropType;
    if (step === 3) return profile.sowingDate && profile.farmSize;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Theme Switcher */}
      <div className="absolute top-4 right-4 z-20">
        <ThemeSwitcher />
      </div>

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-secondary z-50">
        <div 
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
              <span className="text-xl">🌾</span>
              <span className="text-sm font-medium text-foreground">Farm Setup</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Create Your Digital Twin
            </h1>
            <p className="text-muted-foreground">
              Step {step} of 3 — {step === 1 ? "Location" : step === 2 ? "Crop Selection" : "Sowing Details"}
            </p>
          </div>

          {/* Form Card */}
          <div className="glass-card p-8">
            {step === 1 && (
              <div className="space-y-6 animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-foreground">Where is your farm?</h2>
                    <p className="text-sm text-muted-foreground">Help us understand your local conditions</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="state" className="text-foreground">State</Label>
                    <Select value={profile.state} onValueChange={(v) => setProfile({ ...profile, state: v })}>
                      <SelectTrigger className="mt-2 bg-secondary/50 border-border">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent className="glass-card">
                        {states.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location" className="text-foreground">Village / District</Label>
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      placeholder="Enter your village or district name"
                      className="mt-2 bg-secondary/50 border-border"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sprout className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-foreground">What are you growing?</h2>
                    <p className="text-sm text-muted-foreground">Select your primary crop</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {crops.map((crop) => (
                    <button
                      key={crop.value}
                      onClick={() => setProfile({ ...profile, cropType: crop.value })}
                      className={`p-4 rounded-xl text-left transition-all duration-200 ${
                        profile.cropType === crop.value
                          ? "bg-primary/20 border-2 border-primary"
                          : "glass hover:bg-secondary/50"
                      }`}
                    >
                      <p className="font-semibold text-foreground">{crop.label}</p>
                      <p className="text-xs text-muted-foreground">{crop.season} Season</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-foreground">Sowing Details</h2>
                    <p className="text-sm text-muted-foreground">When did you plant this crop?</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-foreground">Sowing Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full mt-2 justify-start text-left bg-secondary/50 border-border"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {profile.sowingDate ? format(profile.sowingDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 glass-card" align="start">
                        <Calendar
                          mode="single"
                          selected={profile.sowingDate}
                          onSelect={(date) => setProfile({ ...profile, sowingDate: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label htmlFor="farmSize" className="text-foreground">Farm Size (in acres)</Label>
                    <Input
                      id="farmSize"
                      type="number"
                      value={profile.farmSize}
                      onChange={(e) => setProfile({ ...profile, farmSize: e.target.value })}
                      placeholder="e.g., 5"
                      className="mt-2 bg-secondary/50 border-border"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              {step < 3 ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  disabled={!canProceed()}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-emerald"
                >
                  Create Digital Twin
                  <Sprout className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
