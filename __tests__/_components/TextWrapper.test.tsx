import React from 'react';
import { render } from '@testing-library/react-native';
import TextWrapper from '../../src/components/TextWrapper';

describe('TextWrapper Component', () => {
  it('renders the provided children text', () => {
    const { getByText } = render(<TextWrapper>Sample Text</TextWrapper>);
    expect(getByText('Sample Text')).toBeTruthy();
  });

  it('applies the given style correctly', () => {
    const style = { color: 'red', fontSize: 20 };
    const { getByText } = render(<TextWrapper style={style}>Styled Text</TextWrapper>);
    const textElement = getByText('Styled Text');
    expect(textElement.props.style).toMatchObject(style);
  });

  it('passes additional props like testID', () => {
    const { getByTestId } = render(
      <TextWrapper testID="custom-text">Hello</TextWrapper>
    );
    const textElement = getByTestId('custom-text');
    expect(textElement).toBeTruthy();
    expect(textElement.props.children).toBe('Hello');
  });
});
