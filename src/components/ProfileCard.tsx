import { colors, fonts, radius, typography } from "@/theme/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ProfileCardProps = {
  name: string;
  initials: string;
  onPress: () => void;
};

export function ProfileCard({ name, initials, onPress }: ProfileCardProps) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Selamat pagi,</Text>
        <Text style={typography.title}>{name}</Text>
      </View>
      <Pressable style={styles.avatar} onPress={onPress}>
        <Text style={styles.initials}>{initials}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greeting: { ...typography.caption, fontFamily: fonts.medium },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.hairline,
  },
  initials: { ...typography.body, fontFamily: fonts.bold },
});
