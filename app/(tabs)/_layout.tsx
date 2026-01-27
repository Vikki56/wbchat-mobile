import { Tabs } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import * as Haptics from "expo-haptics";
import { useChatStore } from "@/src/stores/chatStore";

export default function TabsLayout() {
  const mode = useChatStore((s: any) => s.mode);
  const toggleMode = useChatStore((s: any) => s.toggleMode);

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {/* 💬 CHATS */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Chats",
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.4 }}>💬</Text>
          ),
        }}
      />

      {/* 📞 CALLS */}
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.4 }}>📞</Text>
          ),
        }}
      />

      {/* 🔁 MODE SWITCH (Family ↔ Work) */}
      <Tabs.Screen
        name="mode-switch"
        options={{
          tabBarButton: () => (
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                toggleMode();
              }}
              style={{ alignItems: "center", paddingTop: 6 }}
            >
              <Text style={{ fontSize: 22 }}>🔁</Text>
              <Text style={{ fontSize: 11, color: "#25D366" }}>
                {mode === "FAMILY" ? "Family" : "Work"}
              </Text>
            </TouchableOpacity>
          ),
        }}
      />

      {/* ⚙️ SETTINGS */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.4 }}>⚙️</Text>
          ),
        }}
      />
    </Tabs>
  );
}