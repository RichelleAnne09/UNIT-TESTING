//if the length of the input is greater than or equal to 8, return true
//if the length of the input is less than 8, return false
//if the input is empty, return false
//if the input contains uppercase letters, return true
//if the input does not contain uppercase letters, return false
// Weights: Prelim=15%, Midterm=10%, Finals=50%, Lab=20%
// Grade Scale: 94-100 = 1.0, 89-93 = 1.25, 84-88 = 1.5, 79-83 = 1.75, 74-78 = 2.0, 69-73 = 2.25, 64-68 = 2.5, 59-63 = 2.75, 54-58 = 3.0, below 54 = 5.0

export function validatePassword(password) {
    if (password.length >= 8){
        return true;
    } else {
        return false;
    }    
    if (password.length < 8){
        return false;
    } else {
        return true;
    }    
    if (password === ""){
        return false;
    }else{
        return true;
    }   
    if (/[A-Z]/.test(password)) {
        return true;
    } else {
        return false;
    }
    if (!/[A-Z]/.test(password)){
        return false;
    }else{
        return true;
    }
}

export function gradeCalculator(prelim, midterm, finals, lab) {
    const scores = [prelim, midterm, finals, lab];

    if (scores.some(score => typeof score !== "number" || score < 0)) {
        throw new Error("All scores must be non-negative numbers.");
    }

    const totalScore = prelim + midterm + finals + lab;
    const percentage = (totalScore / 95) * 100;

    const gradeScale = [
        [94, 1.0],
        [89, 1.25],
        [84, 1.5],
        [79, 1.75],
        [74, 2.0],
        [69, 2.25],
        [64, 2.5],
        [59, 2.75],
        [54, 3.0]
    ];

    for (const [minScore, grade] of gradeScale) {
        if (percentage >= minScore) {
            return grade;
        }
    }

    return 5.0;
}