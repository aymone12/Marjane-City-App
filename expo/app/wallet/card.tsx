import { useRouter } from "expo-router";
import { ChevronLeft, QrCode, Copy, Share2 } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Dimensions } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

const { width } = Dimensions.get("window");

export default function CardScreen() {
  const router = useRouter();

  const cardNumber = "6123 4567 8901 2345";
  const cardHolder = "AHMED SAIDI";
  const validUntil = "12/28";

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.card} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ma carte Marjane</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Share2 size={20} color={colors.card} />
        </TouchableOpacity>
      </View>

      {/* Card Display */}
      <View style={styles.cardContainer}>
        <ImageBackground
          source={{ uri: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600" }}
          style={styles.card}
          imageStyle={styles.cardImage}
        >
          <View style={styles.cardOverlay}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
              <View style={styles.chip}>
                <View style={styles.chipInner} />
                <View style={styles.chipLine} />
              </View>
              <Text style={styles.cardLogo}>MARJANE CITY</Text>
            </View>

            {/* Card Number */}
            <View style={styles.cardNumberSection}>
              <Text style={styles.cardNumberLabel}>Numéro de carte</Text>
              <View style={styles.cardNumberRow}>
                <Text style={styles.cardNumber}>{cardNumber}</Text>
                <TouchableOpacity style={styles.copyButton}>
                  <Copy size={16} color={colors.card} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Card Footer */}
            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardLabel}>Titulaire</Text>
                <Text style={styles.cardValue}>{cardHolder}</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>Valide jusqu&apos;à</Text>
                <Text style={styles.cardValue}>{validUntil}</Text>
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Card Details */}
      <View style={styles.detailsSection}>
        <View style={styles.detailCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Solde disponible</Text>
            <Text style={styles.detailValue}>870,71 DH</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Points de fidélité</Text>
            <Text style={[styles.detailValue, { color: colors.gold }]}>2 847 pts</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Niveau fidélité</Text>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>🥇 Or</Text>
            </View>
          </View>
        </View>

        {/* QR Code Section */}
        <View style={styles.qrSection}>
          <Text style={styles.qrTitle}>Scanner en caisse</Text>
          <View style={styles.qrContainer}>
            <View style={styles.qrCode}>
              <QrCode size={120} color={colors.text} />
            </View>
            <Text style={styles.qrHint}>Présentez ce QR code en caisse pour payer</Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Bloquer la carte</Text>
        </TouchableOpacity>
      </View>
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
  shareButton: {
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
  cardContainer: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  card: {
    width: width - 32,
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
  },
  cardImage: {
    borderRadius: 16,
  },
  cardOverlay: {
    flex: 1,
    backgroundColor: "rgba(13, 79, 92, 0.85)",
    padding: spacing.lg,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chip: {
    width: 48,
    height: 36,
    backgroundColor: "#FFD700",
    borderRadius: 8,
    position: "relative",
    overflow: "hidden",
  },
  chipInner: {
    position: "absolute",
    left: 8,
    top: 8,
    width: 12,
    height: 20,
    borderWidth: 1,
    borderColor: "#B8860B",
    borderRadius: 3,
  },
  chipLine: {
    position: "absolute",
    left: 20,
    top: 10,
    width: 20,
    height: 16,
    borderLeftWidth: 1,
    borderColor: "#B8860B",
  },
  cardLogo: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.card,
    letterSpacing: 1,
  },
  cardNumberSection: {
    marginTop: spacing.lg,
  },
  cardNumberLabel: {
    fontSize: 11,
    color: colors.card,
    opacity: 0.7,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardNumberRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xs,
  },
  cardNumber: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.card,
    letterSpacing: 2,
  },
  copyButton: {
    marginLeft: spacing.md,
    padding: spacing.xs,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardLabel: {
    fontSize: 10,
    color: colors.card,
    opacity: 0.7,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.card,
    marginTop: 2,
  },
  detailsSection: {
    flex: 1,
    padding: spacing.lg,
  },
  detailCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.lg,
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 14,
    color: colors.muted,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  tierBadge: {
    backgroundColor: colors.lightGold,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tierText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  qrSection: {
    marginTop: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: "center",
  },
  qrTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.md,
  },
  qrContainer: {
    alignItems: "center",
  },
  qrCode: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
  },
  qrHint: {
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.md,
    textAlign: "center",
  },
  actions: {
    padding: spacing.lg,
    paddingBottom: 40,
  },
  actionButton: {
    backgroundColor: colors.error,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: {
    color: colors.card,
    fontSize: 15,
    fontWeight: "600",
  },
});
