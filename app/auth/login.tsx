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

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleContinue = () => {
    if (phone.length !== 10) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    router.push({
      pathname: "/auth/otp",
      params: { phone },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter your phone number</Text>

      <View style={styles.inputRow}>
        <Text style={styles.countryCode}>+91</Text>
        <TextInput
          style={styles.input}
          placeholder="Phone number"
          placeholderTextColor={Colors.dark.textMuted}
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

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
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.dark.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 24,
    backgroundColor: Colors.dark.surface,
  },
  countryCode: {
    color: Colors.dark.text,
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: Colors.dark.text,
    fontSize: 16,
    height: 48,
  },
  button: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: "600",
  },
});