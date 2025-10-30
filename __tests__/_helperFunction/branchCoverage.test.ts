import { branchCoverageFn } from "../../src/utils";

describe("branchCoverageFn", () => {
  it("should return 'Positive' for numbers greater than 0", () => {
    expect(branchCoverageFn(5)).toBe("Positive");
  });

  it("should return 'Negative' for numbers less than 0", () => {
    expect(branchCoverageFn(-5)).toBe("Negative");
  });

  it("should return 'Zero' for 0", () => {
    expect(branchCoverageFn(0)).toBe("Zero");
  });
});
