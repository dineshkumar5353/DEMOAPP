
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { MMKV } from '../storage/mmkv';
import Config from 'react-native-config';


interface SupabaseEnv {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
}

const ENV = Config as unknown as SupabaseEnv;

interface StorageAdapter {
  getItem: (key: string) => string | null | Promise<string | null>;
  setItem: (key: string, value: string) => void | Promise<void>;
  removeItem: (key: string) => void | Promise<void>;
}

const mmkvStorageAdapter: StorageAdapter = {
  getItem: (key: string) => {
    const value = MMKV.getString(key);
    return value ?? null;
  },
  setItem: (key: string, value: string) => {
    MMKV.setString(key, value);
  },
  removeItem: (key: string) => {
    MMKV.removeItem(key);
  },
};

const SUPABASE_URL = ENV.SUPABASE_URL;
const SUPABASE_ANON_KEY = ENV.SUPABASE_ANON_KEY;


if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    'Missing Supabase env vars. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file.',
  );
}

export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: mmkvStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
