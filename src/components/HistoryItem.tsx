import { colors, fonts, radius, typography } from "@/theme/theme";
import { StyleSheet, Text, View } from "react-native";

type HistoryItemProps = {
  title: string;
  info: string;
  status: string;
};

export function HistoryItem({ title, info, status }: HistoryItemProps) {
  return (
    <View style={styles.item}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.info}>{info}</Text>
      </View>
      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
  },
  title: { ...typography.body, fontFamily: fonts.semibold },
  info: { ...typography.caption, fontSize: 10 },
  status: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.accent,
    backgroundColor: colors.accentLight,
    borderRadius: radius.sm,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
});
