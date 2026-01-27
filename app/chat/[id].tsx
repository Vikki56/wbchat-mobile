import { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as ScreenCapture from "expo-screen-capture";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useChatStore } from "@/src/stores/chatStore";
import { connectWS, sendEncryptedWS } from "@/src/services/ws";
import { encryptForSend } from "@/src/crypto/sendEncrypted";
import { getOrCreateIdentity } from "@/src/crypto/identity";
import { isSessionUnverified } from "@/src/security/sessionBanner";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const _chat = useChatStore((s) =>
    s.chats.find((c) => c.id === id)
  );

  if (!_chat) {
    return <View style={{ flex: 1, backgroundColor: "#000" }} />;
  }

  const chat = _chat;
  const sendMessage = useChatStore((s) => s.sendMessage);

  const [text, setText] = useState("");
  const [showAttach, setShowAttach] = useState(false);

  /** Screenshot detection */
  useEffect(() => {
    const sub = ScreenCapture.addScreenshotListener(() => {
      sendMessage(chat.id, "⚠️ Media not trusted (screenshot detected)");
    });
    return () => sub.remove();
  }, []);

  /** WS CONNECT */
  useEffect(() => {
    let mounted = true;

    getOrCreateIdentity().then((identity) => {
      if (!mounted) return;

      connectWS(identity.deviceId, (msg) => {
        if (msg.chatId !== id) return;
        sendMessage(msg.chatId, "[encrypted]");
      });
    });

    return () => {
      mounted = false;
    };
  }, [id]);

  async function onSend() {
    if (!text.trim()) return;

    let encryptedEnvelope: string;
    try {
      encryptedEnvelope = await encryptForSend(chat.id, text);
    } catch {
      return;
    }

    const identity = await getOrCreateIdentity();

    sendEncryptedWS({
      receiverUserId: chat.id,
      senderDeviceId: identity.deviceId,
      encryptedEnvelope,
    });

    sendMessage(chat.id, text);
    setText("");
    setShowAttach(false);
  }

  async function onPickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.7,
    });

    if (result.canceled || !result.assets[0].base64) return;

    const imagePayload = `__image__:${result.assets[0].base64}`;

    let encryptedEnvelope: string;
    try {
      encryptedEnvelope = await encryptForSend(chat.id, imagePayload);
    } catch {
      return;
    }

    const identity = await getOrCreateIdentity();

    sendEncryptedWS({
      receiverUserId: chat.id,
      senderDeviceId: identity.deviceId,
      encryptedEnvelope,
    });

    sendMessage(chat.id, imagePayload);
    setShowAttach(false);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0B141A" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={80}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerCenter}
            onPress={() =>
              router.push({
                pathname: "/contact",
                params: { id: chat.id },
              })
            }
          >
            <View style={styles.avatar} />
            <Text style={styles.headerTitle}>{chat.title}</Text>
          </TouchableOpacity>

          <View style={styles.headerIcons}>
            <Text style={styles.icon}>📹</Text>
            <Text style={styles.icon}>📞</Text>
          </View>
        </View>

        {isSessionUnverified(chat.id) && (
          <View style={styles.sessionBanner}>
            <Text style={styles.sessionText}>
              🔐 Security code changed. Tap to verify.
            </Text>
          </View>
        )}

        <ImageBackground
          source={require("@/assets/chat-bg.png")}
          style={{ flex: 1 }}
        >
          <FlatList
            data={chat.messages}
            keyExtractor={(m) => m.id}
            renderItem={({ item }) => {
              const isImage = item.text?.startsWith("__image__:");
              return (
                <View
                  style={[
                    styles.bubble,
                    item.senderId === "me"
                      ? styles.myBubble
                      : styles.otherBubble,
                  ]}
                >
                  {isImage ? (
                    <Image
                      source={{
                        uri: `data:image/jpeg;base64,${item.text.replace(
                          "__image__:",
                          ""
                        )}`,
                      }}
                      style={styles.imageBubble}
                    />
                  ) : (
                    <Text style={{ color: item.senderId === "me" ? "#000" : "#fff" }}>
                      {item.text}
                    </Text>
                  )}
                </View>
              );
            }}
          />
        </ImageBackground>

        {/* 🔥 WHATSAPP STYLE ATTACHMENT TRAY */}
        {showAttach && (
          <View style={styles.attachWrapper}>
            <View style={styles.attachCard}>
              <TouchableOpacity style={styles.attachItem} onPress={onPickImage}>
                <Text style={styles.attachIcon}>🖼️</Text>
                <Text style={styles.attachText}>Photos</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.attachItem}>
                <Text style={styles.attachIcon}>📷</Text>
                <Text style={styles.attachText}>Camera</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.attachItem}>
                <Text style={styles.attachIcon}>📍</Text>
                <Text style={styles.attachText}>Location</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.attachItem}>
                <Text style={styles.attachIcon}>👤</Text>
                <Text style={styles.attachText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* INPUT */}
        <View style={styles.inputBar}>
          <TouchableOpacity onPress={() => setShowAttach(!showAttach)}>
            <Text style={styles.plus}>＋</Text>
          </TouchableOpacity>

          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor="#8696A0"
            style={styles.input}
            multiline
          />

          {text.trim().length === 0 ? (
            <>
              <TouchableOpacity onPress={onPickImage}>
                <Text style={styles.icon}>📷</Text>
              </TouchableOpacity>
              <Text style={styles.icon}>🎤</Text>
            </>
          ) : (
            <TouchableOpacity onPress={onSend} style={styles.sendBtn}>
              <Text style={{ color: "#000" }}>➤</Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    backgroundColor: "#0B141A",
  },
  back: { color: "#25D366", fontSize: 26 },
  headerCenter: { flex: 1, flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#2A3942",
    marginRight: 10,
  },
  headerTitle: { color: "#fff", fontSize: 17 },
  headerIcons: { flexDirection: "row", gap: 12 },
  icon: { color: "#fff", fontSize: 18 },

  sessionBanner: {
    backgroundColor: "#FEEFC3",
    padding: 10,
  },
  sessionText: {
    color: "#000",
    fontSize: 13,
    textAlign: "center",
  },

  bubble: {
    margin: 6,
    padding: 8,
    borderRadius: 12,
    maxWidth: "75%",
  },
  myBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#25D366",
  },
  otherBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#1F2C34",
  },

  imageBubble: {
    width: 180,
    height: 180,
    borderRadius: 12,
  },

  attachWrapper: {
    position: "absolute",
    bottom: 70,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  attachCard: {
    flexDirection: "row",
    gap: 24,
    backgroundColor: "#1F2C34",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 28,
  },
  attachItem: { alignItems: "center" },
  attachIcon: { fontSize: 28, marginBottom: 4 },
  attachText: { color: "#fff", fontSize: 12 },

  inputBar: {
    flexDirection: "row",
    padding: 8,
    alignItems: "center",
    backgroundColor: "#0B141A",
  },
  plus: { color: "#fff", fontSize: 24 },
  input: {
    flex: 1,
    backgroundColor: "#1F2C34",
    borderRadius: 20,
    paddingHorizontal: 12,
    color: "#fff",
    marginHorizontal: 6,
  },
  sendBtn: {
    backgroundColor: "#25D366",
    borderRadius: 20,
    padding: 10,
  },
});