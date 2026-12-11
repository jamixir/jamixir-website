import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const storedDark = (): boolean => {
  try {
    return localStorage.getItem("theme") !== "light";
  } catch {
    return true;
  }
};

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(storedDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#262626" : "#ffffff");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // private mode: the choice lasts for this page only
    }
  }, [isDark]);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Sun className="!size-5" /> : <Moon className="!size-5" />}
    </Button>
  );
};
