import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { computeSafetyNumber } from "@/src/crypto/safetyNumber";
import { getMyIdentityPublicKey } from "@/src/crypto/identity";
import { useDeviceTrustStore } from "@/src/stores/deviceTrustStore";
import { getRatchetState } from "@/src/crypto/sessionStore";
import Sodium, { sodiumReady } from "@/src/crypto/sodium";

import { useEffect, useState } from "react";

export default function SafetyNumberScreen() {
  const { chatId, peerDeviceId } = useLocalSearchParams<{
    chatId: string;
    peerDeviceId: string;
  }>();

  const [fingerprint, setFingerprint] = useState<string | null>(null);
  const isTrusted = useDeviceTrustStore((s) =>
    s.isTrusted(peerDeviceId)
  );
  const trustDevice = useDeviceTrustStore((s) => s.trustDevice);

  useEffect(() => {
    (async () => {
      await sodiumReady();

      const myPub = await getMyIdentityPublicKey();
      const state = getRatchetState(chatId);

      if (!state || !state.dhRemotePublic) return;

      const safety = await computeSafetyNumber(
        myPub,
        state.dhRemotePublic,
        state.rootKey
      );

      setFingerprint(safety);
    })();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Safety Number</Text>

      <Text style={styles.info}>
        Verify this number with your contact using a secure channel.
      </Text>

      <View style={styles.box}>
        <Text style={styles.code}>
          {fingerprint ?? "Loading..."}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          isTrusted && { backgroundColor: "#2A3942" },
        ]}
        onPress={() => trustDevice(peerDeviceId)}
        disabled={isTrusted}
      >
        <Text style={styles.buttonText}>
          {isTrusted ? "Device Trusted ✓" : "Mark as Trusted"}
        </Text>
      </TouchableOpacity>

      {isTrusted && (
        <Text style={styles.trustedNote}>
          This device is verified and trusted.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B141A",
    padding: 16,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  info: {
    color: "#8696A0",
    marginBottom: 20,
  },
  box: {
    backgroundColor: "#1F2C34",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  code: {
    color: "#25D366",
    fontSize: 16,
    letterSpacing: 1,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#25D366",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
  },
  trustedNote: {
    color: "#25D366",
    marginTop: 16,
    textAlign: "center",
  },
});