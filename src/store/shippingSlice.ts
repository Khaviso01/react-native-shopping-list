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