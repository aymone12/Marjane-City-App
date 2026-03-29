import { Tabs, useRouter } from "expo-router";
import { Home, Grid3X3, ScanLine, ShoppingCart, User } from "lucide-react-native";
import React, { useCallback } from "react";
import { View, StyleSheet, Text, TouchableOpacity, Animated } from "react-native";

import { colors } from "@/constants/colors";

// Animated Icon Component for micro-interactions
function AnimatedIcon({ 
  Icon, 
  color, 
  size, 
  isActive 
}: { 
  Icon: React.ElementType; 
  color: string; 
  size: number; 
  isActive: boolean;
}) {
  const scale = React.useRef(new Animated.Value(1)).current;
  
  React.useEffect(() => {
    if (isActive) {
      Animated.spring(scale, {
        toValue: 1.15,
        useNativeDriver: true,
        friction: 5,
      }).start();
    } else {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }).start();
    }
  }, [isActive, scale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Icon size={size} color={color} strokeWidth={isActive ? 2.5 : 2} />
    </Animated.View>
  );
}

// Custom Tab Bar Button for center scan
function ScanTabButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity 
      style={styles.scanButtonContainer}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.scanButtonOuter}>
        <View style={styles.scanButton}>
          <ScanLine size={26} color={colors.card} strokeWidth={2.5} />
        </View>
      </View>
      <Text style={styles.scanLabel}>Scan</Text>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  const router = useRouter();
  const [cartCount] = React.useState(3);

  const handleScanPress = useCallback(() => {
    router.push("/(tabs)/scan");
  }, [router]);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ color, size, focused }) => (
            <AnimatedIcon Icon={Home} color={color} size={size} isActive={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="catalogue"
        options={{
          title: "Catalogue",
          tabBarIcon: ({ color, size, focused }) => (
            <AnimatedIcon Icon={Grid3X3} color={color} size={size} isActive={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "",
          tabBarButton: () => <ScanTabButton onPress={handleScanPress} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Panier",
          tabBarIcon: ({ color, size, focused }) => (
            <View>
              <AnimatedIcon Icon={ShoppingCart} color={color} size={size} isActive={focused} />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size, focused }) => (
            <AnimatedIcon Icon={User} color={color} size={size} isActive={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 80,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 20,
    paddingTop: 8,
    paddingHorizontal: 8,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 10,
  },
  tabBarItem: {
    paddingVertical: 4,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 4,
  },
  tabBarIcon: {
    marginBottom: -2,
  },
  scanButtonContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -20,
  },
  scanButtonOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  scanButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  scanLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.muted,
    marginTop: 4,
  },
  cartBadge: {
    position: "absolute",
    top: -6,
    right: -8,
    backgroundColor: colors.promo,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: colors.card,
  },
  cartBadgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: "800",
  },
});
