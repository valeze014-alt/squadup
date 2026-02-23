import React from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { colors, spacing, radius } from "../theme";

type Props<T extends string> = {
  tabs: readonly T[];
  active: T;
  onChange: (t: T) => void;
};

export function SegmentedTabs<T extends string>({
  tabs,
  active,
  onChange,
}: Props<T>) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = tab === active;

          return (
            <Pressable
              key={tab}
              onPress={() => onChange(tab)}
              style={[
                styles.tab,
                isActive ? styles.tabActive : styles.tabInactive,
              ]}
            >
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  isActive ? styles.labelActive : styles.labelInactive,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
  },

  scrollContent: {
    flexDirection: "row",
    gap: 8,
    paddingRight: 6,
  },

  tab: {
    paddingHorizontal: 14,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  tabActive: {
    backgroundColor: colors.accent, // WHITE
  },

  tabInactive: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.divider,
  },

  label: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.2,
  },

  labelActive: {
    color: colors.accentText, // dark text on white
  },

  labelInactive: {
    color: colors.textSecondary,
  },
});