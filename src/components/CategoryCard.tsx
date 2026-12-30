import {
  card,
  colors,
  fonts,
  radius,
  spacing,
  typography,
} from "@/theme/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CategoryCardProps = {
  icon: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};

export function CategoryCard({
  icon,
  title,
  subtitle,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={typography.caption}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { ...card, width: "48%", gap: spacing.md },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.hairline,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { ...typography.body, fontFamily: fonts.bold },
  title: { ...typography.cardTitle, fontFamily: fonts.bold },
});
