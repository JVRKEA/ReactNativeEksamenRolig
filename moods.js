// De følelser, man kan vælge i check-in. Der er ingen rigtige eller forkerte valg.
// "calm: true" betyder, at spillet starter i ekstra rolig tilstand.
export const MOODS = [
  { id: 'good', emoji: '😊', name: 'Godt', calm: false },
  { id: 'okay', emoji: '😐', name: 'Okay', calm: false },
  { id: 'tired', emoji: '😴', name: 'Træt', calm: false },
  { id: 'anxious', emoji: '😟', name: 'Urolig', calm: true },
  { id: 'sad', emoji: '😢', name: 'Ked af det', calm: true },
  { id: 'angry', emoji: '😠', name: 'Vred', calm: true },
  { id: 'overwhelmed', emoji: '😵', name: 'Overvældet', calm: true },
];

export function findMood(id) {
  return MOODS.find((m) => m.id === id);
}
