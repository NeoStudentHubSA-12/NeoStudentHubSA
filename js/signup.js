const form = document.getElementById('signupForm');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const cell = document.getElementById('cell').value.trim();
    const email = document.getElementById('email').value.trim();
    const status = document.getElementById('status').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if(password !== confirmPassword){
        alert("Passwords do not match!");
        return;
    }

    // Check if user already exists
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let exists = users.find(u => u.email === email);
    if(exists){
        alert("Email already registered!");
        return;
    }

    // Save user
    users.push({name, surname, cell, email, status, password});
    localStorage.setItem('users', JSON.stringify(users));

    alert("Sign Up successful! You can now login.");
    window.location.href = "login.html";
});
