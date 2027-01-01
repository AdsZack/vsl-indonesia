import { ProfileCard } from "@/components/ProfileCard";
import { ProgressBar } from "@/components/ProgressBar";
import {
  card,
  colors,
  fonts,
  radius,
  screen,
  spacing,
  typography,
} from "@/theme/theme";
import { daftarHuruf, hurufLatihan } from "@/data/huruf";
import { useData } from "@/data/penyimpanan";
import { streakAktif } from "@/data/progresLogika";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
  const insets = useSafeAreaInsets();
  const { progres } = useData();
  const dikuasai = progres.dikuasai.length;
  const total = hurufLatihan.length;
  const persen = Math.round((dikuasai / total) * 100);
  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.xl },
      ]}
    >
      <ProfileCard
        name="Budi Santoso"
        initials="BS"
        onPress={() => router.push("/profile")}
      />

      <View style={styles.progressCard}>
        <View style={styles.row}>
          <View>
            <Text style={styles.bodyBold}>Progres Alfabet</Text>
            <Text style={typography.caption}>
              {dikuasai} dari {total} huruf dikuasai
            </Text>
          </View>
          <Text style={styles.streak}>{streakAktif(progres)} Hari Streak</Text>
        </View>
        <ProgressBar value={persen} />
        <View style={styles.row}>
          <Text style={typography.caption}>
            Total XP: <Text style={styles.strong}>{progres.xp} XP</Text>
          </Text>
          <Text style={typography.caption}>
            Selesai: <Text style={styles.target}>{persen}%</Text>
          </Text>
        </View>
      </View>

      <View style={styles.continueCard}>
        <View style={styles.row}>
          <View style={styles.continueText}>
            <Text style={styles.badge}>Lanjutkan Belajar</Text>
            <Text style={typography.heading}>Alfabet BISINDO</Text>
            <Text style={typography.caption}>
              Sisa {total - dikuasai} huruf lagi untuk
              menguasai alfabet.
            </Text>
          </View>
          <View style={styles.countBox}>
            <Text style={styles.count}>
              {dikuasai}/{total}
            </Text>
          </View>
        </View>
        <ProgressBar value={persen} color={colors.ink} height={6} />
        <Pressable
          onPress={() => router.push("/latihan")}
          style={({ pressed }) => [
            styles.button,
            pressed && { backgroundColor: colors.accentPressed },
          ]}
        >
          <Text style={typography.button}>Lanjutkan Latihan →</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={typography.overline}>Alfabet BISINDO</Text>
        <Pressable onPress={() => router.push("/kamus")}>
          <Text style={styles.link}>Lihat Semua</Text>
        </Pressable>
      </View>
      <View style={styles.grid}>
        {daftarHuruf.slice(0, 8).map((item) => (
          <Pressable
            key={item.huruf}
            style={styles.letterTile}
            onPress={() => router.push("/kamus")}
          >
            <Text style={typography.title}>{item.huruf}</Text>
          </Pressable>
        ))}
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
    gap: spacing.md,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  progressCard: { ...card, gap: spacing.md },
  bodyBold: { ...typography.body, fontFamily: fonts.semibold },
  streak: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.accent,
    backgroundColor: colors.accentLight,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
  },
  strong: { fontFamily: fonts.bold, color: colors.ink },
  target: { fontFamily: fonts.bold, color: colors.accent },
  continueCard: { ...card, padding: spacing.xl, gap: spacing.md },
  continueText: { flex: 1, gap: spacing.xs },
  badge: {
    ...typography.overline,
    fontSize: 10,
    color: colors.accent,
    backgroundColor: colors.accentLight,
    alignSelf: "flex-start",
    borderRadius: radius.sm,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countBox: {
    width: 44,
    height: 44,
    alignSelf: "flex-start",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.hairline,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  count: { ...typography.body, fontFamily: fonts.bold, color: colors.accent },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  letterTile: {
    ...card,
    width: "22%",
    padding: spacing.md,
    alignItems: "center",
  },
  link: {
    ...typography.body,
    fontFamily: fonts.semibold,
    color: colors.accent,
  },
});
