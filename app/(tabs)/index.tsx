import { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import NewChatSheet from "@/components/NewChatSheet";
import { useChatStore } from "@/src/stores/chatStore";

type Filter = "ALL" | "UNREAD" | "GROUPS";

export default function Chats() {
  const router = useRouter();
  const chats = useChatStore((s) => s.chats);
  const mode = useChatStore((s) => s.mode);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [open, setOpen] = useState(false);

  const filteredChats = useMemo(() => {
    return chats.filter((c) => {
      if ((c.category ?? "FAMILY") !== mode) return false;
      if (filter === "UNREAD" && c.unreadCount === 0) return false;
      if (filter === "GROUPS" && !c.isGroup) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          c.title.toLowerCase().includes(q) ||
          (c.lastMessage ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [chats, search, filter, mode]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Chats</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() =>
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
            }
          >
            <Text style={styles.icon}>📷</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setOpen(true);
            }}
          >
            <View style={styles.plusBtn}>
              <Text style={styles.plusText}>＋</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Ask Meta AI or Search"
          placeholderTextColor="#8696A0"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* FILTERS */}
      <View style={styles.filters}>
        {[
          { key: "ALL", label: "All" },
          { key: "UNREAD", label: "Unread" },
          { key: "GROUPS", label: "Groups" },
        ].map((f) => (
          <TouchableOpacity
            key={f.key}
            onPress={() => setFilter(f.key as Filter)}
            style={[
              styles.filterChip,
              filter === f.key && styles.filterActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === f.key && styles.filterTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CHAT LIST */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/chat/${item.id}`)}
            style={styles.chatRow}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.title.charAt(0)}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.chatTitle}>{item.title}</Text>
              <Text numberOfLines={1} style={styles.chatSub}>
                {item.lastMessage || " "}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <NewChatSheet visible={open} onClose={() => setOpen(false)} />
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
    paddingBottom: 10,
  },
  title: { color: "#fff", fontSize: 28, fontWeight: "700" },
  headerRight: { flexDirection: "row", gap: 16 },
  icon: { fontSize: 20 },
  plusBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#25D366",
    alignItems: "center",
    justifyContent: "center",
  },
  plusText: { fontSize: 22 },
  searchBox: { paddingHorizontal: 16, marginBottom: 10 },
  searchInput: {
    backgroundColor: "#1F2C34",
    borderRadius: 12,
    padding: 10,
    color: "#fff",
  },
  filters: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  filterChip: {
    backgroundColor: "#1F2C34",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  filterActive: { backgroundColor: "#25D366" },
  filterText: { color: "#8696A0" },
  filterTextActive: { color: "#000" },
  chatRow: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderColor: "#1F2C34",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2A3942",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: { color: "#fff", fontSize: 18 },
  chatTitle: { color: "#fff", fontWeight: "600" },
  chatSub: { color: "#8696A0" },
});