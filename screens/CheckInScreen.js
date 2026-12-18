import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../Button';
import { MOODS } from '../moods';
import { saveCheckIn } from '../dataService';
import { showMessage } from '../helpers';
import { useApp } from '../AppContext';

// Appens første skærm: "Hvordan har du det?".
// Humøret gemmes i Firestore og huskes i AppContext, så spillet kan tilpasse sig.
export default function CheckInScreen({ navigation }) {
  const { colors, setMood } = useApp();
  const styles = makeStyles(colors);
  const insets = useSafeAreaInsets();

  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState('');

  // Ved opstart er der intet at gå tilbage til, så går vi videre til menuen.
  // Hvis man åbnede check-in fra menuen igen, går vi tilbage dertil.
  const isRecheck = navigation.canGoBack();
  function finish() {
    if (isRecheck) navigation.goBack();
    else navigation.replace('Menu');
  }

  function saveAndContinue() {
    setMood(selected);
    // Vi venter ikke på databasen. Går noget galt med at gemme, får brugeren en besked.
    saveCheckIn(selected, note).catch(() => {
      showMessage('Kunne ikke gemme i skyen', 'Du kan stadig bruge appen.');
    });
    finish();
  }

  return (
    // automaticallyAdjustKeyboardInsets: iOS scroller selv, så feltet man skriver i,
    // ligger over tastaturet i stedet for at blive dækket af det
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
      ]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.title}>Hvordan har du det lige nu?</Text>
      <Text style={styles.subtitle}>Vælg det, der passer bedst. Der er ingen forkerte svar.</Text>

      <View style={styles.grid}>
        {MOODS.map((m) => {
          const isSelected = selected === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              accessibilityRole="button"
              accessibilityLabel={m.name}
              accessibilityState={{ selected: isSelected }}
              activeOpacity={0.7}
              onPress={() => setSelected(m.id)}
              style={[styles.tile, isSelected && styles.tileSelected]}
            >
              <Text style={styles.emoji}>{m.emoji}</Text>
              <Text style={styles.name}>{m.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Vil du skrive noget? (valgfrit)"
        placeholderTextColor={colors.gray}
        value={note}
        onChangeText={setNote}
        multiline
        maxLength={200}
      />

      <Button title="Gem og fortsæt" onPress={saveAndContinue} disabled={!selected} />
      <Button title={isRecheck ? 'Annuller' : 'Spring over'} variant="secondary" onPress={finish} />
    </ScrollView>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    scroll: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1, backgroundColor: colors.background, paddingHorizontal: 20 },
    title: { fontSize: 28, fontWeight: '700', color: colors.text, textAlign: 'center', marginBottom: 6 },
    subtitle: { fontSize: 17, color: colors.gray, textAlign: 'center', marginBottom: 16 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
    tile: {
      width: '48%',
      minHeight: 96,
      backgroundColor: colors.card,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 10,
    },
    tileSelected: { borderColor: colors.primary, backgroundColor: colors.selected },
    emoji: { fontSize: 38 },
    name: { fontSize: 18, color: colors.text, marginTop: 4 },
    input: {
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 14,
      fontSize: 17,
      color: colors.text,
      minHeight: 70,
      textAlignVertical: 'top',
      marginBottom: 12,
    },
  });
