const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('loginName').value.trim();
    const surname = document.getElementById('loginSurname').value.trim();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.email === email && u.name === name && u.surname === surname && u.password === password);

    if(user){
        alert("Login successful!");
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = "home.html";
    } else {
        alert("Invalid credentials!");
    }
});
