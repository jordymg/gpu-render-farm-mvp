// Authentication functionality
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const passwordToggle = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('password');

    // Password visibility toggle
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            
            const icon = passwordToggle.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }

    // Demo user credentials for testing
    const demoUsers = [
        {
            email: 'demo@renderfarm.ar',
            password: 'demo123',
            name: 'Usuario Demo',
            plan: 'Premium'
        },
        {
            email: 'admin@renderfarm.ar',
            password: 'admin123',
            name: 'Admin',
            plan: 'Enterprise'
        },
        {
            email: 'test@test.com',
            password: 'test123',
            name: 'Test User',
            plan: 'Básico'
        }
    ];

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin();
        });
    }

    function handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Clear previous error messages
        clearMessages();
        
        // Validate inputs
        if (!email || !password) {
            showError('Por favor completa todos los campos');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Por favor ingresa un email válido');
            return;
        }

        // Show loading state
        setLoadingState(true);

        // Simulate API call with demo users
        setTimeout(() => {
            const user = demoUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Successful login
                showSuccess('¡Inicio de sesión exitoso! Redirigiendo...');
                
                // Store user data
                const userData = {
                    email: user.email,
                    name: user.name,
                    plan: user.plan,
                    loginTime: new Date().toISOString(),
                    remember: remember
                };
                
                if (remember) {
                    localStorage.setItem('userData', JSON.stringify(userData));
                } else {
                    sessionStorage.setItem('userData', JSON.stringify(userData));
                }
                
                // Redirect to dashboard after delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
                
            } else {
                setLoadingState(false);
                showError('Email o contraseña incorrectos. Usa demo@renderfarm.ar / demo123');
            }
        }, 1500);
    }

    // Register form handling (if on register page)
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleRegister();
        });
    }

    function handleRegister() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;
        
        clearMessages();
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            showError('Por favor completa todos los campos');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Por favor ingresa un email válido');
            return;
        }
        
        if (password.length < 6) {
            showError('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Las contraseñas no coinciden');
            return;
        }
        
        if (!terms) {
            showError('Debes aceptar los términos y condiciones');
            return;
        }

        setLoadingState(true);

        // Simulate registration
        setTimeout(() => {
            showSuccess('¡Cuenta creada exitosamente! Redirigiendo...');
            
            const userData = {
                email: email,
                name: name,
                plan: 'Básico',
                loginTime: new Date().toISOString(),
                remember: false
            };
            
            sessionStorage.setItem('userData', JSON.stringify(userData));
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 2000);
    }

    // Social login handlers
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const provider = btn.classList.contains('google-btn') ? 'Google' : 'GitHub';
            showInfo(`Redirigiendo a ${provider}...`);
            
            // Simulate social login
            setTimeout(() => {
                const userData = {
                    email: `user@${provider.toLowerCase()}.com`,
                    name: `Usuario ${provider}`,
                    plan: 'Básico',
                    loginTime: new Date().toISOString(),
                    remember: false
                };
                
                sessionStorage.setItem('userData', JSON.stringify(userData));
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    });

    // Utility functions
    function setLoadingState(loading) {
        const submitBtn = document.querySelector('.auth-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        if (loading) {
            submitBtn.classList.add('loading');
            btnText.style.display = 'none';
            btnLoading.style.display = 'block';
        } else {
            submitBtn.classList.remove('loading');
            btnText.style.display = 'block';
            btnLoading.style.display = 'none';
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function clearMessages() {
        const messages = document.querySelectorAll('.error-message, .success-message, .info-message');
        messages.forEach(msg => msg.remove());
    }

    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i>${message}`;
        
        const form = document.querySelector('.auth-form');
        form.insertBefore(errorDiv, form.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    function showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `<i class="fas fa-check-circle"></i>${message}`;
        
        const form = document.querySelector('.auth-form');
        form.insertBefore(successDiv, form.firstChild);
    }

    function showInfo(message) {
        const infoDiv = document.createElement('div');
        infoDiv.className = 'info-message';
        infoDiv.style.cssText = `
            background: #dbeafe;
            color: #1e40af;
            padding: 0.75rem 1rem;
            border-radius: 0.5rem;
            font-size: 0.9rem;
            margin-top: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `;
        infoDiv.innerHTML = `<i class="fas fa-info-circle"></i>${message}`;
        
        const form = document.querySelector('.auth-form');
        form.insertBefore(infoDiv, form.firstChild);
        
        setTimeout(() => {
            if (infoDiv.parentNode) {
                infoDiv.remove();
            }
        }, 3000);
    }

    // Check if already logged in
    function checkExistingLogin() {
        const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
        if (userData && window.location.pathname.includes('login.html')) {
            window.location.href = 'dashboard.html';
        }
    }

    checkExistingLogin();

    // Demo credentials helper
    const demoHelper = document.createElement('div');
    demoHelper.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background: var(--primary-color); color: white; padding: 1rem; border-radius: 0.5rem; font-size: 0.8rem; max-width: 250px; box-shadow: var(--shadow-lg); z-index: 1000;">
            <strong>🎯 Credenciales Demo:</strong><br>
            Email: demo@renderfarm.ar<br>
            Contraseña: demo123<br>
            <button onclick="this.parentElement.remove()" style="position: absolute; top: 5px; right: 10px; background: none; border: none; color: white; cursor: pointer;">×</button>
        </div>
    `;
    
    // Only show on login page
    if (window.location.pathname.includes('login.html')) {
        document.body.appendChild(demoHelper);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            const helper = document.querySelector('[style*="position: fixed"]');
            if (helper) helper.remove();
        }, 10000);
    }
});

// Auto-fill demo credentials on triple-click
document.addEventListener('DOMContentLoaded', () => {
    let clickCount = 0;
    document.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 3) {
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            
            if (emailInput && passwordInput) {
                emailInput.value = 'demo@renderfarm.ar';
                passwordInput.value = 'demo123';
                
                // Show notification
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: var(--success);
                    color: white;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    font-size: 0.9rem;
                    z-index: 1001;
                    animation: slideIn 0.3s ease;
                `;
                notification.textContent = '✅ Credenciales demo cargadas';
                document.body.appendChild(notification);
                
                setTimeout(() => notification.remove(), 3000);
            }
            clickCount = 0;
        }
        
        setTimeout(() => {
            clickCount = 0;
        }, 1000);
    });
});