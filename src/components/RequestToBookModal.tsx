import React, { useState } from "react";
import { Modal, View, Text, Pressable, TextInput, Alert } from "react-native";
import { colors, spacing, radius } from "../theme";
import type { DiscoverCard } from "../data/mockDiscover";

export function RequestToBookModal({
  visible,
  onClose,
  section,
}: {
  visible: boolean;
  onClose: () => void;
  section: DiscoverCard | null;
}) {
  const [message, setMessage] = useState("");

  if (!section) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.55)" }}>
        <View
          style={{
            backgroundColor: colors.surface,
            borderTopLeftRadius: radius.lg,
            borderTopRightRadius: radius.lg,
            borderColor: colors.border,
            borderWidth: 1,
            padding: spacing.lg,
            gap: spacing.md,
          }}
        >
          <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: "900" }}>
            Request to Book
          </Text>

          <Text style={{ color: colors.textSecondary }}>
            {section.title}
          </Text>

          <View style={{ gap: 6 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Optional note to promoter</Text>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="e.g., It’s my birthday, can we get the best view?"
              placeholderTextColor={colors.textMuted}
              style={{
                minHeight: 44,
                backgroundColor: colors.background,
                borderRadius: radius.md,
                borderWidth: 1,
                borderColor: colors.border,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
                color: colors.textPrimary,
              }}
            />
          </View>

          <View style={{ flexDirection: "row", gap: spacing.md }}>
            <Pressable
              onPress={onClose}
              style={{
                flex: 1,
                backgroundColor: colors.background,
                borderRadius: radius.pill,
                borderWidth: 1,
                borderColor: colors.border,
                paddingVertical: spacing.sm,
                alignItems: "center",
              }}
            >
              <Text style={{ color: colors.textPrimary, fontWeight: "900" }}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                onClose();
                Alert.alert("Request sent", "A promoter will review your booking request.");
                setMessage("");
              }}
              style={{
                flex: 1,
                backgroundColor: colors.primary,
                borderRadius: radius.pill,
                paddingVertical: spacing.sm,
                alignItems: "center",
              }}
            >
              <Text style={{ color: colors.primaryText, fontWeight: "900" }}>Send request</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
