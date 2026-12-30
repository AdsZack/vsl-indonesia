import { colors, radius } from "@/theme/theme";
import { View, type ColorValue } from "react-native";

type ProgressBarProps = {
  value: number; // 0 - 100
  color?: ColorValue;
  height?: number;
};

export function ProgressBar({
  value,
  color = colors.accent,
  height = 8,
}: ProgressBarProps) {
  return (
    <View
      style={{
        height,
        borderRadius: radius.full,
        backgroundColor: colors.subtle,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          height,
          width: `${value}%`,
          borderRadius: radius.full,
          backgroundColor: color,
        }}
      />
    </View>
  );
}
