"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Leaf, LoaderCircle, Mail } from "lucide-react";
import { toast } from "sonner";

import { AuthTextField } from "@/components/auth/auth-text-field";
import { BrandLogo } from "@/components/brand-logo";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { getDashboardHref } from "@/lib/dashboard";

const EMAIL_FIELD = {
  id: "email",
  label: "Email address",
  type: "email",
  placeholder: "you@example.com",
  autoComplete: "email",
  Icon: Mail,
} as const;

const LoginPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      const payload = {
        email: formData.get("email"),
        password: formData.get("password"),
      };

      const { error } = await authClient.signIn.email({
        email: payload.email as string,
        password: payload.password as string,
        rememberMe: true,
      });

      if (error) {
        toast.error(error.message ?? "Invalid email or password");
        return;
      }

      const { data: session } = await authClient.getSession({
        query: { disableCookieCache: true },
      });

      toast.success("Signed in successfully");
      router.push(getDashboardHref(session?.user?.role));
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Leaf className="size-3.5" />
            Welcome back to Greenify World
          </span>
          <BrandLogo className="mb-3 size-14" priority />
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Sign in to your account
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Continue tracking pickups, rewards, and all your recycling activity
            in one place.
          </p>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="sr-only">
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Sign in to your Greenify World account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <GoogleSignInButton
              mode="sign-in"
              onClick={() => console.log("Google sign-in clicked")}
            />

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                or sign in with email
              </span>
              <Separator className="flex-1" />
            </div>

            <form className="space-y-4" onSubmit={handleLogin}>
              <AuthTextField {...EMAIL_FIELD} />
              <PasswordField placeholder="Enter your password" />

              <Button
                type="submit"
                className="h-10 w-full gap-2"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                Register
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default LoginPage;
