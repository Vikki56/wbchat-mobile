import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useContactStore } from "@/src/hooks/useContactStore";
import { useChatStore } from "@/src/stores/chatStore";

type Category = "WORK" | "FAMILY";

export default function AddContact() {
  const router = useRouter();

  const addContact = useContactStore((s: any) => s.addContact);
  const createDirectChat = useChatStore((s: any) => s.createDirectChat);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<Category>("FAMILY");
  const [sync, setSync] = useState(true);

  const onSave = () => {
    if (!firstName || !phone) return;

    const id = Date.now().toString();
    const name = `${firstName} ${lastName}`.trim();

    // 1️⃣ Save contact
    addContact({
      id,
      name,
      phone,
      category,
    });

    // 2️⃣ Create chat (MATCHES chatStore EXACTLY)
    createDirectChat({
      id,
      title: name,
      category,
      isGroup: false,
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.title}>New contact</Text>

        <TouchableOpacity onPress={onSave}>
          <Text style={styles.done}>Done</Text>
        </TouchableOpacity>
      </View>

      {/* FORM */}
      <View style={styles.card}>
        <TextInput
          placeholder="First name"
          placeholderTextColor="#777"
          value={firstName}
          onChangeText={setFirstName}
          style={styles.input}
        />

        <TextInput
          placeholder="Last name"
          placeholderTextColor="#777"
          value={lastName}
          onChangeText={setLastName}
          style={styles.input}
        />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>India</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Mobile</Text>
          <TextInput
            placeholder="+91 Phone"
            placeholderTextColor="#777"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            style={styles.phoneInput}
          />
        </View>
      </View>

      {/* CATEGORY */}
      <View style={styles.card}>
        <Text style={styles.section}>Category</Text>

        <View style={styles.toggleRow}>
          <TouchableOpacity
            onPress={() => setCategory("WORK")}
            style={[
              styles.chip,
              category === "WORK" && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                category === "WORK" && styles.activeChipText,
              ]}
            >
              Work
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setCategory("FAMILY")}
            style={[
              styles.chip,
              category === "FAMILY" && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                category === "FAMILY" && styles.activeChipText,
              ]}
            >
              Family
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SYNC */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Sync contact to phone</Text>
          <Switch
            value={sync}
            onValueChange={setSync}
            trackColor={{ true: "#25D366" }}
          />
        </View>
      </View>

      {/* QR */}
      <TouchableOpacity style={styles.qr}>
        <Text style={styles.qrText}>⬚ Add via QR code</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B141A" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    marginTop: 8,
  },

  cancel: { color: "#0A84FF", fontSize: 16 },
  title: { color: "#fff", fontSize: 17, fontWeight: "600" },
  done: { color: "#555", fontSize: 16 },

  card: {
    backgroundColor: "#1F2C34",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    padding: 14,
  },

  input: {
    color: "#fff",
    fontSize: 16,
    borderBottomWidth: 0.5,
    borderColor: "#2A3942",
    paddingVertical: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },

  label: { color: "#fff", fontSize: 16 },
  value: { color: "#8696A0" },

  phoneInput: {
    color: "#fff",
    fontSize: 16,
    minWidth: 140,
    textAlign: "right",
  },

  section: {
    color: "#8696A0",
    marginBottom: 8,
  },

  toggleRow: {
    flexDirection: "row",
    gap: 12,
  },

  chip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#2A3942",
  },

  activeChip: { backgroundColor: "#25D366" },

  chipText: { color: "#8696A0", fontWeight: "600" },
  activeChipText: { color: "#000" },

  qr: { marginTop: 24, alignItems: "center" },
  qrText: { color: "#25D366", fontSize: 16 },
});