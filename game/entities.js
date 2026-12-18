// Opretter spillets start-entities ud fra brugerens indstillinger og humør.
import { Bubble, Pop, BreathingCircle } from './renderers';
import { THEMES } from '../theme';

const SPEED = { slow: 0.048, normal: 0.135, fast: 0.225 }; // px pr. millisekund
const START_COUNT = { slow: 3, normal: 6, fast: 6 }; // bobler når spillet starter
const SIZE = { small: 32, medium: 45, large: 62 }; // radius i px

// mode: 'bubbles' eller 'breathing'.
// calm: ekstra rolig tilstand (langsommere bobler, længere udånding).
// insets: afstand til kamera/ur foroven og hjemmelinje forneden, så det ikke dækker dem.
export function createEntities({ mode, settings, calm, insets }) {
  const theme = THEMES[settings.colors] || THEMES.light;

  const entities = {
    config: {
      mode,
      time: 0,
      dt: 0,
      counter: 0, // tæller, så hver entity får et unikt navn
      count: 0, // antal bobler lige nu
      started: false,
      nextSpawn: 0, // ms til næste boble
      speed: (SPEED[settings.speed] || SPEED.normal) * (calm ? 0.6 : 1),
      radius: SIZE[settings.size] || SIZE.medium,
      maxBubbles: calm ? 6 : 11,
      startCount: calm
        ? Math.round((START_COUNT[settings.speed] || START_COUNT.normal) * 0.55)
        : START_COUNT[settings.speed] || START_COUNT.normal,
      spawnInterval: calm ? 1500 : 900,
      colors: theme.bubbles,
      // Åndedræt: 4 sek. ind og 4 sek. ud. Når man er urolig, er udåndingen længere (6 sek.).
      inhaleMs: 4000,
      exhaleMs: calm ? 6000 : 4000,
      // Plads til tekst foroven og knapper forneden, så cirklen ikke dækker dem
      topSpace: insets.top + 90,
      bottomSpace: insets.bottom + 100,
      // Komponenterne, der tegner en boble og en pop-effekt. Systemerne sætter dem på nye entities.
      Bubble,
      Pop,
    },
  };

  if (mode === 'breathing') {
    entities.circle = {
      // Cirklen ligger langt uden for skærmen, til spillet starter. 
      // Så er den ikke synlig under nedtællingen.      
      x: -1000,
      y: -1000,
      r: 60,
      text: 'Ind',
      color: theme.bubbles[0],
      textColor: theme.colors.text,
      renderer: BreathingCircle,
    };
  }
  return entities;
}
