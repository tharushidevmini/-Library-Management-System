document.querySelectorAll('.login-btn, .signup-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert(`Redirecting to ${button.textContent} page!`);
        // Implement login/signup redirect here
    });
});