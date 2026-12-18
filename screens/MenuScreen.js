import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../Button';
import { useApp } from '../AppContext';

export default function MenuScreen({ navigation }) {
  const { colors } = useApp();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}
    >
      <Text style={styles.title}>Rolig</Text>
      <Text style={styles.subtitle}>Et roligt sted at lande.</Text>

      <Button title="Pop bobler" onPress={() => navigation.navigate('Game', { mode: 'bubbles' })} />
      <Button title="Åndedrætsøvelse" onPress={() => navigation.navigate('Game', { mode: 'breathing' })} />
      {/* Med vilje neutral tekst: menuen viser ikke dit humør, så ingen skal se en negativ emoji */}
      <Button title="Check ind igen" variant="secondary" onPress={() => navigation.navigate('CheckIn')} />
      <Button title="Min historik" variant="secondary" onPress={() => navigation.navigate('History')} />
      <Button title="Indstillinger" variant="secondary" onPress={() => navigation.navigate('Settings')} />
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24, justifyContent: 'center' },
    title: { fontSize: 48, fontWeight: '700', color: colors.primary, textAlign: 'center', marginBottom: 8 },
    subtitle: { fontSize: 20, color: colors.text, textAlign: 'center', marginBottom: 32 },
  });
