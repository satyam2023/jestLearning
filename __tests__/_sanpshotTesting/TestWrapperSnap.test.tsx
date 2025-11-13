import React from 'react';
import { render } from '@testing-library/react-native';
import TextWrapper from '../../src/components/textWrapper';

describe('TextWrapper Snapshot Tests', () => {
  it('should match snapshot with default text', () => {
    const { toJSON } = render(<TextWrapper>Sample Text</TextWrapper>);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot with custom style', () => {
    const { toJSON } = render(
      <TextWrapper style={{ color: 'red', fontSize: 20 }}>
        Styled Text
      </TextWrapper>
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot with testID', () => {
    const { toJSON } = render(<TextWrapper testID="custom-text">Hello</TextWrapper>);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot with empty text', () => {
    const { toJSON } = render(<TextWrapper>{''}</TextWrapper>);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot with multiple props', () => {
    const { toJSON } = render(
      <TextWrapper
        style={{ fontSize: 16, fontWeight: 'bold' }}
        numberOfLines={2}
      >
        Multi Prop
      </TextWrapper>
    );
    expect(toJSON()).toMatchSnapshot();
  });
});
