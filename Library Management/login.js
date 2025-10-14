document.querySelectorAll('.login-btn, .signup-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert(`Redirecting to ${button.textContent} page!`);
        if (button.classList.contains('signup-btn')) {
            window.location.href = 'signup.html';
        }
    });
});

document.querySelector('.submit-btn').addEventListener('click', () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please fill in all required fields.');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    alert(`Login successful for ${email}!`);
    // Implement actual login logic here (e.g., API call)
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('remember-me').checked = false;
});

document.querySelector('.forgot-password').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Redirecting to password recovery page!');
    // Implement password recovery logic here
});