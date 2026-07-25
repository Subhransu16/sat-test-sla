function validateForm() {
    let email = document.forms["myForm"]["email"].value;
    let password = document.forms["myForm"]["password"].value;
    let confirmPassword = document.forms["myForm"]["confirm_password"].value;

    if (email === "") {
        alert("Email is required");
        return false;
    }

    if (password === "") {
        alert("Password is required");
        return false;
    }

    if (confirmPassword === "") {
        alert("Confirm Password is required");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}