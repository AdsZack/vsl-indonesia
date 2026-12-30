import { CategoryCard } from "@/components/CategoryCard";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <View>
          <Text>Selamat pagi,</Text>
          <Text>Budi Santoso</Text>
        </View>
        <Pressable>
          <Text>BS</Text>
        </Pressable>
      </View>
      <View>
        <View style={styles.row}>
          <View>
            <Text>Progres Hari Ini</Text>
            <Text>12 dari 20 kosakata dikuasai</Text>
          </View>
          <Text>5 Hari Streak</Text>
        </View>
        <View style={styles.garis}>
          <View style={styles.isigaris}></View>
        </View>
        <View style={styles.row}>
          <Text>Total XP: 240 XP</Text>
          <Text>Target Harian: 60%</Text>
        </View>
      </View>
      <View>
        <Text>Lanjutkan Belajar</Text>
        <Text>Sapaan Sehari-hari</Text>
        <Text>Sisa 3 kosakata lagi...</Text>
        <View style={styles.garis}>
          <View style={[styles.isigaris, { width: "70%" }]}></View>
        </View>
        <Pressable>
          <Text>Lanjutkan Modul</Text>
        </Pressable>
      </View>
      <View style={styles.row}>
        <Text>Kategori Kosakata</Text>
        <Pressable>
          <Text>Lihat Semua</Text>
        </Pressable>
      </View>
      <View style={styles.grid}>
        <CategoryCard
          icon="A-Z"
          title="Huruf"
          subtitle="26 isyarat"
          onPress={() => alert("Huruf")}
        ></CategoryCard>
        <CategoryCard
          icon="1-9"
          title="Angka"
          subtitle="20 isyarat"
          onPress={() => alert("Angka")}
        ></CategoryCard>
        <CategoryCard
          icon="HI"
          title="Sapaan"
          subtitle="12 isyarat"
          onPress={() => alert("Sapaan")}
        ></CategoryCard>
        <CategoryCard
          icon="KL"
          title="Sehari-hari"
          subtitle="18 isyarat"
          onPress={() => alert("Sehari-hari")}
        ></CategoryCard>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  garis: {
    height: 8,
    backgroundColor: "#E2E8F0",
  },
  isigaris: {
    height: 8,
    width: "60%",
    backgroundColor: "#0F766E",
  },
});
