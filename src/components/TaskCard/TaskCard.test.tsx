import { fireEvent, render, screen } from '@testing-library/react-native';
import TaskCard from './TaskCard';

describe('Tesk cases to TaskCard component', () => {
  const removeTask = jest.fn();
  const onEditTask = jest.fn()
  const task = {
    id:"",
    taskName: 'salaar',
    description: 'watching movie',
    status: 'pending',
    priority: 'high',
    deadline: new Date('2025-11-21'),
  };
  test('It should render the TaskCard with give Task details', () => {
    render(<TaskCard task={task} removeTask={() => { } } onEditTask={()=>{}} />);
    const taskName = screen.getByText(`Task : ${task.taskName}`);
    expect(taskName).toBeTruthy();
  });

    test('It should delete task by clicking on remove button', () => {
    render(<TaskCard task={task} removeTask={ removeTask} onEditTask={()=>{}}/>);
    const taskName = screen.getByText(`Task : ${task.taskName}`);
    expect(taskName).toBeTruthy();
     const removeButton = screen.getByText("Remove")
     fireEvent.press(removeButton);
     expect(removeTask).toHaveBeenCalledTimes(1)
  });
  test("It should call onEditTask funtion when click on Edit button" ,()=>{
    render(<TaskCard task={task} removeTask={ removeTask} onEditTask={onEditTask}/>);
    const editButton  = screen.getByText("Edit");
    fireEvent.press(editButton);
    expect(onEditTask).toHaveBeenCalledTimes(1) 
  })
});
