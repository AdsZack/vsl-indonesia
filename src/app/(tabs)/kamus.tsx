import { KamusCard } from "@/components/KamusCard";
import {
  colors,
  fonts,
  radius,
  screen,
  spacing,
  typography,
} from "@/theme/theme";
import { daftarHuruf } from "@/data/huruf";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Kamus() {
  const insets = useSafeAreaInsets();
  const [cari, setCari] = useState("");
  const kata = cari
    .trim()
    .toUpperCase()
    .replace(/^HURUF\s*/, "");
  const hasil = daftarHuruf.filter((item) => item.huruf.includes(kata));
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
        <Text style={styles.subtitle}>Pelajari alfabet BISINDO A–Z</Text>
      </View>
      {/* Search Bar */}
      <View style={styles.search}>
        <Feather name="search" size={16} color={colors.muted} />
        <TextInput
          style={styles.input}
          placeholder="Cari huruf (mis: A)..."
          value={cari}
          onChangeText={setCari}
          autoCapitalize="characters"
          placeholderTextColor={colors.muted}
        />
      </View>
      {/* Card Huruf */}
      <View style={styles.grid}>
        {hasil.map((item) => (
          <KamusCard
            key={item.huruf}
            huruf={item.huruf}
            dinamis={item.dinamis}
            onPress={() => alert(`Detail huruf ${item.huruf} belum tersedia`)}
          />
        ))}
      </View>
      {hasil.length === 0 && (
        <Text style={styles.empty}>Huruf tidak ditemukan.</Text>
      )}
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
  empty: { ...typography.caption, textAlign: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
});
