import { Alert } from 'react-native';
import TodoScreen from './TodoScreen';
import { fireEvent, render, screen } from '@testing-library/react-native';
jest.mock('react-native-date-picker', () => "");

describe('TodoScreen test cases', () => {
    const mockAlert = jest.spyOn(Alert, 'alert');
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
  test("It should close the model when click on cancel button" , ()=>{
     render(<TodoScreen />);
    const plusButton = screen.getByText('+');
    fireEvent.press(plusButton);
    const cancelButton  = screen.getByText("Cancel");
    fireEvent.press(cancelButton);
    const text = screen.getByText("ToDo Application");
    expect(text).toBeTruthy();
  })
  test("It should alert when the input fields are empty" , ()=>{
     render(<TodoScreen />);
    const plusButton = screen.getByText('+');
    fireEvent.press(plusButton);
    const addButton = screen.getByText("Add");
    fireEvent.press(addButton);
    expect(mockAlert).toHaveBeenCalledWith("fill all fields")
  })
});
