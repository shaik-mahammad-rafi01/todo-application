import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { TaskCardStyles } from './TaskCardStyles';

interface TaskCardProps {
  task: {
    taskName: string;
    description: string;
    status: string;
    priority: string;
    deadline: Date;
  };
}
const TaskCard = ({ task }: TaskCardProps) => {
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
        <Pressable style={TaskCardStyles.Removebutton}>
          <Text>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TaskCard;
