import { useState } from "react";
import { UQESidebar } from "@/components/uqe/UQESidebar";
import { QueryInterface } from "@/components/uqe/QueryInterface";
import { FarmDigitalTwin } from "@/components/uqe/FarmDigitalTwin";
import { FutureTimeline } from "@/components/uqe/FutureTimeline";
import { FarmFateScore } from "@/components/uqe/FarmFateScore";
import { PointOfNoReturn } from "@/components/uqe/PointOfNoReturn";
import { SilentFailure } from "@/components/uqe/SilentFailure";
import { InterventionWindows } from "@/components/uqe/InterventionWindows";
import { PredictiveDukaan } from "@/components/uqe/PredictiveDukaan";
import { CollectiveDestiny } from "@/components/uqe/CollectiveDestiny";
import { Explainability } from "@/components/uqe/Explainability";
import { SidebarProvider } from "@/components/ui/sidebar";

export type FeatureKey = 
  | "query"
  | "digital-twin"
  | "timeline"
  | "fate-score"
  | "point-of-no-return"
  | "silent-failure"
  | "intervention"
  | "dukaan"
  | "collective"
  | "explainability";

const Query = () => {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("query");

  const renderFeature = () => {
    switch (activeFeature) {
      case "query":
        return <QueryInterface />;
      case "digital-twin":
        return <FarmDigitalTwin />;
      case "timeline":
        return <FutureTimeline />;
      case "fate-score":
        return <FarmFateScore />;
      case "point-of-no-return":
        return <PointOfNoReturn />;
      case "silent-failure":
        return <SilentFailure />;
      case "intervention":
        return <InterventionWindows />;
      case "dukaan":
        return <PredictiveDukaan />;
      case "collective":
        return <CollectiveDestiny />;
      case "explainability":
        return <Explainability />;
      default:
        return <QueryInterface />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <UQESidebar activeFeature={activeFeature} onFeatureChange={setActiveFeature} />
        <main className="flex-1 overflow-auto">
          {renderFeature()}
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Query;
