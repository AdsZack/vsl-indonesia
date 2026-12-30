import { Text, View } from "react-native";

type HistoryItemProps = {
  title: string;
  info: string;
  status: string;
};

export function HistoryItem({ title, info, status }: HistoryItemProps) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <View>
        <Text>{title}</Text>
        <Text>{info}</Text>
      </View>
      <View>
        <Text>{status}</Text>
      </View>
    </View>
  );
}
