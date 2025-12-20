import { cn } from "@/lib/utils";
import { FeatureKey } from "@/pages/Query";
import {
  Brain,
  Sprout,
  Clock,
  BarChart3,
  AlertTriangle,
  CloudRain,
  Timer,
  Store,
  Users,
  Search,
  Crown,
  Home,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface UQESidebarProps {
  activeFeature: FeatureKey;
  onFeatureChange: (feature: FeatureKey) => void;
}

const features = [
  {
    key: "query" as FeatureKey,
    icon: Brain,
    label: "UQE Query",
    description: "Ask one question. Get future-aware intelligence.",
  },
  {
    key: "digital-twin" as FeatureKey,
    icon: Sprout,
    label: "Farm Digital Twin",
    description: "Soil memory, crop stress, farmer behavior.",
  },
  {
    key: "timeline" as FeatureKey,
    icon: Clock,
    label: "Future Timeline",
    description: "Scrollable time slider with forked futures.",
  },
  {
    key: "fate-score" as FeatureKey,
    icon: BarChart3,
    label: "Farm Fate Score",
    description: "Sustainability and survival outlook.",
  },
  {
    key: "point-of-no-return" as FeatureKey,
    icon: AlertTriangle,
    label: "Point of No Return",
    description: "Irreversible loss date warning.",
  },
  {
    key: "silent-failure" as FeatureKey,
    icon: CloudRain,
    label: "Silent Failure",
    description: "Hidden degradation and risk indicators.",
  },
  {
    key: "intervention" as FeatureKey,
    icon: Timer,
    label: "Intervention Windows",
    description: "Time-bound action opportunities.",
  },
  {
    key: "dukaan" as FeatureKey,
    icon: Store,
    label: "Predictive Dukaan",
    description: "Spend now vs lose later analysis.",
  },
  {
    key: "collective" as FeatureKey,
    icon: Users,
    label: "Collective Destiny",
    description: "Insights from similar farms.",
  },
  {
    key: "explainability" as FeatureKey,
    icon: Search,
    label: "Explainability Mode",
    description: "Why this prediction was made.",
  },
];

export const UQESidebar = ({ activeFeature, onFeatureChange }: UQESidebarProps) => {
  const navigate = useNavigate();

  return (
    <Sidebar className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Home className="w-4 h-4 text-muted-foreground" />
          </button>
          <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        </div>
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg text-foreground">
              Agritech Crown
            </h2>
          </div>
          <p className="text-xs text-primary font-medium">
            Future Simulation Enabled
          </p>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {features.map((feature) => (
            <SidebarMenuItem key={feature.key}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <SidebarMenuButton
                    onClick={() => onFeatureChange(feature.key)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200",
                      "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      activeFeature === feature.key && [
                        "bg-sidebar-accent text-sidebar-accent-foreground",
                        "border-l-2 border-l-primary",
                        "shadow-[inset_0_0_20px_hsl(145_70%_45%_/_0.1)]",
                      ]
                    )}
                  >
                    <feature.icon
                      className={cn(
                        "w-5 h-5 shrink-0 transition-colors",
                        activeFeature === feature.key
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                    />
                    <div className="flex-1 text-left overflow-hidden">
                      <p
                        className={cn(
                          "text-sm font-medium truncate",
                          activeFeature === feature.key
                            ? "text-foreground"
                            : "text-sidebar-foreground"
                        )}
                      >
                        {feature.label}
                      </p>
                    </div>
                  </SidebarMenuButton>
                </TooltipTrigger>
                <TooltipContent side="right" className="max-w-xs">
                  <p className="font-medium">{feature.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {feature.description}
                  </p>
                </TooltipContent>
              </Tooltip>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
    </Sidebar>
  );
};
