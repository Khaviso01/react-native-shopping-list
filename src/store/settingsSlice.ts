import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const DEFAULT_NAME = 'Khaviso';
export const MAX_USER_NAME = 20;

export interface SettingsState {
  userName: string;
}

const initialState: SettingsState = { userName: DEFAULT_NAME };

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Change the name shown in the greeting (blank names are ignored)
    setUserName(state, { payload }: PayloadAction<string>) {
      const name = payload.trim().slice(0, MAX_USER_NAME);
      if (name) state.userName = name;
    },

    // Load the saved name when the app starts
    hydrateSettings(state, { payload }: PayloadAction<{ userName?: string }>) {
      if (payload.userName) state.userName = payload.userName;
    },
  },
});

export const { setUserName, hydrateSettings } = settingsSlice.actions;
export const selectUserName = (state: { settings: SettingsState }) => state.settings.userName;
export default settingsSlice.reducer;
