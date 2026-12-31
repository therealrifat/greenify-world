"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, LogOut, Mail, Phone, Shield, UserRound } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ImageUpload } from "@/components/upload/image-upload";
import { authClient } from "@/lib/auth-client";
import { profileUpdate } from "@/lib/actions/customer";
 export const formatId = (id: string) => {
  return id.slice(-6).toUpperCase();
};

export type CustomerProfile = {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  role: string;
  banned: boolean;
  phone: string;
  status?: string | null;
  image?: string | null;
};

type CustomerProfileCardProps = {
  profile: CustomerProfile;
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatLabel(value?: string | null) {
  const normalized = value?.trim();
  if (!normalized) return "Unknown";

  return normalized
    .toLowerCase()
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function ProfileField({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-muted/20 p-4">
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 space-y-1">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </p>
        <p className="text-sm font-medium break-words">{value}</p>
      </div>
    </div>
  );
}

export function CustomerProfileCard({ profile }: CustomerProfileCardProps) {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    profile.image ?? null,
  );
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id ?? profile._id;
  const router = useRouter();
  const initial = profile.name.trim().charAt(0).toUpperCase() || "U";
  const status = profile.status?.trim() || "unknown";
  const isActive = status.toLowerCase() === "active";

  const handleLogout = async () => {
    setIsSigningOut(true);

    try {
      await authClient.signOut({ callbackURL: "/login" });
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleUpdateProfile = async () => {
    const payload = {
      userId,
      name,
      phone,
    };

    console.log("Update profile:", payload,"image url",avatarUrl );

    try {
      setIsUpdating(true);
      await profileUpdate(userId, { name, phone });

      toast.success("Profile updated successfully");
      setUpdateOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleImageUploadSuccess = async (imageUrl: string) => {
    setAvatarUrl(imageUrl);

    try {
      await profileUpdate(profile._id, { image: imageUrl });
      router.refresh();
    } catch (error) {
      console.error("Failed to save profile photo:", error);
      setAvatarUrl(profile.image ?? null);
      toast.error("Failed to save profile photo");
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-6 border-b bg-linear-to-r from-primary/10 via-background to-background">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary text-2xl font-semibold text-primary-foreground shadow-sm">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- arbitrary uploaded image URL
                <img
                  src={avatarUrl}
                  alt={`${profile.name}'s profile photo`}
                  className="size-full object-cover"
                />
              ) : (
                initial
              )}
            </div>
            <div className="space-y-1">
              <CardTitle className="text-2xl">{profile.name}</CardTitle>
              <CardDescription className="text-sm">{profile.email}</CardDescription>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="secondary">{formatLabel(profile.role)}</Badge>
                <Badge variant={isActive ? "default" : "outline"}>
                  {formatLabel(status)}
                </Badge>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-background/80 px-4 py-3 text-sm">
            <p className="text-muted-foreground">Account ID</p>
            <p className="font-mono text-xs font-medium">{formatId(profile._id)}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        <div className="space-y-1">
          <h2 className="text-base font-semibold">Personal information</h2>
          <p className="text-sm text-muted-foreground">
            Your account details used across Greenify World.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ProfileField icon={UserRound} label="Name" value={profile.name} />
          <ProfileField icon={Mail} label="Email" value={profile.email} />
          <ProfileField icon={Phone} label="Phone" value={profile.phone} />
          <ProfileField
            icon={CalendarDays}
            label="Member since"
            value={formatDate(profile.createdAt)}
          />
          <ProfileField icon={Shield} label="Role" value={formatLabel(profile.role)} />
          <ProfileField
            icon={Shield}
            label="Status"
            value={formatLabel(status)}
          />
        </div>

        <Separator />
        <div className="space-y-3">
          <div className="space-y-1">
            <h2 className="text-base font-semibold">Profile photo</h2>
            <p className="text-sm text-muted-foreground">
              Upload a new profile picture for your account.
            </p>
          </div>
          <ImageUpload
            label="Profile image"
            value={avatarUrl}
            onUploadSuccess={handleImageUploadSuccess}
          />
        </div>

        <Separator />
      </CardContent>

      <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Dialog open={updateOpen} onOpenChange={setUpdateOpen}>
          <DialogTrigger render={<Button type="button" variant="outline" />}>
            Update profile
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Update profile</DialogTitle>
              <DialogDescription>
                Update your name and phone number.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name">Name</Label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-phone">Phone number</Label>
                <Input
                  id="profile-phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                Cancel
              </DialogClose>
              <Button
                type="button"
                onClick={handleUpdateProfile}
                disabled={isUpdating}
              >
                {isUpdating ? "Saving..." : "Save changes"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button
          type="button"
          variant="destructive"
          onClick={handleLogout}
          disabled={isSigningOut}
        >
          <LogOut />
          {isSigningOut ? "Logging out..." : "Logout"}
        </Button>
      </CardFooter>
    </Card>
  );
}
