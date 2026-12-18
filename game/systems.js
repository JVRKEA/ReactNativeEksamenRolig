// Systemer: funktioner, som GameEngine kalder igen og igen (hver frame).
// Hver funktion får alle entities + info om tid, touch og skærm, og returnerer entities.
// Filen er med vilje helt uden imports, så logikken kan testes uden telefon.
//
// Navnene på entities fortæller, hvad de er:
// config = spillets tilstand (tid, indstillinger). Har ingen renderer, så den tegnes ikke.
// b0, b1, ... = bobler e0, e1, ... = pop-effekter circle = åndedrætscirklen

const MAX_DELTA = 50; // ms. Forhindrer et stort hop, hvis appen har været pauset

function getSize(args) {
  return args.layout ? { w: args.layout.width, h: args.layout.height } : null;
}

function bubbleKeys(entities) {
  return Object.keys(entities).filter((key) => key[0] === 'b');
}

// 1) Holder styr på tiden
export function Time(entities, { time }) {
  const c = entities.config;
  c.dt = Math.min(time.delta, MAX_DELTA);
  c.time += c.dt;
  return entities;
}

function createBubble(entities, size, y) {
  const c = entities.config;
  const r = c.radius * (0.8 + Math.random() * 0.4);
  const x0 = r + Math.random() * Math.max(size.w - 2 * r, 1);
  entities['b' + c.counter++] = {
    x0,
    x: x0,
    y,
    r,
    v: c.speed * (0.8 + Math.random() * 0.4), // px pr. ms opad
    phase: Math.random() * Math.PI * 2, // så de ikke svajer i takt
    color: c.colors[Math.floor(Math.random() * c.colors.length)],
    renderer: c.Bubble,
  };
  c.count++;
}

// 2) Laver nye bobler nederst på skærmen
export function Spawn(entities, args) {
  const c = entities.config;
  const size = getSize(args);
  if (!size || c.mode !== 'bubbles') return entities;

  // Første gang: fyld skærmen med nogle bobler, så der ikke er tomt.
  // De starter i den nederste del (40-90 % nedad), så der ikke er mange højt oppe.
  if (!c.started) {
    c.started = true;
    for (let i = 0; i < c.startCount; i++) {
      createBubble(entities, size, size.h * (0.4 + Math.random() * 0.5));
    }
  }

  c.nextSpawn -= c.dt;
  if (c.nextSpawn <= 0 && c.count < c.maxBubbles) {
    createBubble(entities, size, size.h + c.radius * 1.2);
    c.nextSpawn = c.spawnInterval * (0.7 + Math.random() * 0.6);
  }
  return entities;
}

// 3) Flytter boblerne opad og lader dem svaje. Bobler der forlader skærmen forsvinder stille.
export function Move(entities) {
  const c = entities.config;
  for (const key of bubbleKeys(entities)) {
    const b = entities[key];
    b.y -= b.v * c.dt;
    b.x = b.x0 + Math.sin((c.time / 1000) * 0.8 + b.phase) * 12;
    if (b.y + b.r < 0) {
      delete entities[key];
      c.count--;
    }
  }
  return entities;
}

// 4) Tryk på en boble: pop den, lav en effekt og fortæl React-delen om det
export function Touch(entities, { touches, dispatch }) {
  const c = entities.config;
  if (c.mode !== 'bubbles') return entities;

  touches
    .filter((t) => t.type === 'start')
    .forEach((t) => {
      const touchX = t.event.locationX;
      const touchY = t.event.locationY;
      if (touchX === undefined || touchY === undefined) return;
      
      // Find boblen under fingeren (den øverste, hvis de overlapper). +10 px gør den lettere at ramme.      
      let hitKey = null;
      for (const key of bubbleKeys(entities)) {
        const b = entities[key];
        if (Math.hypot(touchX - b.x, touchY - b.y) <= b.r + 10) hitKey = key;
      }
      if (!hitKey) return;

      const b = entities[hitKey];
      delete entities[hitKey];
      c.count--;
      entities['e' + c.counter++] = {
        x: b.x,
        y: b.y,
        r: b.r,
        color: b.color,
        age: 0,
        duration: 450,
        renderer: c.Pop,
      };
      dispatch({ type: 'pop' });
    });
  return entities;
}

// 5) Pop-effekterne ældes og fjernes
export function Effects(entities) {
  const c = entities.config;
  for (const key of Object.keys(entities)) {
    if (key[0] !== 'e') continue;
    const effect = entities[key];
    effect.age += c.dt;
    if (effect.age >= effect.duration) delete entities[key];
  }
  return entities;
}

// 6) Åndedrætscirklen vokser under indåndingen og skrumper under udåndingen.
// Cosinus gør bevægelsen blød i begge ender (starter og slutter langsomt).
export function Breathe(entities, args) {
  const c = entities.config;
  const size = getSize(args);
  if (!size || c.mode !== 'breathing') return entities;

  const circle = entities.circle;
  const freeHeight = size.h - c.topSpace - c.bottomSpace;
  const space = Math.min(size.w, Math.max(freeHeight, 120));
  const largest = space * 0.45;
  const smallest = space * 0.17;

  const cycle = c.inhaleMs + c.exhaleMs;
  const position = c.time % cycle;
  let phase; // 0 = mindst, 1 = størst
  if (position < c.inhaleMs) {
    phase = (1 - Math.cos((Math.PI * position) / c.inhaleMs)) / 2;
    circle.text = 'Ind';
  } else {
    phase = (1 + Math.cos((Math.PI * (position - c.inhaleMs)) / c.exhaleMs)) / 2;
    circle.text = 'Ud';
  }

  circle.x = size.w / 2;
  circle.y = c.topSpace + freeHeight / 2;
  circle.r = smallest + (largest - smallest) * phase;
  return entities;
}

export const SYSTEMS = [Time, Spawn, Move, Touch, Effects, Breathe];
