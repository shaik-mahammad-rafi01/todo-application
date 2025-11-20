import { fireEvent, render, screen } from '@testing-library/react-native';
import { HandleModal } from './Modal';
import { Alert } from 'react-native';
jest.mock('react-native-date-picker', () => '');
describe('Test cases for HandleModal component', () => {
  test('It should render the component properly', () => {
    render(<HandleModal onClose={() => {}} onAddTask={() => {}} />);
    const text = screen.getByText('Add Task');
    expect(text).toBeTruthy();
  });
  test('It should call onClose function when pressing Cancel button', () => {
    const mockClose = jest.fn();
    render(<HandleModal onClose={mockClose} onAddTask={() => {}} />);
    fireEvent.press(screen.getByText('Cancel'));
    expect(mockClose).toHaveBeenCalled();
  });

  test("It should alert when modal fields are missing", () => {
    jest.spyOn(Alert, "alert");
    render(<HandleModal onClose={() => {}} onAddTask={() => {}} />);
    fireEvent.press(screen.getByText("Add"));
    expect(Alert.alert).toHaveBeenCalledWith("fill all fields");
});

});
