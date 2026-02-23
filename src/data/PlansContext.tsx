import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type AppPlan = {
  id: string;
  title: string;
  venue: string;
  city: string;
  dateLabel: string;
  timeLabel: string;
  eventType: string;
  description: string;
  coverPhotoUri: string | null;

  payersNeeded: number;
  guestListEnabled: boolean;
  maxGuests: number;
  visibility: string;

  depositRequired: boolean;
  splitMode: string;
  depositPerPayer: number;

  percentShares: { label: string; percent: number }[];
  depositDeadlineLabel: string;

  matchingEnabled: boolean;
  createdAt: number;
};

type Ctx = {
  myPlans: AppPlan[];
  addMyPlan: (p: AppPlan) => void;
  clearMyPlans: () => void; // optional debug helper
};

const STORAGE_KEY = "squadup_myplans_v1";
const PlansCtx = createContext<Ctx | null>(null);

export function PlansProvider({ children }: { children: React.ReactNode }) {
  const [myPlans, setMyPlans] = useState<AppPlan[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load once
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setMyPlans(JSON.parse(raw));
      } catch (e) {
        // ignore for MVP
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Save whenever changes (after initial load)
  useEffect(() => {
    if (!hydrated) return;
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(myPlans));
      } catch (e) {
        // ignore for MVP
      }
    })();
  }, [myPlans, hydrated]);

  const addMyPlan = (p: AppPlan) => setMyPlans((prev) => [p, ...prev]);
  const clearMyPlans = () => setMyPlans([]);

  const value = useMemo(() => ({ myPlans, addMyPlan, clearMyPlans }), [myPlans]);

  return <PlansCtx.Provider value={value}>{children}</PlansCtx.Provider>;
}

export function usePlans() {
  const ctx = useContext(PlansCtx);
  if (!ctx) throw new Error("usePlans must be used within PlansProvider");
  return ctx;
}
