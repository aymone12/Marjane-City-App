import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { colors, gradients } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface LoyaltyCardProps {
  points: number;
  tier: string;
  progress: number;
}

export function LoyaltyCard({ points, tier, progress }: LoyaltyCardProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[gradients.loyalty[0], gradients.loyalty[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.card}
      >
        {/* Top Row */}
        <View style={styles.topRow}>
          <Text style={styles.cardLabel}>Fidélité Marjane City</Text>
          <View style={styles.tierBadge}>
            <Text style={styles.tierBadgeText}>🥇 {tier}</Text>
          </View>
        </View>

        {/* Points */}
        <View style={styles.pointsContainer}>
          <Text style={styles.pointsNumber}>{points.toLocaleString()}</Text>
          <Text style={styles.pointsLabel}>points</Text>
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>1 153 pts pour passer à Platine</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginTop: -30,
    marginBottom: spacing.lg,
  },
  card: {
    height: 160,
    borderRadius: 20,
    padding: spacing.lg,
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLabel: {
    fontSize: 12,
    color: colors.card,
    opacity: 0.9,
  },
  tierBadge: {
    backgroundColor: colors.card,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tierBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
  },
  pointsContainer: {
    marginTop: spacing.lg,
  },
  pointsNumber: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.card,
  },
  pointsLabel: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.9,
  },
  progressContainer: {
    marginTop: "auto",
  },
  progressBar: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.card,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 11,
    color: colors.card,
    opacity: 0.9,
  },
});
