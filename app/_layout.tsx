import "../src/crypto/polyfill";
import { Slot } from "expo-router";
import { useEffect } from "react";
import { useContactStore } from "@/src/hooks/useContactStore";
import { getOrCreateIdentity } from "@/src/crypto/identity";

export default function RootLayout() {

  useEffect(() => {
    // Initialize E2EE device identity (runs once)
    getOrCreateIdentity().catch(console.error);
  }, []);

  return <Slot />;
}