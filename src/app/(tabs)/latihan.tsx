import { ProgressBar } from "@/components/ProgressBar";
import { daftarHuruf, hurufLatihan, JUMLAH_SOAL } from "@/data/huruf";
import { catatHasil, useData } from "@/data/penyimpanan";
import { XP_PER_SOAL } from "@/data/progresLogika";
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
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  Vibration,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Soal acak tanpa huruf kembar. Huruf pilihan (jika ada) jadi soal pertama.
function buatSoal(pilihan?: string) {
  const acak = hurufLatihan
    .map((item) => item.huruf)
    .filter((huruf) => huruf !== pilihan)
    .map((huruf) => ({ huruf, urutan: Math.random() }))
    .sort((a, b) => a.urutan - b.urutan)
    .map((item) => item.huruf);
  return (pilihan ? [pilihan, ...acak] : acak).slice(0, JUMLAH_SOAL);
}

function sesiBaru(pilihan?: string) {
  return {
    soal: buatSoal(pilihan),
    indeks: 0,
    akurasi: null as number | null, // terisi setelah gerakan benar
    sudahDinilai: false, // XP hanya sekali per soal
    xp: 0,
    selesai: false,
    direset: false,
  };
}

export default function Latihan() {
  const insets = useSafeAreaInsets();
  const { huruf } = useLocalSearchParams<{ huruf?: string }>();
  const { getar } = useData();
  const [sesi, setSesi] = useState(() => sesiBaru());
  const [contohTerbuka, setContohTerbuka] = useState(false);

  // Datang dari "Praktikkan di Latihan": mulai sesi dengan huruf itu,
  // lalu kosongkan parameter supaya huruf yang sama bisa dipilih lagi.
  useEffect(() => {
    if (!huruf) return;
    if (hurufLatihan.some((item) => item.huruf === huruf)) {
      setSesi(sesiBaru(huruf));
    }
    router.setParams({ huruf: undefined });
  }, [huruf]);

  const { soal, indeks, akurasi, selesai } = sesi;
  const target = soal[indeks];
  const contoh = daftarHuruf.find((item) => item.huruf === target)?.gambar;
  const benar = akurasi !== null;

  function simulasikanBenar() {
    const nilai = 85 + Math.floor(Math.random() * 14);
    if (!sesi.sudahDinilai) catatHasil(target, nilai);
    if (getar) Vibration.vibrate(60);
    setSesi({
      ...sesi,
      akurasi: nilai,
      sudahDinilai: true,
      xp: sesi.sudahDinilai ? sesi.xp : sesi.xp + XP_PER_SOAL,
      direset: false,
    });
  }

  function cobaLagi() {
    setSesi({ ...sesi, akurasi: null, direset: true });
  }

  function soalBerikutnya() {
    if (indeks === soal.length - 1) {
      setSesi({ ...sesi, selesai: true });
      return;
    }
    setSesi({
      ...sesi,
      indeks: indeks + 1,
      akurasi: null,
      sudahDinilai: false,
      direset: false,
    });
  }

  if (selesai) {
    return (
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.xl },
        ]}
      >
        <Text style={styles.title}>Sesi selesai</Text>
        <View style={styles.accuracyCard}>
          <Text style={styles.word}>+{sesi.xp} XP</Text>
          <Text style={typography.caption}>
            Huruf yang dilatih: {soal.join(", ")}
          </Text>
        </View>
        <Pressable
          style={[styles.wideButton, styles.primary]}
          onPress={() => setSesi(sesiBaru())}
        >
          <Text style={styles.primaryText}>Mulai Sesi Baru</Text>
        </Pressable>
      </ScrollView>
    );
  }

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
            Soal {indeks + 1} dari {soal.length} • Sesi Praktik
          </Text>
        </View>
        <Text style={styles.xp}>+{sesi.xp} XP</Text>
      </View>
      <ProgressBar value={((indeks + 1) / soal.length) * 100} height={6} />

      <View style={styles.targetCard}>
        <View>
          <Text style={styles.label}>Peragakan Isyarat</Text>
          <Text style={styles.word}>Huruf {target}</Text>
        </View>
        <Pressable
          style={styles.smallButton}
          onPress={() => setContohTerbuka(true)}
        >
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
          <Text style={styles.accuracyLabel}>
            {benar ? `Cocok: Huruf ${target}` : "Akurasi Gerakan (AI)"}
          </Text>
          <Text style={styles.accuracyValue}>{akurasi ?? 38}%</Text>
        </View>
        <ProgressBar
          value={akurasi ?? 38}
          color={benar ? colors.accent : colors.disabled}
        />
      </View>

      {benar && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackTitle}>
            Tepat! Isyarat terdeteksi benar
          </Text>
          <Text style={styles.feedbackText}>
            +{XP_PER_SOAL} XP untuk soal ini.
          </Text>
        </View>
      )}
      {sesi.direset && (
        <Text style={styles.resetText}>
          Deteksi direset. Silakan coba lagi.
        </Text>
      )}

      <View style={styles.actions}>
        {!benar && (
          <Pressable
            onPress={simulasikanBenar}
            style={({ pressed }) => [
              styles.button,
              styles.primary,
              pressed && { backgroundColor: colors.accentPressed },
            ]}
          >
            <Text style={styles.primaryText}>Simulasikan Gerakan Benar</Text>
          </Pressable>
        )}
        <Pressable
          style={[styles.button, styles.outline]}
          onPress={cobaLagi}
        >
          <Text style={styles.outlineText}>Coba Lagi</Text>
        </Pressable>
        {benar && (
          <Pressable
            style={[styles.button, styles.primary]}
            onPress={soalBerikutnya}
          >
            <Text style={styles.primaryText}>
              {indeks === soal.length - 1
                ? "Selesaikan Sesi"
                : "Soal Berikutnya →"}
            </Text>
          </Pressable>
        )}
      </View>

      <Modal
        visible={contohTerbuka}
        transparent
        animationType="fade"
        onRequestClose={() => setContohTerbuka(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.modalCard}>
            <View>
              <Text style={styles.label}>Contoh Gerakan</Text>
              <Text style={styles.word}>Huruf {target}</Text>
            </View>
            {contoh && (
              <Image
                source={contoh}
                style={styles.modalImage}
                resizeMode="contain"
              />
            )}
            <Pressable
              style={[styles.wideButton, styles.primary]}
              onPress={() => setContohTerbuka(false)}
            >
              <Text style={styles.primaryText}>Mengerti, Kembali Latihan</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  wideButton: {
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
  },
  feedback: {
    ...card,
    padding: 14,
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
  },
  feedbackTitle: {
    ...typography.body,
    fontFamily: fonts.bold,
    color: colors.successText,
  },
  feedbackText: { ...typography.caption, color: colors.successText },
  resetText: { ...typography.caption, textAlign: "center" },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
  },
  modalCard: {
    ...card,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  modalImage: { width: "100%", height: 208 },
  primary: { backgroundColor: colors.accent },
  primaryText: { ...typography.button, textAlign: "center" },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
  },
  outlineText: { ...typography.button, color: colors.ink },
});
