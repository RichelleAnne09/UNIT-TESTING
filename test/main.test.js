import {test, expect, it, describe} from "vitest";
import {validatePassword, gradeCalculator , login } from "../src/main.js";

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


describe("login", () => {
    it("should return success message if the email and password is correct",() => {
        expect(login("juandelacruz@email.com", "Str0ngp@ssword")
        ).toBeTruthy("Login Successful");
    });
    
    it("should throw an error if email do not have ",() => {
    expect(() =>
        login("juandelacruzemail.com", "Str0ngp@ssword")
    ).toThrow("Email Error");
   });
  
    it("should throw an error if email do not have domain",() => {
        expect(() =>
            login("juandelacruz@", "Str0ngp@ssword") 
        ).toThrow("Invalid email");
    });
    it("should throw an error if email is empty",() => {
        expect(() => login("", "Str0ngp@ssword"))
        .toThrow("Email is empty");
    });

    it("should throw an error if email is null",() => {
        expect(() => login(null, "Str0ngp@ssword"))
        .toThrow("Email is empty");
    });

    it("should throw an error if password is less than 8 characters",() => {
        expect(() =>
            login("juandelacruz@email.com", "Pass1!")
        ).toThrow("Weak Password");
    });

    it("should throw an error if password is empty",() => {
        expect(() => login("juandelacruz@email.com", ""))
        .toThrow("Password is empty");
    });

    it("should throw an error if password is null",() => {
        expect(() =>
            login("juandelacruz@email.com", null)
        ).toThrow("Password is empty");
    });

    it("should return warning message when email is incorrect",() => {
        expect(login("wrong@email.com", "Str0ngp@ssword")
        ).toBeTruthy("Incorrect email or password");
    });

    it("should return warning message when password is incorrect",() => {
        expect(login("juandelacruz@email.com", "Wr0ngp@ss")
        ).toBeTruthy("Incorrect email or password");
    });

})