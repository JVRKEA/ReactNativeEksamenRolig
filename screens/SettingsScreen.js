import { ScrollView, Text, StyleSheet } from 'react-native';
import Choice from '../Choice';
import Button from '../Button';
import { useApp } from '../AppContext';

// Brugeren bestemmer selv, hvordan appen skal være. Indstillingerne ligger i AppContext
// og gemmes lokalt med AsyncStorage, så alle skærme skifter med det samme.
export default function SettingsScreen() {
  const { settings, updateSettings, resetSettings, colors } = useApp();
  const styles = makeStyles(colors);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.subtitle}>Du bestemmer selv, hvordan appen skal være. Dine valg gemmes automatisk.</Text>

      <Choice
        label="Hastighed på bobler"
        value={settings.speed}
        onChange={(v) => updateSettings('speed', v)}
        options={[
          { id: 'slow', text: 'Langsom' },
          { id: 'normal', text: 'Normal' },
          { id: 'fast', text: 'Hurtig' },
        ]}
      />
      <Choice
        label="Størrelse på bobler"
        value={settings.size}
        onChange={(v) => updateSettings('size', v)}
        options={[
          { id: 'small', text: 'Lille' },
          { id: 'medium', text: 'Mellem' },
          { id: 'large', text: 'Stor' },
        ]}
      />
      <Choice
        label="Farvetema"
        value={settings.colors}
        onChange={(v) => updateSettings('colors', v)}
        options={[
          { id: 'light', text: 'Lys' },
          { id: 'rose', text: 'Rosa' },
          { id: 'night', text: 'Nat' },
        ]}
      />

      <Button title="Nulstil til standard" variant="secondary" onPress={resetSettings} />
    </ScrollView>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: colors.background, padding: 20 },
    subtitle: { fontSize: 17, color: colors.gray, marginBottom: 20, lineHeight: 24 },
  });
