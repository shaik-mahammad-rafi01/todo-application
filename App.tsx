import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex:1 ,  flexDirection:'row' , justifyContent:'center' , alignItems:'center'}}>
        <View >
          <Text>Hola...</Text>
          <Text>This is an To-do Application</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
