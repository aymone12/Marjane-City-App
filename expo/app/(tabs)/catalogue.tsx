import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Search, SlidersHorizontal, Heart, ChevronLeft, X } from "lucide-react-native";
import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { ProductCard } from "@/components/ProductCard";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockCategories, mockProducts } from "@/mocks/data";

const filterChips = ["Tout", "Prix ↑", "Promotions", "Filière M"];

export default function CatalogueScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ categoryId?: string; categoryName?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");

  // Handle incoming category from navigation
  useEffect(() => {
    if (params.categoryId) {
      setSelectedCategory(params.categoryId);
    }
  }, [params.categoryId]);

  const clearCategory = useCallback(() => {
    setSelectedCategory(null);
  }, []);

  const handleCategoryPress = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
  }, [selectedCategory]);

  const filteredProducts = mockProducts.filter((product) => {
    if (selectedCategory && product.categorie !== selectedCategory) {
      return false;
    }
    if (searchQuery && !product.designation.toLowerCase().includes(searchQuery.toLowerCase()))
      return false;
    return true;
  });

  const selectedCategoryName = mockCategories.find(c => c.id === selectedCategory)?.nom;

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          header: () => (
            <View style={styles.header}>
              <TouchableOpacity onPress={() => router.back()}>
                <ChevronLeft size={24} color={colors.text} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>
                {selectedCategoryName || "Catalogue"}
              </Text>
              <TouchableOpacity>
                <Heart size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[1]}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher produits, marques..."
              placeholderTextColor={colors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <X size={18} color={colors.muted} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <SlidersHorizontal size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories</Text>
            <TouchableOpacity onPress={() => router.push("/categories")}>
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
                onPress={() => handleCategoryPress(category.id)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    selectedCategory === category.id && styles.categoryIconActive,
                    { backgroundColor: category.color },
                  ]}
                >
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text
                  style={[
                    styles.categoryName,
                    selectedCategory === category.id && styles.categoryNameActive,
                  ]}
                >
                  {category.nom}
                </Text>
                <Text style={styles.categoryCount}>{category.count} produits</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Selected Category Chip */}
        {selectedCategory && (
          <View style={styles.selectedFilterContainer}>
            <View style={styles.selectedFilterChip}>
              <Text style={styles.selectedFilterText}>{selectedCategoryName}</Text>
              <TouchableOpacity onPress={clearCategory} style={styles.clearFilterButton}>
                <X size={14} color={colors.card} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChipsContainer}
        >
          {filterChips.map((chip) => (
            <TouchableOpacity
              key={chip}
              onPress={() => setSelectedFilter(chip)}
              style={[styles.filterChip, selectedFilter === chip && styles.filterChipActive]}
            >
              <Text style={[styles.filterChipText, selectedFilter === chip && styles.filterChipTextActive]}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Results Header */}
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsTitle}>Les plus populaires</Text>
            <Text style={styles.resultsSubtitle}>Compact · {filteredProducts.length} produits</Text>
          </View>
          <TouchableOpacity style={styles.sortButton}>
            <Text style={styles.sortButtonText}>↑↓ Trier</Text>
          </TouchableOpacity>
        </View>

        {/* Product Grid */}
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>Aucun produit trouvé</Text>
            <Text style={styles.emptySubtitle}>Essayez une autre recherche ou catégorie</Text>
            <TouchableOpacity style={styles.resetButton} onPress={clearCategory}>
              <Text style={styles.resetButtonText}>Réinitialiser les filtres</Text>
            </TouchableOpacity>
          </View>
        )}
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
    backgroundColor: colors.card,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  searchBar: {
    flex: 1,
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
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  categoriesSection: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
  },
  seeAll: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: "500",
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
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIconActive: {
    borderWidth: 3,
    borderColor: colors.primary,
    transform: [{ scale: 1.05 }],
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "500",
    marginTop: 4,
  },
  categoryNameActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  categoryCount: {
    fontSize: 11,
    color: colors.muted,
  },
  selectedFilterContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  selectedFilterChip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    gap: spacing.sm,
  },
  selectedFilterText: {
    fontSize: 13,
    color: colors.card,
    fontWeight: "500",
  },
  clearFilterButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  filterChipsContainer: {
    flexDirection: "row",
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },
  filterChipTextActive: {
    color: colors.card,
    fontWeight: "600",
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  resultsSubtitle: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  sortButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  sortButtonText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing['3xl'],
    paddingHorizontal: spacing.lg,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
  resetButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: 12,
  },
  resetButtonText: {
    fontSize: 14,
    color: colors.card,
    fontWeight: "600",
  },
});
