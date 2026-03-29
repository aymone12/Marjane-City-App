import { ShoppingBag, CreditCard, MapPin, Bell, HelpCircle, ChevronRight, Wallet, Gift, FileText, Shield, Globe } from "lucide-react-native";
import { useRouter } from "expo-router";
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { LoyaltyCard } from "@/components/LoyaltyCard";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  badge?: string;
  route: string;
}

const menuItems: MenuItem[] = [
  { icon: ShoppingBag, label: "Mes commandes", badge: "2", route: "/orders" },
  { icon: Wallet, label: "Mon portefeuille", route: "/wallet/history" },
  { icon: Gift, label: "Ma carte fidélité", route: "/wallet/card" },
  { icon: MapPin, label: "Adresses de livraison", route: "/addresses" },
  { icon: CreditCard, label: "Moyens de paiement", route: "/wallet/topup" },
  { icon: FileText, label: "Mes factures", route: "/orders" },
  { icon: Bell, label: "Notifications", route: "" },
  { icon: Globe, label: "Langue", route: "" },
  { icon: Shield, label: "Sécurité", route: "" },
  { icon: HelpCircle, label: "Aide & Support", route: "" },
];

export default function ProfileScreen() {
  const router = useRouter();

  const handleMenuPress = (route: string) => {
    if (route) {
      router.push(route as any);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View>
            <Text style={styles.userName}>Ahmed S.</Text>
            <Text style={styles.userEmail}>ahmed@email.com</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Loyalty Card */}
        <LoyaltyCard balance={870.71} points={2847} tier="Or" progress={65} />

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity 
              key={item.label} 
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.route)}
            >
              <View style={styles.menuIconContainer}>
                <item.icon size={20} color={colors.primary} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              <ChevronRight size={20} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.xl,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.primary,
  },
  userName: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.card,
  },
  userEmail: {
    fontSize: 14,
    color: colors.card,
    opacity: 0.8,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  menuContainer: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
  badge: {
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: spacing.xs,
  },
  badgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "600",
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  logoutText: {
    color: colors.error,
    fontSize: 15,
    fontWeight: "500",
  },
});
