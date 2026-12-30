import { Text, View } from "react-native";

type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <View style={{ flex: 1 }}>
      <Text>{value}</Text>
      <Text>{label}</Text>
    </View>
  );
}
