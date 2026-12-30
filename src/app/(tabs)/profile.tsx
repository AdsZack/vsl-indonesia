import { HistoryItem } from "@/components/HistoryItem";
import { StatCard } from "@/components/StatCard";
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
  const [kameraCermin, setKameraCermin] = useState(true);
  const [getar, setGetar] = useState(true);
  const [tangan, setTangan] = useState("Kanan");
  function gantiTangan() {
    setTangan(tangan === "Kanan" ? "Kiri" : "Kanan");
  }
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <View style={styles.header}>
        <View>
          <Text>BS</Text>
        </View>
        <View>
          <Text>Budi Santoso</Text>
          <Text>Pelajar Pemula - BISINDO</Text>
        </View>
      </View>
      <View style={styles.statistic}>
        <StatCard value="28" label="Dikuasai"></StatCard>
        <StatCard value="5" label="Streak"></StatCard>
        <StatCard value="240" label="Total XP"></StatCard>
      </View>
      <View>
        <Text>Riwayat Latihan Deteksi</Text>
        {history.map((item) => (
          <HistoryItem
            key={item.id}
            title={item.title}
            info={item.info}
            status={item.status}
          ></HistoryItem>
        ))}
      </View>
      <View>
        <Text>Preferensi Kamera & Aplikasi</Text>
        <View style={styles.row}>
          <View>
            <Text>Tangan Dominan</Text>
            <Text>Sesuaikan panduan kamera</Text>
          </View>
          <Pressable onPress={gantiTangan}>
            <Text>{tangan}</Text>
          </Pressable>
        </View>
        <View style={styles.row}>
          <View>
            <Text>Kamera Depan</Text>
            <Text>Gunakan tampilan mirror</Text>
          </View>
          <Switch value={kameraCermin} onValueChange={setKameraCermin} />
        </View>
        <View style={styles.row}>
          <View>
            <Text>Getar Umpan Balik</Text>
            <Text>Haptic saat gerakan benar</Text>
          </View>
          <Switch value={getar} onValueChange={setGetar} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statistic: {
    gap: 10,
    flexDirection: "row",
  },
});
