import { Stack } from "expo-router";
import { Search, SlidersHorizontal, Heart, ChevronLeft } from "lucide-react-native";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from "react-native";

import { ProductCard } from "@/components/ProductCard";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockCategories, mockProducts } from "@/mocks/data";

const filterChips = ["Tout", "Prix ↑", "Promotions", "Filière M"];

export default function CatalogueScreen() {
  const [selectedCategory] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = mockProducts.filter((product) => {
    if (selectedCategory && product.categorie !== selectedCategory) {
      return false;
    }
    if (searchQuery && !product.designation.toLowerCase().includes(searchQuery.toLowerCase()))
      return false;
    return true;
  });

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          header: () => (
            <View style={styles.header}>
              <ChevronLeft size={24} color={colors.text} />
              <Text style={styles.headerTitle}>Catalogue</Text>
              <Heart size={24} color={colors.text} />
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
          </View>
          <View style={styles.filterButton}>
            <SlidersHorizontal size={20} color={colors.text} />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories</Text>
            <Text style={styles.seeAll}>Voir tout</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {mockCategories.map((category) => (
              <View key={category.id} style={styles.categoryItem}>
                <View
                  style={[
                    styles.categoryIcon,
                    selectedCategory === category.nom && styles.categoryIconActive,
                    { backgroundColor: category.color },
                  ]}
                >
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text
                  style={[
                    styles.categoryName,
                    selectedCategory === category.nom && styles.categoryNameActive,
                  ]}
                >
                  {category.nom}
                </Text>
                <Text style={styles.categoryCount}>{category.count}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChipsContainer}
        >
          {filterChips.map((chip) => (
            <Text
              key={chip}
              style={[styles.filterChip, selectedFilter === chip && styles.filterChipActive]}
              onPress={() => setSelectedFilter(chip)}
            >
              {chip}
            </Text>
          ))}
        </ScrollView>

        {/* Results Header */}
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsTitle}>Les plus populaires</Text>
            <Text style={styles.resultsSubtitle}>Compact · {filteredProducts.length} produits</Text>
          </View>
          <View style={styles.sortButton}>
            <Text style={styles.sortButtonText}>↑↓ Trier</Text>
          </View>
        </View>

        {/* Product Grid */}
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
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
    color: colors.primary,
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
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryIconActive: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "500",
  },
  categoryNameActive: {
    color: colors.primary,
  },
  categoryCount: {
    fontSize: 11,
    color: colors.muted,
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
    fontSize: 13,
    color: colors.text,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.card,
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
  },
  sortButtonText: {
    fontSize: 13,
    color: colors.text,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
});
