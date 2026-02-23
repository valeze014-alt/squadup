import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";

import { colors, spacing, radius } from "../../theme";
import { useCreatePlan } from "./CreatePlanContext";
import { usePlans } from "../../data/PlansContext";
import { ToggleRow } from "../../components/ToggleRow";

import { ROUTES } from "../../navigation/routes";
import { navigateToTab } from "../../navigation/navHelpers";

export function CreatePlanReview({ navigation }: any) {
  const { draft, updateDraft, resetDraft } = useCreatePlan();
  const { addMyPlan } = usePlans();

  const onCreate = () => {
    const id = `plan_${Date.now()}`;

    addMyPlan({
      id,
      title: draft.title,
      venue: draft.venue,
      city: draft.city,
      dateLabel: draft.dateLabel,
      timeLabel: draft.timeLabel,
      eventType: draft.eventType,
      description: draft.description ?? "",
      coverPhotoUri: draft.coverPhotoUri ?? null,



      payersNeeded: draft.payersNeeded,
      guestListEnabled: draft.guestListEnabled,
      maxGuests: draft.maxGuests,
      visibility: draft.visibility,

      depositRequired: draft.depositRequired,
      splitMode: draft.splitMode,
      depositPerPayer: draft.depositPerPayer,
      percentShares: draft.percentShares,
      depositDeadlineLabel: draft.depositDeadlineLabel,

      matchingEnabled: draft.matchingEnabled,
      createdAt: Date.now(),
    });

    Alert.alert("Plan created", "Your plan has been added to My Plans.");

    resetDraft();

    // jump back to main tabs & Discover
    navigateToTab(navigation, ROUTES.TABS.DISCOVER);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
        <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: "900" }}>
          Review
        </Text>
        <Text style={{ color: colors.textSecondary }}>Step 4 of 4</Text>

        {/* Summary card */}
        <View
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: radius.lg,
            padding: spacing.md,
            gap: spacing.sm,
          }}
        >
          <Text style={{ color: colors.textPrimary, fontWeight: "900", fontSize: 16 }}>
            {draft.title || "(Untitled plan)"}
          </Text>

          <Text style={{ color: colors.textSecondary }}>
            {draft.eventType} • {draft.venue || "(Venue)"} • {draft.city}
          </Text>

          <Text style={{ color: colors.textSecondary }}>
            {draft.dateLabel} • {draft.timeLabel}
          </Text>

          {draft.description?.trim()?.length ? (
          <>
          <View style={{ height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm }} />
          <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>Description</Text>
          <Text style={{ color: colors.textSecondary }}>{draft.description}</Text>
          </>
          ) : null}


          <View style={{ height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm }} />

          <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>People</Text>
          <Text style={{ color: colors.textSecondary }}>Payers needed: {draft.payersNeeded}</Text>
          <Text style={{ color: colors.textSecondary }}>
            Guest list: {draft.guestListEnabled ? `On (max ${draft.maxGuests})` : "Off"}
          </Text>
          <Text style={{ color: colors.textSecondary }}>Visibility: {draft.visibility}</Text>

          <View style={{ height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm }} />

          <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>Payments</Text>

          {!draft.depositRequired ? (
            <Text style={{ color: colors.textSecondary }}>No deposit required</Text>
          ) : draft.splitMode === "Equal" ? (
            <Text style={{ color: colors.textSecondary }}>
              Deposit: ${draft.depositPerPayer}/payer • Due: {draft.depositDeadlineLabel}
            </Text>
          ) : (
            <View style={{ gap: 6 }}>
              <Text style={{ color: colors.textSecondary }}>
                Deposit: Percent split • Due: {draft.depositDeadlineLabel}
              </Text>

              <View style={{ gap: 4 }}>
                {draft.percentShares.map((s, idx) => (
                  <Text key={`${s.label}_${idx}`} style={{ color: colors.textSecondary }}>
                    {s.label}: {s.percent}%
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>

        <ToggleRow
          label="Enable Matching"
          helper="Suggest people/groups who might be down for this plan."
          value={draft.matchingEnabled}
          onChange={(v) => updateDraft({ matchingEnabled: v })}
        />

        <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.lg }}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              flex: 1,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: radius.pill,
              paddingVertical: spacing.md,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.textPrimary, fontWeight: "900" }}>Back</Text>
          </Pressable>

          <Pressable
            onPress={onCreate}
            style={{
              flex: 1,
              backgroundColor: colors.primary,
              borderRadius: radius.pill,
              paddingVertical: spacing.md,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.primaryText, fontWeight: "900" }}>Create</Text>
          </Pressable>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
