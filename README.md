# Shopping List App

A React Native (Expo) shopping list that uses **Redux Toolkit** for state, saves to the device with **AsyncStorage**, is written in **TypeScript**, uses the **Geist** typeface, and adapts to phones, tablets and the web.

---

## Application Preview

<img src="assets/rn-shopping-list-preview.png" alt="medioptima app preview" width="600"/>

## Developer guide

### Requirements
- Node.js 18 or newer
- npm
- To run on a phone: the **Expo Go** app (iOS or Android). On a computer: any modern browser.

### Set up and run
```bash
npm install
npx expo install --fix   # optional: aligns package versions with the latest Expo SDK
npm start                # opens the Expo dev tools
```
Then press `w` for the browser, `i` for the iOS simulator, `a` for the Android emulator, or scan the QR code with Expo Go.

### Run the tests
```bash
npm test            # run the Jest tests
npm run typecheck   # check the TypeScript types
```
31 tests cover the reducers, validation, selectors, the full store flow, and persistence (save, restore after "reopening" the app, corrupt data and save failures).

### Project structure
```
App.tsx                      Loads saved data, attaches persistence, renders tabs + toast
src/
  store/
    shoppingSlice.ts        Items state: addItem, editItem, deleteItem, toggleItem,
                            clearPurchased, clearAll + validateItem + selectors
    settingsSlice.ts        User name for the greeting
    store.ts                configureStore / makeStore (makeStore is used by tests)
    persistence.ts          loadPersisted + attachPersistence (AsyncStorage)
  screens/                  HomeScreen, HistoryScreen, SettingsScreen
  components/               HomeHeader, ItemRow, ItemEditor (add/edit sheet),
                            ConfirmDialog, ItemMenu, FilterMenu, ProgressRing,
                            Toast, BottomNav, ModalShell, Button
  hooks/useResponsive.ts    Screen size, columns and item widths
  theme.ts                  Colours, Geist font names, radii, shadows
__tests__/                  Reducer unit tests + store/persistence integration tests
```

### Code style
- TypeScript with `strict` mode on. Files that contain JSX are `.tsx`; plain logic files (store, hook, theme, tests) are `.ts`.
- Shared types such as `Item` and `Notice` live in `src/store/shoppingSlice.ts`; each component has a small `Props` interface above it.
- Every file starts with simple imports, then small functions, then a `styles` object at the bottom.
- Comments start with `//` and explain what a block is for, for example `// Delete confirmed`.
- Layout sizes live in one hook (`useResponsive`), colours and fonts live in one file (`theme.ts`).

### How it works
- **Redux**: `shopping.items` holds the list. Reducers validate input with the shared `validateItem` function, so bad data never enters the store even if the UI is bypassed.
- **Feedback**: every add, edit, delete and error writes a `notice` into the store. The `Toast` component shows it, so feedback is consistent and testable.
- **Persistence**: on launch the app reads the saved snapshot, hydrates the store, and only then subscribes to changes. This stops an empty store from overwriting saved data. If loading or saving fails, an error toast is shown.
- **Typography**: Geist is loaded in `App.tsx` with `@expo-google-fonts/geist`. React Native needs one font file per weight, so styles use `fonts.regular`, `fonts.bold` and so on from `src/theme.ts` instead of `fontWeight`. The app waits for the fonts to load before it shows.
- **Responsive layout**: `useResponsive` reads the live window size. Phones get a single column with a bottom-sheet editor. From 768px wide the list becomes two columns, content is centred with a max width, and sheets turn into centred cards. Rotation and web window resizing are handled automatically.
- **Accessibility**: all controls have labels, roles and states (checkboxes report checked/unchecked, tabs report selected, the progress ring reports a value). Toasts and form errors are live regions, and touch targets are at least 44px.

### Redux actions
| Action | Payload | Effect |
|---|---|---|
| `addItem` | `{ name, quantity?, note? }` | Adds to the top of the list after validating |
| `editItem` | `{ id, changes: { name?, quantity?, note? } }` | Updates the item after validating |
| `deleteItem` | `id` | Removes the item |
| `toggleItem` | `id` | Marks purchased or not purchased |
| `clearPurchased` | none | Removes all purchased items |
| `clearAll` | none | Empties the list |

Validation rules: name required and up to 40 characters, no duplicates (ignoring case), quantity a whole number from 1 to 99, details up to 24 characters.

---

## User guide

**Home**
- **Add an item**: tap the yellow **+** button, enter a name (and optionally details like "2 L" and a quantity), then tap **Add to List**.
- **Mark as bought**: tap an item's checkbox. The ring at the top shows how much of your list is done.
- **Edit or delete**: tap the **⋮** menu on an item. Choose **Edit item** to change the name, details or quantity, or **Delete item** and confirm.
- **Filter and sort**: tap the filter icon next to "My List" to show all, to-buy or purchased items, or sort newest first or A to Z.

**History**: shows what you've bought. Tap the undo arrow to move an item back to your list, the bin to delete it, or **Clear purchased** to remove them all.

**Settings**: change the name in your greeting, or delete every item on the list.

Your list is saved automatically on your device and is there when you reopen the app.
