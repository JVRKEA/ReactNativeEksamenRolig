import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from './AppContext';

// Række af knapper, hvor en er valgt. Bruges i Indstillinger.
// options = [{ id: 'slow', text: 'Langsom' }, ...]
export default function Choice({ label, options, value, onChange }) {
  const colors = useTheme();
  const styles = makeStyles(colors);
  return (
    <View style={styles.block}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map((option) => {
          const isSelected = option.id === value;
          return (
            <TouchableOpacity
              key={String(option.id)}
              accessibilityRole="button"
              accessibilityLabel={`${label}: ${option.text}`}
              accessibilityState={{ selected: isSelected }}
              activeOpacity={0.7}
              onPress={() => onChange(option.id)}
              style={[styles.button, isSelected && styles.selected]}
            >
              <Text style={[styles.text, isSelected && styles.selectedText]}>{option.text}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    block: { marginBottom: 20 },
    label: { fontSize: 20, fontWeight: '600', color: colors.text, marginBottom: 8 },
    row: { flexDirection: 'row', gap: 8 },
    button: {
      flex: 1,
      minHeight: 56,
      borderRadius: 14,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: colors.card,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 4,
    },
    selected: { backgroundColor: colors.primary, borderColor: colors.primary },
    text: { fontSize: 17, color: colors.text, textAlign: 'center' },
    selectedText: { color: colors.primaryText, fontWeight: '700' },
  });
