import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
import { useRouter } from "expo-router";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function NewChatSheet({ visible, onClose }: Props) {
  const router = useRouter();

  const go = (path: "/new-group" | "/add-contact") => {
    onClose();
    setTimeout(() => router.push(path), 200);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />

        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.title}>New chat</Text>
            <Text style={styles.disabled}>Message</Text>
          </View>

          {/* Search */}
          <View style={styles.search}>
            <Text style={styles.searchText}>To: Search name or number</Text>
          </View>

          {/* Actions */}
          <View style={styles.box}>
            <Action icon="👥" label="New group" onPress={() => go("/new-group")} />
            <Action icon="➕" label="New contact" onPress={() => go("/add-contact")} />
            <Action
              icon="👤"
              label="New community"
              sub="Bring together topic-based groups"
              disabled
            />
            <Action icon="📢" label="New broadcast" disabled />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function Action({
  icon,
  label,
  sub,
  onPress,
  disabled,
}: {
  icon: string;
  label: string;
  sub?: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.row, disabled && { opacity: 0.5 }]}
    >
      <Text style={styles.icon}>{icon}</Text>
      <View>
        <Text style={styles.label}>{label}</Text>
        {sub && <Text style={styles.sub}>{sub}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },

  sheet: {
    backgroundColor: "#1c1c1e",
    paddingBottom: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 0.5,
    borderColor: "#333",
  },

  cancel: { color: "#0a84ff", fontSize: 16 },
  title: { color: "#fff", fontSize: 17, fontWeight: "600" },
  disabled: { color: "#555", fontSize: 16 },

  search: {
    margin: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#2c2c2e",
  },
  searchText: { color: "#888" },

  box: {
    marginHorizontal: 16,
    borderRadius: 14,
    backgroundColor: "#2c2c2e",
  },

  row: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderBottomWidth: 0.5,
    borderColor: "#3a3a3c",
  },

  icon: { fontSize: 18 },
  label: { color: "#fff", fontSize: 16 },
  sub: { color: "#9a9a9a", fontSize: 13, marginTop: 2 },
});