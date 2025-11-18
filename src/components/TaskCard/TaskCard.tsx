import React from 'react';
import { Text, View } from 'react-native';
import { TaskCardStyles } from './TaskCardStyles';

interface TaskCardProps {
  task: {taskName:string  , description : string, status : string , priority:string , deadline:Date};
}
const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <View style={TaskCardStyles.cardContainer}>
      <Text>Task : {task.taskName}</Text>
      <Text>Description : {task.description}</Text>
      <Text>Status:{task.status}</Text>
      <Text>Priority:{task.priority}</Text>
      <Text>Deadline:{task.deadline.toDateString()}</Text>
    </View>
  );
};

export default TaskCard;
