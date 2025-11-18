import React, { useState } from 'react';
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

  return (
    <ScrollView>
      <View style={TodoScreenStyles.mainContainer}>
        <Text style={TodoScreenStyles.appName}>ToDo Application</Text>
        <View style={TodoScreenStyles.itemsContainer}>

          {tasks.length <= 0 ?
            <View>
                <Text style={TodoScreenStyles.descriptionText}>No Tasks Added yet.</Text>
                <Image source={{uri :"https://d12y7sg0iam4lc.cloudfront.net/s/img/marketing/top-todo-app/to-do-list.png"}} style={TodoScreenStyles.image}/>
                <Text style={TodoScreenStyles.descriptionText}>Add Your daily tasks which are you did'nt remember</Text>
            </View>
          :
          tasks.map(task => (
            <TaskCard task={task}/>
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
