import React from "react";
import { View, Text, Switch } from "react-native";
import { colors, spacing } from "../theme";

type Props = {
  label: string;
  helper?: string;
  value: boolean;
  onChange: (v: boolean) => void;
};

export function ToggleRow({ label, helper, value, onChange }: Props) {
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 12,
        padding: spacing.md,
        gap: 6,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>{label}</Text>

        <Switch
          value={value}
          onValueChange={onChange}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>

      {helper ? (
        <Text style={{ color: colors.textMuted, fontSize: 12 }}>{helper}</Text>
      ) : null}
    </View>
  );
}
