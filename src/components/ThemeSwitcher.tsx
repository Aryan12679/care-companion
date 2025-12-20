import { Moon, Sun, Leaf } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const themes = [
  { id: "dark" as const, label: "Dark Intelligence", icon: Moon, description: "Serious, policy-grade" },
  { id: "earth" as const, label: "Earth Mode", icon: Leaf, description: "Farmer-friendly, grounded" },
  { id: "light" as const, label: "Minimal Light", icon: Sun, description: "Clean, readable" },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const currentTheme = themes.find((t) => t.id === theme) || themes[0];
  const Icon = currentTheme.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="glass border-border/50 hover:bg-secondary/50">
          <Icon className="h-4 w-4 text-foreground" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass-card border-border/50">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`flex items-center gap-3 cursor-pointer ${
              theme === t.id ? "bg-primary/10 text-primary" : ""
            }`}
          >
            <t.icon className="h-4 w-4" />
            <div>
              <p className="font-medium">{t.label}</p>
              <p className="text-xs text-muted-foreground">{t.description}</p>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
