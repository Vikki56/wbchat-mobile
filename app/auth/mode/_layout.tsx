import { Stack } from "expo-router";

export default function ModeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="employee" />
      <Stack.Screen name="summary" />
    </Stack>
  );
}