import { Stack, useRouter } from "expo-router";
import { ChevronLeft, MessageCircle, Phone, Mail, FileText, ChevronRight, HelpCircle } from "lucide-react-native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from "react-native";

import { colors } from "@/constants/colors";
import { spacing } from "@/constants/spacing";

interface HelpOption {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  action: () => void;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function HelpScreen() {
  const router = useRouter();

  const helpOptions: HelpOption[] = [
    { 
      id: "1", 
      icon: MessageCircle, 
      title: "Chat en direct", 
      subtitle: "Discuter avec notre équipe",
      action: () => {}
    },
    { 
      id: "2", 
      icon: Phone, 
      title: "Appelez-nous", 
      subtitle: "+212 5XX-XXXXXX",
      action: () => Linking.openURL("tel:+2125XXXXXXXX")
    },
    { 
      id: "3", 
      icon: Mail, 
      title: "Envoyez un email", 
      subtitle: "support@marjanecity.ma",
      action: () => Linking.openURL("mailto:support@marjanecity.ma")
    },
    { 
      id: "4", 
      icon: FileText, 
      title: "Centre d'aide", 
      subtitle: "Guides et tutoriels",
      action: () => {}
    },
  ];

  const faqs: FAQItem[] = [
    { id: "1", question: "Comment passer une commande ?", answer: "Sélectionnez vos produits, ajoutez-les au panier, puis suivez les étapes de validation." },
    { id: "2", question: "Quels sont les délais de livraison ?", answer: "Livraison express en 25min ou programmée selon vos préférences." },
    { id: "3", question: "Comment utiliser mes points de fidélité ?", answer: "Vos points sont automatiquement déduits lors du paiement selon votre choix." },
  ];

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
              <Text style={styles.headerTitle}>Aide & Support</Text>
              <View style={{ width: 24 }} />
            </View>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Contact Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contactez-nous</Text>
          <View style={styles.contactGrid}>
            {helpOptions.map((option) => (
              <TouchableOpacity key={option.id} style={styles.contactCard} onPress={option.action}>
                <View style={styles.contactIconContainer}>
                  <option.icon size={24} color={colors.primary} />
                </View>
                <Text style={styles.contactTitle}>{option.title}</Text>
                <Text style={styles.contactSubtitle}>{option.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <View style={styles.faqHeader}>
            <Text style={styles.sectionTitle}>Questions fréquentes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.faqCard}>
            {faqs.map((faq, index) => (
              <TouchableOpacity 
                key={faq.id} 
                style={[styles.faqItem, index === faqs.length - 1 && styles.faqItemLast]}
              >
                <View style={styles.faqContent}>
                  <HelpCircle size={16} color={colors.accent} style={styles.faqIcon} />
                  <View style={styles.faqTextContainer}>
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <Text style={styles.faqAnswer} numberOfLines={2}>{faq.answer}</Text>
                  </View>
                </View>
                <ChevronRight size={20} color={colors.muted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>Marjane City</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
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
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  contactGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  contactCard: {
    width: "47%",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    alignItems: "center",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightTeal,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  contactSubtitle: {
    fontSize: 12,
    color: colors.muted,
    textAlign: "center",
    marginTop: 2,
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  seeAll: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: "500",
  },
  faqCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  faqItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  faqItemLast: {
    borderBottomWidth: 0,
  },
  faqContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  faqIcon: {
    marginTop: 2,
  },
  faqTextContainer: {
    flex: 1,
    gap: 4,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  faqAnswer: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 18,
  },
  appInfo: {
    alignItems: "center",
    paddingVertical: spacing['3xl'],
  },
  appName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  appVersion: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
});
