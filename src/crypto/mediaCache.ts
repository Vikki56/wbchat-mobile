import * as SecureStore from "expo-secure-store";

function key(hash: string) {
  return `media:${hash}`;
}

export async function cacheMedia(
  hash: string,
  base64: string
) {
  await SecureStore.setItemAsync(key(hash), base64);
}

export async function loadCachedMedia(
  hash: string
): Promise<string | null> {
  return await SecureStore.getItemAsync(key(hash));
}