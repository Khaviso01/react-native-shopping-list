import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Item } from './shoppingSlice';
import type { AppStore, RootState } from './store';

// The only two storage methods we need (AsyncStorage has them, and so does the fake used in tests)
export interface StorageLike {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

// What we keep on the device
export interface SavedData {
  items: Item[];
  userName?: string;
}

export const STORAGE_KEY = 'shopping-list-app/v1';