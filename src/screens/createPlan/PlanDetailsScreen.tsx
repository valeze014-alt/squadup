import React, { useMemo, useState } from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Image } from "expo-image";

import { colors, spacing, radius, type } from "../../theme";
import { usePlans } from "../../data/PlansContext";
import type { DiscoverCard } from "../../data/mockDiscover";
import { SegmentedTabs } from "../../components/SegmentedTabs";
import { LinearGradient } from "expo-linear-gradient";

const TAB_BAR_HEIGHT = 56;

type Tab = "Details" | "Squad (0/8)" | "Guests (0)";

export function PlanDetailsScreen({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { myPlans } = usePlans();

  const passedCard = (route?.params?.card as DiscoverCard | undefined) ?? undefined;
  const planId = (route?.params?.planId as string | undefined) ?? undefined;

  // If we were passed a card, we use it.
  // If not, we fall back to planId lookup (legacy behavior).
  const detailCard: DiscoverCard | undefined = useMemo(() => {
    if (passedCard) return passedCard;

    if (!planId) return undefined;
    const p = myPlans.find((x) => x.id === planId);
    if (!p) return undefined;

    // Map plan -> DiscoverCard-ish for details rendering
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
  }, [passedCard, planId, myPlans]);

  const [tab, setTab] = useState<Tab>("Details");

  const bottomSpace = insets.bottom + TAB_BAR_HEIGHT + 16;

  const isPromoted = detailCard?.type === "PROMOTER_SECTION";

  const heroUri = detailCard?.coverPhotoUri ?? null;

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: bottomSpace + (isPromoted ? 84 : 0) }}
        >
          {/* Hero */}
          <View style={styles.heroWrap}>
            {heroUri ? (
              <Image
                source={{ uri: heroUri }}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                contentPosition="center"
                transition={180}
                cachePolicy="memory-disk"
              />
            ) : (
              <View style={[StyleSheet.absoluteFill, styles.heroFallback]}>
                <Text style={styles.heroFallbackText}>{detailCard?.imageHint ?? "No cover photo"}</Text>
              </View>
            )}

            {/* Top actions */}
            <View style={[styles.heroTopRow, { paddingTop: insets.top + 6 }]}>
              <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
                <Text style={styles.iconBtnText}>‹</Text>
              </Pressable>

              <Pressable style={styles.iconBtn}>
                <Text style={styles.iconBtnText}>↗︎</Text>
              </Pressable>
            </View>

            {/* Bottom overlay info */}
            <View style={styles.heroBottom}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {detailCard?.type === "LOCAL_EXPERIENCE"
                    ? "Local Experience"
                    : detailCard?.type === "GA_EVENT"
                    ? "General Admission"
                    : "Section"}
                </Text>
              </View>

              <Text style={styles.heroTitle} numberOfLines={1}>
                {detailCard?.title ?? "Plan Details"}
              </Text>

              <Text style={styles.heroSub} numberOfLines={1}>
                {detailCard?.venueOrLocation} • {detailCard?.city}
              </Text>
            </View>

            {/* Readability gradient (bottom only) */}
            <LinearGradient
              pointerEvents="none"
              colors={["transparent", "rgba(5, 8, 20, 0.75)"]}
              style={styles.heroShade}
            />
          </View>

          {/* Tabs */}
          <View style={styles.tabsWrap}>
            <SegmentedTabs<Tab>
              tabs={["Details", "Squad (0/8)", "Guests (0)"]}
              active={tab}
              onChange={setTab}
            />
          </View>

          {/* Content */}
          <View style={styles.content}>
            {tab === "Details" ? (
              <>
                <View style={styles.card}>
                  <Row label="When" value={detailCard?.dateLabel ?? "—"} />
                  <Divider />
                  <Row label="Where" value={`${detailCard?.venueOrLocation ?? "—"}\n${detailCard?.city ?? ""}`} />
                  <Divider />
                  <Row
                    label="Squad Progress"
                    value={`0/8 confirmed`}
                    right={`8 spots left`}
                    showBar
                  />
                </View>

                {detailCard?.description?.trim()?.length ? (
                  <View style={[styles.card, { marginTop: spacing.lg }]}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <Text style={styles.aboutText}>{detailCard.description}</Text>
                  </View>
                ) : null}

                {isPromoted ? (
                  <View style={[styles.card, { marginTop: spacing.lg }]}>
                    <Text style={styles.sectionTitle}>Organized by</Text>
                    <View style={styles.organizerRow}>
                      <View style={styles.avatar} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.organizerName}>Sofia Vega</Text>
                        <Text style={styles.organizerRole}>VIP Concierge • LIV & Story</Text>
                      </View>
                      <Pressable style={styles.viewBtn}>
                        <Text style={styles.viewBtnText}>View</Text>
                      </Pressable>
                    </View>
                  </View>
                ) : null}
              </>
            ) : (
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>{tab}</Text>
                <Text style={styles.muted}>Coming next.</Text>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Sticky CTA (Promoted Sections only) */}
        {isPromoted ? (
          <View style={[styles.stickyCtaWrap, { paddingBottom: insets.bottom + 10 }]}>
            <Pressable style={styles.stickyCtaBtn} onPress={() => {/* open booking flow */}}>
              <Text style={styles.stickyCtaText}>Request to Book</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

function Row({
  label,
  value,
  right,
  showBar,
}: {
  label: string;
  value: string;
  right?: string;
  showBar?: boolean;
}) {
  return (
    <View style={{ gap: 8 }}>
      <View style={styles.rowHeader}>
        <Text style={styles.rowLabel}>{label}</Text>
      </View>

      <View style={styles.rowBody}>
        <Text style={styles.rowValue}>{value}</Text>
        {right ? <Text style={styles.rowRight}>{right}</Text> : null}
      </View>

      {showBar ? (
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },

  heroWrap: {
    height: 240,
    backgroundColor: colors.surface2,
  },
  heroFallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  heroFallbackText: {
    ...type.meta,
    color: colors.textMuted,
  },

  heroTopRow: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    top: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
  },

  heroBottom: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    bottom: 12,
    gap: 6,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: "rgba(248, 250, 252, 0.92)",
  },
  badgeText: {
    color: colors.accentText,
    fontWeight: "900",
    fontSize: 13,
  },
  heroTitle: {
    ...type.h2,
    fontSize: 17,
    lineHeight: 22,
    color: colors.textPrimary,
    fontWeight: "900",
  },
  heroSub: {
    ...type.sub,
    color: colors.textSecondary,
    fontWeight: "700",
  },
  heroShade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 0,
    backgroundColor: "rgba(5, 8, 20, 0.55)",
  },

  tabsWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.lg,
  },

  divider: {
    height: 1,
    backgroundColor: colors.divider,
  },

  rowHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    ...type.sub,
    color: colors.textMuted,
    fontWeight: "700",
  },
  rowBody: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
  },
  rowValue: {
    flex: 1,
    ...type.body,
    color: colors.textPrimary,
    fontWeight: "800",
  },
  rowRight: {
    ...type.body,
    color: colors.textPrimary,
    fontWeight: "800",
  },

  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(148, 163, 184, 0.18)",
    overflow: "hidden",
  },
  progressFill: {
    width: "20%",
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.70)",
  },

  sectionTitle: {
    ...type.h3,
    color: colors.textPrimary,
    fontWeight: "900",
  },
  aboutText: {
    ...type.body,
    color: colors.textSecondary,
  },
  muted: {
    ...type.body,
    color: colors.textMuted,
  },

  organizerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(148, 163, 184, 0.25)",
  },
  organizerName: {
    ...type.body,
    color: colors.textPrimary,
    fontWeight: "900",
  },
  organizerRole: {
    ...type.sub,
    color: colors.textMuted,
  },
  viewBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: "rgba(248, 250, 252, 0.10)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  viewBtnText: {
    ...type.meta,
    color: colors.textPrimary,
    fontWeight: "900",
  },

  stickyCtaWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: 10,
    backgroundColor: "rgba(5, 8, 20, 0.80)",
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  stickyCtaBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    paddingVertical: 16,
    alignItems: "center",
  },
  stickyCtaText: {
    color: colors.primaryText,
    fontWeight: "900",
    fontSize: 16,
  },
});