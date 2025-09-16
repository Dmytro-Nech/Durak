# Durak (Подкидной)

React Native + Expo implementation of the classic Durak card game. The project targets Android (primary) and the web build for Windows via Expo Router. The UI supports Russian, Ukrainian, and English.

## Tech Stack
- Expo (React Native, TypeScript)
- Expo Router
- i18next + react-i18next
- AsyncStorage for local persistence
- NativeWind (Tailwind styling)
- Jest for unit tests (game logic)

## Project Status
Initial scaffolding is in place:
- Navigation and screens (Menu, Settings, Stats, Game)
- Localization setup with RU/UK/EN translations
- Settings & statistics providers backed by AsyncStorage helpers
- Core game engine module with deck helpers and rule validation primitives
- UI components for game table primitives (cards, piles, action bar, badges)

Next steps include implementing full game loop, AI behaviours for three difficulty levels, drag & drop interactions, and Jest coverage for the rules engine.

## Development
Once Node.js and the Expo CLI are available:

```bash
npm install
npm run start
```

Run unit tests with:

```bash
npm test
```

