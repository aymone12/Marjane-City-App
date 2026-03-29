import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <View style={styles.viewfinder}>
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />
        </View>
        <Text style={styles.scanText}>Scannez un produit</Text>
      </View>

      <View style={styles.manualInputContainer}>
        <Text style={styles.manualInputLabel}>Ou saisissez le code manuellement</Text>
        <TouchableOpacity style={styles.manualInputButton}>
          <Text style={styles.manualInputButtonText}>Saisir le code-barres</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.text,
  },
  cameraContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  viewfinder: {
    width: 250,
    height: 250,
    borderRadius: 20,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 40,
    height: 40,
    borderColor: colors.accent,
    borderWidth: 4,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 20,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 20,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 20,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 20,
  },
  scanText: {
    color: colors.card,
    fontSize: 16,
    marginTop: spacing.xl,
  },
  manualInputContainer: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: spacing.xl,
    paddingBottom: 40,
  },
  manualInputLabel: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    marginBottom: spacing.md,
  },
  manualInputButton: {
    backgroundColor: colors.lightTeal,
    paddingVertical: spacing.md,
    borderRadius: 14,
    alignItems: "center",
  },
  manualInputButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
});
