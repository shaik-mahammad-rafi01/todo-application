import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { CustomButtonStyles } from './CustomButtonStyles';

interface CustombuttonProps {
  title: string;
  onPress: () => void;
}

const CustomButton = ({ title, onPress }: CustombuttonProps) => {
  return (
    <View>
      <Pressable style={CustomButtonStyles.button}>
        <Text style={CustomButtonStyles.buttonText} onPress={onPress}>
          {title}
        </Text>
      </Pressable>
    </View>
  );
};

export default CustomButton;
