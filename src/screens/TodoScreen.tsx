import React, { useEffect, useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { TodoScreenStyles } from './TodoScreenStyles';
import CustomButton from '../components/CustomButton/CustomButton';
import { ScrollView } from 'react-native';
import { HandleModal } from '../components/Modal/Modal';
import { Task } from '../types/task';
import TaskCard from '../components/TaskCard/TaskCard';

const TodoScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editTaskId, setEditTaskId] = useState<string | null>(null);

  const getAllTasks = async () => {
    const response = await fetch(
      'https://todo-application-backend-vnzs.onrender.com/task',
    );
    const allTasks = await response.json();
    setTasks(allTasks);
  };

  useEffect(() => {
    getAllTasks();
  }, []);

  const removeTask = async (taskId: string) => {
    const response = await fetch(
      `https://todo-application-backend-vnzs.onrender.com/task/${taskId}`,
      {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      },
    );

    if (response.ok) {
      setTasks(previousTasks =>
        previousTasks.filter(task => task.id !== taskId),
      );
    } else {
      Alert.alert('Failed to delete task');
    }
  };
  const editTask = async (taskId: string, data: Task) => {
    const response = await fetch(
      `https://todo-application-backend-vnzs.onrender.com/task/${taskId}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      },
    );

    if (response.ok) {
      const updatedTask = await response.json();
      setTasks(previousTasks => previousTasks.map(task => (task.id === taskId ? updatedTask : task)));
    } else {
      Alert.alert('Failed to update task');
    }
  };
  const handleEditClick = (taskId: string) => {
    setEditTaskId(taskId);
    setIsModalOpen(true);
  };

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
            tasks.map(task => (
              <TaskCard task={task} key={task.id} removeTask={removeTask} onEditTask={handleEditClick}/>
            ))
          )}
        </View>
        <View style={TodoScreenStyles.buttonContainer}>
          <CustomButton title={'+'} onPress={() => setIsModalOpen(true)} />
        </View>
        {isModalOpen && (
          <HandleModal
            onClose={() => {
              setIsModalOpen(false);
              setEditTaskId(null);
            }}
            onAddTask={task => {
              if (editTaskId) {
                editTask(editTaskId, task);
              } else {
                setTasks(prev => [...prev, task]);
              }
              setEditTaskId(null);
            }}
          />
        )}
      </View>
    </ScrollView>
  );
};

export default TodoScreen;
