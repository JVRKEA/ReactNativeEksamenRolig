import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './AppContext';
import CheckInScreen from './screens/CheckInScreen';
import MenuScreen from './screens/MenuScreen';
import GameScreen from './screens/GameScreen';
import HistoryScreen from './screens/HistoryScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();

// Navigationen ligger i sit eget komponent, så den kan læse temaet fra AppContext
function Navigation() {
  const { theme, colors } = useApp();
  return (
    <NavigationContainer>
      {/* Lyse ikoner foroven i det mørke tema, mørke i de lyse */}
      <StatusBar style={theme.statusBar} />
      <Stack.Navigator
        initialRouteName="CheckIn"
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {/* Check-in er første skærm, når appen åbnes */}
        <Stack.Screen name="CheckIn" component={CheckInScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Menu" component={MenuScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Min historik' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Indstillinger' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Navigation />
      </AppProvider>
    </SafeAreaProvider>
  );
}
