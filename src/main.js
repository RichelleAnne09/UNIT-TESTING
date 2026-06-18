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


export function login(email, password) {

  // EMAIL CHECKS
  if (email === null || email === undefined || email === "") {
    throw new Error("Email is empty");
  }

  if (!email.includes("@")) {
    throw new Error("Email Error");
  }

  const domain = email.split("@")[1];
  if (!domain || !domain.includes(".")) {
    throw new Error("Invalid email");
  }

  // PASSWORD CHECKS
  if (password === null || password === undefined) {
    throw new Error("Password is empty");
  }

  if (password === "") {
    throw new Error("Password is empty");
  }

  if (password.length < 8) {
    throw new Error("Weak Password");
  }

  // CREDENTIALS CHECK
  const validEmail    = "juandelacruz@email.com";
  const validPassword = "Str0ngp@ssword";

  if (email !== validEmail || password !== validPassword) {
    return "Incorrect email or password";
  }

  return "Login Successful";
}

// export function login(email, password){
//     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     const passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     const correctEmail = "juandelacruz@email.com";
//     const correctPass = "Str0ngp@ssword";


//     if (email == null || email.trim() === '') {
//         throw new Error('Email is required');
//     }


//     if (password == null || password === '') {
//         throw new Error('Password is required');
//     }

//     if (!emailPattern.test(email)) {
//         throw new Error('Invalid email');
//     }

//     if (password.length < 9) {
//         throw new Error('Password must be at least 8 characters long');
//     }

//     if (!passPattern.test(password)) {
//         throw new Error('Weak Password');
//     }

//     if (email !== correctEmail && password !== correctPass) {
//         return 'Incorrect email or password';
//     }

//     if (email !== correctEmail) {
//         throw new Error('Invalid email');
//     }

//     if (password !== correctPass) {
//         throw new Error('Incorrect email or password');
//     }

//     return 'Login Successful';
// }


