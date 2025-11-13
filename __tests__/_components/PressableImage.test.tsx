import { fireEvent, render } from '@testing-library/react-native';
import PressableImage from '../../src/components/pressableImage';
import Glyphs from '../../src/assets/Glyphs';

describe('Testing the PressableImage', () => {
  it('Pressable Image Rendering', () => {
    const { getByTestId } = render(<PressableImage src={Glyphs.Cross} />);
    const component = getByTestId('pressable-image');
    expect(component).toBeTruthy();
    expect(component).toBeDefined();
  });

  it('applies the given style ', () => {
    const style = { height: 10, width: 10 };
    const { getByTestId } = render(
      <PressableImage imageStyle={style} src={Glyphs.Cross} />,
    );
    const pressable = getByTestId('pressable-image');
    const image = getByTestId('pressable-image-inner');
    expect(image.props.style).toMatchObject(style);
    const child = Array.isArray(pressable.props.children)
      ? pressable.props.children[0]
      : pressable.props.children;
    expect(child.props.style).toMatchObject(style);
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();

    const { getByTestId } = render(
      <PressableImage src={Glyphs.Cross} onPress={onPressMock} />,
    );
    const pressable = getByTestId('pressable-image');
    fireEvent.press(pressable);
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });
});
