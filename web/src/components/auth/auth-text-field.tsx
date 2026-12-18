import type { HTMLInputTypeAttribute } from "react";
import type { LucideIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "cn";

type AuthTextFieldProps = {
  id: string;
  label: string;
  Icon: LucideIcon;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  className?: string;
};

export function AuthTextField({
  id,
  label,
  Icon,
  type = "text",
  placeholder,
  autoComplete,
  required = true,
  className,
}: AuthTextFieldProps) {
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
          required={required}
          className={cn("h-10 pl-9", className)}
        />
      </div>
    </div>
  );
}
