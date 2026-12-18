"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  LockKeyhole,
  Mail,
  Phone,
  Recycle,
  User,
} from "lucide-react";

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const FORM_FIELDS = [
  {
    id: "fullName",
    label: "Full name",
    type: "text",
    placeholder: "John Doe",
    autoComplete: "name",
    Icon: User,
  },
  {
    id: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
    Icon: Mail,
  },
  {
    id: "phoneNumber",
    label: "Phone number",
    type: "tel",
    placeholder: "+1 555 000 0000",
    autoComplete: "tel",
    Icon: Phone,
  },
] as const;

function TextField({ id, label, type, placeholder, autoComplete, Icon }: (typeof FORM_FIELDS)[number]) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="h-10 pl-9"
          required
        />
      </div>
    </div>
  );
}

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      password: formData.get("password"),
    };

    console.log("Register form data:", payload);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Leaf className="size-3.5" />
            Join the Greenify World community
          </span>
          <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Recycle className="size-6" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Start your greener journey
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Create an account to track pickups, earn rewards, and manage all your recycling activity in one place.
          </p>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="sr-only">
            <CardTitle>Register</CardTitle>
            <CardDescription>Create a Greenify World account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <GoogleSignInButton
              mode="sign-up"
              onClick={() => console.log("Google sign-up clicked")}
            />

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                or register with email
              </span>
              <Separator className="flex-1" />
            </div>

            <form className="space-y-4" onSubmit={handleRegister}>
              {FORM_FIELDS.map((field) => (
                <TextField key={field.id} {...field} />
              ))}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    className="h-10 pr-10 pl-9"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="h-10 w-full gap-2">
                Create account
                <ArrowRight className="size-4" />
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default RegisterPage;
