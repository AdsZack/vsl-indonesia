import { Pressable, Text } from "react-native";

type KamusCardProps = {
  icon: string;
  label: string;
  subLabel: string;
  onPress: () => void;
};

export function KamusCard({ icon, label, subLabel, onPress }: KamusCardProps) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      <Text>{icon}</Text>
      <Text>{label}</Text>
      <Text>{subLabel}</Text>
    </Pressable>
  );
}
