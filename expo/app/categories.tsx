import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";
import { mockCategories } from "@/mocks/data";

const { width } = Dimensions.get("window");

export default function CategoriesScreen() {
  const router = useRouter();

  const navigateToCategory = (categoryId: string) => {
    router.push({ pathname: "/category/[id]", params: { id: categoryId } });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Catégories</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {mockCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => navigateToCategory(category.id)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconContainer, { backgroundColor: category.color }]}>
                <Text style={styles.icon}>{category.icon}</Text>
              </View>
              <Text style={styles.categoryName}>{category.nom}</Text>
              <Text style={styles.categoryNameAr}>{category.nom_ar}</Text>
              <Text style={styles.productCount}>{category.count} produits</Text>
            </TouchableOpacity>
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
    backgroundColor: colors.primary,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.card,
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: spacing.lg,
    gap: spacing.md,
  },
  categoryCard: {
    width: (width - 32 - 12) / 2,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: "center",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 36,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  categoryNameAr: {
    fontSize: 13,
    color: colors.muted,
    textAlign: "center",
    marginTop: 2,
  },
  productCount: {
    fontSize: 12,
    color: colors.accent,
    marginTop: spacing.sm,
  },
});
