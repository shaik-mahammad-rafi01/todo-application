import React, { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { TodoScreenStyles } from './TodoScreenStyles';
import CustomButton from '../components/CustomButton/CustomButton';
import { ScrollView } from 'react-native';
import { HandleModal } from '../components/Modal/Modal';
import { Task } from '../types/task';
import TaskCard from '../components/TaskCard/TaskCard';

const TodoScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  const getAllTasks = async () => {
    const response = await fetch('http://192.168.0.147:3005/task');
    const allTasks = await response.json();
    setTasks(allTasks);
  };

  useEffect(() => {
    getAllTasks();
  }, []);

  return (
    <ScrollView>
      <View style={TodoScreenStyles.mainContainer}>
        <Text style={TodoScreenStyles.appName}>ToDo Application</Text>
        <View style={TodoScreenStyles.itemsContainer}>
          {tasks.length <= 0 ? (
            <View>
              <Text style={TodoScreenStyles.descriptionText}>
                No Tasks Added yet.
              </Text>
              <Image
                style={TodoScreenStyles.image}
                source={require('../asserts/to-do-list.png')}
              />
              <Text style={TodoScreenStyles.descriptionText}>
                Add Your daily tasks which are you did'nt remember
              </Text>
            </View>
          ) : (
            tasks.map(task => <TaskCard task={task} />)
          )}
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
