const password = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.setAttribute("aria-label", "Hide password");
    } else {
        password.type = "password";
        togglePassword.setAttribute("aria-label", "Show password");
    }
});
