"use client";

import { createContext, useContext, useMemo, useState } from "react";

import { getCollectionRowKey } from "@/lib/collection-recording";
import type { PickupItemPayload } from "@/type/customer";

type CollectionRecordingContextValue = {
  isRecording: boolean;
  actualWeights: Record<string, string>;
  startRecording: (items: PickupItemPayload[]) => void;
  cancelRecording: () => void;
  setActualWeight: (rowKey: string, value: string) => void;
};

const CollectionRecordingContext =
  createContext<CollectionRecordingContextValue | null>(null);

type CollectionRecordingProviderProps = {
  enabled?: boolean;
  children: React.ReactNode;
};

export function CollectionRecordingProvider({
  enabled = false,
  children,
}: CollectionRecordingProviderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [actualWeights, setActualWeights] = useState<Record<string, string>>({});

  const value = useMemo<CollectionRecordingContextValue>(
    () => ({
      isRecording: enabled && isRecording,
      actualWeights,
      startRecording: (items) => {
        const initialWeights: Record<string, string> = {};
        items.forEach((item, index) => {
          initialWeights[getCollectionRowKey(item.categoryId, index)] =
            item.actualWeightKg === null ? "" : String(item.actualWeightKg);
        });
        setActualWeights(initialWeights);
        setIsRecording(true);
      },
      cancelRecording: () => {
        setActualWeights({});
        setIsRecording(false);
      },
      setActualWeight: (rowKey, nextValue) => {
        setActualWeights((current) => ({ ...current, [rowKey]: nextValue }));
      },
    }),
    [enabled, isRecording, actualWeights],
  );

  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <CollectionRecordingContext.Provider value={value}>
      {children}
    </CollectionRecordingContext.Provider>
  );
}

export function useCollectionRecording() {
  return useContext(CollectionRecordingContext);
}
