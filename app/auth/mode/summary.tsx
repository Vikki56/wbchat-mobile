import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/theme";

export default function ModeSummary() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Schedule saved successfully ✅
      </Text>
      <Text style={styles.sub}>
        Chat rules will follow this schedule.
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
  text: {
    color: Colors.dark.text,
    fontSize: 20,
    fontWeight: "600",
  },
  sub: {
    color: Colors.dark.subtext,
    marginTop: 8,
  },
});