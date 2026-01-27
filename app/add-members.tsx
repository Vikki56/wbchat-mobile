import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContactStore } from "@/src/hooks/useContactStore";

export default function AddMembersScreen() {
  const router = useRouter();
  const contacts = useContactStore((s) => s.contacts);

  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const renderItem = ({ item }: any) => {
    const checked = selected.includes(item.id);
    return (
      <TouchableOpacity style={styles.row} onPress={() => toggle(item.id)}>
        <Text style={styles.avatar}>{item.name[0]}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <View style={[styles.circle, checked && styles.checked]} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.title}>Add members</Text>
          <Text style={styles.counter}>{selected.length}/1023</Text>
        </View>

        <TouchableOpacity
          disabled={selected.length === 0}
          onPress={() =>
            router.push({
              pathname: "/group-info",
              params: { ids: selected.join(",") },
            })
          }
        >
          <Text
            style={[
              styles.next,
              selected.length === 0 && styles.disabled,
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },

  cancel: { color: "#30D158", fontSize: 16 },
  title: { color: "#fff", fontSize: 17, fontWeight: "600" },
  counter: { color: "#8E8E93", fontSize: 12, textAlign: "center" },
  next: { color: "#0A84FF", fontSize: 16 },
  disabled: { opacity: 0.3 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2C2C2E",
    color: "#fff",
    textAlign: "center",
    lineHeight: 40,
    fontSize: 18,
    marginRight: 12,
  },

  name: { color: "#fff", fontSize: 16, flex: 1 },

  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#555",
  },

  checked: {
    backgroundColor: "#30D158",
    borderColor: "#30D158",
  },
});