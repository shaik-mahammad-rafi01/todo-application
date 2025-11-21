import React from 'react';
import { Pressable,  Text, View } from 'react-native';
import { TaskCardStyles } from './TaskCardStyles';
import { Task } from '../../types/task';

interface TaskCardProps {
  task:Task ;
  removeTask: (taskId: string, ) => void; 
  onEditTask : (taskId : string) => void
}
const TaskCard = ({ task , removeTask ,onEditTask}: TaskCardProps) => {

  return (
    <View style={TaskCardStyles.cardContainer}>
      <View>
        <Text style={TaskCardStyles.labels}>Task : {task.taskName}</Text>
        <Text style={TaskCardStyles.labels}>
          Description : {task.description}
        </Text>
        <Text style={TaskCardStyles.labels}>Status:{task.status}</Text>
        <Text style={TaskCardStyles.labels}>Priority:{task.priority}</Text>
        <Text style={TaskCardStyles.labels}>
          Deadline:{task.deadline.toString()}
        </Text>
      </View>
      <View style={TaskCardStyles.buttonsContainer}>
        <Pressable style={TaskCardStyles.Removebutton} onPress={() => removeTask(task.id!)}>
          <Text>Remove</Text>
        </Pressable>
          <Pressable style={TaskCardStyles.EditButton} onPress={() => onEditTask(task.id!)}>
          <Text>Edit</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TaskCard;
