import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { getCheckIns, deleteCheckIn } from '../dataService';
import { MOODS, findMood } from '../moods';
import { confirmDelete, showMessage, formatTime } from '../helpers';
import { useTheme } from '../AppContext';

// Viser brugerens egne check-ins (Read), og lader dem slette dem (Delete)
export default function HistoryScreen() {
  const colors = useTheme();
  const styles = makeStyles(colors);
  const [list, setList] = useState(null);
  const [error, setError] = useState(false);

  function load() {
    getCheckIns()
      .then((items) => {
        setList(items);
        setError(false);
      })
      .catch(() => setError(true));
  }

  // Skærmen oprettes på ny, hver gang man åbner den fra menuen, så listen hentes frisk
  useEffect(() => {
    load();
  }, []);

  function remove(item) {
    confirmDelete('Slet dette valg?', formatTime(item.time), async () => {
      try {
        await deleteCheckIn(item.id);
        load();
      } catch (e) {
        showMessage('Kunne ikke slette', 'Tjek forbindelsen og prøv igen.');
      }
    });
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Kunne ikke hente historikken. Tjek forbindelsen, og at Firestore er slået til.</Text>
      </View>
    );
  }
  if (list === null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // Oversigt: hvor mange gange hver følelse er valgt
  const counts = {};
  list.forEach((c) => (counts[c.mood] = (counts[c.mood] || 0) + 1));
  const maxCount = Math.max(1, ...Object.values(counts));

  const summary = (
    <View style={styles.card}>
      <Text style={styles.heading}>Oversigt</Text>
      {MOODS.filter((m) => counts[m.id]).map((m) => (
        <View key={m.id} style={styles.barRow}>
          <Text style={styles.barName}>
            {m.emoji} {m.name}
          </Text>
          <View style={styles.barBackground}>
            <View style={[styles.bar, { width: `${(counts[m.id] / maxCount) * 100}%` }]} />
          </View>
          <Text style={styles.barCount}>{counts[m.id]}</Text>
        </View>
      ))}
      {list.length === 0 && <Text style={styles.text}>Ingen valg endnu.</Text>}
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16 }}
      data={list}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={summary}
      renderItem={({ item }) => {
        const mood = findMood(item.mood);
        return (
          <View style={styles.row}>
            <Text style={styles.emoji}>{mood ? mood.emoji : '❔'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.moodName}>{mood ? mood.name : item.mood}</Text>
              <Text style={styles.time}>{formatTime(item.time)}</Text>
              {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
            </View>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Slet" onPress={() => remove(item)}>
              <Text style={styles.delete}>Slet</Text>
            </TouchableOpacity>
          </View>
        );
      }}
    />
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    center: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 24 },
    text: { fontSize: 17, color: colors.text, textAlign: 'center' },
    card: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    heading: { fontSize: 22, fontWeight: '600', color: colors.text, marginBottom: 10 },
    barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    barName: { width: 130, fontSize: 16, color: colors.text },
    barBackground: { flex: 1, height: 14, backgroundColor: colors.selected, borderRadius: 7, overflow: 'hidden' },
    bar: { height: 14, backgroundColor: colors.primary, borderRadius: 7 },
    barCount: { width: 30, textAlign: 'right', fontSize: 16, color: colors.text },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: 14,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    emoji: { fontSize: 34 },
    moodName: { fontSize: 18, fontWeight: '600', color: colors.text },
    time: { fontSize: 14, color: colors.gray, marginTop: 2 },
    note: { fontSize: 16, color: colors.text, marginTop: 6 },
    delete: { fontSize: 16, color: colors.danger, fontWeight: '600', padding: 8 },
  });
