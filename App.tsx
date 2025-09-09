
import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './app/theme';
import { Button, Input } from './app/components';

function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StatusBarContent />
        <AppContent />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function StatusBarContent() {
  const { scheme } = useTheme();
  return <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />;
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const { colors, spacing } = useTheme();
  const [value, setValue] = React.useState('');

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: safeAreaInsets.top + spacing.lg,
          paddingHorizontal: spacing.lg,
        },
      ]}
    >
      <Input
        placeholder="Ingresa texto"
        value={value}
        onChangeText={setValue}
        style={{ marginBottom: spacing.md }}
      />
      <Button title="Presionar" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
