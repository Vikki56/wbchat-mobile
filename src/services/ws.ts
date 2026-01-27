import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client: Client | null = null;

/**
 * Connect WebSocket for THIS device only
 */
export function connectWS(
  deviceId: string,
  onMessage: (payload: any) => void
) {
  if (client?.connected) return;

  client = new Client({
    webSocketFactory: () =>
      new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 3000,
    debug: () => {},
    onConnect: () => {
      client?.subscribe(
        `/topic/device-${deviceId}`,
        (message) => {
          const payload = JSON.parse(message.body);
          onMessage(payload);
        }
      );
    },
  });

  client.activate();
}

export function disconnectWS() {
  client?.deactivate();
  client = null;
}

/**
 * Send encrypted envelope to backend (fanout handled server-side)
 */
export function sendEncryptedWS(payload: {
  receiverUserId: string;
  senderDeviceId: string;
  encryptedEnvelope: string;
}) {
  if (!client?.connected) return;

  client.publish({
    destination: "/app/chat.send",
    body: JSON.stringify(payload),
  });
}