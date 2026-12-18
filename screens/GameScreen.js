import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GameEngine } from 'react-native-game-engine';
import Button from '../Button';
import { findMood } from '../moods';
import { createEntities } from '../game/entities';
import { SYSTEMS } from '../game/systems';
import { useApp } from '../AppContext';

// Bruges til både boble-spillet og åndedrætsøvelsen. route.params.mode: 'bubbles' | 'breathing'.
// Humøret kommer fra AppContext. Urolig/ked af det/vred/overvældet giver ekstra rolig tilstand.
export default function GameScreen({ route, navigation }) {
  const { mode = 'bubbles' } = route.params || {};
  const { settings, colors, mood } = useApp();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();
  const calm = !!(mood && findMood(mood)?.calm);

  // Entities oprettes en gang, når skærmen åbnes
  const [entities] = useState(() => createEntities({ mode, settings, calm, insets }));
  const [popped, setPopped] = useState(0);
  const [paused, setPaused] = useState(false);
  const [countdown, setCountdown] = useState(3); // 3, 2, 1 og så starter spillet (0)

  // Tæller ned med et tal ad gangen. I rolig tilstand er der længere tid pr. tal.
  useEffect(() => {
    if (countdown === 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), calm ? 1500 : 1000);
    return () => clearTimeout(timer); // ryd op, hvis skærmen lukkes undervejs
  }, [countdown]);

  // Events fra systemerne (dispatch) kommer hertil
  function handleEvent(event) {
    if (event.type === 'pop') {
      setPopped((n) => n + 1);
    }
  }

  const breathingHint = calm
    ? 'Tag det i dit eget tempo. Her er udåndingen lidt længere.'
    : 'Følg cirklen. Ånd ind, når den vokser, og ud, når den bliver mindre.';

  return (
    <View style={styles.container}>
      <GameEngine
        style={styles.game}
        systems={SYSTEMS}
        entities={entities}
        running={!paused && countdown === 0}
        onEvent={handleEvent}
      >
        {/* Alt herinde ligger oven på spillet. 'box-none' lader tryk gå igennem til boblerne. */}
        <View
          style={[styles.overlay, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}
        >
          <View style={styles.noTouch}>
            {mode === 'bubbles' ? (
              <Text style={styles.counter}>Poppet: {popped}</Text>
            ) : (
              <Text style={styles.hint}>{breathingHint}</Text>
            )}
            {calm && mode === 'bubbles' && (
              <Text style={styles.hint}>Ekstra rolig tilstand: bobler går langsommere.</Text>
            )}
          </View>

          {countdown > 0 && (
            <View style={styles.countdownBox}>
              <Text style={styles.countdown}>{countdown}</Text>
            </View>
          )}

          <View style={styles.buttons}>
            <Button
              title={paused ? 'Fortsæt' : 'Pause'}
              variant="secondary"
              disabled={countdown > 0}
              onPress={() => setPaused((p) => !p)}
              style={styles.button}
            />
            <Button title="Afslut" variant="secondary" onPress={() => navigation.goBack()} style={styles.button} />
          </View>
        </View>
      </GameEngine>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    game: { flex: 1 },
    overlay: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 16, pointerEvents: 'box-none' },
    noTouch: { pointerEvents: 'none' },
    counter: { fontSize: 22, color: colors.text, textAlign: 'center', fontWeight: '600' },
    hint: { fontSize: 17, color: colors.text, textAlign: 'center', marginTop: 6, lineHeight: 24 },
    // Nedtællingen ligger midt på skærmen og lader tryk gå igennem (så Afslut virker)
    countdownBox: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' },
    countdown: { fontSize: 120, fontWeight: '700', color: colors.primary },
    buttons: { flexDirection: 'row', gap: 12 },
    button: { flex: 1 },
  });
