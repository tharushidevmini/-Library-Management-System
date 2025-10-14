document.querySelectorAll('.login-btn, .signup-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert(`Redirecting to ${button.textContent} page!`);
        // Implement login/signup redirect here
    });
});

document.querySelector('.submit-btn').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (name && email && subject && message) {
        alert(`Message submitted!\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`);
        // Implement actual form submission logic here (e.g., API call)
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('subject').value = '';
        document.getElementById('message').value = '';
    } else {
        alert('Please fill in all required fields.');
    }
});