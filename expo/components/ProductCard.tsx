import { useRouter } from "expo-router";
import { Plus, Minus } from "lucide-react-native";
import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  Pressable,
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
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const animatePress = useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim]);

  const handleAddToCart = useCallback(() => {
    animatePress();
    setQuantity(1);
  }, [animatePress]);

  const handleIncrement = useCallback(() => {
    setQuantity((q) => q + 1);
  }, []);

  const handleDecrement = useCallback(() => {
    setQuantity((q) => Math.max(0, q - 1));
  }, []);

  const handlePress = useCallback(() => {
    router.push({
      pathname: "/product/[id]",
      params: { id: product.id },
    });
  }, [router, product.id]);

  const discount = product.prix_promo
    ? Math.round(((product.prix_ttc - product.prix_promo) / product.prix_ttc) * 100)
    : 0;

  const hasMultipleBadges = (product.en_promotion && discount > 0 ? 1 : 0) + 
                           (product.nouveau ? 1 : 0) + 
                           (product.filiere_m ? 1 : 0);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.95}>
        {/* Badges */}
        {product.en_promotion && discount > 0 && (
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>-{discount}%</Text>
          </View>
        )}
        {product.nouveau && (
          <View style={[styles.badge, styles.newBadge, hasMultipleBadges > 1 && styles.badgeOffset]}>
            <Text style={styles.badgeText}>NOUVEAU</Text>
          </View>
        )}
        {product.filiere_m && (
          <View style={[styles.badge, styles.filiereBadge, hasMultipleBadges > 2 && styles.badgeDoubleOffset]}>
            <Text style={styles.filiereBadgeText}>M</Text>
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
            <Pressable 
              style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
              onPress={handleAddToCart}
            >
              <Plus size={16} color={colors.card} strokeWidth={2.5} />
              <Text style={styles.addButtonText}>Ajouter</Text>
            </Pressable>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={styles.quantityButton} 
                onPress={handleDecrement}
                activeOpacity={0.7}
              >
                <Minus size={16} color={colors.accent} strokeWidth={2.5} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.quantityButton} 
                onPress={handleIncrement}
                activeOpacity={0.7}
              >
                <Plus size={16} color={colors.accent} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.card,
    borderRadius: 16,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    overflow: "hidden",
  },
  promoBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
    shadowColor: colors.promo,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  promoBadgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "800",
  },
  badge: {
    position: "absolute",
    left: 10,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
  },
  newBadge: {
    top: 10,
  },
  badgeOffset: {
    top: 38,
  },
  badgeDoubleOffset: {
    top: 66,
  },
  badgeText: {
    color: colors.card,
    fontSize: 10,
    fontWeight: "700",
  },
  filiereBadge: {
    top: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    paddingHorizontal: 0,
    paddingVertical: 0,
    backgroundColor: "#1B5E20",
    justifyContent: "center",
    alignItems: "center",
  },
  filiereBadgeText: {
    color: colors.card,
    fontSize: 12,
    fontWeight: "800",
  },
  imageContainer: {
    height: cardWidth - 24,
    backgroundColor: colors.surface,
    margin: spacing.md,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "90%",
    height: "90%",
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
    fontWeight: "600",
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
    fontWeight: "800",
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
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: spacing.md,
    gap: 6,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonPressed: {
    transform: [{ scale: 0.96 }],
  },
  addButtonText: {
    color: colors.card,
    fontSize: 13,
    fontWeight: "700",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  quantityButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.card,
  },
  quantityText: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
    minWidth: 28,
    textAlign: "center",
  },
});
