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

// Reads the saved list and name from the device.
// Returns null if nothing has been saved yet.
export async function loadPersisted(storage: StorageLike = AsyncStorage): Promise<SavedData | null> {
  const saved = await storage.getItem(STORAGE_KEY);
  if (!saved) return null;

  const data = JSON.parse(saved);
  return {
    items: Array.isArray(data.items) ? data.items : [],
    userName: typeof data.userName === 'string' ? data.userName : undefined,
  };
}

// The parts of the store we want to keep between sessions
const pickSavedData = (state: RootState): SavedData => ({ items: state.shopping.items, userName: state.settings.userName });

// Saves to the device every time the list or name changes.
// Call this AFTER loading, so an empty store never overwrites saved data.
// Returns a function that stops saving.
export function attachPersistence(
  store: Pick<AppStore, 'getState' | 'subscribe'>,
  storage: StorageLike = AsyncStorage,
  onError: (error: unknown) => void = () => {}
) {
  let previous = pickSavedData(store.getState());

  return store.subscribe(() => {
    const current = pickSavedData(store.getState());

    // Skip if nothing we care about changed (for example, only the toast changed)
    if (current.items === previous.items && current.userName === previous.userName) return;
    previous = current;

    Promise.resolve(storage.setItem(STORAGE_KEY, JSON.stringify(current))).catch(onError);
  });
}
