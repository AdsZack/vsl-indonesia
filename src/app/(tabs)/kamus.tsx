import { KamusCard } from "@/components/KamusCard";
import {
  colors,
  fonts,
  radius,
  screen,
  spacing,
  typography,
} from "@/theme/theme";
import { Feather } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const categories = ["Semua", "Huruf", "Angka", "Sapaan", "Sehari-hari"];

export default function Kamus() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.xl },
      ]}
    >
      {/* Header */}
      <View>
        <Text style={typography.title}>Kamus Isyarat</Text>
        <Text style={styles.subtitle}>
          Cari & pelajari gerakan tangan BISINDO
        </Text>
      </View>
      {/* Search Bar */}
      <View style={styles.search}>
        <Feather name="search" size={16} color={colors.muted} />
        <TextInput
          style={styles.input}
          placeholder="Cari kata (mis: Halo, Maaf, A)..."
          placeholderTextColor={colors.muted}
        />
      </View>
      {/* Filter (baru tampilan) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pills}
      >
        {categories.map((item, index) => (
          <Text
            key={item}
            style={[styles.pill, index === 0 && styles.pillActive]}
          >
            {item}
          </Text>
        ))}
      </ScrollView>
      {/* Card Kamus */}
      <View style={styles.grid}>
        <KamusCard label="Halo" subLabel="Sapaan" onPress={() => alert("")} />
        <KamusCard
          label="Terima Kasih"
          subLabel="Sapaan"
          onPress={() => alert("")}
        />
        <KamusCard label="Huruf A" subLabel="Huruf" onPress={() => alert("")} />
        <KamusCard
          label="Maaf"
          subLabel="Sehari-hari"
          onPress={() => alert("")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: screen,
  subtitle: { ...typography.body, color: colors.muted },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
    borderRadius: radius.md,
  },
  input: { ...typography.body, flex: 1, paddingVertical: spacing.md },
  pills: { gap: spacing.sm },
  pill: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
    borderRadius: radius.full,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  pillActive: {
    fontFamily: fonts.semibold,
    color: colors.white,
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
});
