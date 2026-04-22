import { useEffect } from "react";
import { ThemeState } from "@ladle/react";
import "../src/ui/tokens/tokens.scss";

export const Provider = ({ children, globalState }) => {
  useEffect(() => {
    const isDark = globalState.theme === ThemeState.Dark;
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.style.background =
      "var(--color-background-weak)";
    document.documentElement.style.color = "var(--color-text)";
    document.documentElement.style.fontFamily = "var(--font-family-sans)";
  }, [globalState.theme]);
  return children;
};
