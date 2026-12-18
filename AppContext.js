// Context = fælles tilstand, som alle skærme kan læse uden at sende den videre som props.
// Her ligger: indstillinger, det valgte farvetema og brugerens humør lige nu.
import { createContext, useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { getSettings, saveSettings, DEFAULT_SETTINGS } from './dataService';
import { THEMES } from './theme';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(null); // null = indlæser stadig
  const [mood, setMood] = useState(null); // id fra check-in, eller null hvis man sprang over

  useEffect(() => {
    getSettings().then((saved) => {
      // Hvis der er gemt et gammelt temanavn (fra en tidligere version), bruger vi standard
      if (!THEMES[saved.colors]) saved = { ...saved, colors: DEFAULT_SETTINGS.colors };
      setSettings(saved);
    });
  }, []);

  // Vent på indstillingerne, så appen ikke blinker i det forkerte tema
  if (!settings) {
    return <View style={{ flex: 1, backgroundColor: THEMES.light.colors.background }} />;
  }

  function updateSettings(field, value) {
    const updated = { ...settings, [field]: value };
    setSettings(updated);
    saveSettings(updated);
  }

  function resetSettings() {
    setSettings({ ...DEFAULT_SETTINGS });
    saveSettings({ ...DEFAULT_SETTINGS });
  }

  const theme = THEMES[settings.colors];

  const value = {
    settings,
    updateSettings,
    resetSettings,
    theme,
    colors: theme.colors,
    mood,
    setMood,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

// Genvej, hvis en komponent kun skal bruge farverne
export function useTheme() {
  return useContext(AppContext).colors;
}
