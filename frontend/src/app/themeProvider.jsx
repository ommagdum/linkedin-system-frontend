import { createContext, useContext, useEffect, useState } from "react";

const THEME_KEY = "ember_theme";
const VALID_THEMES = ["system", "light", "dark"];

const ThemeContext = createContext(null);

function getSystemIsDark() {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyThemeClass(theme) {
    const isDark = theme === "dark" || (theme === "system" && getSystemIsDark());

    document.documentElement.classList.toggle("dark", isDark);
    return isDark ? "dark" : "light";
}

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState(() => {
        const stored = localStorage.getItem(THEME_KEY);
        return VALID_THEMES.includes(stored) ? stored : "system";
    });

    const [resolvedTheme, setResolvedTheme] = useState(() => applyThemeClass(theme));

    useEffect(() => {
        setResolvedTheme(applyThemeClass(theme));

        if (theme === "system") {
            localStorage.removeItem(THEME_KEY);
        } else {
            localStorage.setItem(THEME_KEY, theme);
        }
    }, [theme]);

    useEffect(() => {
        if (theme !== "system") return;
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = () => setResolvedTheme(applyThemeClass("system"));
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, [theme]);

    function setTheme(next) {
        if (VALID_THEMES.includes(next)) {
            setThemeState(next);
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }
    return ctx;

}

