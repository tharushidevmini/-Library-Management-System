document.querySelectorAll('.login-btn, .signup-btn, .join-btn, .join-now-btn').forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('join-btn')) {
            const plan = button.dataset.plan;
            alert(`Redirecting to ${plan} plan registration!`);
            // Scroll to registration form
            document.querySelector('.registration').scrollIntoView({ behavior: 'smooth' });
        } else if (button.classList.contains('join-now-btn')) {
            alert('Redirecting to registration form!');
            document.querySelector('.registration').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert(`Redirecting to ${button.textContent} page!`);
            // Implement login/signup redirect here
        }
    });
});

// Registration form submission
document.querySelector('.submit-btn').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const plan = document.getElementById('plan').value;

    if (name && email) {
        alert(`Registration submitted!\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nPlan: ${plan}`);
        // Implement actual registration logic here (e.g., API call)
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('plan').value = 'free';
    } else {
        alert('Please fill in all required fields (Name and Email).');
    }
});