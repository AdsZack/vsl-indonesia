import { CategoryCard } from "@/components/CategoryCard";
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
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
  const insets = useSafeAreaInsets();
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
            <Text style={styles.bodyBold}>Progres Hari Ini</Text>
            <Text style={typography.caption}>12 dari 20 kosakata dikuasai</Text>
          </View>
          <Text style={styles.streak}>5 Hari Streak</Text>
        </View>
        <ProgressBar value={60} />
        <View style={styles.row}>
          <Text style={typography.caption}>
            Total XP: <Text style={styles.strong}>240 XP</Text>
          </Text>
          <Text style={typography.caption}>
            Target harian: <Text style={styles.target}>60%</Text>
          </Text>
        </View>
      </View>

      <View style={styles.continueCard}>
        <View style={styles.row}>
          <View style={styles.continueText}>
            <Text style={styles.badge}>Lanjutkan Belajar</Text>
            <Text style={typography.heading}>Sapaan Sehari-hari</Text>
            <Text style={typography.caption}>
              Sisa 3 kosakata lagi untuk menyelesaikan modul ini.
            </Text>
          </View>
          <View style={styles.countBox}>
            <Text style={styles.count}>7/10</Text>
          </View>
        </View>
        <ProgressBar value={70} color={colors.ink} height={6} />
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && { backgroundColor: colors.accentPressed },
          ]}
        >
          <Text style={typography.button}>Lanjutkan Modul →</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={typography.overline}>Kategori Kosakata</Text>
        <Pressable>
          <Text style={styles.link}>Lihat Semua</Text>
        </Pressable>
      </View>
      <View style={styles.grid}>
        <CategoryCard
          icon="A–Z"
          title="Huruf"
          subtitle="26 isyarat"
          onPress={() => alert("Huruf")}
        />
        <CategoryCard
          icon="1–9"
          title="Angka"
          subtitle="20 isyarat"
          onPress={() => alert("Angka")}
        />
        <CategoryCard
          icon="HI"
          title="Sapaan"
          subtitle="12 isyarat"
          onPress={() => alert("Sapaan")}
        />
        <CategoryCard
          icon="KL"
          title="Sehari-hari"
          subtitle="18 isyarat"
          onPress={() => alert("Sehari-hari")}
        />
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
  link: {
    ...typography.body,
    fontFamily: fonts.semibold,
    color: colors.accent,
  },
});
