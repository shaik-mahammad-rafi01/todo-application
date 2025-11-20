import { render, screen } from '@testing-library/react-native';
import CustomButton from './CustomButton';

describe('Custom Button Test Cases', () => {
  test('It should the custom button with custom text prop', () => {
    render(<CustomButton title={'Button'} onPress={() => {}} />);
    const button = screen.getByText('Button');
    expect(button).toBeTruthy();
  });
});
