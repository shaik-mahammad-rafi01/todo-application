import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { TodoScreenStyles } from './TodoScreenStyles';
import CustomButton from '../components/CustomButton/CustomButton';
import { ScrollView } from 'react-native';
import { HandleModal } from '../components/Modal/Modal';
import { Task } from '../types/task';

const TodoScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  return (
    <ScrollView>
      <View style={TodoScreenStyles.mainContainer}>
        <Text>To-Do Application</Text>
        <View style={TodoScreenStyles.itemsContainer}>
          {tasks.map(task => (
            <View style={TodoScreenStyles.cardContainer}>
              <Text>{task.taskName}</Text>
              <Text>{task.description}</Text>
              <Text>Status:{task.status}</Text>
              <Text>Priority:{task.priority}</Text>
              <Text>Deadline:{task.deadline.toDateString()}</Text>
            </View>
          ))}
        </View>
        <View style={TodoScreenStyles.buttonContainer}>
          <CustomButton title={'+'} onPress={() => setIsModalOpen(true)} />
        </View>
        {isModalOpen && (
          <View>
            <HandleModal
              onClose={() => setIsModalOpen(false)}
              onAddTask={task => setTasks(prev => [...prev, task])}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default TodoScreen;
