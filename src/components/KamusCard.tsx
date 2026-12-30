import {
  card,
  colors,
  fonts,
  radius,
  spacing,
  typography,
} from "@/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type KamusCardProps = {
  label: string;
  subLabel: string;
  onPress: () => void;
};

export function KamusCard({ label, subLabel, onPress }: KamusCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.preview}>
        <MaterialCommunityIcons
          name="hand-back-right-outline"
          size={36}
          color={colors.accent}
        />
      </View>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.subLabel}>{subLabel}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { ...card, width: "48%", padding: 14, gap: spacing.md },
  preview: {
    height: 80,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { ...typography.cardTitle, fontFamily: fonts.bold },
  subLabel: { ...typography.caption, fontSize: 10 },
});
