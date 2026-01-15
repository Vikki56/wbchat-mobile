import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/theme";

export default function WorkerModeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee Mode</Text>
      <Text style={styles.subtitle}>
        Work schedule & focus controls will be configured here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: Colors.dark.textMuted,
    fontSize: 14,
    textAlign: "center",
  },
});