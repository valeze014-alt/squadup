import React from "react";
import { View, Pressable, StyleSheet, Platform } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";
import { colors } from "../theme"; // <-- adjust path if needed

const TAB_BAR_HEIGHT = 56;

function AnimatedPressable({
  onPress,
  children,
  style,
}: {
  onPress?: () => void;
  children: React.ReactNode;
  style?: any;
}) {
  const pressed = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => {
    const s = pressed.value ? 0.94 : 1;
    return {
      transform: [{ scale: withTiming(s, { duration: 120 }) }],
      opacity: withTiming(pressed.value ? 0.9 : 1, { duration: 120 }),
    };
  });

  return (
    <Animated.View style={animStyle}>
      <Pressable
        onPress={onPress}
        onPressIn={() => (pressed.value = 1)}
        onPressOut={() => (pressed.value = 0)}
        style={style}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

export function PoshTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      <View
        style={[
          styles.bar,
          {
            height: TAB_BAR_HEIGHT + insets.bottom, // bar reaches bottom
            paddingBottom: insets.bottom, // safe area space inside bar
          },
        ]}
      >
        <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={styles.topBorder} />

        <View style={styles.row}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!event.defaultPrevented) {
                navigation.navigate(route.name as never);
              }
            };

            const iconName =
              route.name === "Discover"
                ? ("compass-outline" as const)
                : route.name === "Search"
                ? ("search-outline" as const)
                : route.name === "Create"
                ? ("add" as const)
                : route.name === "Inbox"
                ? ("chatbubble-ellipses-outline" as const)
                : ("person-outline" as const);

            // Center Create button INSIDE the bar (not floating)
            if (route.name === "Create") {
              return (
                <AnimatedPressable
                  key={route.key}
                  onPress={() => navigation.navigate("Create" as never)}
                  style={styles.createBtn}
                >
                  {/* Match icon size to others */}
                  <Ionicons name="add" size={24} color={colors.accentText} />
                </AnimatedPressable>
              );
            }

            return (
              <AnimatedPressable key={route.key} onPress={onPress} style={styles.tabBtn}>
                <Ionicons
                  name={iconName}
                  size={24}
                  color={isFocused ? colors.textPrimary : colors.textMuted}
                />
              </AnimatedPressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0, // flush to bottom
  },

  // Full-width bar (Instagram-like)
  bar: {
    width: "100%",
    backgroundColor: colors.surfaceGlass,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: -8 },
      },
      android: {
        elevation: 18,
      },
    }),
  },

  topBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: colors.divider,
  },

  row: {
    height: TAB_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 10,
  },

  tabBtn: {
    width: 60,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  // White accent create button to match segmented tabs / theme
  createBtn: {
    width: 52,
    height: 44,
    borderRadius: 16,
    backgroundColor: colors.accent, // WHITE
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
});