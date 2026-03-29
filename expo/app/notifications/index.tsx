import { Stack, useRouter } from "expo-router";
import { ChevronLeft, Bell, Trash2, Check } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "order" | "promo" | "loyalty";
}

export default function NotificationsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<NotificationSetting[]>([
    { id: "1", title: "Commandes", description: "Statut de vos commandes", enabled: true },
    { id: "2", title: "Promotions", description: "Offres et réductions", enabled: true },
    { id: "3", title: "Fidélité", description: "Points et récompenses", enabled: true },
    { id: "4", title: "Livraison", description: "Mises à jour livraison", enabled: false },
  ]);

  const [notifications] = useState<NotificationItem[]>([
    { id: "1", title: "Commande expédiée", message: "Votre commande #12345 est en route", time: "Il y a 2h", read: false, type: "order" },
    { id: "2", title: "-20% sur les fruits", message: "Profitez de notre promotion du jour", time: "Hier", read: true, type: "promo" },
    { id: "3", title: "Points ajoutés", message: "+150 points ajoutés à votre compte", time: "Il y a 2j", read: true, type: "loyalty" },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(settings.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "order": return "📦";
      case "promo": return "🏷️";
      case "loyalty": return "🎁";
      default: return "🔔";
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          header: () => (
            <View style={styles.header}>
              <TouchableOpacity onPress={() => router.back()}>
                <ChevronLeft size={24} color={colors.text} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Notifications</Text>
              <TouchableOpacity>
                <Check size={24} color={colors.accent} />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          <View style={styles.settingsCard}>
            {settings.map((setting, index) => (
              <View key={setting.id} style={[styles.settingItem, index === settings.length - 1 && styles.settingItemLast]}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>{setting.title}</Text>
                  <Text style={styles.settingDescription}>{setting.description}</Text>
                </View>
                <Switch
                  value={setting.enabled}
                  onValueChange={() => toggleSetting(setting.id)}
                  trackColor={{ false: colors.border, true: colors.accent }}
                  thumbColor={colors.card}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Recent Notifications */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Récentes</Text>
            <TouchableOpacity>
              <Trash2 size={18} color={colors.muted} />
            </TouchableOpacity>
          </View>
          <View style={styles.notificationsCard}>
            {notifications.map((notification, index) => (
              <TouchableOpacity 
                key={notification.id} 
                style={[styles.notificationItem, index === notifications.length - 1 && styles.notificationItemLast]}
              >
                <View style={[styles.notificationIcon, { backgroundColor: notification.read ? colors.surface : colors.lightTeal }]}>
                  <Text style={styles.notificationEmoji}>{getIconForType(notification.type)}</Text>
                </View>
                <View style={styles.notificationContent}>
                  <View style={styles.notificationHeader}>
                    <Text style={[styles.notificationTitle, !notification.read && styles.unreadTitle]}>
                      {notification.title}
                    </Text>
                    <Text style={styles.notificationTime}>{notification.time}</Text>
                  </View>
                  <Text style={styles.notificationMessage} numberOfLines={2}>
                    {notification.message}
                  </Text>
                </View>
                {!notification.read && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Empty State for older notifications */}
        <View style={styles.emptyState}>
          <Bell size={48} color={colors.muted} style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>Pas d&apos;autres notifications</Text>
          <Text style={styles.emptySubtitle}>Vous verrez ici vos anciennes notifications</Text>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
    backgroundColor: colors.card,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  settingsCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  notificationsCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  notificationItemLast: {
    borderBottomWidth: 0,
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationEmoji: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  unreadTitle: {
    fontWeight: "700",
  },
  notificationTime: {
    fontSize: 12,
    color: colors.muted,
  },
  notificationMessage: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginTop: 6,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing['3xl'],
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    marginBottom: spacing.md,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
  },
});
