import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GroupInfoScreen() {
  const router = useRouter();
  const { ids } = useLocalSearchParams();
  const [name, setName] = useState("");

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancel}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>New group</Text>

        <TouchableOpacity disabled={!name}>
          <Text style={[styles.create, !name && styles.disabled]}>
            Create
          </Text>
        </TouchableOpacity>
      </View>

      {/* AVATAR */}
      <View style={styles.avatarWrap}>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
        <Text style={styles.avatarText}>Add group icon</Text>
      </View>

      {/* NAME */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Group name"
          placeholderTextColor="#8E8E93"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      <Text style={styles.info}>
        {ids?.toString().split(",").length} participants
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },

  cancel: { color: "#30D158", fontSize: 16 },
  title: { color: "#fff", fontSize: 17, fontWeight: "600" },
  create: { color: "#0A84FF", fontSize: 16 },
  disabled: { opacity: 0.3 },

  avatarWrap: {
    alignItems: "center",
    marginTop: 40,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1C1C1E",
    justifyContent: "center",
    alignItems: "center",
  },

  plus: { color: "#30D158", fontSize: 40 },

  avatarText: {
    color: "#8E8E93",
    marginTop: 10,
  },

  inputBox: {
    backgroundColor: "#1C1C1E",
    margin: 16,
    borderRadius: 12,
  },

  input: {
    color: "#fff",
    padding: 16,
    fontSize: 16,
  },

  info: {
    color: "#8E8E93",
    marginLeft: 16,
    marginTop: 8,
  },
});