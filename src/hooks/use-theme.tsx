import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "earth" | "light";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("uqe-theme") as Theme;
    return stored || "dark";
  });

  useEffect(() => {
    localStorage.setItem("uqe-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    
    // Remove all theme classes first
    document.documentElement.classList.remove("theme-dark", "theme-earth", "theme-light");
    document.documentElement.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
