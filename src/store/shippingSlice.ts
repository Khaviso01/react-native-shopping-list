import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';

// Limits used when checking user input
export const MAX_NAME = 40;
export const MAX_NOTE = 24;
export const MIN_QTY = 1;
export const MAX_QTY = 99;

// One item on the shopping list
export interface Item {
    id: string;
    name: string;
    note: string;
    quantity: number;
    purchased: boolean;
    createdAt: number;
    purchasedAt: number | null;
}

// The values a user types when adding or editing an item
export interface ItemInput {
    name: string;
    quantity: number;
    note?: string;
}

// Message shown in the toast
export interface Notice {
    seq: number;
    type: 'success' | 'error';
    message: string;
}

export interface ShoppingState {
    items: Item[];
    notice: Notice | null;
    noticeCount: number;
}

// What addItem sends to the reducer once the id and date have been filled in
type NewItemPayload = Required<ItemInput> & { id: string; createdAt: number };

// Checks an item and returns an error message, or null if it is valid.
// The UI uses this for inline errors and the reducers use it as a safety net.
export function validateItem(
    { name, quantity, note = '' }: ItemInput,
    items: { id: string; name: string }[] = [],
    ignoreId: string | null = null
): string | null {
    const trimmedName = (name ?? '').trim();

    if (!trimmedName) return 'Enter an item name.';
    if (trimmedName.length > MAX_NAME) return `Item name must be ${MAX_NAME} characters or fewer.`;

    if (!Number.isInteger(quantity) || quantity < MIN_QTY || quantity > MAX_QTY) {
        return `Quantity must be a whole number from ${MIN_QTY} to ${MAX_QTY}.`;
    }

    if ((note ?? '').trim().length > MAX_NOTE) return `Details must be ${MAX_NOTE} characters or fewer.`;

    // Block duplicate names (ignoring upper/lower case), except for the item being edited
    const isDuplicate = items.some(
        (item) => item.id !== ignoreId && item.name.trim().toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) return `"${trimmedName}" is already on your list.`;

    return null;
}

const initialState: ShoppingState = {
    items: [],
    // Message shown in the toast, for example Added "Milk"
    notice: null,
    // Counts notices so the toast can tell two identical messages apart
    noticeCount: 0,
};

// Saves a message that the toast will display
function setNotice(state: ShoppingState, type: Notice['type'], message: string) {
    state.noticeCount += 1;
    state.notice = { seq: state.noticeCount, type, message };
}

// Simple unique id for a new item
const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const shoppingSlice = createSlice({
    name: 'shopping',
    initialState,
    reducers: {
        // Add a new item to the top of the list.
        // "prepare" creates the id and date so the reducer itself stays predictable.
        addItem: {
            prepare({ name, quantity = 1, note = '', id, createdAt }: ItemInput & { id?: string; createdAt?: number }) {
                return { payload: { name, quantity, note, id: id ?? makeId(), createdAt: createdAt ?? Date.now() } };
            },
            reducer(state, { payload }: PayloadAction<NewItemPayload>) {
                const error = validateItem(payload, state.items);
                if (error) {
                    setNotice(state, 'error', error);
                    return;
                }

                state.items.unshift({
                    id: payload.id,
                    name: payload.name.trim(),
                    note: payload.note.trim(),
                    quantity: payload.quantity,
                    purchased: false,
                    createdAt: payload.createdAt,
                    purchasedAt: null,
                });
                setNotice(state, 'success', `Added "${payload.name.trim()}"`);
            },
        },

        // Change the name, details or quantity of an existing item
        editItem(state, { payload }: PayloadAction<{ id: string; changes: Partial<ItemInput> }>) {
            const { id, changes } = payload;

            const item = state.items.find((i) => i.id === id);
            if (!item) {
                setNotice(state, 'error', 'That item no longer exists.');
                return;
            }

            // Start from the current values and apply only what was changed
            const updated = { name: item.name, quantity: item.quantity, note: item.note, ...changes };

            const error = validateItem(updated, state.items, id);
            if (error) {
                setNotice(state, 'error', error);
                return;
            }

            item.name = updated.name.trim();
            item.quantity = updated.quantity;
            item.note = (updated.note ?? '').trim();
            setNotice(state, 'success', `Saved changes to "${item.name}"`);
        },

        // Remove one item from the list
        deleteItem(state, { payload: id }: PayloadAction<string>) {
            const item = state.items.find((i) => i.id === id);
            if (!item) return;

            state.items = state.items.filter((i) => i.id !== id);
            setNotice(state, 'success', `Deleted "${item.name}"`);
        },

        // Tick or untick an item as purchased
        toggleItem: {
            prepare(id: string, purchasedAt: number = Date.now()) {
                return { payload: { id, purchasedAt } };
            },
            reducer(state, { payload }: PayloadAction<{ id: string; purchasedAt: number }>) {
                const item = state.items.find((i) => i.id === payload.id);
                if (!item) return;

                item.purchased = !item.purchased;
                item.purchasedAt = item.purchased ? payload.purchasedAt : null;
            },
        },

        // Remove every purchased item
        clearPurchased(state) {
            const count = state.items.filter((i) => i.purchased).length;
            if (count === 0) {
                setNotice(state, 'error', 'No purchased items to clear.');
                return;
            }

            state.items = state.items.filter((i) => !i.purchased);
            setNotice(state, 'success', `Cleared ${count} purchased ${count === 1 ? 'item' : 'items'}`);
        },

        // Remove everything from the list
        clearAll(state) {
            state.items = [];
            setNotice(state, 'success', 'Your list is now empty');
        },

        // Load the saved list when the app starts
        hydrateItems(state, { payload }: PayloadAction<Item[] | null>) {
            state.items = Array.isArray(payload) ? payload : [];
        },

        // Show a custom message in the toast
        showNotice(state, { payload }: PayloadAction<{ type: Notice['type']; message: string }>) {
            setNotice(state, payload.type, payload.message);
        },

        // Hide the toast
        dismissNotice(state) {
            state.notice = null;
        },
    },
});

export const {
    addItem, editItem, deleteItem, toggleItem, clearPurchased, clearAll,
    hydrateItems, showNotice, dismissNotice,
} = shoppingSlice.actions;

// Selectors: small helpers that read data from the store
type StateWithShopping = { shopping: ShoppingState };
export const selectItems = (state: StateWithShopping) => state.shopping.items;
export const selectNotice = (state: StateWithShopping) => state.shopping.notice;

// Totals for the summary card (items, to buy, percent purchased)
export const selectStats = createSelector(selectItems, (items) => {
    const total = items.length;
    const purchased = items.filter((i) => i.purchased).length;
    const percent = total === 0 ? 0 : Math.round((purchased / total) * 100);

    return { total, purchased, toBuy: total - purchased, percent };
});

export default shoppingSlice.reducer;