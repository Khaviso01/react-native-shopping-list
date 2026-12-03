// Unit tests for the shopping list reducers, validation and selectors.
// Each test calls the reducer directly with an action and checks the new state.

import reducer, {
  addItem, editItem, deleteItem, toggleItem, clearPurchased, clearAll,
  hydrateItems, dismissNotice, validateItem, selectStats, Item,
} from '../src/store/shoppingSlice';

// Starting states used by many tests: an empty list, and a list with one item (Milk)
const empty = reducer(undefined, { type: '@@init' });
const withMilk = reducer(empty, addItem({ id: 'a', name: 'Milk', quantity: 1, note: '2 L', createdAt: 1 }));

// Input rules: name, quantity, details and duplicates
describe('validateItem', () => {
  it('accepts a normal item', () => {
    expect(validateItem({ name: 'Eggs', quantity: 2 })).toBeNull();
  });
  it('rejects empty and whitespace names', () => {
    expect(validateItem({ name: '   ', quantity: 1 })).toMatch(/name/i);
  });
  it('rejects bad quantities', () => {
    expect(validateItem({ name: 'Eggs', quantity: 0 })).toMatch(/quantity/i);
    expect(validateItem({ name: 'Eggs', quantity: 100 })).toMatch(/quantity/i);
    expect(validateItem({ name: 'Eggs', quantity: 1.5 })).toMatch(/quantity/i);
    expect(validateItem({ name: 'Eggs', quantity: NaN })).toMatch(/quantity/i);
  });
  it('rejects case-insensitive duplicates, but allows the item being edited', () => {
    const items = [{ id: 'a', name: 'Milk' }];
    expect(validateItem({ name: ' milk ', quantity: 1 }, items)).toMatch(/already/i);
    expect(validateItem({ name: 'milk', quantity: 1 }, items, 'a')).toBeNull();
  });
});

// Adding items
describe('addItem', () => {
  it('adds a trimmed item to the top of the list and sets a success notice', () => {
    const s = reducer(withMilk, addItem({ id: 'b', name: '  Bread ', quantity: 2, createdAt: 2 }));
    expect(s.items.map((i) => i.name)).toEqual(['Bread', 'Milk']);
    expect(s.items[0]).toMatchObject({ id: 'b', quantity: 2, purchased: false, purchasedAt: null });
    expect(s.notice).toMatchObject({ type: 'success', message: 'Added "Bread"' });
  });
  it('generates an id when none is supplied', () => {
    const s = reducer(empty, addItem({ name: 'Eggs', quantity: 1 }));
    expect(typeof s.items[0].id).toBe('string');
    expect(s.items[0].id.length).toBeGreaterThan(3);
  });
  it('rejects invalid input with an error notice and leaves items untouched', () => {
    const s = reducer(withMilk, addItem({ name: '', quantity: 1 }));
    expect(s.items).toHaveLength(1);
    expect(s.notice?.type).toBe('error');
  });
  it('rejects duplicates', () => {
    const s = reducer(withMilk, addItem({ name: 'MILK', quantity: 1 }));
    expect(s.items).toHaveLength(1);
    expect(s.notice?.message).toMatch(/already/i);
  });
});

// Editing items
describe('editItem', () => {
  it('updates name, quantity and note', () => {
    const s = reducer(withMilk, editItem({ id: 'a', changes: { name: 'Oat milk', quantity: 3, note: '1 L' } }));
    expect(s.items[0]).toMatchObject({ name: 'Oat milk', quantity: 3, note: '1 L' });
    expect(s.notice).toMatchObject({ type: 'success' });
  });
  it('allows a partial update (quantity only)', () => {
    const s = reducer(withMilk, editItem({ id: 'a', changes: { quantity: 4 } }));
    expect(s.items[0]).toMatchObject({ name: 'Milk', quantity: 4 });
  });
  it('rejects invalid edits and keeps the original', () => {
    const s = reducer(withMilk, editItem({ id: 'a', changes: { name: '' } }));
    expect(s.items[0].name).toBe('Milk');
    expect(s.notice?.type).toBe('error');
  });
  it('errors when the item does not exist', () => {
    const s = reducer(withMilk, editItem({ id: 'nope', changes: { name: 'X' } }));
    expect(s.notice?.type).toBe('error');
  });
  it('rejects renaming to another existing item', () => {
    const two = reducer(withMilk, addItem({ id: 'b', name: 'Bread', quantity: 1 }));
    const s = reducer(two, editItem({ id: 'b', changes: { name: 'milk' } }));
    expect(s.items.find((i) => i.id === 'b')?.name).toBe('Bread');
  });
});

// Deleting items
describe('deleteItem', () => {
  it('removes the item and sets a notice', () => {
    const s = reducer(withMilk, deleteItem('a'));
    expect(s.items).toEqual([]);
    expect(s.notice?.message).toBe('Deleted "Milk"');
  });
  it('does nothing for an unknown id', () => {
    const s = reducer(withMilk, deleteItem('zzz'));
    expect(s.items).toHaveLength(1);
  });
});

// Ticking items as purchased
describe('toggleItem', () => {
  it('marks purchased with a timestamp, then un-marks', () => {
    const on = reducer(withMilk, toggleItem('a', 123));
    expect(on.items[0]).toMatchObject({ purchased: true, purchasedAt: 123 });
    const off = reducer(on, toggleItem('a'));
    expect(off.items[0]).toMatchObject({ purchased: false, purchasedAt: null });
  });
});

// Bulk actions, loading saved data and the toast notice
describe('clearPurchased / clearAll / hydrate / notices', () => {
  const mixed = reducer(
    reducer(withMilk, addItem({ id: 'b', name: 'Bread', quantity: 1 })),
    toggleItem('a')
  );
  it('clears only purchased items', () => {
    const s = reducer(mixed, clearPurchased());
    expect(s.items.map((i) => i.id)).toEqual(['b']);
    expect(s.notice?.type).toBe('success');
  });
  it('errors when nothing is purchased', () => {
    expect(reducer(empty, clearPurchased()).notice?.type).toBe('error');
  });
  it('clears everything', () => {
    expect(reducer(mixed, clearAll()).items).toEqual([]);
  });
  it('hydrates from saved items and ignores non-arrays', () => {
    expect(reducer(empty, hydrateItems([{ id: 'x', name: 'Saved' }] as Item[])).items).toHaveLength(1);
    expect(reducer(withMilk, hydrateItems(null)).items).toEqual([]);
  });
  it('dismisses notices and increments the sequence for each new one', () => {
    const s1 = reducer(empty, addItem({ name: 'A', quantity: 1 }));
    const s2 = reducer(s1, addItem({ name: 'B', quantity: 1 }));
    expect(s2.notice!.seq).toBeGreaterThan(s1.notice!.seq);
    expect(reducer(s2, dismissNotice()).notice).toBeNull();
  });
});

// Numbers shown in the summary card
describe('selectStats', () => {
  it('computes totals and percent purchased', () => {
    let s = empty;
    ['Milk', 'Bread', 'Eggs', 'Apples', 'Chicken'].forEach((n, i) => {
      s = reducer(s, addItem({ id: `i${i}`, name: n, quantity: 1 }));
    });
    s = reducer(reducer(s, toggleItem('i0')), toggleItem('i1'));
    expect(selectStats({ shopping: s })).toEqual({ total: 5, purchased: 2, toBuy: 3, percent: 40 });
  });
  it('returns 0% for an empty list', () => {
    expect(selectStats({ shopping: empty }).percent).toBe(0);
  });
});
