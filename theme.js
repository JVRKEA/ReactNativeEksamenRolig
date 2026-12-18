// Tre farvetemaer. Hvert tema er et fuldt sæt farver til hele appen, plus farver til boblerne.
// Brugeren vælger tema i Indstillinger. Det valgte tema gives videre via AppContext.
// 'light' er standard (lys og grøn), 'rose' har bløde pink pastelfarver, og 'night' er natblå.
export const THEMES = {
  light: {
    name: 'Lys',
    statusBar: 'dark', // farve på ur og batteri foroven: 'dark' = mørke ikoner til lys baggrund
    colors: {
      background: '#FAFAF7',
      text: '#26302B',
      primary: '#2F7D62',
      primaryText: '#FFFFFF',
      card: '#FFFFFF',
      border: '#DDE3DC',
      selected: '#E3F1EA',
      gray: '#66736C',
      danger: '#B5523B',
    },
    bubbles: ['#F2C879', '#9FCFB4', '#F0A58F', '#AFC3E6'],
  },
  rose: {
    name: 'Rosa',
    statusBar: 'dark',
    colors: {
      background: '#FFF9F2',
      text: '#4A3F44',
      primary: '#C2557F',
      primaryText: '#FFFFFF',
      card: '#FFFFFF',
      border: '#F1D9E0',
      selected: '#FBE3EC',
      gray: '#7A6A70',
      danger: '#B5523B',
    },
    bubbles: ['#F4A9C5', '#9FD0F2', '#B4E3A0', '#F8DC7E'],
  },
  night: {
    name: 'Nat',
    statusBar: 'light', // lyse ikoner til mørk baggrund
    // Mørk blågrå baggrund (#111827) og lidt blåligt grå knapper (#455a7c)
    colors: {
      background: '#111827',
      text: '#F3F4F6',
      primary: '#455A7C',
      primaryText: '#FFFFFF',
      card: '#1F2937',
      border: '#374151',
      selected: '#374151',
      gray: '#9CA3AF',
      danger: '#F87171',
    },
    bubbles: ['#455A7C', '#5A78A6', '#8FA6C8', '#64748B'],
  },
};
