import { card, colors, fonts, spacing, typography } from "@/theme/theme";
import { StyleSheet, Text, View, type ColorValue } from "react-native";

type StatCardProps = {
  value: string;
  label: string;
  color?: ColorValue;
};

export function StatCard({ value, label, color = colors.ink }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { ...card, flex: 1, padding: spacing.md, alignItems: "center" },
  value: { fontFamily: fonts.bold, fontSize: 18 },
  label: { ...typography.caption, fontSize: 10 },
});
