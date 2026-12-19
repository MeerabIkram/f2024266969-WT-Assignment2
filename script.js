
// Get the form
const form = document.getElementById("admissionForm");

// Function to show error messages
function showError(errorId, message, inputId) {
    document.getElementById(errorId).textContent = message;

    if (inputId != "") {
        document.getElementById(inputId).classList.add("invalid");
    }
}

// Function to clear errors
function clearErrors() {

    let errors = document.getElementsByClassName("error");

    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    let invalidFields = document.getElementsByClassName("invalid");

    while (invalidFields.length > 0) {
        invalidFields[0].classList.remove("invalid");
    }
}


// Main validation function
function validateForm() {

    clearErrors();

    let valid = true;

    // Get values from input fields
    let fullName = document.getElementById("fullName").value.trim();
    let rollNumber = document.getElementById("rollNumber").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let dob = document.getElementById("dob").value;
    let course = document.getElementById("course").value;
    let address = document.getElementById("address").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // 1. Full Name
    if (fullName == "") {
        showError("fullNameError", "Full name is required.", "fullName");
        valid = false;
    }
    else if (!/^[A-Za-z ]+$/.test(fullName)) {
        showError("fullNameError", "Only letters and spaces are allowed.", "fullName");
        valid = false;
    }

    // 2. Roll Number
    if (rollNumber == "") {
        showError("rollNumberError", "Roll number is required.", "rollNumber");
        valid = false;
    }
    else if (!/^[0-9]+$/.test(rollNumber)) {
        showError("rollNumberError", "Only digits are allowed.", "rollNumber");
        valid = false;
    }

    // 3. Email
    if (email == "") {
        showError("emailError", "Email is required.", "email");
        valid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("emailError", "Enter a valid email.", "email");
        valid = false;
    }

    // 4. Mobile Number
    if (mobile == "") {
        showError("mobileError", "Mobile number is required.", "mobile");
        valid = false;
    }
    else if (!/^[0-9]{11}$/.test(mobile)) {
        showError("mobileError", "Mobile number must contain exactly 11 digits.", "mobile");
        valid = false;
    }

    // 5. Date of Birth
    if (dob == "") {
        showError("dobError", "Date of birth is required.", "dob");
        valid = false;
    }
    else {
        let birthDate = new Date(dob);
        let today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        let month = today.getMonth() - birthDate.getMonth();

        if (month < 0 || (month == 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (birthDate > today || age < 16) {
            showError("dobError", "Applicant must be at least 16 years old.", "dob");
            valid = false;
        }
    }

    // 6. Course
    if (course == "") {
        showError("courseError", "Please select a course.", "course");
        valid = false;
    }

    // 7. Gender
    let gender = document.querySelector('input[name="gender"]:checked');

    if (gender == null) {
        showError("genderError", "Please select your gender.", "");
        valid = false;
    }

    // 8. Interests
    let selectedInterests = document.querySelectorAll('input[name="interests"]:checked');

    if (selectedInterests.length == 0) {
        showError("interestsError", "Select at least one interest.", "");
        valid = false;
    }

    // 9. Address
    if (address == "") {
        showError("addressError", "Address is required.", "address");
        valid = false;
    }
    else if (address.length < 20) {
        showError("addressError", "Address must contain at least 20 characters.", "address");
        valid = false;
    }

    // 10. Password
    if (password.length < 8) {
        showError("passwordError", "Password must contain at least 8 characters.", "password");
        valid = false;
    }

    // 11. Confirm Password
    if (confirmPassword != password) {
        showError("confirmPasswordError", "Passwords do not match.", "confirmPassword");
        valid = false;
    }

    // 12. Terms and Conditions
    let terms = document.getElementById("terms").checked;

    if (terms == false) {
        showError("termsError", "You must accept the terms and conditions.", "");
        valid = false;
    }

    return valid;
}


// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let result = validateForm();

    if (result == true) {
        submitData();
    }

});


// Reset form errors
form.addEventListener("reset", function() {

    setTimeout(function() {
        clearErrors();

        document.getElementById("responseMessage").textContent = "";
        document.getElementById("jsonResponse").textContent = "";
    }, 0);

});
// Function to submit data to the server
async function submitData() {

    let submitButton = form.querySelector('button[type="submit"]');

    // Disable button while submitting
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    // Clear previous response
    document.getElementById("responseMessage").textContent = "";
    document.getElementById("jsonResponse").textContent = "";

    // Collect form data
    let gender = document.querySelector('input[name="gender"]:checked').value;

    let interests = document.querySelectorAll('input[name="interests"]:checked');

    let selectedInterests = [];

    for (let i = 0; i < interests.length; i++) {
        selectedInterests.push(interests[i].value);
    }

    // Create JavaScript object
    let formData = {
        fullName: document.getElementById("fullName").value,
        rollNumber: document.getElementById("rollNumber").value,
        email: document.getElementById("email").value,
        mobile: document.getElementById("mobile").value,
        dob: document.getElementById("dob").value,
        course: document.getElementById("course").value,
        gender: gender,
        interests: selectedInterests,
        address: document.getElementById("address").value,
        password: document.getElementById("password").value,
        terms: document.getElementById("terms").checked
    };

    try {

        // Send POST request
        let response = await fetch("https://jsonplaceholder.typicode.com/posts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(formData)

        });

        // Convert response into JSON
        let data = await response.json();

        if (!response.ok) {
            throw new Error("Request failed");
        }

        // Show success message
        document.getElementById("responseMessage").textContent =
            "Form submitted successfully!";

        // Display server response
        document.getElementById("jsonResponse").textContent =
            JSON.stringify(data, null, 2);

    }
    catch (error) {

        // Show error message
        document.getElementById("responseMessage").textContent =
            "Something went wrong. Please try again.";

    }

    // Enable button again
    submitButton.disabled = false;
    submitButton.textContent = "Submit";

}