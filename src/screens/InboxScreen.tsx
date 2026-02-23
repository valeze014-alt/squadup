import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "react-native";
import { colors, spacing } from "../theme";

export function InboxScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <View style={{ flex: 1, padding: spacing.lg, gap: spacing.md }}>
        <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight: "900" }}>Inbox</Text>
        <Text style={{ color: colors.textSecondary }}>
          Placeholder. Next: booking requests, join requests, messages, notifications.
        </Text>
      </View>
    </SafeAreaView>
  );
}
