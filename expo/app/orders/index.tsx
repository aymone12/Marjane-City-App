import { useRouter } from "expo-router";
import { ChevronLeft, Package, Clock, CheckCircle, XCircle, ChevronRight } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: number;
}

const orders: Order[] = [
  { id: "1", orderNumber: "CMD-2026-4521", date: "29 Mars 2026", total: 245.5, status: "delivered", items: 8 },
  { id: "2", orderNumber: "CMD-2026-4489", date: "28 Mars 2026", total: 128.9, status: "shipped", items: 4 },
  { id: "3", orderNumber: "CMD-2026-4402", date: "25 Mars 2026", total: 89.99, status: "delivered", items: 3 },
  { id: "4", orderNumber: "CMD-2026-4356", date: "22 Mars 2026", total: 312.25, status: "cancelled", items: 12 },
  { id: "5", orderNumber: "CMD-2026-4289", date: "20 Mars 2026", total: 156.75, status: "delivered", items: 6 },
];

const tabs = [
  { id: "all", label: "Tous" },
  { id: "active", label: "En cours" },
  { id: "delivered", label: "Livrées" },
  { id: "cancelled", label: "Annulées" },
];

const getStatusIcon = (status: OrderStatus) => {
  switch (status) {
    case "pending":
      return <Clock size={16} color={colors.muted} />;
    case "processing":
      return <Package size={16} color={colors.primary} />;
    case "shipped":
      return <Package size={16} color={colors.accent} />;
    case "delivered":
      return <CheckCircle size={16} color={colors.success} />;
    case "cancelled":
      return <XCircle size={16} color={colors.error} />;
  }
};

const getStatusLabel = (status: OrderStatus) => {
  switch (status) {
    case "pending":
      return "En attente";
    case "processing":
      return "En préparation";
    case "shipped":
      return "Expédiée";
    case "delivered":
      return "Livrée";
    case "cancelled":
      return "Annulée";
  }
};

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case "pending":
      return colors.muted;
    case "processing":
      return colors.primary;
    case "shipped":
      return colors.accent;
    case "delivered":
      return colors.success;
    case "cancelled":
      return colors.error;
  }
};

export default function OrdersScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return ["pending", "processing", "shipped"].includes(order.status);
    if (activeTab === "delivered") return order.status === "delivered";
    if (activeTab === "cancelled") return order.status === "cancelled";
    return true;
  });

  const renderOrder = ({ item }: { item: Order }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => router.push({ pathname: "/order/[id]", params: { id: item.id } })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderNumber}>{item.orderNumber}</Text>
          <Text style={styles.orderDate}>{item.date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
          {getStatusIcon(item.status)}
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusLabel(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.orderDivider} />

      <View style={styles.orderFooter}>
        <Text style={styles.itemCount}>{item.items} article{item.items > 1 ? "s" : ""}</Text>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>{item.total.toFixed(2)} DH</Text>
        </View>
      </View>

      <ChevronRight size={20} color={colors.muted} style={styles.chevron} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes commandes</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <FlatList
          data={filteredOrders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.ordersList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Package size={64} color={colors.muted} />
          <Text style={styles.emptyTitle}>Aucune commande</Text>
          <Text style={styles.emptySubtitle}>Vous n&apos;avez pas encore de commandes dans cette catégorie</Text>
          <TouchableOpacity 
            style={styles.exploreButton}
            onPress={() => router.push("/(tabs)/catalogue")}
          >
            <Text style={styles.exploreButtonText}>Explorer le catalogue</Text>
          </TouchableOpacity>
        </View>
      )}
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
  tabsContainer: {
    backgroundColor: colors.card,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabs: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
  },
  tabTextActive: {
    color: colors.card,
  },
  ordersList: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  orderCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  orderInfo: {
    flex: 1,
  },
  orderNumber: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  orderDate: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  orderDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemCount: {
    fontSize: 14,
    color: colors.muted,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  totalLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  chevron: {
    position: "absolute",
    right: spacing.md,
    top: "50%",
    marginTop: -10,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginTop: spacing.md,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  exploreButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 12,
  },
  exploreButtonText: {
    color: colors.card,
    fontSize: 15,
    fontWeight: "600",
  },
});
