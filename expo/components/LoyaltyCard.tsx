import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Crown, Wallet, ChevronRight, Sparkles } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated } from "react-native";

import { colors, gradients } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface LoyaltyCardProps {
  balance?: number;
  points?: number;
  tier?: "Bronze" | "Silver" | "Gold" | "Platinum";
  progress?: number;
}

const TIERS = {
  Bronze: { min: 0, color: "#CD7F32", icon: "🥉" },
  Silver: { min: 1000, color: "#C0C0C0", icon: "🥈" },
  Gold: { min: 5000, color: colors.gold, icon: "🥇" },
  Platinum: { min: 10000, color: "#E5E4E2", icon: "💎" },
};

// Animated counter component
function AnimatedPoints({ value }: { value: number }) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: 1500,
      useNativeDriver: false,
    }).start();

    const listener = animatedValue.addListener(({ value: v }) => {
      setDisplayValue(Math.round(v));
    });

    return () => animatedValue.removeListener(listener);
  }, [value, animatedValue]);

  return <Text style={styles.pointsNumber}>{displayValue.toLocaleString()}</Text>;
}

export function LoyaltyCard({ 
  balance = 870.71, 
  points = 2847, 
  tier = "Gold", 
  progress = 65 
}: LoyaltyCardProps) {
  const router = useRouter();
  const tierData = TIERS[tier];
  const nextTier = tier === "Bronze" ? "Silver" : tier === "Silver" ? "Gold" : tier === "Gold" ? "Platinum" : null;
  const pointsToNext = nextTier ? TIERS[nextTier].min - points : 0;

  return (
    <View style={styles.container}>
      {/* Main Loyalty Card - Gold Gradient */}
      <LinearGradient
        colors={gradients.loyalty}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.loyaltyCard}
      >
        {/* Card Pattern Overlay */}
        <View style={styles.cardPattern}>
          <View style={[styles.patternCircle, styles.patternCircle1]} />
          <View style={[styles.patternCircle, styles.patternCircle2]} />
        </View>

        {/* Top Row */}
        <View style={styles.cardHeader}>
          <View style={styles.cardLabelContainer}>
            <Crown size={14} color={colors.card} style={styles.crownIcon} />
            <Text style={styles.cardLabel}>FIDÉLITÉ MARJANE CITY</Text>
          </View>
          <View style={styles.tierBadge}>
            <Text style={styles.tierEmoji}>{tierData.icon}</Text>
            <Text style={styles.tierText}>{tier}</Text>
          </View>
        </View>

        {/* Points Display */}
        <View style={styles.pointsContainer}>
          <AnimatedPoints value={points} />
          <Text style={styles.pointsLabel}>points</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
          {nextTier && (
            <Text style={styles.progressText}>
              {pointsToNext.toLocaleString()} pts pour passer à {nextTier}
            </Text>
          )}
        </View>

        {/* Card Number */}
        <Text style={styles.cardNumber}>**** 2847</Text>
      </LinearGradient>

      {/* Wallet Balance Card - Teal */}
      <LinearGradient
        colors={gradients.wallet}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.walletCard}
      >
        <View style={styles.walletContent}>
          <View>
            <Text style={styles.walletLabel}>Solde portefeuille</Text>
            <Text style={styles.walletAmount}>{balance.toFixed(2).replace(".", ",")} DH</Text>
          </View>
          <TouchableOpacity 
            style={styles.topUpButton}
            onPress={() => router.push("/wallet/topup")}
          >
            <Wallet size={16} color={colors.primary} />
            <Text style={styles.topUpText}>Recharger</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => router.push("/wallet/card")}
        >
          <View style={[styles.actionIcon, { backgroundColor: colors.lightGold }]}>
            <Sparkles size={20} color={colors.gold} />
          </View>
          <Text style={styles.actionText}>Ma carte</Text>
          <Text style={styles.actionSubtext}>Voir QR code</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => router.push("/wallet/history")}
        >
          <View style={[styles.actionIcon, { backgroundColor: colors.lightTeal }]}>
            <Wallet size={20} color={colors.primary} />
          </View>
          <Text style={styles.actionText}>Historique</Text>
          <Text style={styles.actionSubtext}>Transactions</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Items */}
      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push("/wallet/topup")}
        >
          <View style={[styles.menuIconContainer, { backgroundColor: colors.lightTeal }]}>
            <Wallet size={18} color={colors.primary} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuLabel}>Recharger ma carte</Text>
            <Text style={styles.menuSubtext}>Carte bancaire ou espèces</Text>
          </View>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push("/wallet/history")}
        >
          <View style={[styles.menuIconContainer, { backgroundColor: "#FFF3E0" }]}>
            <Text style={styles.historyEmoji}>📊</Text>
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuLabel}>Historique des points</Text>
            <Text style={styles.menuSubtext}>Gains et utilisations</Text>
          </View>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, styles.menuItemLast]}
          onPress={() => router.push("/wallet/card")}
        >
          <View style={[styles.menuIconContainer, { backgroundColor: colors.lightGold }]}>
            <Crown size={18} color={colors.gold} />
          </View>
          <View style={styles.menuTextContainer}>
            <Text style={styles.menuLabel}>Avantages {tier}</Text>
            <Text style={styles.menuSubtext}>Vos réductions exclusives</Text>
          </View>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginTop: -40,
  },
  loyaltyCard: {
    height: 180,
    borderRadius: 20,
    padding: spacing.lg,
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
    overflow: "hidden",
  },
  cardPattern: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  patternCircle: {
    position: "absolute",
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  patternCircle1: {
    width: 150,
    height: 150,
    right: -30,
    top: -30,
  },
  patternCircle2: {
    width: 100,
    height: 100,
    right: 60,
    bottom: -20,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  crownIcon: {
    opacity: 0.9,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.card,
    opacity: 0.9,
    letterSpacing: 0.5,
  },
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  tierEmoji: {
    fontSize: 12,
  },
  tierText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.card,
  },
  pointsContainer: {
    marginTop: spacing.md,
  },
  pointsNumber: {
    fontSize: 42,
    fontWeight: "800",
    color: colors.card,
  },
  pointsLabel: {
    fontSize: 14,
    color: colors.card,
    opacity: 0.8,
    marginTop: -4,
  },
  progressContainer: {
    marginTop: spacing.md,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: colors.card,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 11,
    color: colors.card,
    opacity: 0.9,
    marginTop: 6,
    fontWeight: "500",
  },
  cardNumber: {
    position: "absolute",
    bottom: spacing.lg,
    right: spacing.lg,
    fontSize: 14,
    color: colors.card,
    opacity: 0.7,
    fontWeight: "500",
    letterSpacing: 1,
  },
  walletCard: {
    marginTop: spacing.md,
    height: 90,
    borderRadius: 16,
    padding: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  walletContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  walletLabel: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.8,
  },
  walletAmount: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.card,
    marginTop: 4,
  },
  topUpButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    gap: 6,
  },
  topUpText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    alignItems: "center",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  actionSubtext: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  menuContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  menuTextContainer: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  menuSubtext: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  historyEmoji: {
    fontSize: 18,
  },
});
