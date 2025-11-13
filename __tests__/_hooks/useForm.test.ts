import { act, renderHook } from '@testing-library/react-hooks';
import useForm, { FormValues, ValidationRules } from '../../src/core/useForm';

describe('useForm Hook Tests', () => {
  const initialValues: FormValues = {
    name: '',
    email: '',
  };

  const validationRules: ValidationRules = {
    name: [{ regex: /^.{3,}$/, message: 'Name must be at least 3 characters' }],
    email: [
      { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
    ],
  };

  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with initial values', () => {
    const { result } = renderHook(() =>
      useForm(initialValues, validationRules, mockOnSubmit),
    );

    expect(result.current.values.current).toEqual(initialValues);
    expect(result.current.errors.current).toEqual([]);
  });

  it('should update value on text change', () => {
    const { result } = renderHook(() =>
      useForm(initialValues, validationRules, mockOnSubmit),
    );

    act(() => {
      result.current.handleTextChange('name', 'John');
    });

    expect(result.current.values.current.name).toBe('John');
  });

  it('should show validation errors on submit if invalid', () => {
    const { result } = renderHook(() =>
      useForm(initialValues, validationRules, mockOnSubmit),
    );

    act(() => {
      result.current.handleSubmit();
    });

    expect(result.current.errors.current.length).toBe(1);
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should call onSubmit when fields are valid', () => {
    const { result } = renderHook(() =>
      useForm(initialValues, validationRules, mockOnSubmit),
    );

    act(() => {
      result.current.handleTextChange('name', 'John');
      result.current.handleTextChange('email', 'john@example.com');
    });

    act(() => {
      result.current.handleSubmit();
    });

    expect(mockOnSubmit).toHaveBeenCalledWith({
      name: 'John',
      email: 'john@example.com',
    });
    expect(result.current.errors.current.length).toBe(0);
  });

  it('should update values if editing enabled', () => {
    const newInitial = { name: 'Edit User', email: 'edit@test.com' };

    const { result, rerender } = renderHook(
      ({ enableEdit }) =>
        useForm(newInitial, validationRules, mockOnSubmit, enableEdit),
      { initialProps: { enableEdit: false } },
    );

    rerender({ enableEdit: true });
    expect(result.current.values.current.name).toBe('Edit User');
    expect(result.current.values.current.email).toBe('edit@test.com');
  });

});
