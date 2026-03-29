import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Gift, CreditCard, Wallet, ChevronRight } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface LoyaltyCardProps {
  balance?: number;
  points?: number;
  tier?: string;
  progress?: number;
}

export function LoyaltyCard({ 
  balance = 870.71, 
  points: _points = 2847, 
  tier: _tier = "Or", 
  progress: _progress = 65 
}: LoyaltyCardProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Pink Balance Card */}
      <LinearGradient
        colors={["#E91E63", "#C2185B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.balanceCard}
      >
        {/* Top Row - Label + Icon */}
        <View style={styles.balanceHeader}>
          <View style={styles.balanceLabelRow}>
            <Text style={styles.balanceLabel}>Mon solde disponible</Text>
            <TouchableOpacity style={styles.infoButton}>
              <Text style={styles.infoIcon}>ⓘ</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Amount */}
        <Text style={styles.balanceAmount}>{balance.toFixed(2).replace(".", ",")} DH</Text>

        {/* Gift Button */}
        <TouchableOpacity style={styles.giftButton}>
          <Gift size={16} color={colors.card} />
          <Text style={styles.giftButtonText}>Offrir un bon d&apos;achat</Text>
          <CreditCard size={16} color={colors.card} />
        </TouchableOpacity>

        {/* Card Decoration */}
        <View style={styles.cardDecoration}>
          <Text style={styles.cardEmoji}>💳</Text>
        </View>
      </LinearGradient>

      {/* Mes avantages Section */}
      <View style={styles.advantagesSection}>
        <Text style={styles.advantagesTitle}>Mes avantages</Text>
        <View style={styles.advantagesRow}>
          <View style={styles.advantageCard}>
            <View style={[styles.advantageIcon, { backgroundColor: "#E8F5E9" }]}>
              <Text style={styles.advantageEmoji}>🎁</Text>
              <View style={styles.advantageBadge}>
                <Text style={styles.advantageBadgeText}>-10</Text>
              </View>
            </View>
            <Text style={styles.advantageText}>
              10% d&apos;économies sur tous les produits de filière exclusive...
            </Text>
          </View>
          <View style={styles.advantageCard}>
            <View style={[styles.advantageIcon, { backgroundColor: "#FFF3E0" }]}>
              <Text style={styles.advantageEmoji}>🎁</Text>
              <View style={[styles.advantageBadge, { backgroundColor: "#FF9800" }]}>
                <Text style={styles.advantageBadgeText}>-20</Text>
              </View>
            </View>
            <Text style={styles.advantageText}>
              10% à 20% d&apos;économies sur des centaines de produits...
            </Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/wallet/topup")}>
          <View style={styles.menuIconContainer}>
            <CreditCard size={20} color={colors.primary} />
          </View>
          <Text style={styles.menuLabel}>Recharger ma carte</Text>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/wallet/history")}>
          <View style={styles.menuIconContainer}>
            <Wallet size={20} color={colors.primary} />
          </View>
          <Text style={styles.menuLabel}>Historique de mon solde</Text>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/wallet/card")}>
          <View style={styles.menuIconContainer}>
            <CreditCard size={20} color={colors.primary} />
          </View>
          <Text style={styles.menuLabel}>Visualiser ma carte Marjane</Text>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuIconContainer}>
            <Text style={styles.smsIcon}>💬</Text>
          </View>
          <Text style={styles.menuLabel}>Recevoir mon code PIN par SMS</Text>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.menuItemLast]}>
          <View style={styles.menuIconContainer}>
            <Text style={styles.phoneIcon}>📞</Text>
          </View>
          <Text style={styles.menuLabel}>Changer mon numéro de téléphone</Text>
          <ChevronRight size={20} color={colors.muted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginTop: -30,
  },
  balanceCard: {
    height: 160,
    borderRadius: 16,
    padding: spacing.lg,
    shadowColor: "#E91E63",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    overflow: "hidden",
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  balanceLabel: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.9,
  },
  infoButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  infoIcon: {
    fontSize: 10,
    color: colors.card,
    fontWeight: "600",
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.card,
    marginTop: spacing.sm,
  },
  giftButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  giftButtonText: {
    fontSize: 13,
    color: colors.card,
    fontWeight: "500",
  },
  cardDecoration: {
    position: "absolute",
    right: -10,
    top: 20,
    opacity: 0.3,
  },
  cardEmoji: {
    fontSize: 80,
  },
  advantagesSection: {
    marginTop: spacing.lg,
  },
  advantagesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.md,
  },
  advantagesRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  advantageCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  advantageIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.sm,
    position: "relative",
  },
  advantageEmoji: {
    fontSize: 24,
  },
  advantageBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#4CAF50",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.card,
  },
  advantageBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.card,
  },
  advantageText: {
    fontSize: 12,
    color: colors.text,
    lineHeight: 18,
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
    elevation: 2,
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightTeal,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  smsIcon: {
    fontSize: 18,
  },
  phoneIcon: {
    fontSize: 18,
  },
});
