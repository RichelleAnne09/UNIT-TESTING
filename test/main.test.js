import {test, expect, it, describe} from "vitest";
import {validatePassword, gradeCalculator } from "../src/main.js";

describe("validatorPassword",() =>{

    it("should return true if the password is greater than or equal to 8 characters", () => {
    expect(validatePassword("password")).toBe(true);
});

it("should return false if the password is less than 8 characters", () => {
    expect(validatePassword("pass")).toBe(false);
});

it("should return false if the password is empty", () => {
    expect(validatePassword("")).toBe(false);
});

it("should return true if the password contains uppercase letters", () => {
    expect(validatePassword("Password")).toBe(true);
});

it("should return false if the password does not contain uppercase letters", () => {
    expect(validatePassword("password")).toBe(true);
});

});

describe("gradeCalculator", () => {

    it('Test Case 1: Perfect score → 1.0', () => {
        expect(gradeCalculator(15, 10, 50, 20)).toBe(1.0);
    });

    it('Test Case 2: Average score → 1.75', () => {
        expect(gradeCalculator(12, 8, 40, 16)).toBe(1.75);
    });

    it('Test Case 3: Score → 2.5', () => {
        expect(gradeCalculator(10, 7, 32, 13)).toBe(2.5);
    });

});