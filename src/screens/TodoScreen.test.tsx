import TodoScreen from './TodoScreen';
import { fireEvent, render, screen } from '@testing-library/react-native';
jest.mock('react-native-date-picker', () => "");

describe('TodoScreen test cases', () => {
  test('It should render the component properly', () => {
    render(<TodoScreen />);
    expect(screen.getByText('ToDo Application')).toBeTruthy();
  });
  test('It should open modal', () => {
    render(<TodoScreen />);
    const plusButton = screen.getByText('+');
    expect(plusButton).toBeTruthy();
    fireEvent.press(plusButton);
    const modalText = screen.getByText('Add Task');
    expect(modalText).toBeTruthy();
  });
});
