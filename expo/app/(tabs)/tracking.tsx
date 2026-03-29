import { ChevronLeft, Check, Truck } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

const steps = [
  { id: "confirmed", label: "Commande confirmée", time: "14:32", completed: true },
  { id: "preparing", label: "En préparation", time: "14:45", completed: true },
  { id: "ready", label: "Prête pour livraison", time: "15:20", completed: true },
  { id: "shipped", label: "En cours de livraison", time: "15:45", completed: false, current: true },
  { id: "delivered", label: "Livrée", time: "--:--", completed: false },
];

export default function TrackingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChevronLeft size={24} color={colors.card} />
        <Text style={styles.headerTitle}>Suivi de commande</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Order Card */}
        <View style={styles.orderCard}>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Commande</Text>
            <Text style={styles.orderValue}>#CMD-2024-001</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Date</Text>
            <Text style={styles.orderValue}>29 Mars 2024</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Total</Text>
            <Text style={styles.orderValue}>127.50 DH</Text>
          </View>
        </View>

        {/* Status Stepper */}
        <View style={styles.stepperContainer}>
          {steps.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepLeft}>
                <View
                  style={[
                    styles.stepCircle,
                    step.completed && styles.stepCircleCompleted,
                    step.current && styles.stepCircleCurrent,
                  ]}
                >
                  {step.completed ? (
                    <Check size={16} color={colors.card} />
                  ) : step.current ? (
                    <Truck size={16} color={colors.card} />
                  ) : (
                    <View style={styles.stepCirclePending} />
                  )}
                </View>
                {index < steps.length - 1 && (
                  <View
                    style={[
                      styles.stepLine,
                      step.completed && styles.stepLineCompleted,
                    ]}
                  />
                )}
              </View>
              <View style={styles.stepContent}>
                <Text
                  style={[
                    styles.stepLabel,
                    (step.completed || step.current) && styles.stepLabelActive,
                  ]}
                >
                  {step.label}
                </Text>
                <Text style={styles.stepTime}>{step.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Driver Card */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverAvatarText}>YK</Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>Youssef K</Text>
              <Text style={styles.driverRole}>Livreur</Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Text style={styles.callButtonText}>Appeler</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapText}>Carte de suivi</Text>
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirmer la réception</Text>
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
    backgroundColor: colors.primary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.card,
  },
  scrollView: {
    flex: 1,
  },
  orderCard: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
    gap: spacing.sm,
  },
  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  orderLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  orderValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  stepperContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  stepRow: {
    flexDirection: "row",
    gap: spacing.md,
    minHeight: 70,
  },
  stepLeft: {
    alignItems: "center",
    width: 32,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  stepCircleCompleted: {
    backgroundColor: colors.accent,
  },
  stepCircleCurrent: {
    backgroundColor: colors.primary,
  },
  stepCirclePending: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.muted,
  },
  stepLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  stepLineCompleted: {
    backgroundColor: colors.accent,
  },
  stepContent: {
    flex: 1,
    paddingTop: 4,
  },
  stepLabel: {
    fontSize: 15,
    color: colors.muted,
  },
  stepLabelActive: {
    color: colors.text,
    fontWeight: "600",
  },
  stepTime: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  driverCard: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
  },
  driverHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  driverAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  driverAvatarText: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "600",
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  driverRole: {
    fontSize: 13,
    color: colors.muted,
  },
  callButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  callButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "500",
  },
  mapPlaceholder: {
    height: 120,
    backgroundColor: colors.surface,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  mapText: {
    color: colors.muted,
    fontSize: 14,
  },
  confirmButton: {
    backgroundColor: colors.accent,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: 16,
    alignItems: "center",
  },
  confirmButtonText: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "600",
  },
});
