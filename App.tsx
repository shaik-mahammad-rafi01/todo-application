import React from 'react';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import TodoScreen from './src/screens/TodoScreen';
const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        <TodoScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
