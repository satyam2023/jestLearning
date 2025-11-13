import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import CustomTextInput from '../../src/components/customTextInput';

const mockOnChangeText = jest.fn();

describe('CustomTextInput UI  Tests', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows placeholder text ', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Enter name" onChangeText={mockOnChangeText} />
    );
    expect(getByPlaceholderText('Enter name')).toBeTruthy();
  });

  it('types text and sends value back to parent', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Name" onChangeText={mockOnChangeText} />
    );

    const input = getByPlaceholderText('Name');
    fireEvent.changeText(input, 'Satyam');

    expect(mockOnChangeText).toHaveBeenCalledWith('Satyam');
  });

  it('shows cross icon only when text is typed & isCrossRequired=true', () => {
    const { getByPlaceholderText, queryByTestId } = render(
      <CustomTextInput
        placeholder="Email"
        onChangeText={mockOnChangeText}
        isCrossRequired={true}
      />
    );

    expect(queryByTestId('pressable-image')).toBeNull();

    const input = getByPlaceholderText('Email');
    fireEvent.changeText(input, 'Hi');

    expect(queryByTestId('pressable-image')).not.toBeNull();
  });

  it('clicking clear icon removes text value', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <CustomTextInput
        placeholder="Name"
        onChangeText={mockOnChangeText}
        isCrossRequired={true}
      />
    );

    const input = getByPlaceholderText('Name');
    fireEvent.changeText(input, '1234');

    const clearIcon = getByTestId('pressable-image');
    fireEvent.press(clearIcon);

    expect(mockOnChangeText).toHaveBeenCalledWith('');
  });

  it('disables input when editable=false', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput
        placeholder="Disabled"
        onChangeText={mockOnChangeText}
        editable={false}
      />
    );

    const input = getByPlaceholderText('Disabled');
    expect(input.props.editable).toBe(false);
  });

  it('shows validation error below field using inputBoxId match', () => {
    const errorList = [
      { field: 'username', message: 'Required!' },
    ];

    const { getByText } = render(
      <CustomTextInput
        placeholder="Username"
        inputBoxId="username"
        errors={errorList}
        onChangeText={mockOnChangeText}
      />
    );

    expect(getByText('Required!')).toBeTruthy();
  });

  it('not show errors for another field id mismatch', () => {
    const errorList = [
      { field: 'email', message: 'Invalid Email' },
    ];

    const { queryByText } = render(
      <CustomTextInput
        placeholder="Username"
        inputBoxId="username"
        errors={errorList}
        onChangeText={mockOnChangeText}
      />
    );

    expect(queryByText('Invalid Email')).toBeNull();
  });

it('follow maxLength limit of characters', () => {
  const { getByPlaceholderText } = render(
    <CustomTextInput placeholder="Max" maxLength={3} onChangeText={mockOnChangeText} />
  );
  const input = getByPlaceholderText('Max');

  fireEvent.changeText(input, 'Hel');
  expect(mockOnChangeText).toHaveBeenCalledWith('Hel');
  
  expect(input.props.maxLength).toBe(3);
});

  it('supports secureTextEntry when password input', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Password" onChangeText={mockOnChangeText} secureText />
    );

    const input = getByPlaceholderText('Password');
    expect(input.props.secureTextEntry).toBe(true);
  });
});
