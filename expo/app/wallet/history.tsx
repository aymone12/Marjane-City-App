import { useRouter } from "expo-router";
import { ChevronLeft, ArrowUpRight, ArrowDownLeft, ShoppingBag, Gift, RotateCcw } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface Transaction {
  id: string;
  type: "credit" | "debit" | "refund";
  title: string;
  subtitle: string;
  amount: number;
  date: string;
  icon: "topup" | "purchase" | "gift" | "refund";
}

const transactions: Transaction[] = [
  { id: "1", type: "debit", title: "Achat en magasin", subtitle: "Marjane City - Casablanca", amount: -245.5, date: "Aujourd'hui, 14:30", icon: "purchase" },
  { id: "2", type: "credit", title: "Recharge par carte", subtitle: "**** 4242", amount: 500, date: "Hier, 09:15", icon: "topup" },
  { id: "3", type: "debit", title: "Achat en ligne", subtitle: "Commande #CMD-4521", amount: -128.9, date: "28 Mars 2026", icon: "purchase" },
  { id: "4", type: "credit", title: "Bon d'achat reçu", subtitle: "De Ahmed S.", amount: 100, date: "25 Mars 2026", icon: "gift" },
  { id: "5", type: "refund", title: "Remboursement", subtitle: "Annulation commande #CMD-4489", amount: 89.99, date: "22 Mars 2026", icon: "refund" },
  { id: "6", type: "debit", title: "Achat en magasin", subtitle: "Marjane City - Rabat", amount: -312.25, date: "20 Mars 2026", icon: "purchase" },
  { id: "7", type: "credit", title: "Recharge espèces", subtitle: "Caisse Marjane City", amount: 200, date: "15 Mars 2026", icon: "topup" },
];

const getIcon = (iconType: Transaction["icon"]) => {
  switch (iconType) {
    case "topup":
      return <ArrowDownLeft size={20} color={colors.accent} />;
    case "purchase":
      return <ShoppingBag size={20} color={colors.promo} />;
    case "gift":
      return <Gift size={20} color={colors.gold} />;
    case "refund":
      return <RotateCcw size={20} color={colors.primary} />;
    default:
      return <ArrowUpRight size={20} color={colors.text} />;
  }
};

const getIconBg = (iconType: Transaction["icon"]) => {
  switch (iconType) {
    case "topup":
      return colors.lightGreen;
    case "purchase":
      return "#FFEBEE";
    case "gift":
      return colors.lightGold;
    case "refund":
      return colors.lightTeal;
    default:
      return colors.surface;
  }
};

export default function HistoryScreen() {
  const router = useRouter();

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <TouchableOpacity style={styles.transactionItem}>
      <View style={[styles.iconContainer, { backgroundColor: getIconBg(item.icon) }]}>
        {getIcon(item.icon)}
      </View>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>{item.title}</Text>
        <Text style={styles.transactionSubtitle}>{item.subtitle}</Text>
      </View>
      <View style={styles.transactionRight}>
        <Text style={[styles.transactionAmount, item.amount > 0 ? styles.amountPositive : styles.amountNegative]}>
          {item.amount > 0 ? "+" : ""}{item.amount.toFixed(2)} DH
        </Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Historique</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Solde disponible</Text>
        <Text style={styles.balanceAmount}>870,71 DH</Text>
        <View style={styles.balanceActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/wallet/topup")}>
            <View style={styles.actionIcon}>
              <ArrowDownLeft size={20} color={colors.card} />
            </View>
            <Text style={styles.actionText}>Recharger</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Gift size={20} color={colors.card} />
            </View>
            <Text style={styles.actionText}>Offrir</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Transactions List */}
      <View style={styles.transactionsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transactions récentes</Text>
          <TouchableOpacity>
            <Text style={styles.filterText}>Filtrer</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={transactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.transactionsList}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
    backgroundColor: colors.primary,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.card,
  },
  balanceCard: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  balanceLabel: {
    fontSize: 14,
    color: colors.card,
    opacity: 0.8,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.card,
    marginTop: spacing.xs,
  },
  balanceActions: {
    flexDirection: "row",
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    gap: spacing.sm,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.card,
  },
  transactionsSection: {
    flex: 1,
    backgroundColor: colors.card,
    marginTop: spacing.md,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  filterText: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: "500",
  },
  transactionsList: {
    paddingHorizontal: spacing.lg,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  transactionInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  transactionTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
  },
  transactionSubtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  transactionRight: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 15,
    fontWeight: "600",
  },
  amountPositive: {
    color: colors.accent,
  },
  amountNegative: {
    color: colors.text,
  },
  transactionDate: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
});
