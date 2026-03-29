import { Stack, useRouter } from "expo-router";
import { ChevronLeft, ChevronRight, Shield, Fingerprint, Lock, Smartphone, Eye } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface SecurityOption {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  hasSwitch?: boolean;
  enabled?: boolean;
}

export default function SecurityScreen() {
  const router = useRouter();
  const [options, setOptions] = useState<SecurityOption[]>([
    { id: "1", icon: Fingerprint, title: "Empreinte digitale", subtitle: "Déverrouiller avec Touch ID", hasSwitch: true, enabled: true },
    { id: "2", icon: Lock, title: "Code PIN", subtitle: "Modifier votre code", hasSwitch: false },
    { id: "3", icon: Eye, title: "Masquer le solde", subtitle: "Cacher les montants", hasSwitch: true, enabled: false },
    { id: "4", icon: Smartphone, title: "Appareils connectés", subtitle: "Gérer vos sessions", hasSwitch: false },
  ]);

  const toggleOption = (id: string) => {
    setOptions(options.map(o => o.id === id && o.hasSwitch ? { ...o, enabled: !o.enabled } : o));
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
              <Text style={styles.headerTitle}>Sécurité</Text>
              <View style={{ width: 24 }} />
            </View>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Security Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIconContainer}>
            <Shield size={32} color={colors.card} />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>Votre compte est sécurisé</Text>
            <Text style={styles.statusSubtitle}>Toutes les protections sont actives</Text>
          </View>
        </View>

        {/* Security Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres de sécurité</Text>
          <View style={styles.optionsCard}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.optionItem, index === options.length - 1 && styles.optionItemLast]}
                onPress={() => !option.hasSwitch && null}
              >
                <View style={[styles.optionIconContainer, { backgroundColor: colors.lightTeal }]}>
                  <option.icon size={18} color={colors.primary} />
                </View>
                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                </View>
                {option.hasSwitch ? (
                  <Switch
                    value={option.enabled}
                    onValueChange={() => toggleOption(option.id)}
                    trackColor={{ false: colors.border, true: colors.accent }}
                    thumbColor={colors.card}
                  />
                ) : (
                  <ChevronRight size={20} color={colors.muted} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Password Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mot de passe</Text>
          <TouchableOpacity style={styles.passwordCard}>
            <View style={styles.passwordInfo}>
              <Text style={styles.passwordLabel}>Dernière modification</Text>
              <Text style={styles.passwordDate}>Il y a 3 mois</Text>
            </View>
            <Text style={styles.changePasswordText}>Modifier</Text>
          </TouchableOpacity>
        </View>

        {/* Delete Account */}
        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>Supprimer mon compte</Text>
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
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    margin: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: 16,
    gap: spacing.md,
  },
  statusIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.card,
  },
  statusSubtitle: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.8,
    marginTop: 2,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.muted,
    marginBottom: spacing.md,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  optionsCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  optionItemLast: {
    borderBottomWidth: 0,
  },
  optionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  optionSubtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  passwordCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 16,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  passwordInfo: {
    flex: 1,
  },
  passwordLabel: {
    fontSize: 13,
    color: colors.muted,
  },
  passwordDate: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    marginTop: 2,
  },
  changePasswordText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
  },
  deleteButton: {
    marginTop: spacing['2xl'],
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.error,
  },
});
