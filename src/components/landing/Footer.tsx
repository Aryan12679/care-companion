import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              Powered by <span className="text-primary font-semibold">UQE Intelligence Engine</span>
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Built for decision-critical agriculture
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
};
