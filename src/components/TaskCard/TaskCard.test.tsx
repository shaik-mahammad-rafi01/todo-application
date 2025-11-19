import { render, screen } from '@testing-library/react-native';
import TaskCard from './TaskCard';

describe('Tesk cases to TaskCard component', () => {
  const task = {
    taskName: 'salaar',
    description: 'watching movie',
    status: 'pending',
    priority: 'high',
    deadline: new Date('2025-11-21'),
  };
  test('It should render the TaskCard with give Task details', () => {
    render(<TaskCard task={task} />);
    const taskName = screen.getByText(`Task : ${task.taskName}`);
    expect(taskName).toBeTruthy();
  });
});
