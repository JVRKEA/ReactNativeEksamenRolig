# Rolig

Rolig er en app, der skal være et roligt sted at lande for mennesker, som har det svært, fx med autisme, uro eller overvældelse. Appen er lavet som eksamensprojekt i faget Mobiludvikling (React Native).

Appen er bygget med få farver, ingen tidspres og ingen pointjagt. Man kan hele tiden springe over, holde pause eller gå ud.

## Hvad kan appen?

- **Check-in:** Når appen åbnes, kan man vælge, hvordan man har det (godt, okay, træt, urolig, ked af det, vred eller overvældet) og skrive en kort note. Man kan også springe over.
- **Pop bobler:** Et roligt spil, hvor man trykker på bobler, der stiger op over skærmen. Spillet starter med en nedtælling (3, 2, 1).
- **Åndedrætsøvelse:** En cirkel, der vokser og skrumper, så man kan følge med i sin vejrtrækning.
- **Rolig tilstand:** Er man urolig, ked af det, vred eller overvældet, bliver spillene blidere: langsommere og færre bobler, og en længere udånding i åndedrætsøvelsen.
- **Min historik:** En oversigt over tidligere check-ins, hvor man også kan slette dem.
- **Indstillinger:** Man kan vælge hastighed og størrelse på boblerne samt farvetema (Lys, Rosa eller Nat). Valgene gemmes på telefonen.

## Teknologi

- Expo (SDK 58) og React Native, skrevet i JavaScript
- React Navigation (native stack) til at skifte mellem skærme
- Firebase Firestore til at gemme check-ins i skyen
- AsyncStorage til at gemme indstillinger og et anonymt bruger-id på telefonen
- react-native-game-engine til spillene (entities, systemer og renderere)
- React Context til fælles tilstand: indstillinger, farvetema og humør
- react-native-safe-area-context, så indhold ikke havner under kamera, ur eller hjemmelinje

## Sådan kører du appen

1. Installer pakkerne:

   ```
   npm install
   ```

2. Start appen:

   ```
   npx expo start
   ```

3. Scan QR-koden med Expo Go på din telefon.

Firebase-opsætningen ligger i `firebaseConfig.js`.

## Mapper og filer

| Fil eller mappe | Hvad den indeholder |
|---|---|
| `App.js` | Navigation og opsætning af hele appen |
| `AppContext.js` | Context med indstillinger, farvetema og humør |
| `dataService.js` | Alt der har med Firestore og AsyncStorage at gøre |
| `theme.js` | Farvetemaerne Lys, Rosa og Nat |
| `moods.js` | De syv humører og om de giver rolig tilstand |
| `helpers.js` | Små hjælpefunktioner (tid og beskeder) |
| `Button.js`, `Choice.js` | Genbrugelige knapper |
| `screens/` | Skærmene: check-in, menu, spil, historik og indstillinger |
| `game/` | Spillene: `entities.js`, `systems.js` og `renderers.js` |

`index.js`, `LICENSE` og `AGENTS.md` er standardfiler fra Expo.

## Kendte begrænsninger

- Firestore kører i testtilstand, så databasen er åben i en begrænset periode. Det er ikke sikkert nok til en rigtig app.
- Der er ingen login. Hver telefon får et anonymt id, så man kun ser sine egne check-ins.
- Historikken hentes fra skyen. Hvordan appen opfører sig helt uden forbindelse, er ikke afprøvet.
- Appen er kun testet i Expo Go på iPhone.
