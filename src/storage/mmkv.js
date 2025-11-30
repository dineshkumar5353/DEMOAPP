import MMKVStorage from "react-native-mmkv-storage";

export const MMKV = new MMKVStorage.Loader()
  .withEncryption()        // optional (safe for auth tokens)
  .initialize();

export const clearMMKV = async () => {
  await MMKV.clearStore();  // 👈 correct API for react-native-mmkv-storage
};