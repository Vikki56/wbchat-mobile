import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function NewChat() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#000", padding: 20 }}>
      <TouchableOpacity onPress={() => router.push("/new-group")}>
        <Text style={{ color: "#0f0", fontSize: 18 }}>👥 New group</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/add-contact")}>
        <Text style={{ color: "#0f0", fontSize: 18, marginTop: 20 }}>
          ➕ New contact
        </Text>
      </TouchableOpacity>
    </View>
  );
}