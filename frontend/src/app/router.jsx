import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "@/routes/routes";
import { RedirectIfAuth, RequireAuth } from "@/lib/guards";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { AppShell } from "@/components/layout/AppShell";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { Spinner } from "@/components/shared/Spinner";

const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/RegisterPage"));
const FeedPage = lazy(() => import("@/features/feed/FeedPage"));
const SearchPage = lazy(() => import("@/features/search/SearchPage"));
const NetworkPage = lazy(() => import("@/features/connections/NetworkPage"));
const ProfilePage = lazy(() => import("@/features/users/ProfilePage"));
const PostDetailPage = lazy(() => import("@/features/posts/PostDetailPage"));
const NotFoundPage = lazy(() => import("@/routes/NotFoundPage"));
const SpecimenPage = lazy(() =>
    import("@/routes/SpecimenPage").then((m) => ({ default: m.SpecimenPage }))
);

function RouteFallback() {
    return (
        <div className="flex min-h-[240px] items-center justify-center">
            <Spinner />
        </div>
    );
}

export function AppRouter() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                    <Routes>
                        <Route path="/" element={<Navigate to={ROUTES.feed} replace />} />

                        {/* Public auth layout (no rail) */}
                        <Route element={<RedirectIfAuth />}>
                            <Route element={<AuthLayout />}>
                                <Route path={ROUTES.login} element={<LoginPage />} />
                                <Route path={ROUTES.register} element={<RegisterPage />} />
                            </Route>
                        </Route>

                        <Route path={ROUTES.specimen} element={<SpecimenPage />} />

                        <Route element={<RequireAuth />}>
                            <Route element={<AppShell />}>
                                <Route path={ROUTES.feed} element={<FeedPage />} />
                                <Route path={ROUTES.search} element={<SearchPage />} />
                                <Route path={ROUTES.network} element={<NetworkPage />} />
                                <Route path={ROUTES.profile} element={<ProfilePage />} />
                                <Route path={ROUTES.postDetails} element={<PostDetailPage />} />
                                <Route path="*" element={<NotFoundPage />} />
                            </Route>
                        </Route>
                    </Routes>
                </Suspense>
            </ErrorBoundary>
        </BrowserRouter>
    );
}