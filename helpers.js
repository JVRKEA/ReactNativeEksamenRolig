import { Alert } from 'react-native';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

// Laver en dato om til tekst, fx "18. dec kl. 14:07"
export function formatTime(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getDate()}. ${MONTHS[date.getMonth()]} kl. ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Spørger "er du sikker?" før noget bliver slettet
export function confirmDelete(title, text, onConfirm) {
  Alert.alert(title, text, [
    { text: 'Annuller', style: 'cancel' },
    { text: 'Slet', style: 'destructive', onPress: onConfirm },
  ]);
}

export function showMessage(title, text) {
  Alert.alert(title, text);
}
