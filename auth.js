document.addEventListener('DOMContentLoaded', initAuth);

function initAuth() {
    const isLoginPage = document.getElementById('loginForm');
    const isSignupPage = document.getElementById('signupForm');

    if (isLoginPage) initLogin();
    if (isSignupPage) initSignup();

    initRoleSelector();
}

function initRoleSelector() {
    const roleCards = document.querySelectorAll('.role-card');
    const rolePreviews = document.querySelectorAll('.role-preview');

    roleCards.forEach(card => {
        card.addEventListener('click', () => {
            const role = card.dataset.role;

            roleCards.forEach(c => c.classList.remove('active'));

            card.classList.add('active');
            document.querySelector(`[data-role="${role}"]`).classList.add('active');

            document.querySelector('form').dataset.role = role;
        });
    });
}

function initLogin() {
    const form = document.getElementById('loginForm');
    const errorEl = document.getElementById('loginError');
    const successEl = document.getElementById('loginSuccess');
    const submitBtn = form.querySelector('.auth-submit');

    form.addEventListener('submit', handleLogin);

    form.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', updateFormState);
        input.addEventListener('focus', () => input.closest('.form-group').classList.add('focused'));
        input.addEventListener('blur', () => input.closest('.form-group').classList.remove('focused'));
    });

    function handleLogin(e) {
        e.preventDefault();

        const role = form.dataset.role || 'customer';
        const email = form.email.value.trim();
        const password = form.password.value;

        errorEl.classList.remove('show');
        successEl.classList.remove('show');

        const spinner = submitBtn.querySelector('.loading-spinner');
        const originalText = submitBtn.textContent.trim();
        submitBtn.disabled = true;
        spinner.style.display = 'inline-block';
        submitBtn.innerHTML = originalText.replace('Sign In', '') + 'Signing In...';

        setTimeout(() => {

            if (email && password) {
                sessionStorage.setItem("userMail", email);

                setTimeout(() => {
                    const dashboardPath = `${role}-dashboard.html`;
                    window.location.href = dashboardPath;
                }, 1500);
            } else {
                errorEl.textContent = 'Invalid email or password for selected role.';
                errorEl.classList.add('show');
                form.reset();
                submitBtn.disabled = false;
                spinner.style.display = 'none';
                submitBtn.textContent = 'Sign In';
            }
        }, 2000);
    }

    function updateFormState() {
        form.querySelectorAll('.form-group').forEach(group => {
            const input = group.querySelector('input');
            group.classList.toggle('empty', !input.value.trim());
        });
    }
}

function initSignup() {
    const form = document.getElementById('signupForm');
    const errorEl = document.getElementById('signupError');
    const successEl = document.getElementById('signupSuccess');
    const submitBtn = form.querySelector('.auth-submit');
    const termsCheckbox = document.getElementById('terms');
    const confirmPassword = document.getElementById('signupConfirmPassword');

    form.addEventListener('submit', handleSignup);
    confirmPassword.addEventListener('input', checkPasswordMatch);

    form.querySelectorAll('input:not([type="checkbox"])').forEach(input => {
        input.addEventListener('input', updateFormState);
        input.addEventListener('focus', () => input.closest('.form-group').classList.add('focused'));
        input.addEventListener('blur', () => input.closest('.form-group').classList.remove('focused'));
    });

    function handleSignup(e) {
        e.preventDefault();

        const role = form.dataset.role || 'customer';
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const password = form.password.value;
        const confirmPasswordVal = form.confirmPassword.value;

        errorEl.classList.remove('show');
        successEl.classList.remove('show');

        let isValid = true;

        if (name.length < 2) {
            showFieldError(form.name, 'Name must be at least 2 characters');
            isValid = false;
        }

        if (!validateEmail(email)) {
            showFieldError(form.email, 'Please enter a valid email');
            isValid = false;
        }

        if (password.length < 6) {
            showFieldError(form.password, 'Password must be at least 6 characters');
            isValid = false;
        }

        if (password !== confirmPasswordVal) {
            showFieldError(form.confirmPassword, 'Passwords do not match');
            isValid = false;
        }

        if (!termsCheckbox.checked) {
            showFieldError(termsCheckbox, 'You must agree to the terms');
            isValid = false;
        }

        if (isValid) {
            submitBtn.disabled = true;
            const spinner = submitBtn.querySelector('.loading-spinner');
            spinner.style.display = 'inline-block';

            setTimeout(() => {
                window.location.href = 'login.html'
            }, 1500);
        } else {
            submitBtn.disabled = false;
            submitBtn.querySelector('.loading-spinner').style.display = 'none';
        }
    }

    function checkPasswordMatch() {
        const password = form.password.value;
        const confirm = form.confirmPassword.value;

        if (confirm && password !== confirm) {
            showFieldError(form.confirmPassword, 'Passwords do not match');
        } else {
            clearFieldError(form.confirmPassword);
        }
    }

    function updateFormState() {
        form.querySelectorAll('.form-group').forEach(group => {
            const input = group.querySelector('input:not([type="checkbox"])');
            if (input) group.classList.toggle('empty', !input.value.trim());
        });
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(field, message) {
    const group = field.closest('.form-group');
    group.classList.add('error');
    group.classList.remove('success');

    let errorMsg = group.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        group.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
}

function clearFieldError(field) {
    const group = field.closest('.form-group');
    group.classList.remove('error');
    const errorMsg = group.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

if (!window.location.pathname.includes('dashboard') && localStorage.getItem('user')) {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user.loggedIn) {
        window.location.href = `${user.role}-dashboard.html`;
    }
}

window.logout = function () {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
};