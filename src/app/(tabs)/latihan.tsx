import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Latihan() {
  return (
    <View style={styles.content}>
      <View style={styles.row}>
        <View>
          <Text>Latihan Deteksi</Text>
          <Text>Soal 3 dari 5 - Sesi Praktik</Text>
        </View>
        <View>
          <Text>+0 XP</Text>
        </View>
      </View>
      <View style={styles.row}>
        <View>
          <Text>Peragakan Isyarat</Text>
          <Text>Huruf A</Text>
        </View>
        <Pressable>
          <Text>Lihat Contoh</Text>
        </Pressable>
      </View>
      {/* Kamera */}
      <View></View>
      <View style={styles.garis}>
        <View style={[styles.isigaris, { width: "70%" }]}></View>
      </View>
      <View>
        <View style={styles.row}>
          <Text>Akurasi Gerakan AI</Text>
          <Text>38%</Text>
        </View>
        <View style={styles.garis}>
          <View style={[styles.isigaris, { width: "38%" }]}></View>
        </View>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
        <Pressable>
          <Text>Simulasikan Gerakan dengan Benar</Text>
        </Pressable>
        <Pressable>
          <Text>Coba Lagi</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 16,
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
