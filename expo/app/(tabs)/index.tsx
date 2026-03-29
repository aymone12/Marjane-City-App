import { useRouter } from "expo-router";
import { Search, ShoppingCart } from "lucide-react-native";
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  Animated,
} from "react-native";

import { ProductCard } from "@/components/ProductCard";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockCategories, mockProducts, offers } from "@/mocks/data";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const _router = useRouter();
  const [activeOffer, setActiveOffer] = useState(0);
  const [cartCount] = useState(3);
  const scrollX = useRef(new Animated.Value(0)).current;

  const promoProducts = mockProducts.filter((p) => p.en_promotion);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoMark}>
            <Text style={styles.logoText}>m</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>Marjane City</Text>
            <Text style={styles.headerSubtitle}>Vos courses du jour</Text>
          </View>
        </View>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>OUVERT</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AS</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher fruits, lait, promos..."
              placeholderTextColor={colors.muted}
            />
          </View>
        </View>

        {/* Offers Carousel */}
        <View style={styles.offersSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Offres du jour</Text>
            <Text style={styles.seeAll}>Tout voir</Text>
          </View>
          <FlatList
            data={offers}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.offersScroll}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false }
            )}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / (width - 32));
              setActiveOffer(index);
            }}
            renderItem={({ item }) => (
              <View style={styles.offerCard}>
                <Image source={{ uri: item.image }} style={styles.offerImage} />
                <View style={styles.offerOverlay}>
                  <View style={styles.offerBadge}>
                    <Text style={styles.offerBadgeText}>{item.badge}</Text>
                  </View>
                  <View style={styles.offerTextContainer}>
                    <Text style={styles.offerTitle}>{item.title}</Text>
                    <Text style={styles.offerSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
              </View>
            )}
            keyExtractor={(item) => item.id}
          />
          {/* Pagination Dots */}
          <View style={styles.pagination}>
            {offers.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  activeOffer === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories</Text>
            <Text style={styles.seeAll}>Tout voir</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {mockCategories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.categoryItem}>
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{category.nom}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Promotions */}
        <View style={styles.promotionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Promotions</Text>
            <Text style={styles.seeAll}>Voir plus</Text>
          </View>
          <View style={styles.productGrid}>
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <TouchableOpacity style={styles.floatingCart}>
          <ShoppingCart size={20} color={colors.card} />
          <Text style={styles.floatingCartText}>
            {cartCount} articles — 127.50 DH
          </Text>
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
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.primary,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.card,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.card,
    opacity: 0.8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.card,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.card,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  scrollView: {
    flex: 1,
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
    borderRadius: 24,
    paddingHorizontal: spacing.md,
    height: 48,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  offersSection: {
    backgroundColor: colors.surface,
    paddingTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
  },
  seeAll: {
    fontSize: 14,
    color: colors.accent,
  },
  offersScroll: {
    paddingHorizontal: spacing.lg,
  },
  offerCard: {
    width: width - 32,
    height: 180,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: spacing.md,
  },
  offerImage: {
    width: "100%",
    height: "100%",
  },
  offerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    padding: spacing.lg,
    justifyContent: "space-between",
  },
  offerBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.card,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  offerBadgeText: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.text,
  },
  offerTextContainer: {
    marginTop: "auto",
  },
  offerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.card,
  },
  offerSubtitle: {
    fontSize: 14,
    color: colors.card,
    opacity: 0.9,
    marginTop: 4,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: spacing.md,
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
  categoriesSection: {
    paddingVertical: spacing.lg,
  },
  categoriesScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  categoryItem: {
    alignItems: "center",
    gap: spacing.xs,
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryName: {
    fontSize: 12,
    color: colors.text,
  },
  promotionsSection: {
    paddingVertical: spacing.md,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: 100,
  },
  floatingCart: {
    position: "absolute",
    bottom: 80,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 26,
    gap: spacing.sm,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingCartText: {
    color: colors.card,
    fontSize: 14,
    fontWeight: "600",
  },
});
