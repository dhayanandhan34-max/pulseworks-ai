
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";

import AuthLayout from "@/layouts/AuthLayout";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

import { loginUser } from "@/lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  function onSubmit(data) {
    setServerError("");

    const result = loginUser(data.email, data.password);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    navigate("/app", { replace: true });
  }

  return (
    <AuthLayout heading="Welcome back. Your team's week is waiting.">

      <Card>
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>
            Sign in to continue to your PulseWorks workspace.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          <CardContent className="space-y-5">

            {location.state?.message && (
              <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {location.state.message}
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
              >
                {serverError}
              </div>
            )}

            <FormField
              id="email"
              label="Email address"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Email address is required.",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Please enter a valid email address."
                  }
                })}
              />
            </FormField>

            <FormField
              id="password"
              label="Password"
              error={errors.password?.message}
            >
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                {...register("password", {
                  required: "Password is required."
                })}
              />
            </FormField>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-forest underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>

          </CardContent>

          <CardFooter className="flex-col items-stretch gap-4">

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>

            <p className="text-center text-sm text-ink/70">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-forest underline underline-offset-4"
              >
                Create an account
              </Link>
            </p>

          </CardFooter>
        </form>
      </Card>

      <p className="mt-5 text-center text-sm">
        <Link
          to="/"
          className="text-ink/60 hover:text-forest"
        >
          Back to home
        </Link>
      </p>

    </AuthLayout>
  );
}
