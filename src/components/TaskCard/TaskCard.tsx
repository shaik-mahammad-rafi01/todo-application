import React from 'react';
import { Text, View } from 'react-native';
import { TaskCardStyles } from './TaskCardStyles';

interface TaskCardProps {
  task: {taskName:string  , description : string, status : string , priority:string , deadline:Date};
}
const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <View style={TaskCardStyles.cardContainer}>
      <Text style={TaskCardStyles.labels}>Task : {task.taskName}</Text>
      <Text style={TaskCardStyles.labels}>Description : {task.description}</Text>
      <Text style={TaskCardStyles.labels}>Status:{task.status}</Text>
      <Text style={TaskCardStyles.labels}>Priority:{task.priority}</Text>
      <Text style={TaskCardStyles.labels}>Deadline:{task.deadline.toDateString()}</Text>
    </View>
  );
};

export default TaskCard;
