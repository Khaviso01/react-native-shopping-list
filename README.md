# Shopping List App

A React Native (Expo) shopping list that uses **Redux Toolkit** for state, saves to the device with **AsyncStorage**, is written in **TypeScript**, uses the **Geist** typeface, and adapts to phones, tablets and the web.

[Download the Application APK here](https://drive.google.com/drive/folders/18n-HnW8iFfusCyuLRepa3Gqzrp8FD39a?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto)

## Application Preview

<img src="assets/rn-shopping-list-preview.png" alt="Shopping List app preview" width="600"/>

## Developer guide

### Requirements
- Node.js 20 or 22 (LTS). Check with `node -v`.
- npm (comes with Node)
- Git
- To run on a phone: the **Expo Go** app (iOS or Android). On a computer: any modern browser.
- To build an APK: a free [Expo account](https://expo.dev/signup)

### Clone the project
```bash
git clone https://github.com/<your-username>/react-native-shopping-list.git
cd react-native-shopping-list
npm install
```
Replace `<your-username>` with the GitHub account that owns the repository. Wait for `npm install` to finish with no red errors before moving on.

### Run the app
```bash
npm start      # opens the Expo dev tools
```
Then press `w` for the browser, `i` for the iOS simulator, `a` for the Android emulator, or scan the QR code with Expo Go on your phone (your phone and computer must be on the same Wi-Fi).

If something looks wrong after pulling new changes, restart with a clean cache:
```bash
npx expo start -c
```

### Run the tests
```bash
npm test            # run the Jest tests
npm run typecheck   # check the TypeScript types
```
31 tests cover the reducers, validation, selectors, the full store flow, and persistence (save, restore after "reopening" the app, corrupt data and save failures).

### Build an Android APK

An APK is an installable Android app file you can send to a phone. The easiest way is **EAS Build**, Expo's cloud build service. It builds in the cloud, so you don't need Android Studio.

**One-time setup**

1. Give the app an Android package name. In `app.json`, add a `package` inside the `android` section:
   ```json
   "android": {
     "package": "com.yourname.shoppinglist"
   }
   ```
   Use your own name, all lowercase, with no spaces. It must be unique and can't be changed once the app is published.

2. Create a file called `eas.json` in the project root (next to `package.json`) with this content:
   ```json
   {
     "cli": { "version": ">= 12.0.0" },
     "build": {
       "preview": {
         "distribution": "internal",
         "android": { "buildType": "apk" }
       },
       "production": {}
     }
   }
   ```
   The `preview` profile produces an **APK** you can install directly. The `production` profile produces an `.aab` file, which is the format the Google Play Store needs.

3. Install the EAS tool and log in:
   ```bash
   npm install -g eas-cli
   eas login
   ```

4. Link the project to your Expo account (this adds a project ID to `app.json`):
   ```bash
   eas init
   ```

**Build the APK**
```bash
eas build --platform android --profile preview
```
- When asked about a keystore (the app's signing key), choose to let EAS generate one.
- The build runs in the cloud and takes around 10 to 20 minutes. Free accounts may wait in a queue first.
- When it finishes, the terminal shows a link and a QR code. Open the link to download the `.apk`.
- You can also find all your builds at [expo.dev](https://expo.dev) under your project's **Builds** tab.

**Install the APK on a phone**
1. Download the `.apk` onto the phone (or send it by email or a messaging app).
2. Open it. If Android blocks it, allow **Install unknown apps** for the app you opened it from (Settings, then Apps, or Security).
3. Tap **Install**.

Or install over USB from your computer with Android's `adb` tool:
```bash
adb install path/to/your-app.apk
```

**Build locally instead (optional)**

If you have Android Studio (with the Android SDK) and JDK 17 installed, you can build on your own machine:
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease        # on Windows use: gradlew.bat assembleRelease
```
The APK is created at `android/app/build/outputs/apk/release/app-release.apk`.
This release build is signed with a debug key, which is fine for testing but not for the Play Store. Use the EAS `production` profile for a store-ready build.

**Build problems**
- *"Android package is required"*: add `android.package` to `app.json` (step 1).
- *"Not logged in"*: run `eas login` again.
- *Build fails during install*: run `npm install` locally, make sure `npm run typecheck` and `npm test` pass, and commit your changes before building.
- To see why a cloud build failed, open it on expo.dev and read the **Build logs**.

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
assets/                     Images used by the app and this README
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