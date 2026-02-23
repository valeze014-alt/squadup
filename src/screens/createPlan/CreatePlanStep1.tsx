import React from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Image,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

import { colors, spacing, radius } from "../../theme";
import { useCreatePlan, type EventType } from "./CreatePlanContext";
import { Chip } from "../../components/Chip";
import { TextInputRow } from "../../components/TextInputRow";

const TYPES: EventType[] = ["Section", "Local Experience"];

export function CreatePlanStep1({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { draft, updateDraft } = useCreatePlan();

  const canContinue =
    draft.title.trim().length >= 3 &&
    draft.venue.trim().length >= 2 &&
    draft.city.trim().length >= 2;

  const pickCoverPhoto = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission needed",
          "Please allow photo library access to upload a cover photo."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.9,
      });

      if (!result.canceled && result.assets?.[0]?.uri) {
        updateDraft({ coverPhotoUri: result.assets[0].uri });
      }
    } catch (e) {
      Alert.alert("Error", "Could not open photo library. Try again.");
    }
  };

  const removeCoverPhoto = () => updateDraft({ coverPhotoUri: null });

  // Your tab bar is ~56 tall. Add a little extra breathing room.
  const TAB_BAR_HEIGHT = 56;
  const bottomSpace = insets.bottom + TAB_BAR_HEIGHT + 24;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        // If you have a custom header, increase this. This works well for most.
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
          <Text style={{ color: colors.textSecondary }}>Step 1 of 4 • Basics</Text>

          {/* Cover photo */}
          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Cover photo</Text>

            {draft.coverPhotoUri ? (
              <View style={{ gap: 10 }}>
                <Image
                  source={{ uri: draft.coverPhotoUri }}
                  style={{
                    width: "100%",
                    height: 180,
                    borderRadius: radius.lg,
                    backgroundColor: colors.divider,
                  }}
                  resizeMode="cover"
                />

                <View style={{ flexDirection: "row", gap: spacing.md }}>
                  <Pressable
                    onPress={pickCoverPhoto}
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
                    <Text style={{ color: colors.textPrimary, fontWeight: "900" }}>
                      Change
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={removeCoverPhoto}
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
                    <Text style={{ color: colors.danger, fontWeight: "900" }}>
                      Remove
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable
                onPress={pickCoverPhoto}
                style={{
                  height: 120,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: colors.border,
                  backgroundColor: colors.surface,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: colors.textSecondary, fontWeight: "800" }}>
                  + Upload cover photo
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>
                  (Optional for MVP)
                </Text>
              </Pressable>
            )}
          </View>

          {/* Plan type */}
          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Plan type</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {TYPES.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  selected={draft.eventType === t}
                  onPress={() => updateDraft({ eventType: t })}
                />
              ))}
            </View>
          </View>

          {/* Basics */}
          <TextInputRow
            label="Title"
            value={draft.title}
            onChangeText={(v) => updateDraft({ title: v })}
            placeholder="Birthday section at LIV"
          />

          <TextInputRow
            label={draft.eventType === "Section" ? "Club / Venue" : "Location"}
            value={draft.venue}
            onChangeText={(v) => updateDraft({ venue: v })}
            placeholder={draft.eventType === "Section" ? "LIV Nightclub" : "Star Island Marina"}
          />

          <TextInputRow
            label="City"
            value={draft.city}
            onChangeText={(v) => updateDraft({ city: v })}
            placeholder="Miami, FL"
          />

          <View style={{ flexDirection: "row", gap: spacing.md }}>
            <View style={{ flex: 1 }}>
              <TextInputRow
                label="Date"
                value={draft.dateLabel}
                onChangeText={(v) => updateDraft({ dateLabel: v })}
                placeholder="Tonight"
              />
            </View>
            <View style={{ flex: 1 }}>
              <TextInputRow
                label="Time"
                value={draft.timeLabel}
                onChangeText={(v) => updateDraft({ timeLabel: v })}
                placeholder="11:30 PM"
              />
            </View>
          </View>

          {/* Description */}
          <View style={{ gap: 6 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Description</Text>
            <TextInput
              value={draft.description}
              onChangeText={(v) => updateDraft({ description: v })}
              placeholder="Add details like vibe, dress code, arrival time, what’s included..."
              placeholderTextColor={colors.textMuted}
              multiline
              textAlignVertical="top"
              style={{
                minHeight: 130,
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderWidth: 1,
                borderRadius: radius.md,
                paddingHorizontal: spacing.md,
                paddingTop: 12,
                paddingBottom: 12,
                color: colors.textPrimary,
                fontSize: 14,
                lineHeight: 20,
              }}
            />
          </View>

          {/* Next */}
          <Pressable
            disabled={!canContinue}
            onPress={() => navigation.navigate("CreatePlanStep2")}
            style={{
              marginTop: spacing.lg,
              backgroundColor: canContinue ? colors.primary : colors.border,
              borderRadius: radius.pill,
              paddingVertical: spacing.md,
              alignItems: "center",
              opacity: canContinue ? 1 : 0.7,
            }}
          >
            <Text style={{ color: colors.primaryText, fontWeight: "900" }}>
              Next: People
            </Text>
          </Pressable>

          {!canContinue ? (
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>
              Add a title, venue, and city to continue.
            </Text>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}