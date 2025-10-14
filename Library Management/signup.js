document.querySelectorAll('.login-btn, .signup-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert(`Redirecting to ${button.textContent} page!`);
        if (button.classList.contains('login-btn')) {
            window.location.href = 'login.html';
        }
    });
});

document.querySelector('.submit-btn').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all required fields.');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    if (password.length < 8 || !/[0-9]/.test(password) || !/[!@#$%^&*]/.test(password)) {
        alert('Password must be at least 8 characters long and include a number and a special character.');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }

    alert(`Account created successfully!\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}`);
    // Implement actual signup logic here (e.g., API call)
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('password').value = '';
    document.getElementById('confirm-password').value = '';
});