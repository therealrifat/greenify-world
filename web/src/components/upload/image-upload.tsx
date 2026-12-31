"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type ImageUploadProps = {
  maxSizeMB?: number;
  accept?: string;
  label?: string;
  value?: string | null;
  onUploadSuccess?: (imageUrl: string) => void;
};

type CloudinaryUploadResponse = {
  secure_url?: string;
  url?: string;
  error?: { message?: string };
};

const DEFAULT_ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
const DEFAULT_ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export function ImageUpload({
  maxSizeMB = 2,
  accept = DEFAULT_ACCEPT,
  label = "Upload image",
  value,
  onUploadSuccess,
}: ImageUploadProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const validateFile = (selected: File) => {
    if (!DEFAULT_ALLOWED_TYPES.has(selected.type)) {
      return "Please select a valid image file (JPG, PNG, WEBP, or GIF).";
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (selected.size > maxBytes) {
      return `Image size must be ${maxSizeMB}MB or less.`;
    }

    return null;
  };

  const uploadImage = async (selected: File) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !uploadPreset) {
      const message = "Image upload is not configured.";
      setError(message);
      toast.error(message);
      console.error(
        "Missing NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME or NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET",
      );
      return;
    }

    const formData = new FormData();
    formData.append("file", selected);
    formData.append("upload_preset", uploadPreset);

    try {
      setIsUploading(true);
      setError(null);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result = (await response.json()) as CloudinaryUploadResponse;
      if (!response.ok || !result?.secure_url) {
        throw new Error(result?.error?.message || "Image upload failed.");
      }

      console.log("Cloudinary upload success:", result);
      const imageUrl = result.secure_url;
      console.log("Image URL:", imageUrl);
      setImageUrl(imageUrl);
      onUploadSuccess?.(imageUrl);

      toast.success("Image uploaded successfully");
    } catch (uploadError) {
      const message =
        uploadError instanceof Error
          ? uploadError.message
          : "Image upload failed.";
      console.error("Cloudinary upload error:", uploadError);
      setError(message);
      toast.error(message);
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    setError(null);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (!selected) return;

    const validationError = validateFile(selected);
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      event.target.value = "";
      return;
    }

    setPreviewUrl(URL.createObjectURL(selected));
    void uploadImage(selected);
  };

  const displayImage = value ?? imageUrl ?? previewUrl;

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        disabled={isUploading}
        className="hidden"
        aria-label={label}
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
        >
          {isUploading ? <LoaderCircle className="animate-spin" /> : <Upload />}
          {isUploading ? "Uploading..." : label}
          {displayImage && !isUploading ? (
            // eslint-disable-next-line @next/next/no-img-element -- local blob preview or arbitrary uploaded URL
            <img
              src={displayImage}
              alt="Uploaded image"
              className="size-5 rounded object-cover"
            />
          ) : null}
        </Button>

        <p className="text-xs text-muted-foreground">
          JPG, PNG, WEBP or GIF. Max {maxSizeMB}MB.
        </p>
      </div>

      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
