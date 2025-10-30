import { add } from "../../src/utils";

describe('add() function', () => {

  test('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds two negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('adds positive and negative number', () => {
    expect(add(5, -3)).toBe(2);
  });


  test('adds number with zero', () => {
    expect(add(5, 0)).toBe(5);
    expect(add(0, 5)).toBe(5);
  });


  test('adds decimal numbers', () => {
    expect(add(1.2, 3.4)).toBeCloseTo(4.6);
  });

  test('adds large numbers correctly', () => {
    expect(add(1_000_000_000, 2_000_000_000)).toBe(3_000_000_000);
  });
  test('adds NaN with number', () => {
    expect(add(NaN, 5)).toBeNaN();
  });
});
