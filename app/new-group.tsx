import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useContactStore } from "@/src/hooks/useContactStore";
import { useChatStore } from "@/src/hooks/useChatStore";

export default function NewGroup() {
  const router = useRouter();
  const contacts = useContactStore((s) => s.contacts);
  const createGroupChat = useChatStore((s) => s.createGroupChat);

  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const create = () => {
    if (selected.length === 0) return;
    createGroupChat("New Group", selected, "family");
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 30 }}>
      <Text style={{ fontSize: 18 }}>
        Add members ({selected.length})
      </Text>

      {contacts.map((c) => (
        <TouchableOpacity key={c.id} onPress={() => toggle(c.id)}>
          <Text style={{ padding: 12 }}>
            {selected.includes(c.id) ? "✅ " : ""} {c.fullName}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        disabled={selected.length === 0}
        onPress={create}
      >
        <Text
          style={{
            marginTop: 20,
            color: selected.length ? "green" : "gray",
          }}
        >
          Next
        </Text>
      </TouchableOpacity>
    </View>
  );
}