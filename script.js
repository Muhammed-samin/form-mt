document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form from submitting

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let gender = document.getElementById("gender").value;
    let message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || password === "" || gender === "" || message === "") {
        alert("Please fill all the fields.");
        return;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password length check
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    // Success
    alert("Form submitted successfully!");
    document.getElementById("myForm").reset();
});
