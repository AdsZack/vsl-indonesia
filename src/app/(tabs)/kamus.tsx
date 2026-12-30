import { KamusCard } from "@/components/KamusCard";
import { Feather } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Kamus() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      {/* Header */}
      <View>
        <Text>Kamus Isyarat</Text>
        <Text>Cari & pelajari gerakan tangan BISINDO</Text>
      </View>
      {/* Search Bar */}
      <View style={{ flexDirection: "row", gap: 1 }}>
        <Feather name="search" size={20} />
        <TextInput>Cari kata ...</TextInput>
      </View>
      {/* Filter */}
      <View style={{ flexDirection: "row" }}></View>
      {/* Card Kamus */}
      <View style={styles.grid}>
        <KamusCard
          icon="Icon"
          label="Halo"
          subLabel="Sapaan"
          onPress={() => alert("")}
        ></KamusCard>
        <KamusCard
          icon="Icon"
          label="Halo"
          subLabel="Sapaan"
          onPress={() => alert("")}
        ></KamusCard>
        <KamusCard
          icon="Icon"
          label="Terima kasih"
          subLabel="Sapaan"
          onPress={() => alert("")}
        ></KamusCard>
        <KamusCard
          icon="Icon"
          label="Huruf A"
          subLabel="Huruf"
          onPress={() => alert("")}
        ></KamusCard>
        <KamusCard
          icon="Icon"
          label="Maaf"
          subLabel="Sehari-hari"
          onPress={() => alert("")}
        ></KamusCard>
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
});
