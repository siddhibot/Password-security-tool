const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const commonPasswords = [
    "password", "123456", "12345678", "qwerty", "abc123",
    "monkey", "letmein", "trustno1", "dragon", "baseball",
    "iloveyou", "master", "sunshine", "ashley", "bailey",
    "passw0rd", "shadow", "123123", "654321", "superman",
    "password1", "qwerty123", "welcome", "admin", "login"

];

// Listen for password input
document.getElementById('passwordInput').addEventListener('input', function(e) {
    checkPassword(e.target.value);
});

function checkPassword(password) {
    let strength =0;
    if(password.length>6) strength+=25;
    if(password.match(/[A-Z]/)) strength+=25;
    if(password.match(/[a-z]/)) strength+=25;
    if(password.match(/[^A-Za-z0-9]/)) strength+=25;

    if(commonPasswords.includes(password.toLowerCase())){
        strength=0;
    }
    console.log("Checking:", password);
    const bar = document.querySelector(`.strength-meter-fill`)
    bar.style.width = `${strength}%`;

    let color=`red`;
    if (strength>75){
        color=`green`;
    } else if (strength>50){
        color=`orange`;
    } else if (strength>25){
        color=`yellow`;
    }
    bar.style.backgroundColor==color;
    // Show feedback to user
    const feedbackDiv = document.getElementById('feedback');
    
    if (commonPasswords.includes(password.toLowerCase())) {
        feedbackDiv.textContent = "⚠️ This is a very common password! Never use it.";
        feedbackDiv.style.color = "red";
    } else if (strength === 100) {
        feedbackDiv.textContent = "✅ Excellent! This is a strong password.";
        feedbackDiv.style.color = "green";
    } else if (strength < 50) {
        feedbackDiv.textContent = "❌ Weak password. Add more character types!";
        feedbackDiv.style.color = "orange";
    } else {
        feedbackDiv.textContent = "⚡ Good password, but could be stronger.";
        feedbackDiv.style.color = "blue";
    }
}

function generatePassword() {
    const length = document.getElementById('lengthInput').value;
    const useUppercase = document.getElementById('includeUppercase').checked;
    const useLowercase = document.getElementById('includeLowercase').checked;
    const useNumbers = document.getElementById('includeNumbers').checked;
    const useSymbols = document.getElementById('includeSymbols').checked;

    let allChars = "";
    if (useUppercase) allChars += uppercase;
    if (useLowercase) allChars += lowercase;
    if (useNumbers) allChars += numbers;
    if (useSymbols) allChars += symbols;
    if(allChars === "") {
    alert("Please select at least one character type!");
    return;
    }
    let password ="";
    for(let i=0; i<length;i++){
        let randomIndex = Math.floor(Math.random()*allChars.length);
        let randomChar=allChars[randomIndex];
        password+=randomChar;
    }
   document.getElementById('generatedPassword').textContent = password;
}