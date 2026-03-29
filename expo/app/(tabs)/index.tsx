import { useRouter } from "expo-router";
import { Search, ShoppingCart, ChevronRight } from "lucide-react-native";
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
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
  const router = useRouter();
  const [activeOffer, setActiveOffer] = useState(0);
  const [cartCount] = useState(3);
  const scrollX = useRef(new Animated.Value(0)).current;

  const promoProducts = mockProducts.filter((p) => p.en_promotion);
  const newProducts = mockProducts.filter((p) => p.nouveau);
  const filiereMProducts = mockProducts.filter((p) => p.filiere_m);

  const navigateToCategory = (categoryId: string, categoryName?: string) => {
    router.push({ 
      pathname: "/(tabs)/catalogue",
      params: { categoryId, categoryName }
    });
  };

  const navigateToAllCategories = () => {
    router.push("/categories");
  };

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
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.avatar}
            onPress={() => router.push("/(tabs)/profile")}
          >
            <Text style={styles.avatarText}>AS</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TouchableOpacity 
            style={styles.searchBar}
            onPress={() => router.push("/(tabs)/catalogue")}
            activeOpacity={0.8}
          >
            <Search size={20} color={colors.muted} />
            <Text style={styles.searchPlaceholder}>Rechercher fruits, lait, promos...</Text>
          </TouchableOpacity>
        </View>

        {/* Offers Carousel */}
        <View style={styles.offersSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Offres du jour</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/catalogue")}>
              <Text style={styles.seeAll}>Tout voir</Text>
            </TouchableOpacity>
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
              <TouchableOpacity style={styles.offerCard} activeOpacity={0.9}>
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
              </TouchableOpacity>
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
            <TouchableOpacity onPress={navigateToAllCategories}>
              <Text style={styles.seeAll}>Tout voir</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {mockCategories.map((category) => (
              <TouchableOpacity 
                key={category.id} 
                style={styles.categoryItem}
                onPress={() => navigateToCategory(category.id, category.nom)}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{category.nom}</Text>
                <Text style={styles.categoryCount}>{category.count} produits</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* New Products Section */}
        {newProducts.length > 0 && (
          <View style={styles.productsSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeText}>NOUVEAU</Text>
                </View>
                <Text style={styles.sectionTitle}>Nouveautés</Text>
              </View>
              <TouchableOpacity onPress={() => router.push("/(tabs)/catalogue")}>
                <Text style={styles.seeAll}>Voir plus</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalProductsScroll}
            >
              {newProducts.map((product) => (
                <View key={product.id} style={styles.horizontalProductCard}>
                  <ProductCard product={product} />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Promotions Section */}
        <View style={styles.productsSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.promoBadge}>
                <Text style={styles.promoBadgeText}>-25%</Text>
              </View>
              <Text style={styles.sectionTitle}>Promotions</Text>
            </View>
            <TouchableOpacity onPress={() => router.push("/(tabs)/catalogue")}>
              <Text style={styles.seeAll}>Voir plus</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.productGrid}>
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </View>

        {/* Filière M Section */}
        {filiereMProducts.length > 0 && (
          <View style={[styles.productsSection, styles.lastSection]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <View style={styles.filiereMBadge}>
                  <Text style={styles.filiereMBadgeText}>M</Text>
                </View>
                <Text style={styles.sectionTitle}>Filière M</Text>
              </View>
              <TouchableOpacity onPress={() => router.push("/(tabs)/catalogue")}>
                <Text style={styles.seeAll}>Voir plus</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.productGrid}>
              {filiereMProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </View>
          </View>
        )}

        {/* Bottom spacer */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <TouchableOpacity style={styles.floatingCart} onPress={() => router.push("/(tabs)/cart")}>
          <ShoppingCart size={20} color={colors.card} />
          <Text style={styles.floatingCartText}>
            {cartCount} articles — 127.50 DH
          </Text>
          <ChevronRight size={16} color={colors.card} />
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
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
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
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: colors.muted,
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
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
  },
  seeAll: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: "500",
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
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.text,
    marginTop: 4,
  },
  categoryCount: {
    fontSize: 11,
    color: colors.muted,
  },
  productsSection: {
    paddingVertical: spacing.md,
  },
  lastSection: {
    paddingBottom: spacing.xl,
  },
  newBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.card,
  },
  promoBadge: {
    backgroundColor: colors.promo,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  promoBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.card,
  },
  filiereMBadge: {
    backgroundColor: "#1B5E20",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  filiereMBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.card,
  },
  horizontalProductsScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  horizontalProductCard: {
    width: 170,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  bottomSpacer: {
    height: 100,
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
