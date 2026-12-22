"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ServiceArea } from "@/lib/areas";
import type { PickupInformation } from "@/type/customer";

const TIME_SLOTS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
] as const;

type PickupInformationFormProps = {
  value: PickupInformation;
  areas: ServiceArea[];
  onChange: (value: PickupInformation) => void;
  onBack: () => void;
  onNext: () => void;
};

export function PickupInformationForm({
  value,
  areas,
  onChange,
  onBack,
  onNext,
}: PickupInformationFormProps) {
  const areaOptions = areas.map((area) => ({
    value: area._id,
    label: area.name,
  }));

  const canContinue =
    value.address.trim().length > 0 &&
    value.areaId.length > 0 &&
    value.pickupDate.length > 0 &&
    value.timeSlot.length > 0;

  function update(field: keyof PickupInformation, nextValue: string) {
    onChange({ ...value, [field]: nextValue });
  }

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Pickup information</h2>
        <p className="text-sm text-muted-foreground">
          Tell us where and when to collect your materials.
        </p>
      </div>

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pickup-address">Pickup address</Label>
            <Input
              id="pickup-address"
              placeholder="House, street, landmark"
              value={value.address}
              onChange={(event) => update("address", event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="pickup-area">City or area</Label>
            <Select
              items={areaOptions}
              value={value.areaId || null}
              onValueChange={(nextValue) => update("areaId", nextValue ?? "")}
            >
              <SelectTrigger id="pickup-area" className="w-full">
                <SelectValue placeholder="Select an active area" />
              </SelectTrigger>
              <SelectContent>
                {areas.map((area) => (
                  <SelectItem key={area._id} value={area._id}>
                    {area.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pickup-date">Preferred pickup date</Label>
            <Input
              id="pickup-date"
              type="date"
              value={value.pickupDate}
              onChange={(event) => update("pickupDate", event.target.value)}
              required
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pickup-slot">Preferred time slot</Label>
            <Select
              value={value.timeSlot || null}
              onValueChange={(nextValue) => update("timeSlot", nextValue ?? "")}
            >
              <SelectTrigger id="pickup-slot" className="w-full">
                <SelectValue placeholder="Select a time slot" />
              </SelectTrigger>
              <SelectContent>
                {TIME_SLOTS.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="pickup-instructions">
              Additional instructions <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="pickup-instructions"
              placeholder="Gate code, preferred entrance, or anything the collector should know"
              value={value.instructions}
              onChange={(event) => update("instructions", event.target.value)}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!canContinue}>
          Next: Review request
        </Button>
      </div>

      {!canContinue && (
        <p className="text-xs text-muted-foreground">
          Fill in address, area, date, and time slot to continue.
        </p>
      )}
    </section>
  );
}
