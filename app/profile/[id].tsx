import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function ContactInfoScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [lockChat, setLockChat] = useState(false);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact info</Text>
        <Text style={styles.edit}>Edit</Text>
      </View>

      {/* PROFILE */}
      <View style={styles.profile}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar} />
        </View>

        <Text style={styles.name}>Aakash (golu)</Text>
        <Text style={styles.phone}>+91 88002 02990</Text>
        <Text style={styles.about}>
          Being happy is ur responsibility – no one's gonna do it for uh 🙂
        </Text>
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.actions}>
        <Action icon="call" label="Audio" />
        <Action icon="videocam" label="Video" />
        <Action icon="search" label="Search" />
      </View>

      {/* SECTIONS */}
      <Section>
        <Row icon="images" text="Media, links and docs" right="16" />
        <Row icon="star" text="Starred" right="None" />
      </Section>

      <Section>
        <Row icon="notifications" text="Notifications" />
        <Row icon="color-palette" text="Chat theme" />
        <Row icon="download" text="Save to Photos" right="Default" />
      </Section>

      <Section>
        <Row icon="timer" text="Disappearing messages" right="Off" />
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Ionicons name="lock-closed" size={20} color="#aaa" />
            <View>
              <Text style={styles.rowText}>Lock chat</Text>
              <Text style={styles.rowSub}>
                Lock and hide this chat on this device.
              </Text>
            </View>
          </View>
          <Switch value={lockChat} onValueChange={setLockChat} />
        </View>
        <Row icon="shield-checkmark" text="Advanced chat privacy" right="Off" />
        <Row
          icon="lock-closed"
          text="Encryption"
          sub="Messages and calls are end-to-end encrypted"
        />
      </Section>

      <Section>
        <Row icon="person" text="Contact details" />
      </Section>
    </ScrollView>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function Action({ icon, label }: { icon: any; label: string }) {
  return (
    <View style={styles.action}>
      <Ionicons name={icon} size={22} color="#25D366" />
      <Text style={styles.actionText}>{label}</Text>
    </View>
  );
}

function Section({ children }: any) {
  return <View style={styles.section}>{children}</View>;
}

function Row({ icon, text, right, sub }: any) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <Ionicons name={icon} size={20} color="#aaa" />
        <View>
          <Text style={styles.rowText}>{text}</Text>
          {sub && <Text style={styles.rowSub}>{sub}</Text>}
        </View>
      </View>
      {right && <Text style={styles.right}>{right}</Text>}
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 12,
  },
  headerTitle: { color: "#fff", fontSize: 18, flex: 1 },
  edit: { color: "#25D366", fontSize: 16 },

  profile: {
    alignItems: "center",
    marginTop: 24,
    paddingHorizontal: 20,
  },
  avatarRing: {
    borderWidth: 3,
    borderColor: "#25D366",
    borderRadius: 60,
    padding: 4,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#555",
  },
  name: { color: "#fff", fontSize: 22, fontWeight: "700", marginTop: 12 },
  phone: { color: "#aaa", marginTop: 4 },
  about: { color: "#aaa", textAlign: "center", marginTop: 10 },

  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 24,
  },
  action: { alignItems: "center", gap: 6 },
  actionText: { color: "#25D366", fontSize: 13 },

  section: {
    backgroundColor: "#111",
    marginTop: 20,
    borderRadius: 12,
    marginHorizontal: 12,
    overflow: "hidden",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#222",
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowText: { color: "#fff", fontSize: 15 },
  rowSub: { color: "#777", fontSize: 12, marginTop: 2 },
  right: { color: "#777" },
});