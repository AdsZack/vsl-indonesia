import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router/js-tabs";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="home"
        options={{
          title: "Beranda",
          tabBarIcon: () => <Feather name="home" size={20} />,
        }}
      />
      <Tabs.Screen
        name="kamus"
        options={{
          title: "Kamus",
          tabBarIcon: () => <Feather name="book-open" size={20} />,
        }}
      />
      <Tabs.Screen
        name="latihan"
        options={{
          title: "Latihan",
          tabBarIcon: () => <Feather name="camera" size={20} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: () => <Feather name="user" size={20} />,
        }}
      />
    </Tabs>
  );
}
