# PrayWise Mobile

PrayWise is a React Native Expo conversion of the original React web app. It preserves the same splash, onboarding, authentication simulation, AI counsellor chat, Bible verses, guided prayers, mood check-ins, saved content, notifications, and profile workflows.

## Run

```bash
npm install
npx expo start
```

Open the app in Expo Go, an Android emulator, or an iOS simulator.

## Optional AI backend

The chat screen works offline with a local faith-guidance response generator. To connect it to a production AI backend, expose a POST endpoint compatible with `{ "message": string }` or `{ "messages": [...] }`, then set:

```bash
EXPO_PUBLIC_CHAT_API_URL=https://your-domain.com/api/chat
```

## Structure

- `app/` - Expo Router screens and tab navigation
- `components/` - reusable mobile UI and PrayWise cards
- `constants/` - colors, copy, verses, prayers, and static app data
- `context/` - theme provider
- `services/` - chat service and backend bridge
- `utils/` - share helpers
- `assets/` - app icon, splash, and user image
