export const add = (a: number, b: number) => a + b;

export const isEven = (num: number) => num % 2 === 0;

export const reverseString = (str: string) => str.split('').reverse().join('');

export const getFullName = (user: { firstName: string; lastName: string }) =>
  `${user.firstName} ${user.lastName}`;

export const branchCoverageFn = (num: number) => {
  if (num > 0) {
    return 'Positive';
  } else if (num < 0) {
    return 'Negative';
  } else {
    return 'Zero';
  }
}
