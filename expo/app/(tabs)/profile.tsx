import { ShoppingBag, CreditCard, MapPin, Bell, HelpCircle, ChevronRight, Wallet, Gift, FileText, Shield, Globe, LogOut, Crown } from "lucide-react-native";
import { useRouter } from "expo-router";
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { LoyaltyCard } from "@/components/LoyaltyCard";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  badge?: string;
  route: string;
}

const mainMenuItems: MenuItem[] = [
  { icon: ShoppingBag, label: "Mes commandes", sublabel: "2 en cours", badge: "2", route: "/orders" },
  { icon: Wallet, label: "Mon portefeuille", sublabel: "870,71 DH", route: "/wallet/history" },
  { icon: Gift, label: "Ma carte fidélité", sublabel: "2 847 points Or", route: "/wallet/card" },
  { icon: MapPin, label: "Adresses de livraison", sublabel: "2 adresses", route: "/addresses" },
  { icon: CreditCard, label: "Moyens de paiement", sublabel: "2 cartes", route: "/wallet/topup" },
  { icon: FileText, label: "Mes factures", route: "/orders" },
];

const settingsMenuItems: MenuItem[] = [
  { icon: Bell, label: "Notifications", route: "/notifications" },
  { icon: Globe, label: "Langue", sublabel: "Français", route: "/language" },
  { icon: Shield, label: "Sécurité", sublabel: "Activée", route: "/security" },
  { icon: HelpCircle, label: "Aide & Support", route: "/help" },
];

export default function ProfileScreen() {
  const router = useRouter();

  const handleMenuPress = (route: string) => {
    if (route) {
      router.push(route as any);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Déconnexion",
      "Êtes-vous sûr de vouloir vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Déconnecter", style: "destructive", onPress: () => router.replace("/login") }
      ]
    );
  };

  const MenuItemComponent = ({ item, isLast }: { item: MenuItem; isLast?: boolean }) => (
    <TouchableOpacity 
      style={[styles.menuItem, isLast && styles.menuItemLast]}
      onPress={() => handleMenuPress(item.route)}
      activeOpacity={0.7}
    >
      <View style={styles.menuIconContainer}>
        <item.icon size={20} color={colors.primary} strokeWidth={2} />
      </View>
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuLabel}>{item.label}</Text>
        {item.sublabel && <Text style={styles.menuSublabel}>{item.sublabel}</Text>}
      </View>
      {item.badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      )}
      <ChevronRight size={20} color={colors.muted} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AS</Text>
            <View style={styles.verifiedBadge}>
              <Crown size={10} color={colors.gold} />
            </View>
          </View>
          <View style={styles.userTextContainer}>
            <Text style={styles.userName}>Ahmed S.</Text>
            <View style={styles.tierBadge}>
              <Crown size={12} color={colors.gold} />
              <Text style={styles.tierText}>Membre Or</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Modifier</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Loyalty Card Component */}
        <LoyaltyCard balance={870.71} points={2847} tier="Gold" progress={65} />

        {/* Main Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mon compte</Text>
          <View style={styles.menuContainer}>
            {mainMenuItems.map((item, index) => (
              <MenuItemComponent 
                key={item.label} 
                item={item} 
                isLast={index === mainMenuItems.length - 1} 
              />
            ))}
          </View>
        </View>

        {/* Settings Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          <View style={styles.menuContainer}>
            {settingsMenuItems.map((item, index) => (
              <MenuItemComponent 
                key={item.label} 
                item={item} 
                isLast={index === settingsMenuItems.length - 1} 
              />
            ))}
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error} />
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>Marjane City</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
        </View>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
  },
  verifiedBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.primary,
  },
  userTextContainer: {
    gap: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.card,
  },
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(249, 168, 37, 0.2)",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
    alignSelf: "flex-start",
  },
  tierText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.gold,
  },
  editButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.card,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  menuContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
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
    borderRadius: 12,
    backgroundColor: colors.lightTeal,
    justifyContent: "center",
    alignItems: "center",
  },
  menuTextContainer: {
    flex: 1,
    gap: 2,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  menuSublabel: {
    fontSize: 13,
    color: colors.muted,
  },
  badge: {
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: spacing.xs,
  },
  badgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "800",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderRadius: 16,
    gap: spacing.sm,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.error,
  },
  appInfo: {
    alignItems: "center",
    paddingVertical: spacing['2xl'],
  },
  appName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  appVersion: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
});
