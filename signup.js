// Account type switching
function switchAccountType(type) {
    document.getElementById('consumer-btn').classList.toggle('active', type === 'consumer');
    document.getElementById('farmer-btn').classList.toggle('active', type === 'farmer');
    document.getElementById('consumer-form').classList.toggle('active', type === 'consumer');
    document.getElementById('farmer-form').classList.toggle('active', type === 'farmer');
    document.getElementById('progress-bar').style.width = '0%';
}

document.getElementById('consumer-btn').addEventListener('click', function() {
    switchAccountType('consumer');
});

document.getElementById('farmer-btn').addEventListener('click', function() {
    switchAccountType('farmer');
});

function setupFormValidation(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
            updateProgressBar(formId);
        });

        if (input.type === 'password' && input.id.includes('password') && !input.id.includes('confirm')) {
            input.addEventListener('input', function() {
                checkPasswordStrength(this.value, this.id.replace('password', 'password-strength'));
            });
        }

        if (input.id.includes('confirm-password')) {
            input.addEventListener('input', function() {
                const passwordFieldId = this.id.replace('confirm-', '');
                const password = document.getElementById(passwordFieldId).value;
                const confirmPassword = this.value;
                const errorElement = document.getElementById(this.id + '-error');

                if (password !== confirmPassword) {
                    showError(errorElement, 'Passwords do not match');
                } else {
                    hideError(errorElement);
                }
            });
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        const otpStatus = document.getElementById(formId.replace('form', 'otp-status'));
        if (!otpStatus.textContent.includes('Verified')) {
            isValid = false;
            alert('Please verify your OTP before submitting');
        }

        if (isValid) {
            alert('Account created successfully!');
        }
    });
}

function validateField(field) {
    const errorElement = document.getElementById(field.id + '-error');

    if (!field.value.trim()) {
        showError(errorElement, 'This field is required');
        return false;
    }

    switch(field.type) {
        case 'email':
            if (!isValidEmail(field.value)) {
                showError(errorElement, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'tel':
            if (!isValidPhone(field.value)) {
                showError(errorElement, 'Please enter a valid phone number');
                return false;
            }
            break;
        case 'text':
            if (field.id.includes('username') && field.value.length < 3) {
                showError(errorElement, 'Username must be at least 3 characters');
                return false;
            }
            if (field.id.includes('aadhaar') && !isValidAadhaar(field.value)) {
                showError(errorElement, 'Please enter a valid Aadhaar number');
                return false;
            }
            break;
    }

    hideError(errorElement);
    return true;
}

function showError(element, message) {
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

function hideError(element) {
    if (element) {
        element.style.display = 'none';
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

function isValidAadhaar(aadhaar) {
    const re = /^[0-9]{12}$/;
    return re.test(aadhaar);
}

function checkPasswordStrength(password, strengthElementId) {
    const strengthElement = document.getElementById(strengthElementId);
    if (!password) {
        strengthElement.textContent = '';
        return;
    }

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    let strengthText = '';
    let strengthClass = '';

    switch(strength) {
        case 0:
        case 1:
            strengthText = 'Weak';
            strengthClass = 'weak';
            break;
        case 2:
        case 3:
            strengthText = 'Medium';
            strengthClass = 'medium';
            break;
        case 4:
            strengthText = 'Strong';
            strengthClass = 'strong';
            break;
    }

    strengthElement.textContent = `Password strength: ${strengthText}`;
    strengthElement.className = `password-strength ${strengthClass}`;
}

function updateProgressBar(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required]');
    let filledCount = 0;

    inputs.forEach(input => {
        if (input.value.trim() &&
            (!input.id.includes('confirm-password') ||
             input.value === document.getElementById(input.id.replace('confirm-', '')).value)) {
            filledCount++;
        }
    });

    const progress = (filledCount / inputs.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function setupOTP(formType) {
    let currentOTP = "";
    const sendButton = document.getElementById(`${formType}-send-otp`);
    const verifyButton = document.getElementById(`${formType}-verify-otp`);
    const otpStatus = document.getElementById(`${formType}-otp-status`);
    const generatedOTP = document.getElementById(`${formType}-generated-otp`);

    sendButton.addEventListener('click', function() {
        const mobileField = document.getElementById(`${formType}-mobile`);
        if (!isValidPhone(mobileField.value)) {
            alert('Please enter a valid mobile number first');
            return;
        }

        currentOTP = '';
        for (let i = 0; i < 6; i++) {
            currentOTP += Math.floor(Math.random() * 10);
        }
        generatedOTP.textContent = currentOTP;
        otpStatus.textContent = 'OTP sent to your mobile number';
        otpStatus.style.color = 'blue';
    });

    verifyButton.addEventListener('click', function() {
        const enteredOTP = getEnteredOTP(formType);
        if (enteredOTP === currentOTP && enteredOTP !== '') {
            otpStatus.textContent = '✅ OTP Verified Successfully!';
            otpStatus.style.color = 'green';
        } else {
            otpStatus.textContent = '❌ Invalid OTP. Try again!';
            otpStatus.style.color = 'red';
        }
    });
}

function getEnteredOTP(formType) {
    let otp = '';
    for (let i = 1; i <= 6; i++) {
        otp += document.getElementById(`${formType}-otp-${i}`).value;
    }
    return otp;
}

function moveToNext(current, nextFieldId) {
    if (current.value.length === current.maxLength && nextFieldId) {
        document.getElementById(nextFieldId).focus();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setupFormValidation('consumer-form');
    setupFormValidation('farmer-form');
    setupOTP('consumer');
    setupOTP('farmer');
});