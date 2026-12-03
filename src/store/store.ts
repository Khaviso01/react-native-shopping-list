import { combineReducers, configureStore } from '@reduxjs/toolkit';
import shopping from './shoppingSlice';
import settings from './settingsSlice';

const rootReducer = combineReducers({ shopping, settings });

// Types describing the whole store, handy for typing tests and helpers
export type RootState = ReturnType<typeof rootReducer>;

// Builds a new store. Tests call this to get a fresh store each time.
export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({ reducer: rootReducer, preloadedState });

export type AppStore = ReturnType<typeof makeStore>;

// The store the app uses
export const store = makeStore();
