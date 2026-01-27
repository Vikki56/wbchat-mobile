import { View, Text, TouchableOpacity } from "react-native";
import { useContactStore } from "@/src/hooks/useContactStore";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function PickContact() {
  const contacts = useContactStore((s) => s.contacts);
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  return (
    <View>
      <Text>Add members ({selected.length})</Text>

      {contacts.map((c) => (
        <TouchableOpacity
          key={c.id}
          onPress={() =>
            setSelected((p) =>
              p.includes(c.id) ? p.filter((i) => i !== c.id) : [...p, c.id]
            )
          }
        >
          <Text>{c.fullName}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        disabled={selected.length === 0}
        onPress={() =>
          router.push({
            pathname: "/new-group",
            params: { members: JSON.stringify(selected) },
          })
        }
      >
        <Text>Next</Text>
      </TouchableOpacity>
    </View>
  );
}