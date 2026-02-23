import React, { createContext, useContext, useMemo, useState } from "react";

export type EventType = "Section" | "Local Experience";
export type Visibility = "Friends" | "FOAF" | "Public";
export type SplitMode = "Equal" | "Percent";

export type PercentShare = {
  label: string;
  percent: number;
};

export type CreatePlanDraft = {
  // Step 1
  eventType: EventType;
  title: string;
  venue: string;
  city: string;
  dateLabel: string;
  timeLabel: string;
  description: string;
  coverPhotoUri: string | null;

  // Step 2
  payersNeeded: number;
  guestListEnabled: boolean;
  maxGuests: number;
  visibility: Visibility;

  // Step 3
  depositRequired: boolean;
  splitMode: SplitMode;
  depositPerPayer: number;
  percentShares: PercentShare[];
  depositDeadlineLabel: string;

  // Step 4
  matchingEnabled: boolean;
};

export const defaultDraft: CreatePlanDraft = {
  eventType: "Section",
  title: "",
  venue: "",
  city: "Miami, FL",
  dateLabel: "Tonight",
  timeLabel: "11:30 PM",
  description: "",
  coverPhotoUri: null,

  payersNeeded: 6,
  guestListEnabled: true,
  maxGuests: 5,
  visibility: "Friends",

  depositRequired: true,
  splitMode: "Equal",
  depositPerPayer: 100,
  percentShares: [
    { label: "Host", percent: 25 },
    { label: "Payer 2", percent: 25 },
    { label: "Payer 3", percent: 25 },
    { label: "Others", percent: 25 },
  ],
  depositDeadlineLabel: "Today 9:00 PM",

  matchingEnabled: true,
};

type Ctx = {
  draft: CreatePlanDraft;
  updateDraft: (partial: Partial<CreatePlanDraft>) => void;
  resetDraft: () => void;
};

const CreatePlanCtx = createContext<Ctx | null>(null);

export function CreatePlanProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<CreatePlanDraft>(defaultDraft);

  const updateDraft = (partial: Partial<CreatePlanDraft>) => {
    setDraft((prev) => ({ ...prev, ...partial }));
  };

  const resetDraft = () => setDraft(defaultDraft);

  const value = useMemo(() => ({ draft, updateDraft, resetDraft }), [draft]);

  return <CreatePlanCtx.Provider value={value}>{children}</CreatePlanCtx.Provider>;
}

export function useCreatePlan() {
  const ctx = useContext(CreatePlanCtx);
  if (!ctx) throw new Error("useCreatePlan must be used within a CreatePlanProvider");
  return ctx;
}
