import React from 'react';
import { Text, View } from 'react-native';
import { TodoScreenStyles } from './TodoScreenStyles';
import CustomButton from '../components/CustomButton';
import { ScrollView } from 'react-native';
const TodoScreen = () => {
  return (
    <ScrollView>
      <View style={TodoScreenStyles.mainContainer}>
        <Text>To-Do Application</Text>
        <View style={TodoScreenStyles.itemsContainer}>
          <Text>This is items display container</Text>
        </View>
        <View style={TodoScreenStyles.buttonContainer}>
          <CustomButton title={'+'} />
        </View>
      </View>
    </ScrollView>
  );
};

export default TodoScreen;
