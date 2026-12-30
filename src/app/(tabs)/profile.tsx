import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HistoryItem } from "@/components/HistoryItem";
import { StatCard } from "@/components/StatCard";
import {
  card,
  colors,
  fonts,
  radius,
  screen,
  spacing,
  typography,
} from "@/theme/theme";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

const history = [
  {
    id: "1",
    title: "Sapaan: Halo",
    info: "Hari ini - Akurasi 94%",
    status: "Lulus",
  },
  { id: "2", title: "Huruf A", info: "Kemarin - Akurasi 96%", status: "Lulus" },
  {
    id: "3",
    title: "Terima Kasih",
    info: "2 Hari lalu - Akurasi 89%",
    status: "Lulus",
  },
];

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [kameraCermin, setKameraCermin] = useState(true);
  const [getar, setGetar] = useState(true);
  const [tangan, setTangan] = useState("Kanan");
  function gantiTangan() {
    setTangan(tangan === "Kanan" ? "Kiri" : "Kanan");
  }
  const switchColors = { false: colors.hairline, true: colors.accent };
  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.xl },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>BS</Text>
        </View>
        <View>
          <Text style={styles.name}>Budi Santoso</Text>
          <Text style={styles.role}>Pelajar Pemula • BISINDO</Text>
        </View>
      </View>
      <View style={styles.statistic}>
        <StatCard value="28" label="Dikuasai" />
        <StatCard value="5" label="Streak" />
        <StatCard value="240" label="Total XP" color={colors.accent} />
      </View>
      <View style={styles.section}>
        <Text style={typography.overline}>Riwayat Latihan Deteksi</Text>
        <View style={styles.list}>
          {history.map((item, index) => (
            <View key={item.id} style={index > 0 && styles.divider}>
              <HistoryItem
                title={item.title}
                info={item.info}
                status={item.status}
              />
            </View>
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <Text style={typography.overline}>Preferensi Kamera & Aplikasi</Text>
        <View style={styles.list}>
          <View style={styles.row}>
            <View>
              <Text style={styles.rowTitle}>Tangan Dominan</Text>
              <Text style={styles.rowInfo}>Sesuaikan panduan kamera</Text>
            </View>
            <Pressable onPress={gantiTangan}>
              <Text style={styles.hand}>{tangan}</Text>
            </Pressable>
          </View>
          <View style={[styles.row, styles.divider]}>
            <View>
              <Text style={styles.rowTitle}>Kamera Depan (Cermin)</Text>
              <Text style={styles.rowInfo}>Gunakan tampilan mirror</Text>
            </View>
            <Switch
              value={kameraCermin}
              onValueChange={setKameraCermin}
              trackColor={switchColors}
              thumbColor={colors.white}
            />
          </View>
          <View style={[styles.row, styles.divider]}>
            <View>
              <Text style={styles.rowTitle}>Getar Umpan Balik</Text>
              <Text style={styles.rowInfo}>Haptic saat gerakan benar</Text>
            </View>
            <Switch
              value={getar}
              onValueChange={setGetar}
              trackColor={switchColors}
              thumbColor={colors.white}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: screen,
  header: { flexDirection: "row", gap: spacing.lg, alignItems: "center" },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { ...typography.title, fontSize: 18 },
  name: { ...typography.title, fontSize: 18 },
  role: { ...typography.body, color: colors.muted },
  statistic: { flexDirection: "row", gap: 10 },
  section: { gap: 10 },
  list: { ...card, padding: 0 },
  divider: { borderTopWidth: 1, borderTopColor: colors.hairline },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
  },
  rowTitle: { ...typography.body, fontFamily: fonts.semibold },
  rowInfo: { ...typography.caption, fontSize: 10 },
  hand: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.ink,
    backgroundColor: colors.subtle,
    borderRadius: radius.sm,
    overflow: "hidden",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
});
