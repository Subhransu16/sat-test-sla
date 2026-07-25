function validateForm() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";

    let valid = true;

    if (username.trim() === "") {
        document.getElementById("usernameError").innerHTML = "Username is required";
        valid = false;
    }

    if (password.trim() === "") {
        document.getElementById("passwordError").innerHTML = "Password is required";
        valid = false;
    }

    return valid;
}