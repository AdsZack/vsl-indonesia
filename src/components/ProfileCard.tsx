import { Pressable, StyleSheet, Text, View } from "react-native";

type ProfileCardProps = {
  name: string;
  onPress: () => void;
};

export function ProfileCard({ name, onPress }: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.subText}>Selamat pagi,</Text>
        <Text style={styles.username}>{name}</Text>
      </View>
      <Pressable style={styles.avatar} onPress={onPress}>
        <Text>ASZ</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    marginTop: 50,
  },
  username: {
    fontWeight: "bold",
    fontSize: 24,
  },
  subText: {
    color: "grey",
    fontWeight: "normal",
    fontSize: 16,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f1f5",
    borderWidth: 3,
    borderColor: "#0c0c0c",
  },
});
