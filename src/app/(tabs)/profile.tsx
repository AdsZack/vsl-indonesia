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
import { aturPreferensi, useData } from "@/data/penyimpanan";
import { labelHari, streakAktif } from "@/data/progresLogika";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";

export default function Profile() {
  const insets = useSafeAreaInsets();
  const { progres, kameraCermin, getar } = useData();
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
        <StatCard value={String(progres.dikuasai.length)} label="Huruf Dikuasai" />
        <StatCard value={String(streakAktif(progres))} label="Streak" />
        <StatCard
          value={String(progres.xp)}
          label="Total XP"
          color={colors.accent}
        />
      </View>
      <View style={styles.section}>
        <Text style={typography.overline}>Riwayat Latihan Deteksi</Text>
        <View style={styles.list}>
          {progres.riwayat.length === 0 && (
            <Text style={styles.empty}>Belum ada riwayat latihan.</Text>
          )}
          {progres.riwayat.map((item, index) => (
            <View key={item.waktu} style={index > 0 && styles.divider}>
              <HistoryItem
                title={`Huruf ${item.huruf}`}
                info={`${labelHari(item.waktu)} - Akurasi ${item.akurasi}%`}
                status="Lulus"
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
              <Text style={styles.rowTitle}>Kamera Depan (Cermin)</Text>
              <Text style={styles.rowInfo}>Gunakan tampilan mirror</Text>
            </View>
            <Switch
              value={kameraCermin}
              onValueChange={(nilai) => aturPreferensi({ kameraCermin: nilai })}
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
              onValueChange={(nilai) => aturPreferensi({ getar: nilai })}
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
  empty: { ...typography.caption, padding: 14 },
});
