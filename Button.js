import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from './AppContext';

// Stor, tydelig knap. variant: 'primary' (standard) eller 'secondary'
export default function Button({ title, onPress, variant = 'primary', disabled, style }) {
  const colors = useTheme();
  const styles = makeStyles(colors);
  const secondary = variant === 'secondary';
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={title}
      activeOpacity={0.7}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        secondary ? styles.secondary : styles.primary,
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <Text style={[styles.text, secondary && { color: colors.text }]}>{title}</Text>
    </TouchableOpacity>
  );
}

// Stilene laves ud fra det valgte tema, så knappen skifter farve med resten af appen
const makeStyles = (colors) =>
  StyleSheet.create({
    button: {
      minHeight: 60,
      borderRadius: 16,
      paddingHorizontal: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 6,
    },
    primary: { backgroundColor: colors.primary },
    secondary: { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.border },
    text: { fontSize: 20, fontWeight: '600', color: colors.primaryText, textAlign: 'center' },
  });
