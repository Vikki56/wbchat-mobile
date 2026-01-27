import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import QRCode from "react-native-qrcode-svg";
import { useEffect, useState } from "react";

import { computeSafetyNumber } from "@/src/crypto/safetyNumber";
import { useTrustStore } from "@/src/stores/trustStore";

export default function SafetyScreen() {
  const { chatId } = useLocalSearchParams<{ chatId: string }>();

  const [safetyNumber, setSafetyNumber] = useState<string>("...");
  const { isTrusted, trust, untrust } = useTrustStore();

  useEffect(() => {
    // demo placeholders — real keys already available in your crypto layer
    const fakeMyKey = new Uint8Array(32);
    const fakeTheirKey = new Uint8Array(32);
    const fakeRootKey = new Uint8Array(32);

    computeSafetyNumber(fakeMyKey, fakeTheirKey, fakeRootKey).then(
      setSafetyNumber
    );
  }, []);

  const trusted = isTrusted(chatId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Security</Text>

      {/* QR CODE */}
      <View style={styles.qrBox}>
        <QRCode value={safetyNumber} size={180} />
      </View>

      {/* SAFETY NUMBER */}
      <Text style={styles.label}>Safety Number</Text>
      <Text style={styles.code}>{safetyNumber}</Text>

      {/* TRUST BUTTON */}
      <TouchableOpacity
        style={[
          styles.trustBtn,
          { backgroundColor: trusted ? "#444" : "#25D366" },
        ]}
        onPress={() =>
          trusted ? untrust(chatId) : trust(chatId)
        }
      >
        <Text style={styles.trustText}>
          {trusted ? "Untrust Device" : "Mark as Trusted"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        If this number changes, your chat is no longer secure.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B141A",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
  qrBox: {
    alignItems: "center",
    marginVertical: 20,
  },
  label: {
    color: "#8696A0",
    marginTop: 20,
    marginBottom: 6,
  },
  code: {
    color: "#fff",
    fontSize: 16,
    letterSpacing: 1,
  },
  trustBtn: {
    marginTop: 30,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  trustText: {
    color: "#000",
    fontWeight: "600",
  },
  note: {
    color: "#8696A0",
    fontSize: 12,
    marginTop: 20,
    textAlign: "center",
  },
});