import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft, Clock, CheckCircle, Truck, Phone, MapPin } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface OrderStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  current: boolean;
  time?: string;
}

const orderSteps: OrderStep[] = [
  {
    id: "1",
    title: "Commande reçue",
    description: "Votre commande a été confirmée",
    completed: true,
    current: false,
    time: "28 Mars, 10:30",
  },
  {
    id: "2",
    title: "En préparation",
    description: "Nous préparons votre commande",
    completed: true,
    current: false,
    time: "28 Mars, 11:15",
  },
  {
    id: "3",
    title: "Expédiée",
    description: "Votre commande est en route",
    completed: true,
    current: true,
    time: "28 Mars, 14:00",
  },
  {
    id: "4",
    title: "Livrée",
    description: "Commande livrée avec succès",
    completed: false,
    current: false,
  },
];

const orderItems = [
  { id: "1", name: "Lait entier UHT 1L", quantity: 2, price: 12.5 },
  { id: "2", name: "Pain de mie complet", quantity: 1, price: 18.9 },
  { id: "3", name: "Œufs frais x12", quantity: 1, price: 35.0 },
];

export default function OrderTrackingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Suivi de commande</Text>
          <Text style={styles.headerSubtitle}>#{id}</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Truck size={24} color={colors.accent} />
            <View style={styles.statusInfo}>
              <Text style={styles.statusTitle}>En cours de livraison</Text>
              <Text style={styles.statusDesc}>Arrivée estimée: 15:30 - 16:00</Text>
            </View>
          </View>
        </View>

        {/* Tracking Steps */}
        <View style={styles.trackingSection}>
          <Text style={styles.sectionTitle}>Statut de la commande</Text>
          <View style={styles.stepsContainer}>
            {orderSteps.map((step, index) => (
              <View key={step.id} style={styles.step}>
                <View style={styles.stepLeft}>
                  <View
                    style={[
                      styles.stepCircle,
                      step.completed && styles.stepCircleCompleted,
                      step.current && styles.stepCircleCurrent,
                    ]}
                  >
                    {step.completed ? (
                      <CheckCircle size={16} color={colors.card} />
                    ) : step.current ? (
                      <Truck size={16} color={colors.card} />
                    ) : (
                      <Clock size={16} color={colors.muted} />
                    )}
                  </View>
                  {index < orderSteps.length - 1 && (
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
                      styles.stepTitle,
                      (step.completed || step.current) && styles.stepTitleActive,
                    ]}
                  >
                    {step.title}
                  </Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                  {step.time && <Text style={styles.stepTime}>{step.time}</Text>}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Driver Info */}
        <View style={styles.driverCard}>
          <Text style={styles.sectionTitle}>Votre livreur</Text>
          <View style={styles.driverInfo}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverAvatarText}>YK</Text>
            </View>
            <View style={styles.driverDetails}>
              <Text style={styles.driverName}>Youssef K.</Text>
              <View style={styles.driverRating}>
                <Text style={styles.ratingText}>⭐ 4.9 (128 avis)</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Phone size={20} color={colors.card} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.orderCard}>
          <Text style={styles.sectionTitle}>Détails de la commande</Text>
          {orderItems.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <View style={styles.itemQuantity}>
                <Text style={styles.quantityText}>{item.quantity}x</Text>
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>
                {(item.price * item.quantity).toFixed(2)} DH
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>128.90 DH</Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.addressCard}>
          <Text style={styles.sectionTitle}>Adresse de livraison</Text>
          <View style={styles.addressRow}>
            <MapPin size={20} color={colors.primary} />
            <View style={styles.addressText}>
              <Text style={styles.addressTitle}>Domicile</Text>
              <Text style={styles.addressDetail}>123 Avenue Mohammed V, Apt 4</Text>
              <Text style={styles.addressCity}>Casablanca</Text>
            </View>
          </View>
        </View>

        {/* Bottom spacer */}
        <View style={{ height: 40 }} />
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerCenter: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.card,
  },
  headerSubtitle: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.8,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  statusCard: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  statusHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: spacing.md,
    borderRadius: 12,
  },
  statusInfo: {
    marginLeft: spacing.md,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.card,
  },
  statusDesc: {
    fontSize: 13,
    color: colors.card,
    opacity: 0.8,
    marginTop: 2,
  },
  trackingSection: {
    backgroundColor: colors.card,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.md,
  },
  stepsContainer: {
    gap: 0,
  },
  step: {
    flexDirection: "row",
  },
  stepLeft: {
    alignItems: "center",
    width: 40,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.border,
  },
  stepCircleCompleted: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  stepCircleCurrent: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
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
    paddingLeft: spacing.md,
    paddingBottom: spacing.lg,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.muted,
  },
  stepTitleActive: {
    color: colors.text,
    fontWeight: "600",
  },
  stepDescription: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  stepTime: {
    fontSize: 12,
    color: colors.accent,
    marginTop: 4,
  },
  driverCard: {
    backgroundColor: colors.card,
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  driverInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  driverAvatarText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.card,
  },
  driverDetails: {
    flex: 1,
    marginLeft: spacing.md,
  },
  driverName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  driverRating: {
    marginTop: 2,
  },
  ratingText: {
    fontSize: 13,
    color: colors.muted,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  orderCard: {
    backgroundColor: colors.card,
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  orderItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  itemQuantity: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  addressCard: {
    backgroundColor: colors.card,
    marginTop: spacing.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  addressText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  addressTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  addressDetail: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
  addressCity: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
});
