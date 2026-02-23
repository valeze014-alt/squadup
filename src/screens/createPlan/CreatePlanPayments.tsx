import React, { useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, spacing, radius } from "../../theme";
import { useCreatePlan, type SplitMode } from "./CreatePlanContext";

import { ToggleRow } from "../../components/ToggleRow";
import { TextInputRow } from "../../components/TextInputRow";
import { Chip } from "../../components/Chip";

const MODES: SplitMode[] = ["Equal", "Percent"];

function safeNumber(s: string, fallback: number) {
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

export function CreatePlanPayments({ navigation }: any) {
  const { draft, updateDraft } = useCreatePlan();

  const percentTotal = useMemo(() => {
    return draft.percentShares.reduce((sum, x) => sum + (Number.isFinite(x.percent) ? x.percent : 0), 0);
  }, [draft.percentShares]);

  const percentOk = Math.abs(percentTotal - 100) <= 1; // tolerance for MVP

  const canContinue = (() => {
    if (!draft.depositRequired) return true;

    if (draft.splitMode === "Equal") {
      return draft.depositPerPayer > 0 && draft.depositDeadlineLabel.trim().length > 0;
    }

    // Percent
    return percentOk && draft.depositDeadlineLabel.trim().length > 0;
  })();

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
        <View style={{ gap: 4 }}>
          <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: "900" }}>
            Create
          </Text>
          <Text style={{ color: colors.textSecondary }}>Step 3 of 4 • Payments</Text>
        </View>

        <ToggleRow
          label="Require down-payment"
          helper="Only approved payers can see payment terms and bill splitting."
          value={draft.depositRequired}
          onChange={(v) => updateDraft({ depositRequired: v })}
        />

        {draft.depositRequired ? (
          <View style={{ gap: spacing.md }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Split mode</Text>

            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {MODES.map((m) => (
                <Chip
                  key={m}
                  label={m === "Equal" ? "Equal split" : "Percent split"}
                  selected={draft.splitMode === m}
                  onPress={() => updateDraft({ splitMode: m })}
                />
              ))}
            </View>

            {draft.splitMode === "Equal" ? (
              <TextInputRow
                label="Down-payment per payer ($)"
                value={String(draft.depositPerPayer)}
                onChangeText={(v) => updateDraft({ depositPerPayer: safeNumber(v, 0) })}
                placeholder="100"
                keyboardType="numeric"
              />
            ) : (
              <View style={{ gap: spacing.sm }}>
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                  Percent shares (total: {percentTotal}%)
                </Text>

                <View
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    borderWidth: 1,
                    borderRadius: radius.md,
                    padding: spacing.md,
                    gap: spacing.sm,
                  }}
                >
                  {draft.percentShares.map((s, idx) => (
                    <View
                      key={`${s.label}_${idx}`}
                      style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
                    >
                      <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>{s.label}</Text>

                      <View style={{ width: 90 }}>
                        <TextInputRow
                          label=""
                          value={String(s.percent)}
                          onChangeText={(v) => {
                            const next = [...draft.percentShares];
                            next[idx] = { ...next[idx], percent: safeNumber(v, 0) };
                            updateDraft({ percentShares: next });
                          }}
                          placeholder="25"
                          keyboardType="numeric"
                        />
                      </View>
                    </View>
                  ))}

                  {!percentOk ? (
                    <Text style={{ color: colors.warning, fontSize: 12 }}>
                      Percent total must be ~100% to continue.
                    </Text>
                  ) : (
                    <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                      Looks good.
                    </Text>
                  )}
                </View>
              </View>
            )}

            <TextInputRow
              label="Down-payment deadline"
              value={draft.depositDeadlineLabel}
              onChangeText={(v) => updateDraft({ depositDeadlineLabel: v })}
              placeholder="Today 9:00 PM"
            />
          </View>
        ) : (
          <View
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: radius.md,
              padding: spacing.md,
            }}
          >
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              Down-payment is off. You can enable it later if flaking becomes an issue.
            </Text>
          </View>
        )}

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
            disabled={!canContinue}
            onPress={() => navigation.navigate("CreatePlanReview")}
            style={{
              flex: 1,
              backgroundColor: canContinue ? colors.primary : colors.border,
              borderRadius: radius.pill,
              paddingVertical: spacing.md,
              alignItems: "center",
              opacity: canContinue ? 1 : 0.7,
            }}
          >
            <Text style={{ color: colors.primaryText, fontWeight: "900" }}>Next: Review</Text>
          </Pressable>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
