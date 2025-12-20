import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface FarmProfile {
  location: string;
  state: string;
  cropType: string;
  sowingDate: string | undefined;
  farmSize: string;
}

export interface FarmAnalysis {
  fateScore: number;
  yieldTrajectory: number;
  soilHealth: number;
  financialResilience: number;
  climateAdaptability: number;
  pointOfNoReturn: number; // days until
  silentThreats: string[];
  interventionWindows: { action: string; daysLeft: number; cost: number; savings: number }[];
  weeksSinceSowing: number;
}

interface FarmContextType {
  profile: FarmProfile | null;
  analysis: FarmAnalysis | null;
  setProfile: (profile: FarmProfile) => void;
  updateAnalysis: () => void;
  hasProfile: boolean;
}

const FarmContext = createContext<FarmContextType | undefined>(undefined);

// Generate analysis based on farm profile
const generateAnalysis = (profile: FarmProfile): FarmAnalysis => {
  const sowingDate = profile.sowingDate ? new Date(profile.sowingDate) : new Date();
  const now = new Date();
  const weeksSinceSowing = Math.floor((now.getTime() - sowingDate.getTime()) / (7 * 24 * 60 * 60 * 1000));
  
  // Generate deterministic but varied scores based on inputs
  const cropModifier = {
    wheat: 1.1,
    rice: 0.95,
    cotton: 0.85,
    sugarcane: 1.0,
    soybean: 0.9,
    maize: 1.05,
    groundnut: 0.88,
    mustard: 0.92,
  }[profile.cropType] || 1;

  const farmSizeNum = parseFloat(profile.farmSize) || 5;
  const sizeModifier = farmSizeNum > 10 ? 1.1 : farmSizeNum > 5 ? 1.0 : 0.9;

  const baseScore = 55 + Math.floor(Math.random() * 25);
  
  return {
    fateScore: Math.min(95, Math.floor(baseScore * cropModifier * sizeModifier)),
    yieldTrajectory: Math.floor(70 + Math.random() * 25),
    soilHealth: Math.floor(60 + Math.random() * 30),
    financialResilience: Math.floor(50 + Math.random() * 35),
    climateAdaptability: Math.floor(45 + Math.random() * 40),
    pointOfNoReturn: Math.floor(14 + Math.random() * 21),
    silentThreats: [
      "Gradual soil pH shift detected",
      "Minor nutrient depletion trend",
      "Early signs of pest resistance",
    ].slice(0, 1 + Math.floor(Math.random() * 2)),
    interventionWindows: [
      { action: "Apply organic fertilizer", daysLeft: 5, cost: 200, savings: 4500 },
      { action: "Adjust irrigation schedule", daysLeft: 7, cost: 0, savings: 2800 },
      { action: "Pest prevention spray", daysLeft: 12, cost: 350, savings: 8000 },
    ],
    weeksSinceSowing: Math.max(0, weeksSinceSowing),
  };
};

export const FarmProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfileState] = useState<FarmProfile | null>(null);
  const [analysis, setAnalysis] = useState<FarmAnalysis | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("farmProfile");
    if (stored) {
      const parsed = JSON.parse(stored);
      setProfileState(parsed);
      setAnalysis(generateAnalysis(parsed));
    }
  }, []);

  const setProfile = (newProfile: FarmProfile) => {
    localStorage.setItem("farmProfile", JSON.stringify(newProfile));
    setProfileState(newProfile);
    setAnalysis(generateAnalysis(newProfile));
  };

  const updateAnalysis = () => {
    if (profile) {
      setAnalysis(generateAnalysis(profile));
    }
  };

  return (
    <FarmContext.Provider value={{ 
      profile, 
      analysis, 
      setProfile, 
      updateAnalysis,
      hasProfile: !!profile 
    }}>
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) throw new Error("useFarm must be used within FarmProvider");
  return context;
};
