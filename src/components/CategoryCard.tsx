import { Pressable, Text } from "react-native";

type CategoryCardProps = {
  icon: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};

export function CategoryCard({
  icon,
  title,
  subtitle,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable onPress={onPress} style={{ width: "48%" }}>
      <Text>{icon}</Text>
      <Text>{title}</Text>
      <Text>{subtitle}</Text>
    </Pressable>
  );
}
