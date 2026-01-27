import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useChatStore } from "@/src/stores/chatStore";

export default function ContactInfo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const chat = useChatStore(s => s.chats.find(c => c.id === id));

  if (!chat) {
    return <View style={{ flex: 1, backgroundColor: "#000" }} />;
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact info</Text>
        <Text style={styles.edit}>Edit</Text>
      </View>

      <ScrollView>
        {/* PROFILE */}
        <View style={styles.profile}>
          <View style={styles.avatar} />
          <Text style={styles.name}>{chat.title}</Text>
          <Text style={styles.phone}>+91 XXXXX XXXXX</Text>
          <Text style={styles.about}>
            Being happy is ur responsibility 🙂{" "}
          </Text>
        </View>

        {/* ACTION BUTTONS */}
        <View style={styles.actions}>
          <Action label="Audio" />
          <Action label="Video" />
          <Action label="Search" />
        </View>

        {/* OPTIONS */}
        <Section title="Media, links and docs" />
        <Section title="Starred" />
        <Section title="Notifications" />
        <Section title="Chat theme" />
        <Section title="Save to Photos" />
        <Section title="Disappearing messages" />
        <Section title="Lock chat" />
        <Section title="Advanced chat privacy" />
        <Section title="Encryption" />
        <Section title="Contact details" />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function Action({ label }: { label: string }) {
  return (
    <View style={styles.actionBox}>
      <Text style={styles.actionText}>{label}</Text>
    </View>
  );
}

function Section({ title }: { title: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowText}>{title}</Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B141A" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderColor: "#1F2C34",
  },

  back: { color: "#25D366", fontSize: 26, marginRight: 8 },
  headerTitle: { flex: 1, color: "#fff", fontSize: 18, fontWeight: "600" },
  edit: { color: "#25D366", fontSize: 16 },

  profile: {
    alignItems: "center",
    paddingVertical: 24,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#2A3942",
    marginBottom: 12,
  },

  name: { color: "#fff", fontSize: 22, fontWeight: "700" },
  phone: { color: "#8696A0", marginTop: 4 },
  about: { color: "#8696A0", marginTop: 8, textAlign: "center" },

  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 12,
    marginBottom: 16,
  },

  actionBox: {
    backgroundColor: "#1F2C34",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
  },

  actionText: { color: "#25D366", fontWeight: "600" },

  row: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderColor: "#1F2C34",
  },

  rowText: { color: "#fff", fontSize: 15 },
});