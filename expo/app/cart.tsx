import { useRouter } from "expo-router";
import { ChevronLeft, Trash2, Minus, Plus, ChevronDown } from "lucide-react-native";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockProducts } from "@/mocks/data";

const deliveryModes = [
  { id: "express", icon: "⚡", name: "Express", desc: "25-35 min", price: 15 },
  { id: "scheduled", icon: "📅", name: "Programmée", desc: "Choisir un créneau", price: 10 },
  { id: "pickup", icon: "🏪", name: "Retrait en magasin", desc: "Gratuit", price: 0 },
];

export default function CartScreen() {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState("express");
  const [showTVA, setShowTVA] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  const cartItems = [
    { product: mockProducts[0], quantity: 2 },
    { product: mockProducts[1], quantity: 1 },
    { product: mockProducts[3], quantity: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.product.prix_promo || item.product.prix_ttc;
    return sum + price * item.quantity;
  }, 0);

  const deliveryPrice = deliveryModes.find((m) => m.id === selectedMode)?.price || 0;
  const total = subtotal + deliveryPrice;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mon Panier</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        <View style={styles.itemsContainer}>
          {cartItems.map((item, _index) => (
            <View key={item.product.id} style={styles.cartItem}>
              <View style={styles.itemImage}>
                <Text style={{ fontSize: 32 }}>🥦</Text>
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>
                  {item.product.designation}
                </Text>
                <Text style={styles.itemBrand}>{item.product.marque || "Marjane"}</Text>
                <Text style={styles.itemPrice}>
                  {(item.product.prix_promo || item.product.prix_ttc).toFixed(2)} DH
                </Text>
              </View>
              <View style={styles.itemActions}>
                <View style={styles.quantitySelector}>
                  <TouchableOpacity style={styles.quantityButton}>
                    <Minus size={14} color={colors.accent} />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.quantityButton}>
                    <Plus size={14} color={colors.accent} />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.deleteButton}>
                  <Trash2 size={16} color={colors.promo} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* TVA Breakdown */}
        <TouchableOpacity style={styles.tvaAccordion} onPress={() => setShowTVA(!showTVA)}>
          <Text style={styles.tvaTitle}>Détail TVA</Text>
          <ChevronDown
            size={20}
            color={colors.muted}
            style={{ transform: [{ rotate: showTVA ? "180deg" : "0deg" }] }}
            // @ts-ignore - transform style type issue
          />
        </TouchableOpacity>
        {showTVA && (
          <View style={styles.tvaContent}>
            <View style={styles.tvaRow}>
              <Text style={styles.tvaLabel}>Base HT 7%</Text>
              <Text style={styles.tvaValue}>112.15 DH</Text>
              <Text style={styles.tvaValue}>7.85 DH</Text>
            </View>
            <View style={[styles.tvaRow, styles.tvaRowTotal]}>
              <Text style={styles.tvaLabelTotal}>Total TVA:</Text>
              <Text style={styles.tvaValueTotal}>7.85 DH</Text>
            </View>
          </View>
        )}

        {/* Delivery Mode */}
        <Text style={styles.sectionTitle}>Mode de livraison</Text>
        <View style={styles.deliveryModes}>
          {deliveryModes.map((mode) => (
            <TouchableOpacity
              key={mode.id}
              style={[styles.deliveryCard, selectedMode === mode.id && styles.deliveryCardActive]}
              onPress={() => setSelectedMode(mode.id)}
            >
              <Text style={styles.deliveryIcon}>{mode.icon}</Text>
              <View style={styles.deliveryInfo}>
                <Text style={styles.deliveryName}>{mode.name}</Text>
                <Text style={styles.deliveryDesc}>{mode.desc}</Text>
              </View>
              <View
                style={[styles.radioCircle, selectedMode === mode.id && styles.radioCircleActive]}
              >
                {selectedMode === mode.id && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Promo Code */}
        <View style={styles.promoContainer}>
          <TextInput
            style={styles.promoInput}
            placeholder="Code promo"
            placeholderTextColor={colors.muted}
            value={promoCode}
            onChangeText={setPromoCode}
          />
          <TouchableOpacity style={styles.promoButton}>
            <Text style={styles.promoButtonText}>Appliquer</Text>
          </TouchableOpacity>
        </View>

        {/* Order Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sous-total HT</Text>
            <Text style={styles.summaryValue}>{(subtotal * 0.93).toFixed(2)} DH</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>TVA (7%)</Text>
            <Text style={styles.summaryValue}>{(subtotal * 0.07).toFixed(2)} DH</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Livraison</Text>
            <Text style={styles.summaryValue}>
              {deliveryPrice === 0 ? "Gratuit" : `${deliveryPrice.toFixed(2)} DH`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabelTotal}>TOTAL TTC</Text>
            <Text style={styles.summaryValueTotal}>{total.toFixed(2)} DH</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutButtonText}>Valider la commande ({total.toFixed(2)} DH)</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.card,
  },
  scrollView: {
    flex: 1,
  },
  itemsContainer: {
    backgroundColor: colors.card,
    margin: spacing.lg,
    borderRadius: 16,
    overflow: "hidden",
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  itemImage: {
    width: 72,
    height: 72,
    backgroundColor: colors.surface,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  itemBrand: {
    fontSize: 12,
    color: colors.muted,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.promo,
    marginTop: 2,
  },
  itemActions: {
    alignItems: "center",
    gap: spacing.sm,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    minWidth: 24,
    textAlign: "center",
  },
  deleteButton: {
    padding: spacing.xs,
  },
  tvaAccordion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  tvaTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  tvaContent: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: 12,
  },
  tvaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.xs,
  },
  tvaLabel: {
    flex: 1,
    fontSize: 13,
    color: colors.muted,
  },
  tvaValue: {
    fontSize: 13,
    color: colors.text,
    width: 80,
    textAlign: "right",
  },
  tvaRowTotal: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
  },
  tvaLabelTotal: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  tvaValueTotal: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  deliveryModes: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  deliveryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    gap: spacing.md,
  },
  deliveryCardActive: {
    borderColor: colors.accent,
    backgroundColor: colors.lightGreen,
  },
  deliveryIcon: {
    fontSize: 24,
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  deliveryDesc: {
    fontSize: 13,
    color: colors.muted,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  radioCircleActive: {
    borderColor: colors.accent,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  promoContainer: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  promoInput: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 48,
    fontSize: 14,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  promoButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    justifyContent: "center",
  },
  promoButtonText: {
    color: colors.card,
    fontSize: 14,
    fontWeight: "600",
  },
  summaryContainer: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  summaryValue: {
    fontSize: 14,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  summaryLabelTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  summaryValueTotal: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  footer: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  checkoutButton: {
    backgroundColor: colors.accent,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  checkoutButtonText: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "600",
  },
});
