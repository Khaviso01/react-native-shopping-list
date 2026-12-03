// Integration tests: use the real Redux store together with saving and loading.

// AsyncStorage needs a native module, so tests use the library's built-in mock
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

import { makeStore } from '../src/store/store';
import { addItem, editItem, deleteItem, toggleItem, hydrateItems, selectItems, selectStats } from '../src/store/shoppingSlice';
import { setUserName, hydrateSettings, selectUserName } from '../src/store/settingsSlice';
import { attachPersistence, loadPersisted, STORAGE_KEY } from '../src/store/persistence';

// A tiny fake storage that keeps data in memory instead of on a device
const memoryStorage = (initial: Record<string, string> = {}) => {
  const data: Record<string, string> = { ...initial };
  return {
    data,
    getItem: jest.fn(async (k) => (k in data ? data[k] : null)),
    setItem: jest.fn(async (k, v) => { data[k] = v; }),
  };
};
// Waits a moment so the async save can finish
const flush = () => new Promise((r) => setTimeout(r, 0));

// Several actions in a row, like a real shopping session
describe('store: add / edit / delete / toggle flow', () => {
  it('runs a full shopping session through the real store', () => {
    const store = makeStore();
    store.dispatch(addItem({ id: '1', name: 'Milk', quantity: 1, note: '2 L' }));
    store.dispatch(addItem({ id: '2', name: 'Apples', quantity: 1, note: '1 kg' }));
    store.dispatch(editItem({ id: '2', changes: { quantity: 2 } }));
    store.dispatch(toggleItem('1'));

    expect(selectItems(store.getState()).map((i) => [i.name, i.quantity, i.purchased])).toEqual([
      ['Apples', 2, false],
      ['Milk', 1, true],
    ]);
    expect(selectStats(store.getState())).toMatchObject({ total: 2, toBuy: 1, percent: 50 });

    store.dispatch(deleteItem('2'));
    expect(selectItems(store.getState())).toHaveLength(1);
    expect(store.getState().shopping.notice?.message).toBe('Deleted "Apples"');
  });

  it('surfaces validation problems as error notices', () => {
    const store = makeStore();
    store.dispatch(addItem({ name: '   ', quantity: 1 }));
    expect(store.getState().shopping.notice?.type).toBe('error');
    expect(selectItems(store.getState())).toHaveLength(0);
  });

  it('updates the user name and ignores blank names', () => {
    const store = makeStore();
    store.dispatch(setUserName('Thandi'));
    expect(selectUserName(store.getState())).toBe('Thandi');
    store.dispatch(setUserName('   '));
    expect(selectUserName(store.getState())).toBe('Thandi');
  });
});

// Saving to and loading from storage
describe('persistence', () => {
  it('saves to storage whenever items or the user name change', async () => {
    const storage = memoryStorage();
    const store = makeStore();
    attachPersistence(store, storage);

    store.dispatch(addItem({ id: '1', name: 'Eggs', quantity: 12 }));
    await flush();
    store.dispatch(setUserName('Lerato'));
    await flush();

    const saved = JSON.parse(storage.data[STORAGE_KEY]);
    expect(saved!.items[0]).toMatchObject({ name: 'Eggs', quantity: 12 });
    expect(saved!.userName).toBe('Lerato');
  });

  it('does not write when unrelated state (notices) changes', async () => {
    const storage = memoryStorage();
    const store = makeStore();
    attachPersistence(store, storage);
    store.dispatch({ type: 'shopping/dismissNotice' });
    await flush();
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it('restores the saved list in a brand new store (simulates reopening the app)', async () => {
    const storage = memoryStorage();
    const first = makeStore();
    attachPersistence(first, storage);
    first.dispatch(addItem({ id: '1', name: 'Bread', quantity: 1 }));
    first.dispatch(toggleItem('1', 999));
    first.dispatch(setUserName('Sipho'));
    await flush();

    const second = makeStore();
    const saved = await loadPersisted(storage);
    second.dispatch(hydrateItems(saved!.items));
    second.dispatch(hydrateSettings({ userName: saved!.userName }));

    expect(selectItems(second.getState())).toEqual(selectItems(first.getState()));
    expect(selectItems(second.getState())[0]).toMatchObject({ name: 'Bread', purchased: true, purchasedAt: 999 });
    expect(selectUserName(second.getState())).toBe('Sipho');
  });

  it('returns null when nothing is saved and throws on corrupt data', async () => {
    expect(await loadPersisted(memoryStorage())).toBeNull();
    await expect(loadPersisted(memoryStorage({ [STORAGE_KEY]: '{not json' }))).rejects.toThrow();
  });

  it('reports save failures through onError', async () => {
    const storage = { getItem: jest.fn(), setItem: jest.fn(() => Promise.reject(new Error('disk full'))) };
    const onError = jest.fn();
    const store = makeStore();
    attachPersistence(store, storage, onError);
    store.dispatch(addItem({ name: 'Rice', quantity: 1 }));
    await flush();
    expect(onError).toHaveBeenCalled();
  });
});
