import "react-native-gesture-handler";
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable } from "react-native";

import { DiscoverScreen } from "./src/screens/DiscoverScreen";
import { CreateFlowNavigator } from "./src/screens/createPlan/CreateFlowNavigator";
import { SearchScreen } from "./src/screens/SearchScreen";
import { InboxScreen } from "./src/screens/InboxScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";

import { PlansProvider } from "./src/data/PlansContext";
import { PlanDetailsScreen } from "./src/screens/createPlan/PlanDetailsScreen";
import { PoshTabBar } from "./src/navigation/PoshTabBar";


/**
 * Types
 */
type AccountType = "user" | "promoter";

type RootStackParamList = {
  Auth: undefined;
  UserApp: undefined;
  PromoterApp: undefined;
  PlanDetails: { planId: string } | undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const UserTab = createBottomTabNavigator();
const PromoterTab = createBottomTabNavigator();

/**
 * Simple placeholder screen
 */
function PlaceholderScreen({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }} edges={["top"]}>
      <View style={{ flex: 1, padding: 20, gap: 12 }}>
        <Text style={{ color: "#E2E8F0", fontSize: 24, fontWeight: "800" }}>{title}</Text>
        <Text style={{ color: "#94A3B8", fontSize: 14 }}>
          {subtitle ?? "Placeholder screen."}
        </Text>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

/**
 * Auth screen (role picker)
 */
function AuthRolePicker({ onSelect }: { onSelect: (t: AccountType) => void }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#020617" }} edges={["top"]}>
      <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 12 }}>
        <Text style={{ color: "#E2E8F0", fontSize: 28, fontWeight: "900" }}>SquadUp</Text>
        <Text style={{ color: "#94A3B8" }}>
          Choose an account type (temporary). We’ll connect this to real auth later.
        </Text>

        <Pressable
          onPress={() => onSelect("user")}
          style={{
            marginTop: 14,
            backgroundColor: "#22C55E",
            borderRadius: 999,
            paddingVertical: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#0B1220", fontWeight: "900" }}>Continue as User</Text>
        </Pressable>

        <Pressable
          onPress={() => onSelect("promoter")}
          style={{
            marginTop: 10,
            backgroundColor: "#0F172A",
            borderColor: "#1F2937",
            borderWidth: 1,
            borderRadius: 999,
            paddingVertical: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#E2E8F0", fontWeight: "900" }}>Continue as Promoter</Text>
        </Pressable>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

/**
 * USER TABS
 */
function UserTabs() {
  return (
    <UserTab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <PoshTabBar {...props} />}
    >
      <UserTab.Screen name="Discover" component={DiscoverScreen} />
      <UserTab.Screen name="Search" component={SearchScreen} />
      <UserTab.Screen name="Create" component={CreateFlowNavigator} />
      <UserTab.Screen name="Inbox" component={InboxScreen} />
      <UserTab.Screen name="Profile" component={ProfileScreen} />
    </UserTab.Navigator>
  );
}

/**
 * PROMOTER TABS (placeholder)
 */
function PromoterTabs() {
  return (
    <PromoterTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0F172A", borderTopColor: "#1F2937" },
        tabBarActiveTintColor: "#22C55E",
        tabBarInactiveTintColor: "#94A3B8",
      }}
    >
      <PromoterTab.Screen
        name="Discover"
        children={() => (
          <PlaceholderScreen
            title="Promoter Home"
            subtitle="Promoter dashboard: plans/sections, requests, manage squad + guest list."
          />
        )}
      />
      <PromoterTab.Screen
        name="Search"
        children={() => (
          <PlaceholderScreen title="Promoter Search" subtitle="Search plans, admins, guests, venues." />
        )}
      />
      <PromoterTab.Screen
        name="Create"
        children={() => (
          <PlaceholderScreen title="Create Section Plan" subtitle="Promoter creates section plans." />
        )}
      />
      <PromoterTab.Screen
        name="Inbox"
        children={() => (
          <PlaceholderScreen title="Promoter Inbox" subtitle="Booking requests, admin messages." />
        )}
      />
      <PromoterTab.Screen
        name="Profile"
        children={() => (
          <PlaceholderScreen title="Promoter Profile" subtitle="Verification + history + promoted clubs." />
        )}
      />
    </PromoterTab.Navigator>
  );
}

/**
 * Root App
 */
export default function App() {
  const [accountType, setAccountType] = useState<AccountType | null>(null);

  return (
    <SafeAreaProvider>
      <PlansProvider>
        <NavigationContainer>
          <RootStack.Navigator>
            <RootStack.Screen name="Auth" options={{ headerShown: false }}>
              {({ navigation }) => (
                <AuthRolePicker
                  onSelect={(t) => {
                    setAccountType(t);
                    navigation.replace(t === "user" ? "UserApp" : "PromoterApp");
                  }}
                />
              )}
            </RootStack.Screen>

            <RootStack.Screen name="UserApp" component={UserTabs} options={{ headerShown: false }} />
            <RootStack.Screen name="PromoterApp" component={PromoterTabs} options={{ headerShown: false }} />

            <RootStack.Screen
              name="PlanDetails"
              component={PlanDetailsScreen}
              options={{ title: "Details" }}
            />
          </RootStack.Navigator>
        </NavigationContainer>
      </PlansProvider>
    </SafeAreaProvider>
  );
}
