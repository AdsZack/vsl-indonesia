import { colors, fonts } from "@/theme/theme";
import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router/js-tabs";
import type { ComponentProps } from "react";
import type { ColorValue } from "react-native";

type IconName = ComponentProps<typeof Feather>["name"];

const icon =
  (name: IconName) =>
  ({ color }: { color: ColorValue }) => (
    <Feather name={name} size={20} color={color as string} />
  );

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.hairline,
        },
        tabBarLabelStyle: {
          alignSelf: "stretch",
          fontFamily: fonts.medium,
          fontSize: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{ title: "Beranda", tabBarIcon: icon("home") }}
      />
      <Tabs.Screen
        name="kamus"
        options={{ title: "Kamus", tabBarIcon: icon("book-open") }}
      />
      <Tabs.Screen
        name="latihan"
        options={{ title: "Latihan", tabBarIcon: icon("camera") }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profil", tabBarIcon: icon("user") }}
      />
    </Tabs>
  );
}
