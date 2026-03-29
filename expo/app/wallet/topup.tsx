import { useRouter } from "expo-router";
import { ChevronLeft, CreditCard, Banknote, Smartphone } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

const amounts = [50, 100, 200, 500];

export default function TopUpScreen() {
  const router = useRouter();
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer" | "cash">("card");

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recharger ma carte</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Balance */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>Solde actuel</Text>
          <Text style={styles.balanceAmount}>870,71 DH</Text>
        </View>

        {/* Amount Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choisir un montant</Text>
          <View style={styles.amountGrid}>
            {amounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountButton,
                  selectedAmount === amount && !customAmount && styles.amountButtonActive,
                ]}
                onPress={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
              >
                <Text
                  style={[
                    styles.amountText,
                    selectedAmount === amount && !customAmount && styles.amountTextActive,
                  ]}
                >
                  {amount} DH
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Custom Amount */}
          <View style={styles.customAmountContainer}>
            <Text style={styles.customAmountLabel}>Ou saisir un montant</Text>
            <View style={styles.customAmountInput}>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="0"
                value={customAmount}
                onChangeText={setCustomAmount}
                placeholderTextColor={colors.muted}
              />
              <Text style={styles.currency}>DH</Text>
            </View>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mode de paiement</Text>

          <TouchableOpacity
            style={[styles.methodCard, paymentMethod === "card" && styles.methodCardActive]}
            onPress={() => setPaymentMethod("card")}
          >
            <View style={[styles.methodIcon, { backgroundColor: "#E3F2FD" }]}>
              <CreditCard size={24} color="#1976D2" />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodName}>Carte bancaire</Text>
              <Text style={styles.methodDesc}>Visa, Mastercard, CMI</Text>
            </View>
            <View style={[styles.radio, paymentMethod === "card" && styles.radioActive]}>
              {paymentMethod === "card" && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.methodCard, paymentMethod === "transfer" && styles.methodCardActive]}
            onPress={() => setPaymentMethod("transfer")}
          >
            <View style={[styles.methodIcon, { backgroundColor: "#E8F5E9" }]}>
              <Smartphone size={24} color="#2E7D32" />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodName}>Virement bancaire</Text>
              <Text style={styles.methodDesc}>Depuis votre application bancaire</Text>
            </View>
            <View style={[styles.radio, paymentMethod === "transfer" && styles.radioActive]}>
              {paymentMethod === "transfer" && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.methodCard, paymentMethod === "cash" && styles.methodCardActive]}
            onPress={() => setPaymentMethod("cash")}
          >
            <View style={[styles.methodIcon, { backgroundColor: "#FFF3E0" }]}>
              <Banknote size={24} color="#F57C00" />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodName}>Espèces</Text>
              <Text style={styles.methodDesc}>En magasin Marjane City</Text>
            </View>
            <View style={[styles.radio, paymentMethod === "cash" && styles.radioActive]}>
              {paymentMethod === "cash" && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Montant à recharger</Text>
            <Text style={styles.summaryValue}>{finalAmount.toFixed(2)} DH</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Frais de recharge</Text>
            <Text style={styles.summaryValue}>0,00 DH</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryTotal]}>
            <Text style={styles.totalLabel}>Total à payer</Text>
            <Text style={styles.totalValue}>{finalAmount.toFixed(2)} DH</Text>
          </View>
        </View>

        {/* Bottom spacer */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirmer le rechargement</Text>
        </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  balanceSection: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    alignItems: "center",
  },
  balanceLabel: {
    fontSize: 14,
    color: colors.card,
    opacity: 0.8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.card,
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.md,
  },
  amountGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  amountButton: {
    flex: 1,
    minWidth: 70,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.border,
  },
  amountButtonActive: {
    borderColor: colors.accent,
    backgroundColor: colors.lightGreen,
  },
  amountText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  amountTextActive: {
    color: colors.accent,
  },
  customAmountContainer: {
    marginTop: spacing.lg,
  },
  customAmountLabel: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: spacing.sm,
  },
  customAmountInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: 24,
    fontWeight: "600",
    color: colors.text,
  },
  currency: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.muted,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  methodCardActive: {
    borderColor: colors.accent,
    backgroundColor: colors.lightGreen,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  methodInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  methodName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  methodDesc: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  radioActive: {
    borderColor: colors.accent,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  summaryCard: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  summaryTotal: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  confirmButton: {
    backgroundColor: colors.accent,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmButtonText: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "600",
  },
});
