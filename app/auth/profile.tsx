import { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Colors } from "@/constants/theme";

type Role = "employee" | "other";

export default function ProfileScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [role, setRole] = useState<Role | null>(null);

  const handleContinue = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    if (!dob.trim()) {
      alert("Please enter your date of birth");
      return;
    }
    if (!role) {
      alert("Please select a role");
      return;
    }
  
    if (role === "employee") {
      router.push("/auth/mode/employee");
    } else {
      // normal WhatsApp-like flow
      router.replace("/explore");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set up your profile</Text>

      {/* Name */}
      <TextInput
        style={styles.input}
        placeholder="Full name"
        placeholderTextColor={Colors.dark.textMuted}
        value={name}
        onChangeText={setName}
      />

      {/* DOB */}
      <TextInput
        style={styles.input}
        placeholder="Date of birth (DD/MM/YYYY)"
        placeholderTextColor={Colors.dark.textMuted}
        value={dob}
        onChangeText={setDob}
      />

      {/* Role */}
      <Text style={styles.sectionTitle}>You are a</Text>

      <View style={styles.roleRow}>
        {(["employee", "other"] as Role[]).map((r) => (
          <TouchableOpacity
            key={r}
            style={[
              styles.roleButton,
              role === r && styles.roleButtonActive,
            ]}
            onPress={() => setRole(r)}
          >
            <Text
              style={[
                styles.roleText,
                role === r && styles.roleTextActive,
              ]}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Continue */}
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    color: Colors.dark.text,
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 24,
  },
  input: {
    backgroundColor: Colors.dark.surface,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    borderRadius: 10,
    paddingHorizontal: 16,
    height: 52,
    color: Colors.dark.text,
    fontSize: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    color: Colors.dark.textMuted,
    fontSize: 14,
    marginBottom: 12,
    marginTop: 8,
  },
  roleRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 32,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
    alignItems: "center",
  },
  roleButtonActive: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  roleText: {
    color: Colors.dark.textMuted,
    fontSize: 14,
    fontWeight: "500",
  },
  roleTextActive: {
    color: Colors.dark.text,
    fontWeight: "600",
  },
  button: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: "600",
  },
});