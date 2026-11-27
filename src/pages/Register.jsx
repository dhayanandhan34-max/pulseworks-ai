
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
import { registerUser } from "@/lib/auth";

export default function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  function onSubmit(data) {
    setServerError("");

    const result = registerUser({
      fullName: data.fullName,
      email: data.email,
      password: data.password
    });

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    navigate("/login", {
      state: { message: "Account created successfully. Please log in." }
    });
  }

  return (
    <AuthLayout heading="Set up your team in a couple of minutes.">
      <Card>
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Join PulseWorks and organise your team's work.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-4">

            {serverError && (
              <p role="alert" className="text-sm text-red-600">
                {serverError}
              </p>
            )}

            <FormField
              id="fullName"
              label="Full name"
              error={errors.fullName?.message}
            >
              <Input
                id="fullName"
                placeholder="Your full name"
                aria-invalid={!!errors.fullName}
                {...register("fullName", {
                  required: "Enter your full name",
                  minLength: {
                    value: 3,
                    message: "Use at least 3 characters"
                  }
                })}
              />
            </FormField>

            <FormField
              id="email"
              label="Email"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Enter your email",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Enter a valid email address"
                  }
                })}
              />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="password"
                label="Password"
                error={errors.password?.message}
              >
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  aria-invalid={!!errors.password}
                  {...register("password", {
                    required: "Choose a password",
                    minLength: {
                      value: 6,
                      message: "Use at least 6 characters"
                    }
                  })}
                />
              </FormField>

              <FormField
                id="confirmPassword"
                label="Confirm password"
                error={errors.confirmPassword?.message}
              >
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm password"
                  aria-invalid={!!errors.confirmPassword}
                  {...register("confirmPassword", {
                    required: "Type the password again",
                    validate: value =>
                      value === getValues("password") ||
                      "Passwords don't match"
                  })}
                />
              </FormField>
            </div>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-4">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create account"}
            </Button>

            <p className="text-center text-sm text-ink/70">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-semibold text-forest underline underline-offset-4"
              >
                Log in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>

      <p className="mt-4 text-center text-sm">
        <Link to="/" className="text-ink/60 hover:text-forest">
          Back to home
        </Link>
      </p>
    </AuthLayout>
  );
}
