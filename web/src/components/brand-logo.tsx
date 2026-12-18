import Image from "next/image";
import { cn } from "cn";

const LOGO_SRC = "/img/logo.png";
const LOGO_WIDTH = 538;
const LOGO_HEIGHT = 522;

export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Greenify World logo"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={cn("object-contain", className)}
    />
  );
}
