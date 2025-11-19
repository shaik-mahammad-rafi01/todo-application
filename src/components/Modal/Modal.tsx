import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { TextInput } from 'react-native';
import { Modal } from 'react-native';
import { ModalStyles } from './ModalStyles';
import { Dropdown } from 'react-native-element-dropdown';
import DatePicker from 'react-native-date-picker';
import { Task } from '../../types/task';
type ModalProps = {
  onClose: () => void;
  onAddTask: (task: Task) => void;
};
const Status = [
  { label: 'Pending', value: 'Pending' },
  { label: 'in progress', value: 'in Progress' },
  { label: 'completed', value: 'Completed' },
];

const Priorities = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' },
];

export const HandleModal = ({ onClose, onAddTask }: ModalProps) => {
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [priority, setPriority] = useState<string>('');
  const [deadline, setDeadline] = useState(new Date());
  const [openDatePicker, setOpenDatePicker] = useState(false);

  const handleFormInputs = async () => {
    if (!taskName || !description || !priority || !status) {
      Alert.alert('fill all fields');
      return;
    }
    const newTask: Task = {
      taskName,
      description,
      status,
      priority,
      deadline,
    };
    try {
      await fetch('http://192.168.0.147:3005/task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });

      onAddTask(newTask);
      onClose();
    } catch {
      console.log('failed to fetch tasks');
    }
  };

  return (
    <Modal animationType="slide">
      <View style={ModalStyles.container}>
        <Text style={ModalStyles.modalHeading}>Add Task</Text>
        <Text style={ModalStyles.ModalLabels}>Task Name :</Text>
        <TextInput
          style={ModalStyles.inputs}
          placeholder="Enter task name "
          value={taskName}
          onChangeText={setTaskName}
        />
        <Text style={ModalStyles.ModalLabels}>Description:</Text>
        <TextInput
          style={ModalStyles.inputs}
          placeholder="Enter task description"
          value={description}
          onChangeText={setDescription}
        />
        <Text style={ModalStyles.ModalLabels}>Status :</Text>
        <Dropdown
          placeholder="select status"
          data={Status}
          value={status}
          onChange={item => setStatus(item.value)}
          labelField="label"
          valueField="value"
        />

        <Text style={ModalStyles.ModalLabels}>Priority : </Text>
        <Dropdown
          placeholder="select priority"
          data={Priorities}
          value={priority}
          onChange={item => setPriority(item.value)}
          labelField="label"
          valueField="value"
        />
        <TextInput
          placeholder='Select date'
          value={deadline.toDateString()}
          editable={false}
          onPressIn={() => setOpenDatePicker(true)}
        />
        <DatePicker
          modal
          open={openDatePicker}
          date={deadline}
          onConfirm={date => {
            setOpenDatePicker(false);
            setDeadline(date);
          }}
          onCancel={() => setOpenDatePicker(false)}
        />
        <View style={ModalStyles.modalBtnContainer}>
          <Pressable onPress={handleFormInputs}>
            <Text style={ModalStyles.modalAddBtn}>Add</Text>
          </Pressable>
          <Pressable onPress={onClose}>
            <Text style={ModalStyles.modalRevoveBtn}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};
