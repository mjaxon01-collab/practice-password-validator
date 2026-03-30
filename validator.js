const readline = require('readline-sync');

let password;
let isValid = false;

do {
    password = readline.question("Enter a password: ");

    let hasUppercase = false;
    let hasNumber = false;

    // Check each character
    for (let char of password) {
        if (char >= 'A' && char <= 'Z') {
            hasUppercase = true;
        }
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    // Check all conditions
    if (password.length >= 8 && hasUppercase && hasNumber) {
        isValid = true;
        console.log("✅ Password accepted!");
    } else {
        console.log("❌ Password does not meet requirements.");
        console.log("Must be at least 8 characters, include 1 uppercase letter, and 1 number.\n");
    }

} while (!isValid);