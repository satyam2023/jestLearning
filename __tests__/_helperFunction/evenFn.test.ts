import { isEven } from "../../src/utils";

describe("IsEven fn( testing",()=>{

    it('should return true for even numbers', () => {
        expect(isEven(4)).toBe(true);
        expect(isEven(0)).toBe(true);
        expect(isEven(-2)).toBe(true);
        expect(isEven(-2.5)).toBe(false);
    });
})