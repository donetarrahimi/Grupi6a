const password = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
});
const form = document.querySelector(".register-form");
const confirmPassword = document.getElementById("confirm-password");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
    } else {
        alert("Registration form completed successfully!");
    }
});
