import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft, Share2, Plus, Minus, ChevronDown } from "lucide-react-native";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockProducts } from "@/mocks/data";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [showDescription, setShowDescription] = useState(false);
  const [showNutrition, setShowNutrition] = useState(false);

  const product = mockProducts.find((p) => p.id === id) || mockProducts[0];

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={handleBack}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <Share2 size={20} color={colors.card} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageEmoji}>🥦</Text>
          </View>
          {/* Pagination Dots */}
          <View style={styles.pagination}>
            <View style={[styles.paginationDot, styles.paginationDotActive]} />
            <View style={styles.paginationDot} />
            <View style={styles.paginationDot} />
          </View>
        </View>

        {/* Product Info Card */}
        <View style={styles.infoCard}>
          {/* Badge Row */}
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Marjane Sélection</Text>
            </View>
            <View style={[styles.badge, styles.badgeTVA]}>
              <Text style={[styles.badgeText, styles.badgeTextTVA]}>TVA {product.taux_tva}%</Text>
            </View>
          </View>

          {/* Product Name */}
          <Text style={styles.productName}>{product.designation}</Text>
          {product.designation_ar && (
            <Text style={styles.productNameAr}>{product.designation_ar}</Text>
          )}

          {/* Price Section */}
          <View style={styles.priceSection}>
            <View>
              <Text style={styles.priceLabel}>Prix TTC</Text>
              <Text style={[styles.price, product.prix_promo ? styles.pricePromo : undefined]}>
                {(product.prix_promo || product.prix_ttc).toFixed(2)} DH
              </Text>
            </View>
            <View style={styles.priceRight}>
              {product.prix_promo && (
                <Text style={styles.oldPrice}>{product.prix_ttc.toFixed(2)} DH</Text>
              )}
              <Text style={styles.weight}>
                {product.poids} · Origine {product.origine || "Maroc"}
              </Text>
            </View>
          </View>

          {/* Quantity + Add to Cart */}
          <View style={styles.quantityRow}>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={20} color={colors.accent} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Plus size={20} color={colors.accent} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <Text style={styles.addButtonText}>Ajouter au panier</Text>
            </TouchableOpacity>
          </View>

          {/* Loyalty Banner */}
          <View style={styles.loyaltyBanner}>
            <View>
              <Text style={styles.loyaltyTitle}>Avantage fidélité</Text>
              <Text style={styles.loyaltySubtitle}>Gagnez 28 points avec cet achat</Text>
            </View>
            <Text style={styles.loyaltyPoints}>+28 pts</Text>
          </View>

          {/* Description Accordion */}
          <TouchableOpacity
            style={styles.accordion}
            onPress={() => setShowDescription(!showDescription)}
          >
            <Text style={styles.accordionTitle}>Description</Text>
            <ChevronDown
              size={20}
              color={colors.muted}
              style={{ transform: [{ rotate: showDescription ? "180deg" : "0deg" }] }}
              // @ts-ignore - transform style type issue
            />
          </TouchableOpacity>
          {showDescription && (
            <Text style={styles.accordionContent}>
              {product.description ||
                "Produit frais sélectionné avec soin pour sa qualité et sa fraîcheur."}
            </Text>
          )}

          {/* Nutrition Accordion */}
          {product.nutrition && (
            <>
              <TouchableOpacity
                style={styles.accordion}
                onPress={() => setShowNutrition(!showNutrition)}
              >
                <Text style={styles.accordionTitle}>Nutrition</Text>
                <ChevronDown
                  size={20}
                  color={colors.muted}
                  style={{ transform: [{ rotate: showNutrition ? "180deg" : "0deg" }] }}
              // @ts-ignore - transform style type issue
                />
              </TouchableOpacity>
              {showNutrition && (
                <View style={styles.nutritionGrid}>
                  {product.nutrition.energie && (
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Énergie</Text>
                      <Text style={styles.nutritionValue}>{product.nutrition.energie}</Text>
                    </View>
                  )}
                  {product.nutrition.fibres && (
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Fibres</Text>
                      <Text style={styles.nutritionValue}>{product.nutrition.fibres}</Text>
                    </View>
                  )}
                  {product.nutrition.vitamine_c && (
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Vitamine C</Text>
                      <Text style={styles.nutritionValue}>{product.nutrition.vitamine_c}</Text>
                    </View>
                  )}
                  {product.nutrition.proteines && (
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Protéines</Text>
                      <Text style={styles.nutritionValue}>{product.nutrition.proteines}</Text>
                    </View>
                  )}
                </View>
              )}
            </>
          )}

          {/* Frequently Bought Together */}
          <View style={styles.frequentlyBought}>
            <Text style={styles.frequentlyBoughtTitle}>Souvent achetés ensemble</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {mockProducts.slice(0, 3).map((item) => (
                <TouchableOpacity key={item.id} style={styles.frequentlyItem}>
                  <View style={styles.frequentlyImage}>
                    <Text style={{ fontSize: 32 }}>🥦</Text>
                  </View>
                  <Text style={styles.frequentlyName} numberOfLines={1}>
                    {item.designation.split(" ")[0]}
                  </Text>
                  <Text style={styles.frequentlyPrice}>{item.prix_ttc.toFixed(2)} DH</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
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
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    zIndex: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    height: 300,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  imageEmoji: {
    fontSize: 120,
  },
  pagination: {
    position: "absolute",
    bottom: 20,
    flexDirection: "row",
    gap: 6,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.muted,
    opacity: 0.4,
  },
  paginationDotActive: {
    backgroundColor: colors.primary,
    opacity: 1,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: 40,
  },
  badgeRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  badge: {
    backgroundColor: colors.lightGreen,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeTVA: {
    backgroundColor: colors.surface,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.success,
  },
  badgeTextTVA: {
    color: colors.muted,
  },
  productName: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  productNameAr: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  priceSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.lg,
  },
  priceLabel: {
    fontSize: 12,
    color: colors.muted,
    marginBottom: 2,
  },
  price: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text,
  },
  pricePromo: {
    color: colors.promo,
  },
  priceRight: {
    alignItems: "flex-end",
  },
  oldPrice: {
    fontSize: 14,
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  weight: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    minWidth: 30,
    textAlign: "center",
  },
  addButton: {
    flex: 1,
    backgroundColor: colors.accent,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "600",
  },
  loyaltyBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.lightGold,
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  loyaltyTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.gold,
  },
  loyaltySubtitle: {
    fontSize: 12,
    color: colors.text,
    marginTop: 2,
  },
  loyaltyPoints: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.gold,
  },
  accordion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  accordionContent: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 20,
    paddingVertical: spacing.md,
  },
  nutritionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  nutritionItem: {
    width: (width - 64 - 12) / 2,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
  },
  nutritionLabel: {
    fontSize: 12,
    color: colors.muted,
    marginBottom: 4,
  },
  nutritionValue: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  frequentlyBought: {
    marginTop: spacing.lg,
  },
  frequentlyBoughtTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  frequentlyItem: {
    width: 110,
    marginRight: spacing.md,
  },
  frequentlyImage: {
    width: 110,
    height: 110,
    backgroundColor: colors.surface,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  frequentlyName: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },
  frequentlyPrice: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.promo,
    marginTop: 2,
  },
});
