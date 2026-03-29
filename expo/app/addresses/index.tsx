import { useRouter } from "expo-router";
import { ChevronLeft, Plus, MapPin, Home, Building2, Briefcase, Star, StarOff, Trash2 } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

type AddressType = "home" | "work" | "other";

interface Address {
  id: string;
  type: AddressType;
  label: string;
  street: string;
  city: string;
  isDefault: boolean;
}

const addresses: Address[] = [
  {
    id: "1",
    type: "home",
    label: "Domicile",
    street: "123 Avenue Mohammed V, Apt 4",
    city: "Casablanca",
    isDefault: true,
  },
  {
    id: "2",
    type: "work",
    label: "Bureau",
    street: "45 Boulevard Zerktouni, Étage 3",
    city: "Casablanca",
    isDefault: false,
  },
  {
    id: "3",
    type: "other",
    label: "Ma mère",
    street: "78 Rue Ibn Sina",
    city: "Rabat",
    isDefault: false,
  },
];

const getAddressIcon = (type: AddressType) => {
  switch (type) {
    case "home":
      return <Home size={20} color={colors.primary} />;
    case "work":
      return <Briefcase size={20} color={colors.accent} />;
    case "other":
      return <Building2 size={20} color={colors.muted} />;
  }
};

const getIconBg = (type: AddressType) => {
  switch (type) {
    case "home":
      return colors.lightTeal;
    case "work":
      return colors.lightGreen;
    case "other":
      return colors.surface;
  }
};

export default function AddressesScreen() {
  const router = useRouter();

  const renderAddress = ({ item }: { item: Address }) => (
    <View style={styles.addressCard}>
      <View style={styles.addressHeader}>
        <View style={[styles.iconContainer, { backgroundColor: getIconBg(item.type) }]}>
          {getAddressIcon(item.type)}
        </View>
        <View style={styles.addressInfo}>
          <View style={styles.labelRow}>
            <Text style={styles.addressLabel}>{item.label}</Text>
            {item.isDefault && (
              <View style={styles.defaultBadge}>
                <Star size={10} color={colors.gold} fill={colors.gold} />
                <Text style={styles.defaultText}>Par défaut</Text>
              </View>
            )}
          </View>
          <Text style={styles.addressStreet}>{item.street}</Text>
          <Text style={styles.addressCity}>{item.city}</Text>
        </View>
      </View>

      <View style={styles.addressActions}>
        {!item.isDefault && (
          <TouchableOpacity style={styles.actionButton}>
            <StarOff size={18} color={colors.muted} />
            <Text style={styles.actionText}>Définir par défaut</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
          <Trash2 size={18} color={colors.error} />
          <Text style={[styles.actionText, styles.deleteText]}>Supprimer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes adresses</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color={colors.card} />
        </TouchableOpacity>
      </View>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <MapPin size={20} color={colors.primary} />
        <Text style={styles.infoText}>
          Les adresses sont utilisées pour la livraison de vos commandes
        </Text>
      </View>

      {/* Addresses List */}
      {addresses.length > 0 ? (
        <FlatList
          data={addresses}
          renderItem={renderAddress}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.addressesList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <MapPin size={64} color={colors.muted} />
          <Text style={styles.emptyTitle}>Aucune adresse</Text>
          <Text style={styles.emptySubtitle}>
            Ajoutez une adresse pour faciliter vos livraisons
          </Text>
          <TouchableOpacity style={styles.addAddressButton}>
            <Plus size={20} color={colors.card} />
            <Text style={styles.addAddressButtonText}>Ajouter une adresse</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Add Button Footer */}
      {addresses.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerButton}>
            <Plus size={20} color={colors.card} />
            <Text style={styles.footerButtonText}>Ajouter une nouvelle adresse</Text>
          </TouchableOpacity>
        </View>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  addButton: {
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
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.lightTeal,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.primary,
  },
  addressesList: {
    padding: spacing.lg,
  },
  addressCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  addressHeader: {
    flexDirection: "row",
    gap: spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  addressInfo: {
    flex: 1,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  addressLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  defaultBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.lightGold,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  defaultText: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.text,
  },
  addressStreet: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  addressCity: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 2,
  },
  addressActions: {
    flexDirection: "row",
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  actionText: {
    fontSize: 13,
    color: colors.muted,
  },
  deleteButton: {
    marginLeft: "auto",
  },
  deleteText: {
    color: colors.error,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginTop: spacing.md,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  addAddressButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 12,
    gap: spacing.sm,
  },
  addAddressButtonText: {
    color: colors.card,
    fontSize: 15,
    fontWeight: "600",
  },
  footer: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
    height: 50,
    borderRadius: 12,
    gap: spacing.sm,
  },
  footerButtonText: {
    color: colors.card,
    fontSize: 15,
    fontWeight: "600",
  },
});
