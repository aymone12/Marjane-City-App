import { Stack, useRouter } from "expo-router";
import { ChevronLeft, Grid3X3, ChevronRight, Search } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockCategories } from "@/mocks/data";

export default function CategoriesScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = mockCategories.filter(cat =>
    cat.nom.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategoryPress = (categoryId: string) => {
    router.push({
      pathname: "/(tabs)/catalogue",
      params: { categoryId }
    });
  };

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
              <Text style={styles.headerTitle}>Toutes les catégories</Text>
              <View style={{ width: 24 }} />
            </View>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher une catégorie..."
              placeholderTextColor={colors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Categories Grid */}
        <View style={styles.section}>
          <View style={styles.categoriesGrid}>
            {filteredCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>{category.nom}</Text>
                  <Text style={styles.categoryCount}>{category.count} produits</Text>
                </View>
                <ChevronRight size={20} color={colors.muted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Collections spéciales</Text>
          <View style={styles.featuredGrid}>
            <TouchableOpacity style={[styles.featuredCard, { backgroundColor: colors.lightTeal }]}>
              <Grid3X3 size={24} color={colors.primary} />
              <Text style={styles.featuredTitle}>Nouveautés</Text>
              <Text style={styles.featuredSubtitle}>Découvrir les nouveaux produits</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.featuredCard, { backgroundColor: "#FFF3E0" }]}>
              <Text style={styles.featuredEmoji}>🏷️</Text>
              <Text style={styles.featuredTitle}>Promotions</Text>
              <Text style={styles.featuredSubtitle}>Jusqu&apos;à -50%</Text>
            </TouchableOpacity>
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
    fontWeight: "700",
    color: colors.text,
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    height: 48,
    gap: spacing.sm,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  categoriesGrid: {
    gap: spacing.md,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 16,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    gap: spacing.md,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  categoryCount: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  featuredGrid: {
    flexDirection: "row",
    gap: spacing.md,
  },
  featuredCard: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: 16,
    alignItems: "flex-start",
  },
  featuredEmoji: {
    fontSize: 24,
  },
  featuredTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginTop: spacing.sm,
  },
  featuredSubtitle: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },
});
