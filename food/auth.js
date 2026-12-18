
// Switch to Login Form

function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
}

// Switch to Registration Form

function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}

// Get Registered Users

function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

// Registration

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value;
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const role = document.getElementById("regRole").value;

    const message = document.getElementById("registerMessage");

    if (password !== confirm) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    let users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.textContent = "Email already registered!";
        message.style.color = "red";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        role: role
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "Registration successful! Please login.";
    message.style.color = "green";

    document.getElementById("registerForm").reset();

});

// Login

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const role = document.getElementById("loginRole").value;

    const message = document.getElementById("loginMessage");

    const users = getUsers();

    const validUser = users.find(user =>
        user.email === email &&
        user.password === password &&
        user.role === role
    );

    if (validUser) {

        // Save current login session

        localStorage.setItem("loggedInUser", JSON.stringify({
            name: validUser.name,
            email: validUser.email,
            role: validUser.role
        }));

        message.textContent = "Login successful!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 500);

    } else {

        message.textContent = "Invalid email, password or role!";
        message.style.color = "red";

    }

});

// Logout Function

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
