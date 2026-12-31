import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/shared/Spinner";
import { ROUTES } from "@/routes/routes";
import { useAuth } from "@/features/auth/authContext";
import { loginRequest } from "@/features/auth/api/authApi";
import { getAuthErrorMessage } from "@/features/auth/authErrors";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values) {
    setFormError("");
    try {
      const authData = await loginRequest(values);
      login(authData);

      const next = searchParams.get("next");
      const safeNext = next && next.startsWith("/") ? next : ROUTES.feed;
      navigate(safeNext, { replace: true });
    } catch (error) {
      setFormError(getAuthErrorMessage(error, "login"));
    }
  }

  return (
    <div className="mx-auto w-full max-w-[420px] space-y-6">
      <div className="flex justify-center">
        <BrandMark showWordmark />
      </div>

      <Card elevated className="p-0">
        <CardContent className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="font-serif italic text-[40px] leading-[1.15] tracking-tight text-ink">
              Welcome back.
            </h1>
            <p className="text-sm text-muted-text">
              Sign in to continue to your feed and network.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-error/25 bg-error-tint px-3 py-2.5 text-sm text-error"
              >
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-error">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  className="pr-10"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-text transition-colors hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-error">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                <>
                  <Spinner className="text-canvas" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-text">
            Don&apos;t have an account?{" "}
            <Link
              to={ROUTES.register}
              className="font-medium text-ember-text underline-offset-4 hover:underline"
            >
              Create one
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}