// src/storage/authStorage.ts
import { MMKV } from '../storage/mmkv';

const AUTH_KEYS = {
  isLoggedIn: 'isLoggedIn',
  email: 'user_email',
} as const;

export const authStorage = {
  async setLoggedIn(email: string) {
    await MMKV.setBoolAsync(AUTH_KEYS.isLoggedIn, true);
    await MMKV.setStringAsync(AUTH_KEYS.email, email);
  },

  async clear() {
    await MMKV.setBoolAsync(AUTH_KEYS.isLoggedIn, false);
    await MMKV.removeItem(AUTH_KEYS.email);
  },

  async isLoggedIn(): Promise<boolean> {
    const value = await MMKV.getBoolAsync(AUTH_KEYS.isLoggedIn);
    return value === true;
  },

  async getEmail(): Promise<string | null> {
    const value = await MMKV.getStringAsync(AUTH_KEYS.email);
    return value || null;
  },
};
