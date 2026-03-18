const form = document.querySelector("#form");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const cpassword = document.querySelector("#cpassword");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateInputs();
});

function validateInputs() {
    const usernameVal = username.value.trim();
    const emailVal = email.value.trim();
    const passwordVal = password.value.trim();
    const cpasswordVal = cpassword.value.trim();

    // Username
    if (usernameVal === "") {
        setError(username, "Username is required");
    } else {
        setSuccess(username);
    }

    // Email
    if (emailVal === "") {
        setError(email, "Email is required");
    } else if (!isValidEmail(emailVal)) {
        setError(email, "Provide a valid email");
    } else {
        setSuccess(email);
    }

    // Password
    if (passwordVal === "") {
        setError(password, "Password is required");
    } else if (passwordVal.length < 6) {
        setError(password, "Password must be at least 6 characters");
    } else {
        setSuccess(password);
    }

    // Confirm Password
    if (cpasswordVal === "") {
        setError(cpassword, "Confirm password is required");
    } else if (cpasswordVal !== passwordVal) {
        setError(cpassword, "Password does not match");
    } else {
        setSuccess(cpassword);
    }
}

// Show error
function setError(element, message) {
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector(".error");

    errorElement.innerText = message;
    inputGroup.classList.add("error");
    inputGroup.classList.remove("success");
}

// Show success
function setSuccess(element) {
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector(".error");

    errorElement.innerText = "";
    inputGroup.classList.add("success");
    inputGroup.classList.remove("error");
}

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}