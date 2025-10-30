import { getFullName } from "../../src/utils";

describe("test fullName Fn",()=>{

    it('should return full name for valid user object', () => {
        expect(getFullName({ firstName: "Satyam", lastName: "Singh" })).toBe("Satyam Singh");
    });

    it('should handle empty first name', () => {
        expect(getFullName({ firstName: "", lastName: "Singh" })).toBe(" Singh");
    });

    it('should handle empty last name', () => {
        expect(getFullName({ firstName: "Satyam", lastName: "" })).toBe("Satyam ");
    });

    it('should handle both names empty', () => {
        expect(getFullName({ firstName: "", lastName: "" })).toBe(" ");
    });
});