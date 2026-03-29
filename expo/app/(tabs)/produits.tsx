import { useRouter } from "expo-router";
import { Search, ShoppingCart, ChevronRight, Minus, Plus } from "lucide-react-native";
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockProducts } from "@/mocks/data";

const { width } = Dimensions.get("window");

// Categories for the filter
const categories = [
  { id: "all", nom: "Tout", icon: "🛒" },
  { id: "fruits-legumes", nom: "Fruits/Légumes", icon: "🥬" },
  { id: "boulangerie", nom: "Boulangerie", icon: "🥖" },
  { id: "laitiers", nom: "Produits laitiers", icon: "🥛" },
  { id: "viandes", nom: "Viandes", icon: "🥩" },
  { id: "boissons", nom: "Boissons", icon: "🥤" },
  { id: "menagers", nom: "Produits ménagers", icon: "🧼" },
];

// Map product categories to filter categories
const categoryMapping: Record<string, string> = {
  "Légumes": "fruits-legumes",
  "Fruits": "fruits-legumes",
  "Boulangerie": "boulangerie",
  "Laitiers": "laitiers",
  "Boucherie": "viandes",
  "Boissons": "boissons",
};

interface CartItem {
  productId: string;
  quantity: number;
}

export default function ProduitsScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([
    { productId: "1", quantity: 2 },
  ]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return mockProducts;
    return mockProducts.filter((p) => {
      const mappedCategory = p.categorie ? categoryMapping[p.categorie] : undefined;
      return mappedCategory === activeCategory || p.categorie?.toLowerCase() === activeCategory;
    });
  }, [activeCategory]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const product = mockProducts.find((p) => p.id === item.productId);
    return sum + (product ? product.prix_ttc * item.quantity : 0);
  }, 0);

  const addToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing && existing.quantity > 1) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.productId !== productId);
    });
  };

  const getQuantity = (productId: string) => {
    return cart.find((item) => item.productId === productId)?.quantity || 0;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nos Produits</Text>
        <TouchableOpacity style={styles.cartIcon} onPress={() => router.push("/(tabs)/cart")}>
          <ShoppingCart size={24} color={colors.card} />
          {cartCount > 0 && (
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push("/(tabs)/catalogue")}
          activeOpacity={0.8}
        >
          <Search size={20} color={colors.muted} />
          <Text style={styles.searchPlaceholder}>Rechercher un produit...</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories Filter */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  activeCategory === category.id && styles.categoryButtonActive,
                ]}
                onPress={() => setActiveCategory(category.id)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === category.id && styles.categoryTextActive,
                  ]}
                >
                  {category.nom}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View style={styles.productsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {activeCategory === "all" ? "Tous les produits" : categories.find(c => c.id === activeCategory)?.nom}
            </Text>
            <Text style={styles.productCount}>{filteredProducts.length} produits</Text>
          </View>

          <View style={styles.productGrid}>
            {filteredProducts.map((product) => {
              const quantity = getQuantity(product.id);
              return (
                <View key={product.id} style={styles.productCard}>
                  {/* Image */}
                  <TouchableOpacity
                    style={styles.imageContainer}
                    onPress={() => router.push({ pathname: "/product/[id]", params: { id: product.id } })}
                  >
                    <Image
                      source={{ uri: `https://picsum.photos/seed/${product.id}/200/200` }}
                      style={styles.productImage}
                    />
                    {product.en_promotion && product.prix_promo && (
                      <View style={styles.promoBadge}>
                        <Text style={styles.promoBadgeText}>
                          -{Math.round((1 - product.prix_promo / product.prix_ttc) * 100)}%
                        </Text>
                      </View>
                    )}
                    {product.nouveau && !product.en_promotion && (
                      <View style={styles.newBadge}>
                        <Text style={styles.newBadgeText}>NOUVEAU</Text>
                      </View>
                    )}
                  </TouchableOpacity>

                  {/* Product Info */}
                  <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={2}>
                      {product.designation}
                    </Text>
                    <Text style={styles.productOrigin}>{product.origine || "Maroc"}</Text>

                    {/* Price */}
                    <View style={styles.priceRow}>
                      {product.en_promotion ? (
                        <>
                          <Text style={styles.promoPrice}>
                            {product.prix_promo?.toFixed(2)} DH
                          </Text>
                          <Text style={styles.oldPrice}>
                            {product.prix_ttc.toFixed(2)} DH
                          </Text>
                        </>
                      ) : (
                        <Text style={styles.price}>
                          {product.prix_ttc.toFixed(2)} DH
                        </Text>
                      )}
                    </View>

                    {/* Add to Cart */}
                    {quantity === 0 ? (
                      <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => addToCart(product.id)}
                      >
                        <Plus size={16} color={colors.card} />
                        <Text style={styles.addButtonText}>Ajouter</Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.quantitySelector}>
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => removeFromCart(product.id)}
                        >
                          <Minus size={16} color={colors.accent} />
                        </TouchableOpacity>
                        <Text style={styles.quantityText}>{quantity}</Text>
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => addToCart(product.id)}
                        >
                          <Plus size={16} color={colors.accent} />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <TouchableOpacity
          style={styles.floatingCart}
          onPress={() => router.push("/(tabs)/cart")}
        >
          <View style={styles.floatingCartContent}>
            <ShoppingCart size={20} color={colors.card} />
            <Text style={styles.floatingCartText}>
              {cartCount} article{cartCount > 1 ? "s" : ""}
            </Text>
            <Text style={styles.floatingCartTotal}>
              {cartTotal.toFixed(2)} DH
            </Text>
            <ChevronRight size={16} color={colors.card} />
          </View>
        </TouchableOpacity>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.card,
  },
  cartIcon: {
    position: "relative",
    padding: spacing.xs,
  },
  headerBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: colors.promo,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerBadgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "700",
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 48,
    gap: spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: colors.muted,
  },
  categoriesSection: {
    backgroundColor: colors.card,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoriesScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.surface,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.text,
  },
  categoryTextActive: {
    color: colors.card,
    fontWeight: "600",
  },
  productsSection: {
    padding: spacing.lg,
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
  },
  productCount: {
    fontSize: 13,
    color: colors.muted,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  productCard: {
    width: (width - 32 - 12) / 2,
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 140,
    backgroundColor: colors.surface,
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  promoBadge: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  promoBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.card,
  },
  newBadge: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  newBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: colors.card,
  },
  productInfo: {
    padding: spacing.md,
  },
  productName: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
    minHeight: 40,
  },
  productOrigin: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  promoPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.promo,
  },
  oldPrice: {
    fontSize: 13,
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
    height: 36,
    borderRadius: 10,
    gap: spacing.xs,
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.card,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    minWidth: 24,
    textAlign: "center",
  },
  bottomSpacer: {
    height: 100,
  },
  floatingCart: {
    position: "absolute",
    bottom: 80,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: 14,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingCartContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  floatingCartText: {
    flex: 1,
    color: colors.card,
    fontSize: 14,
    fontWeight: "500",
  },
  floatingCartTotal: {
    color: colors.card,
    fontSize: 16,
    fontWeight: "700",
  },
});
