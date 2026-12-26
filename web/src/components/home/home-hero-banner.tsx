import Image from "next/image";
import { CheckCircle2, MapPin, Recycle, Scale, Truck } from "lucide-react";

export type HomeHeroBannerProps = {
  imageSrc: string;
  imageAlt: string;
};

export function HomeHeroBanner({ imageSrc, imageAlt }: HomeHeroBannerProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl space-y-4 lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-emerald-400/20 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-emerald-950/50 p-2 shadow-2xl shadow-emerald-950/40 backdrop-blur">
        <div className="relative overflow-hidden rounded-[1.5rem]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1600}
            height={1067}
            priority
            className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-emerald-950/85 via-emerald-950/10 to-transparent"
          />

          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-emerald-950/70 px-3 py-1.5 text-xs font-medium text-emerald-50 backdrop-blur">
            <span className="size-2 rounded-full bg-lime-300" />
            Smart waste collection
          </div>

          <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-2 rounded-2xl border border-white/20 bg-emerald-950/75 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium tracking-wide text-emerald-300 uppercase">
                Pickup to recycling
              </p>
              <p className="text-sm font-semibold text-white sm:text-base">
                Every step visible, every item accounted for.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
              <CheckCircle2 className="size-4 text-lime-300" />
              Verified collection
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime-300/20 text-lime-300">
              <Truck className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-emerald-100/80">
                Live status
              </p>
              <p className="text-sm font-semibold text-white">
                Pickup scheduled
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-emerald-100/80">
            <MapPin className="size-3.5 text-lime-300" />
            <span className="truncate">Your area, your time slot</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime-300/20 text-lime-300">
              <Recycle className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-emerald-100/80">
                Recycling impact
              </p>
              <p className="text-sm font-semibold text-white">
                Weighed &amp; recorded
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-emerald-100/80">
            <Scale className="size-3.5 text-lime-300" />
            <span className="truncate">Transparent collection weights</span>
          </div>
        </div>
      </div>
    </div>
  );
}
