import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { colors, spacing, radius, type } from "../theme";

export type DiscoverCard = {
  id: string;
  type:
    | "PROMOTER_SECTION"
    | "USER_SECTION"
    | "GA_EVENT"
    | "LOCAL_EXPERIENCE"
    | "MY_PLAN";

  title: string;
  venueOrLocation: string;
  city: string;
  dateLabel: string;
  subtitle?: string;

  description?: string;
  coverPhotoUri?: string | null;

  imageHint?: string;
  ctaLabel?: string;

  metaLeft?: string;
  metaRight?: string;
};

type Props = {
  item: DiscoverCard;
  onPress: () => void;
  onCta?: () => void;
};

const IMAGE_HEIGHT = 220; // taller reduces "cover" crop while keeping Posh-style

export function DiscoverCardItem({ item, onPress, onCta }: Props) {
  const hasImage = !!item.coverPhotoUri;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      {/* Image */}
      <View style={styles.media}>
        {hasImage ? (
          <Image
            source={{ uri: item.coverPhotoUri! }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="center"
            transition={180}
            // Better perceived quality from camera roll / remote URLs:
            cachePolicy="memory-disk"
            allowDownscaling={false}
            // If you ever pass local asset IDs or require(), expo-image handles it too.
          />
        ) : (
          <View style={styles.mediaFallback}>
            <Text style={styles.mediaHint}>
              {item.imageHint ?? "No cover photo"}
            </Text>
          </View>
        )}

        {/* Bottom fade to make text below feel more premium */}
      </View>

      {/* Content */}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>

        <Text style={styles.metaLine} numberOfLines={1}>
          {item.venueOrLocation} • {item.city}
        </Text>

        <Text style={styles.date} numberOfLines={1}>
          {item.dateLabel}
        </Text>

        {item.subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {item.subtitle}
          </Text>
        ) : null}

        {item.description ? (
          <Text style={styles.desc} numberOfLines={2}>
            {item.description}
          </Text>
        ) : null}

        {(item.metaLeft || item.metaRight || item.ctaLabel) && (
          <View style={styles.footer}>
            <Text style={styles.footerMeta} numberOfLines={1}>
              {item.metaLeft}
            </Text>

            {item.ctaLabel && onCta ? (
              <Pressable onPress={onCta} style={styles.cta}>
                <Text style={styles.ctaText} numberOfLines={1}>
                  {item.ctaLabel}
                </Text>
              </Pressable>
            ) : (
              <Text style={styles.footerMeta} numberOfLines={1}>
                {item.metaRight}
              </Text>
            )}
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: "hidden",
  },

  media: {
    height: IMAGE_HEIGHT,
    backgroundColor: colors.surface2,
  },
  mediaFallback: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  mediaHint: {
    color: colors.textMuted,
    ...type.meta,
  },

  // This is a "fake gradient" using stacked transparency (simple + performant)
  mediaOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 90,
    backgroundColor: "rgba(5, 8, 20, 0.55)",
  },

  body: {
    padding: spacing.md,
    gap: 6,
  },

  title: {
    color: colors.textPrimary,
    ...type.h2,
  },
  metaLine: {
    color: colors.textSecondary,
    ...type.sub,
  },
  date: {
    color: colors.textMuted,
    ...type.meta,
  },
  subtitle: {
    color: colors.textSecondary,
    ...type.sub,
    marginTop: 2,
  },
  desc: {
    color: colors.textSecondary,
    ...type.body,
    marginTop: 4,
  },

  footer: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  footerMeta: {
    flex: 1,
    color: colors.textMuted,
    ...type.meta,
  },

  cta: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    minHeight: 36,
    justifyContent: "center",
  },
  ctaText: {
    color: colors.primaryText,
    ...type.meta,
    fontWeight: "900",
  },
});