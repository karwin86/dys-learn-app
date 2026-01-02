/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, View, Text, Pressable} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './ThemeContext';
import BalloonTitle from './BalloonTitle';


function App() {
  //const isDarkMode = useColorScheme() === 'dark';
  const { theme } = useTheme();

  return (
    <SafeAreaProvider>
    <ThemeProvider>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'}  />
      <AppContent />
    </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets  = useSafeAreaInsets();
  const { theme, toggleTheme, isDarkMode } = useTheme();

    // Add this to see what's happening
  console.log('Current isDarkMode:', isDarkMode);
  console.log('Current theme.dark:', theme.dark);

  /*const handleToggle = () => {
    Alert.alert('Button Clicked!', 'The button is working');
    console.log('Button pressed!');
    toggleTheme();
  };*/

  return (
    <View style={[styles.container, {
      backgroundColor: theme.colors.background,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    }]}>
      {/* Animation repeats every 5 seconds (5000ms) */}
      <BalloonTitle color={theme.colors.primary} repeatInterval={10000} />
      <Text style={[styles.subtitle, { color: theme.colors.text }]}>
        Happy Learning!!
      </Text>
      <Text style={{ color: theme.colors.text }}>
          Theme: {theme.dark ? 'Dark' : 'Light'}
      </Text>
      <Pressable 
          onPress={toggleTheme}
          style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed
        ]}
>
        <Text style={styles.buttonText}>
          {isDarkMode ? "Switch to Light" : "Switch to Dark"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
    // 3D effect - shadows
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8, // Android shadow
    // 3D effect - border for depth
    borderBottomWidth: 4,
    borderBottomColor: '#0051a8',
    borderRightWidth: 2,
    borderRightColor: '#0051a8',
  },
  buttonPressed: {
    // When pressed, move down and reduce shadow
    transform: [{ translateY: 2 }],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    elevation: 4,
    borderBottomWidth: 2,
    borderRightWidth: 1,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;
