import React from 'react';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import TodoScreen from './src/screens/TodoScreen';
const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <TodoScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
