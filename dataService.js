// Alt datahåndtering ligger her: Firestore (cloud) og AsyncStorage (lokalt).
// Resten af appen kalder kun funktionerne herfra.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import { db } from './firebaseConfig';

const USER_KEY = 'userId';
const SETTINGS_KEY = 'settings';

export const DEFAULT_SETTINGS = {
  speed: 'normal', // slow | normal | fast
  size: 'medium', // small | medium | large
  colors: 'light', // light | rose | night
};

// Anonymt bruger-id (lokalt)
// Der er intet login. Hver telefon får et tilfældigt id, så man kun ser sin egen historik.
export async function getUserId() {
  let id = await AsyncStorage.getItem(USER_KEY);
  if (!id) {
    id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    await AsyncStorage.setItem(USER_KEY, id);
  }
  return id;
}

// Check-ins (Firestore: samlingen "checkins")

// Create
export async function saveCheckIn(mood, note) {
  const user = await getUserId();
  await addDoc(collection(db, 'checkins'), {
    user,
    mood,
    note: (note || '').trim(),
    time: new Date(),
  });
}

// Read: kun brugerens egne check-ins, nyeste først
export async function getCheckIns() {
  const user = await getUserId();
  const q = query(collection(db, 'checkins'), where('user', '==', user));
  const snap = await getDocs(q);
  const list = snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      mood: data.mood,
      note: data.note || '',
      time: data.time && data.time.toDate ? data.time.toDate() : new Date(),
    };
  });
  // Sorteres her i stedet for i Firestore, så vi undgår at oprette et indeks
  return list.sort((a, b) => b.time - a.time);
}

// Delete
export async function deleteCheckIn(id) {
  await deleteDoc(doc(db, 'checkins', id));
}

// Indstillinger (lokalt med AsyncStorage)

export async function getSettings() {
  try {
    const text = await AsyncStorage.getItem(SETTINGS_KEY);
    return { ...DEFAULT_SETTINGS, ...(text ? JSON.parse(text) : {}) };
  } catch (e) {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
