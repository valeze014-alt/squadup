// src/screens/DiscoverScreen.tsx

import React, { useMemo, useState } from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";

import { colors, spacing, radius, type, sizes } from "../theme";
import { usePlans } from "../data/PlansContext";

import {
  type CityOption,
  type DateOption,
  type PrimaryTab,
  type PartySubTab,
  type DiscoverCard,
  promotedSections,
  joinableSections,
  gaEvents,
  localExperiences,
} from "../data/mockDiscover";

import { SegmentedTabs } from "../components/SegmentedTabs";
import { DiscoverCardItem } from "../components/DiscoverCard";
import { RequestToBookModal } from "../components/RequestToBookModal";

function mapPlanToDiscoverCard(p: any): DiscoverCard {
  return {
    id: p.id,
    type: "MY_PLAN",
    title: p.title || "(Untitled plan)",
    venueOrLocation: p.venue || "(Venue)",
    city: p.city,
    dateLabel: `${p.dateLabel} • ${p.timeLabel}`,
    description: p.description,
    coverPhotoUri: p.coverPhotoUri,
    subtitle: `${p.eventType} • ${p.visibility} • ${p.payersNeeded} payers`,
    imageHint: "My plan",
    ctaLabel: "Open",
    metaLeft: p.depositRequired ? "Deposit on" : "No deposit",
    metaRight: "Edit",
  };
}

const CITY_OPTIONS: CityOption[] = ["Miami, FL", "Atlanta, GA", "NYC, NY"];
const DATE_OPTIONS: DateOption[] = ["All Dates", "Today", "This Weekend"];

const PRIMARY_TABS: PrimaryTab[] = ["Party", "Local Experiences", "My Plans"];
const PARTY_TABS: PartySubTab[] = ["Book Sections", "Join Sections", "General Admission"];

export function DiscoverScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { myPlans } = usePlans();

  const [city, setCity] = useState<CityOption>("Miami, FL");
  const [date, setDate] = useState<DateOption>("All Dates");

  const [primaryTab, setPrimaryTab] = useState<PrimaryTab>("Party");
  const [partyTab, setPartyTab] = useState<PartySubTab>("Book Sections");

  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<DiscoverCard | null>(null);

  const feed = useMemo(() => {
    let base: DiscoverCard[] = [];

    if (primaryTab === "Party") {
      base =
        partyTab === "Book Sections"
          ? promotedSections
          : partyTab === "Join Sections"
          ? joinableSections
          : gaEvents;
    } else if (primaryTab === "Local Experiences") {
      base = localExperiences;
    } else {
      base = myPlans.map(mapPlanToDiscoverCard);
    }

    // MVP: filter by city only (date later)
    return base.filter((x) => x.city === city);
  }, [primaryTab, partyTab, city, myPlans]);

  // ✅ KEY FIX: add padding for bottom tab bar + safe area so last CTA isn't covered
  const bottomPadding = (sizes?.tabBarHeight ?? 56) + insets.bottom + spacing.lg;

  // Simple cycle behavior (keeps your UI “MVP” without building dropdowns yet)
  const cycleCity = () => {
    const idx = CITY_OPTIONS.indexOf(city);
    setCity(CITY_OPTIONS[(idx + 1) % CITY_OPTIONS.length]);
  };

  const cycleDate = () => {
    const idx = DATE_OPTIONS.indexOf(date);
    setDate(DATE_OPTIONS[(idx + 1) % DATE_OPTIONS.length]);
  };

  const onCardPress = (item: DiscoverCard) => {
    navigation.navigate("PlanDetails", { card: item });
  };

  const onCtaPress = (item: DiscoverCard) => {
    if (item.type === "PROMOTER_SECTION") {
      setSelected(item);
      setModalOpen(true);
      return;
    }
    navigation.navigate("PlanDetails", { card: item });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Discover</Text>
          <Pressable
            style={styles.bell}
            onPress={() => navigation.navigate("PlanDetails", { planId: "notifications" })}
          >
            <Text style={styles.bellText}>🔔</Text>
          </Pressable>
        </View>

        <View style={styles.filters}>
          <Pressable style={styles.filter} onPress={cycleDate}>
            <Text style={styles.filterText} numberOfLines={1}>
              {date}
            </Text>
          </Pressable>
          <Pressable style={styles.filter} onPress={cycleCity}>
            <Text style={styles.filterText} numberOfLines={1}>
              {city}
            </Text>
          </Pressable>
        </View>

        <SegmentedTabs tabs={PRIMARY_TABS} active={primaryTab} onChange={setPrimaryTab} />

        {primaryTab === "Party" && (
          <View style={{ marginTop: spacing.sm }}>
            <SegmentedTabs tabs={PARTY_TABS} active={partyTab} onChange={setPartyTab} />
          </View>
        )}
      </View>

      {/* Feed */}
      <View style={styles.feedWrap}>
        <FlatList
          data={feed}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <DiscoverCardItem
              item={item}
              onPress={() => onCardPress(item)}
              onCta={() => onCtaPress(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: bottomPadding }}
        />
      </View>

      <RequestToBookModal
        visible={modalOpen}
        onClose={() => setModalOpen(false)}
        section={selected}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { ...type.h1, color: colors.textPrimary },

  bell: {
    padding: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceGlass,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bellText: {
    fontSize: 16,
  },

  filters: {
    flexDirection: "row",
    gap: 10,
    marginVertical: spacing.md,
  },
  filter: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceGlass,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  filterText: { ...type.meta, color: colors.textSecondary },

  feedWrap: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
});