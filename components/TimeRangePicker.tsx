import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Colors } from "@/constants/theme";

type Props = {
  label: string;
  start: Date;
  end: Date;
  onChangeStart: (d: Date) => void;
  onChangeEnd: (d: Date) => void;
};

function TimeRangePicker({
  label,
  start,
  end,
  onChangeStart,
  onChangeEnd,
}: Props)  {
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => setShowStart(true)}
          style={styles.timeBox}
        >
          <Text style={styles.timeText}>
            {start.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </TouchableOpacity>

        <Text style={styles.arrow}>→</Text>

        <TouchableOpacity
          onPress={() => setShowEnd(true)}
          style={styles.timeBox}
        >
          <Text style={styles.timeText}>
            {end.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </TouchableOpacity>
      </View>

      {showStart && (
        <DateTimePicker
          value={start}
          mode="time"
          is24Hour
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, date) => {
            setShowStart(false);
            if (date) onChangeStart(date);
          }}
        />
      )}

      {showEnd && (
        <DateTimePicker
          value={end}
          mode="time"
          is24Hour
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, date) => {
            setShowEnd(false);
            if (date) onChangeEnd(date);
          }}
        />
      )}
    </View>
  );
};

export default TimeRangePicker;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: Colors.dark.text,
    fontSize: 14,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeBox: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: Colors.dark.surface,
    alignItems: "center",
  },
  timeText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: "600",
  },
  arrow: {
    color: Colors.dark.subtext,
    marginHorizontal: 10,
  },
});