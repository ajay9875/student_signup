// ---------------- MODAL LOGIC ----------------
const modal = document.getElementById("tandc-modal");
const closeBtn = document.getElementById("closeModal");
const agreeBtn = document.getElementById("agreeBtn");
const termsCheckbox = document.getElementById("terms");

function openTandCmodal() {
    modal.style.display = "flex";
}

closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
});

agreeBtn.addEventListener("click", function () {
    modal.style.display = "none";
    if (termsCheckbox) {
        termsCheckbox.checked = true;
    }
});

window.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ---------------- VALIDATION LOGIC ----------------
const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const cpassword = document.getElementById("cpassword");
const dob = document.getElementById("dob");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const cpasswordError = document.getElementById("cpasswordError");
const termsError = document.getElementById("termsError");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#_\-]).{8,}$/;

function validateEmail() {
    const val = email.value.trim();
    if (!val) {
        emailError.textContent = "Email is required.";
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    }
    if (!emailRegex.test(val)) {
        emailError.textContent = "Enter a valid email address (e.g. example@gmail.com).";
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    }
    emailError.textContent = "";
    email.classList.remove("invalid");
    email.classList.add("valid");
    return true;
}

function validatePassword() {
    const val = password.value;
    if (!val) {
        passwordError.textContent = "Password is required.";
        password.classList.add("invalid");
        password.classList.remove("valid");
        return false;
    }
    if (!passwordRegex.test(val)) {
        passwordError.textContent =
            "Password must be 8+ chars and include uppercase, lowercase, number & special character.";
        password.classList.add("invalid");
        password.classList.remove("valid");
        return false;
    }
    passwordError.textContent = "";
    password.classList.remove("invalid");
    password.classList.add("valid");
    return true;
}

function validateConfirmPassword() {
    const val = cpassword.value;
    if (!val) {
        cpasswordError.textContent = "Please confirm your password.";
        cpassword.classList.add("invalid");
        cpassword.classList.remove("valid");
        return false;
    }
    if (val !== password.value) {
        cpasswordError.textContent = "Passwords do not match.";
        cpassword.classList.add("invalid");
        cpassword.classList.remove("valid");
        return false;
    }
    cpasswordError.textContent = "";
    cpassword.classList.remove("invalid");
    cpassword.classList.add("valid");
    return true;
}

// Live validation on input
email.addEventListener("input", validateEmail);
password.addEventListener("input", function () {
    validatePassword();
    if (cpassword.value) validateConfirmPassword();
});
cpassword.addEventListener("input", validateConfirmPassword);

// Validate on submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    let isTermsValid = true;
    if (!termsCheckbox.checked) {
        termsError.textContent = "You must agree to the Terms & Conditions.";
        isTermsValid = false;
    } else {
        termsError.textContent = "";
    }

    // Native check for required fields (name, dob, gender radio)
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    if (isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
        alert("Signup successful!");
        form.reset();
        document.querySelectorAll("input").forEach(i => i.classList.remove("valid", "invalid"));
    }
});