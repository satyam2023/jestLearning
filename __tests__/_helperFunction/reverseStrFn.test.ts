import { reverseString } from "../../src/utils";

describe("reverseString fn( testing",()=>{

    it('should reverse the string', () => {
        expect(reverseString("hello")).toBe("olleh");
    });

    it('should handle empty string', () => {
        expect(reverseString("")).toBe("");
    });

    it('should handle single character string', () => {
        expect(reverseString("a")).toBe("a");
    });

    it('should handle strings with spaces', () => {
        expect(reverseString("hello world")).toBe("dlrow olleh");
    });

    it('should handle strings with special characters', () => {
        expect(reverseString("!@# $$ #@!")).toBe("!@# $$ #@!");
    });

    it('should handle palindromic strings', () => {
        expect(reverseString("madam")).toBe("madam");
    }); 
});