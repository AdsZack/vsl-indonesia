import { ProgressBar } from "@/components/ProgressBar";
import { hurufLatihan, JUMLAH_SOAL } from "@/data/huruf";
import {
  card,
  colors,
  fonts,
  radius,
  screen,
  spacing,
  typography,
} from "@/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Latihan() {
  const insets = useSafeAreaInsets();
  const { huruf } = useLocalSearchParams<{ huruf?: string }>();
  const nomorSoal = 1;
  const dipilih = hurufLatihan.find((item) => item.huruf === huruf);
  const target = (dipilih ?? hurufLatihan[nomorSoal - 1]).huruf;
  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.xl },
      ]}
    >
      <View style={styles.row}>
        <View>
          <Text style={styles.title}>Latihan Deteksi</Text>
          <Text style={typography.caption}>
            Soal {nomorSoal} dari {JUMLAH_SOAL} • Sesi Praktik
          </Text>
        </View>
        <Text style={styles.xp}>+0 XP</Text>
      </View>
      <ProgressBar value={(nomorSoal / JUMLAH_SOAL) * 100} height={6} />

      <View style={styles.targetCard}>
        <View>
          <Text style={styles.label}>Peragakan Isyarat</Text>
          <Text style={styles.word}>Huruf {target}</Text>
        </View>
        <Pressable style={styles.smallButton}>
          <Text style={styles.smallButtonText}>Lihat Contoh</Text>
        </Pressable>
      </View>

      {/* Kamera (belum aktif) */}
      <View style={styles.camera}>
        <Text style={styles.cameraStatus}>Kamera belum aktif</Text>
        <View style={styles.frame}>
          <MaterialCommunityIcons
            name="hand-back-right-outline"
            size={80}
            color={colors.tracking}
            style={styles.mirrored}
          />
          <MaterialCommunityIcons
            name="hand-back-right-outline"
            size={80}
            color={colors.tracking}
          />
        </View>
        <Text style={styles.cameraHint}>Pastikan kedua tangan terlihat</Text>
      </View>

      <View style={styles.accuracyCard}>
        <View style={styles.row}>
          <Text style={styles.accuracyLabel}>Akurasi Gerakan (AI)</Text>
          <Text style={styles.accuracyValue}>38%</Text>
        </View>
        <ProgressBar value={38} color={colors.disabled} />
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.primary,
            pressed && { backgroundColor: colors.accentPressed },
          ]}
        >
          <Text style={styles.primaryText}>Simulasikan Gerakan Benar</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.outline]}>
          <Text style={styles.outlineText}>Coba Lagi</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: screen,
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { ...typography.title, fontSize: 18 },
  xp: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.accent,
    backgroundColor: colors.accentLight,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
  },
  targetCard: {
    ...card,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: { ...typography.overline, fontSize: 10 },
  word: { ...typography.title, fontSize: 18 },
  smallButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.hairline,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  smallButtonText: {
    ...typography.caption,
    fontFamily: fonts.semibold,
    color: colors.ink,
  },
  camera: {
    height: 256,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.cameraBorder,
    backgroundColor: colors.cameraBg,
    alignItems: "center",
    justifyContent: "center",
  },
  cameraStatus: {
    position: "absolute",
    top: spacing.md,
    left: spacing.md,
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.white,
  },
  frame: {
    width: "88%",
    height: 176,
    flexDirection: "row",
    gap: spacing.lg,
    borderWidth: 2,
    borderColor: colors.tracking,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  mirrored: { transform: [{ scaleX: -1 }] },
  cameraHint: {
    position: "absolute",
    bottom: spacing.md,
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.white,
  },
  accuracyCard: { ...card, padding: 14, gap: spacing.sm },
  accuracyLabel: {
    ...typography.body,
    fontFamily: fonts.medium,
    color: colors.muted,
  },
  accuracyValue: { ...typography.body, fontFamily: fonts.bold },
  actions: { flexDirection: "row", gap: 10 },
  button: {
    flex: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: { backgroundColor: colors.accent },
  primaryText: { ...typography.button, textAlign: "center" },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
  },
  outlineText: { ...typography.button, color: colors.ink },
});
