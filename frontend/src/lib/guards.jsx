import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getAccessToken } from "@/lib/session";
import { ROUTES, loginWithNext } from "@/routes/routes";

export function RequireAuth() {
    const location = useLocation();
    const token = getAccessToken();

    if (!token) {
        return (
            <Navigate
                to={loginWithNext(location.pathname, location.search)}
                replace
            />
        );
    }

    return <Outlet />;
}

export function RedirectIfAuth() {
    const token = getAccessToken();

    if (token) {
        return <Navigate to={ROUTES.feed} replace />;
    }

    return <Outlet />;
}