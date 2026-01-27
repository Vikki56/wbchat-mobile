import { Slot } from "expo-router";
import { View, StyleSheet } from "react-native";
import { Colors } from "@/constants/theme";

export default function ModeLayout() {
  return (
    <View style={styles.container}>
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
});