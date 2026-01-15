import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import TimeRangePicker from "@/components/TimeRangePicker";
import { Colors } from "@/constants/theme";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function EmployeeSchedule() {
  const router = useRouter();

  const [workTime, setWorkTime] = useState({
    start: new Date(),
    end: new Date(new Date().getTime() + 8 * 60 * 60 * 1000),
  });

  const [workDays, setWorkDays] = useState<string[]>([
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
  ]);

  const [allowEmergency, setAllowEmergency] = useState(true);

  const toggleDay = (day: string) => {
    setWorkDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const handleContinue = () => {
    // later: save schedule to storage/backend
    router.push("/auth/mode/summary");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Work Schedule</Text>
      <Text style={styles.subtitle}>
        Set your working hours. Personal chats will be limited during work.
      </Text>

      {/* WORK TIME */}
      <Text style={styles.sectionTitle}>Working Hours</Text>
      <TimeRangePicker
        label="Work Time"
        start={workTime.start}
        end={workTime.end}
        onChangeStart={(d) => setWorkTime({ ...workTime, start: d })}
        onChangeEnd={(d) => setWorkTime({ ...workTime, end: d })}
      />

      {/* WORK DAYS */}
      <Text style={styles.sectionTitle}>Working Days</Text>
      <View style={styles.daysRow}>
        {DAYS.map((day) => (
          <TouchableOpacity
            key={day}
            onPress={() => toggleDay(day)}
            style={[
              styles.dayChip,
              workDays.includes(day) && styles.dayChipActive,
            ]}
          >
            <Text
              style={[
                styles.dayText,
                workDays.includes(day) && styles.dayTextActive,
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* EMERGENCY */}
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>
          Allow emergency calls during work?
        </Text>
        <Switch
          value={allowEmergency}
          onValueChange={setAllowEmergency}
          thumbColor={Colors.dark.primary}
        />
      </View>

      {/* CONTINUE */}
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
    padding: 24,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: Colors.dark.textMuted,
    fontSize: 14,
    marginBottom: 24,
  },
  sectionTitle: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: "600",
    marginTop: 28,
    marginBottom: 12,
  },
  daysRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  dayChip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
  },
  dayChipActive: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  dayText: {
    color: Colors.dark.text,
    fontSize: 14,
  },
  dayTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 32,
  },
  switchText: {
    color: Colors.dark.text,
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 40,
  },
  buttonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: "700",
  },
});