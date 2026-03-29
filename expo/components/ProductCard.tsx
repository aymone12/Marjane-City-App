import { useRouter } from "expo-router";
import { Plus, Minus } from "lucide-react-native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import type { Product } from "@/lib/supabase";

const { width } = Dimensions.get("window");
const cardWidth = (width - 32 - 12) / 2;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const [quantity, setQuantity] = React.useState(0);

  const handleAddToCart = () => {
    setQuantity(1);
  };

  const handleIncrement = () => {
    setQuantity((q) => q + 1);
  };

  const handleDecrement = () => {
    setQuantity((q) => Math.max(0, q - 1));
  };

  const handlePress = () => {
    router.push({
      pathname: "/product/[id]",
      params: { id: product.id },
    });
  };

  const discount = product.prix_promo
    ? Math.round(((product.prix_ttc - product.prix_promo) / product.prix_ttc) * 100)
    : 0;

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.9}>
      {/* Badges */}
      {product.en_promotion && discount > 0 && (
        <View style={styles.promoBadge}>
          <Text style={styles.promoBadgeText}>-{discount}%</Text>
        </View>
      )}
      {product.nouveau && (
        <View style={[styles.badge, { top: product.en_promotion ? 36 : 8 }]}>
          <Text style={styles.badgeText}>NOUVEAU</Text>
        </View>
      )}
      {product.filiere_m && (
        <View style={[styles.badge, styles.filiereBadge, { top: product.en_promotion && product.nouveau ? 64 : product.en_promotion || product.nouveau ? 36 : 8 }]}>
          <Text style={styles.badgeText}>Filière M</Text>
        </View>
      )}

      {/* Image */}
      <View style={styles.imageContainer}>
        {product.image_url ? (
          <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>🥦</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.designation}
        </Text>
        <Text style={styles.subtitle}>
          {product.origine ? `Origine ${product.origine}` : product.poids || product.unite}
        </Text>

        {/* Price */}
        <View style={styles.priceContainer}>
          {product.prix_promo && (
            <Text style={styles.oldPrice}>{product.prix_ttc.toFixed(2)} DH</Text>
          )}
          <Text style={[styles.price, product.prix_promo ? styles.promoPrice : undefined]}>
            {(product.prix_promo || product.prix_ttc).toFixed(2)} DH
          </Text>
        </View>

        {/* Add to Cart */}
        {quantity === 0 ? (
          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Plus size={16} color={colors.card} />
            <Text style={styles.addButtonText}>Ajouter</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.quantityContainer}>
            <TouchableOpacity style={styles.quantityButton} onPress={handleDecrement}>
              <Minus size={16} color={colors.accent} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity style={styles.quantityButton} onPress={handleIncrement}>
              <Plus size={16} color={colors.accent} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.card,
    borderRadius: 16,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    overflow: "hidden",
  },
  promoBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  promoBadgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "700",
  },
  badge: {
    position: "absolute",
    left: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  filiereBadge: {
    backgroundColor: "#1B5E20",
  },
  badgeText: {
    color: colors.card,
    fontSize: 10,
    fontWeight: "600",
  },
  imageContainer: {
    height: cardWidth - 24,
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 40,
  },
  content: {
    padding: spacing.md,
    paddingTop: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
    lineHeight: 20,
    minHeight: 40,
  },
  subtitle: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  priceContainer: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  oldPrice: {
    fontSize: 13,
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  promoPrice: {
    color: colors.promo,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: spacing.md,
    gap: 4,
  },
  addButtonText: {
    color: colors.card,
    fontSize: 13,
    fontWeight: "600",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.md,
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
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    minWidth: 24,
    textAlign: "center",
  },
});
