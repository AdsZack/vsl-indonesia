import { daftarHuruf } from "@/data/huruf";
import { colors, fonts, radius, spacing, typography } from "@/theme/theme";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DetailHuruf() {
  const insets = useSafeAreaInsets();
  const { huruf } = useLocalSearchParams<{ huruf: string }>();
  const item = daftarHuruf.find((h) => h.huruf === huruf);

  if (!item) {
    return <Text style={styles.content}>Huruf tidak ditemukan.</Text>;
  }

  return (
    <>
      <Stack.Screen options={{ title: `Huruf ${item.huruf}` }} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
      >
        <View style={styles.preview}>
          <Text style={typography.caption}>Gambar belum tersedia</Text>
        </View>

        <View style={styles.row}>
          <Text style={typography.display}>Huruf {item.huruf}</Text>
          <Text style={styles.badge}>BISINDO</Text>
        </View>

        <View style={styles.preview}>
          {item.gambar ? (
            <Image
              source={item.gambar}
              style={{ width: "100%", height: "100%" }}
              resizeMode="contain"
            />
          ) : (
            <Text style={typography.caption}>Gambar belum tersedia</Text>
          )}
        </View>

        <Text style={typography.overline}>Cara memperagakan</Text>
        <Text style={typography.body}>
          {item.dinamis
            ? "Isyarat bergerak: perhatikan arah gerakannya."
            : "Isyarat statis: tahan posisi tangan."}
        </Text>

        {!item.dinamis && (
          <Pressable
            style={styles.button}
            onPress={() =>
              router.dismissTo({
                pathname: "/latihan",
                params: { huruf: item.huruf },
              })
            }
          >
            <Text style={typography.button}>Praktikkan di Latihan</Text>
          </Pressable>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.xl, gap: spacing.lg },
  preview: {
    height: 208,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.hairline,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.accent,
    backgroundColor: colors.accentLight,
    borderRadius: radius.sm,
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: "center",
  },
});
