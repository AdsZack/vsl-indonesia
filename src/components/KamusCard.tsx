import { card, colors, radius, spacing, typography } from "@/theme/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type KamusCardProps = {
  huruf: string;
  dinamis: boolean;
  onPress: () => void;
};

export function KamusCard({ huruf, dinamis, onPress }: KamusCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.preview}>
        <Text style={styles.letter}>{huruf}</Text>
      </View>
      <Text style={styles.label}>{dinamis ? "Bergerak" : "Statis"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...card,
    width: "30%",
    padding: spacing.sm,
    gap: spacing.sm,
    alignItems: "center",
  },
  preview: {
    alignSelf: "stretch",
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  letter: { ...typography.display, color: colors.accent },
  label: { ...typography.caption, fontSize: 10 },
});
