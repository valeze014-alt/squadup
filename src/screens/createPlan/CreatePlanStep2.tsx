import React from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { colors, spacing, radius } from "../../theme";
import { useCreatePlan, type Visibility } from "./CreatePlanContext";

import { ToggleRow } from "../../components/ToggleRow";
import { TextInputRow } from "../../components/TextInputRow";
import { Chip } from "../../components/Chip";

const VIS: Visibility[] = ["Friends", "FOAF", "Public"];

function safeInt(s: string, fallback: number) {
  const n = parseInt(s, 10);
  return Number.isFinite(n) ? n : fallback;
}

export function CreatePlanStep2({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { draft, updateDraft } = useCreatePlan();

  const payersOk = draft.payersNeeded >= 1;
  const guestsOk = !draft.guestListEnabled || draft.maxGuests >= 0;
  const canContinue = payersOk && guestsOk;

  // Your custom tab bar height
  const TAB_BAR_HEIGHT = 56;
  const bottomSpace = insets.bottom + TAB_BAR_HEIGHT + 24;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? insets.top + 44 : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: spacing.lg,
            paddingBottom: bottomSpace,
            gap: spacing.md,
          }}
        >
          <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: "900" }}>
            Create
          </Text>
          <Text style={{ color: colors.textSecondary }}>Step 2 of 4 • People</Text>

          <TextInputRow
            label="Payers needed"
            value={String(draft.payersNeeded)}
            onChangeText={(v) => updateDraft({ payersNeeded: safeInt(v, 0) })}
            placeholder="6"
            keyboardType="numeric"
          />

          <ToggleRow
            label="Enable guest list"
            helper="Guests are non-payers (e.g., invited to the section)."
            value={draft.guestListEnabled}
            onChange={(v) => updateDraft({ guestListEnabled: v })}
          />

          {draft.guestListEnabled ? (
            <TextInputRow
              label="Max guest spots"
              value={String(draft.maxGuests)}
              onChangeText={(v) => updateDraft({ maxGuests: safeInt(v, 0) })}
              placeholder="5"
              keyboardType="numeric"
            />
          ) : null}

          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Visibility</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {VIS.map((v) => (
                <Chip
                  key={v}
                  label={v === "FOAF" ? "Friends of friends" : v}
                  selected={draft.visibility === v}
                  onPress={() => updateDraft({ visibility: v })}
                />
              ))}
            </View>
          </View>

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
                minHeight: 44,
                justifyContent: "center",
              }}
            >
              <Text style={{ color: colors.textPrimary, fontWeight: "900" }}>Back</Text>
            </Pressable>

            <Pressable
              disabled={!canContinue}
              onPress={() => navigation.navigate("CreatePlanPayments")}
              style={{
                flex: 1,
                backgroundColor: canContinue ? colors.primary : colors.border,
                borderRadius: radius.pill,
                paddingVertical: spacing.md,
                alignItems: "center",
                minHeight: 44,
                justifyContent: "center",
                opacity: canContinue ? 1 : 0.7,
              }}
            >
              <Text style={{ color: colors.primaryText, fontWeight: "900" }}>
                Next: Payments
              </Text>
            </Pressable>
          </View>

          {!canContinue ? (
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>
              Payers needed must be 1 or more.
            </Text>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}