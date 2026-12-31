import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { clearSession, readSession, saveSession } from "@/lib/session";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const queryClient = useQueryClient();
    const [session, setSession] = useState(() => readSession());

    const login = useCallback((authResponse) => {
        const next = saveSession(authResponse);
        setSession(next);
        return next;
    }, []);

    const logout = useCallback(() => {
        clearSession();
        queryClient.clear();
        setSession(null);
    }, [queryClient]);

    const value = useMemo(
        () => ({
            session,
            isAuthenticated: Boolean(session?.accessToken),
            login,
            logout,
        }),
        [session, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return ctx;
}