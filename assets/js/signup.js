document.addEventListener('DOMContentLoaded', function() {
    // Password toggle visibility
    document.getElementById('togglePassword').addEventListener('click', function() {
        const passwordInput = document.getElementById('password');
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye-slash');
    });

    // Password strength indicator
    document.getElementById('password').addEventListener('input', function() {
        const password = this.value;
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        let strength = 0;
        if (password.length >= 8) strength += 20;
        if (password.length >= 12) strength += 20;
        if (/[A-Z]/.test(password)) strength += 20;
        if (/[0-9]/.test(password)) strength += 20;
        if (/[^A-Za-z0-9]/.test(password)) strength += 20;
        
        strengthBar.style.width = strength + '%';
        
        if (strength < 40) {
            strengthBar.style.backgroundColor = '#e63946';
            strengthText.textContent = 'Weak';
        } else if (strength < 70) {
            strengthBar.style.backgroundColor = '#ffbe0b';
            strengthText.textContent = 'Medium';
        } else {
            strengthBar.style.backgroundColor = '#2a9d8f';
            strengthText.textContent = 'Strong';
        }
    });

    // Form submission with AJAX
    document.getElementById('signupForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Client-side validation
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorElement = document.getElementById('passwordMatchError');
        
        if (password !== confirmPassword) {
            errorElement.textContent = 'Passwords do not match';
            return;
        } else {
            errorElement.textContent = '';
        }

        // Prepare form data
        const formData = new FormData(this);
        
        // Show loading state
        const submitBtn = document.querySelector('.signup-btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        
        // AJAX request
        fetch('process_signup.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Success - redirect or show success message
                window.location.href = 'signup_success.html';
            } else {
                // Show errors
                showErrors(data.errors);
            }
        })
        .catch(error => {
            showErrors(['An unexpected error occurred. Please try again.']);
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Create Account';
        });
    });

    function showErrors(errors) {
        const errorContainer = document.getElementById('errorContainer');
        const errorList = document.getElementById('errorList');
        
        errorList.innerHTML = '';
        errors.forEach(error => {
            const li = document.createElement('li');
            li.textContent = error;
            errorList.appendChild(li);
        });
        
        errorContainer.style.display = 'block';
        
        // Scroll to errors
        errorContainer.scrollIntoView({ behavior: 'smooth' });
    }
});