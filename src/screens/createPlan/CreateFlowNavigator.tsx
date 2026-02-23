import React, { useCallback, useRef } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFocusEffect, useNavigationState } from "@react-navigation/native";

import { CreatePlanProvider, useCreatePlan } from "./CreatePlanContext";
import { CreatePlanStep1 } from "./CreatePlanStep1";
import { CreatePlanStep2 } from "./CreatePlanStep2";
import { CreatePlanPayments } from "./CreatePlanPayments";
import { CreatePlanReview } from "./CreatePlanReview";

export type CreateFlowStackParamList = {
  CreatePlanStep1: undefined;
  CreatePlanStep2: undefined;
  CreatePlanPayments: undefined;
  CreatePlanReview: undefined;
};

const Stack = createNativeStackNavigator<CreateFlowStackParamList>();

export function CreateFlowNavigator() {
  return (
    <CreatePlanProvider>
      <CreateFlowInner />
    </CreatePlanProvider>
  );
}

function CreateFlowInner() {
  const { resetDraft } = useCreatePlan();

  // Get current route name inside this stack
  const currentRouteName = useNavigationState((state) => state?.routes?.[state.index]?.name);

  // prevent repeated resets while staying on same focus
  const didResetThisFocus = useRef(false);

  useFocusEffect(
    useCallback(() => {
      didResetThisFocus.current = false;

      // Only reset when the stack is focused AND we're on Step 1
      if (currentRouteName === "CreatePlanStep1" && !didResetThisFocus.current) {
        resetDraft();
        didResetThisFocus.current = true;
      }

      return () => {
        // when leaving Create tab/stack
        didResetThisFocus.current = false;
      };
    }, [currentRouteName, resetDraft])
  );

  return (
    <Stack.Navigator
      initialRouteName="CreatePlanStep1"
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#0F172A" },
        headerTintColor: "#E2E8F0",
        headerTitleStyle: { fontWeight: "800" },
        contentStyle: { backgroundColor: "#020617" },
      }}
    >
      <Stack.Screen name="CreatePlanStep1" component={CreatePlanStep1} options={{ title: "Create" }} />
      <Stack.Screen name="CreatePlanStep2" component={CreatePlanStep2} options={{ title: "People" }} />
      <Stack.Screen name="CreatePlanPayments" component={CreatePlanPayments} options={{ title: "Payments" }} />
      <Stack.Screen name="CreatePlanReview" component={CreatePlanReview} options={{ title: "Review" }} />
    </Stack.Navigator>
  );
}
