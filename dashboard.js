// Dashboard functionality
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    checkAuth();
    
    // Initialize dashboard
    loadUserData();
    setupNavigation();
    setupMobileMenu();
    setupFileUploads();
    setupDemoFunctionality();
});

function checkAuth() {
    const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    if (!userData) {
        window.location.href = 'login.html';
        return;
    }
}

function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('userData') || sessionStorage.getItem('userData'));
    if (userData) {
        document.getElementById('userName').textContent = userData.name;
        document.getElementById('userPlan').textContent = `Plan ${userData.plan}`;
    }
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.dashboard-section');
    const sectionTitle = document.getElementById('sectionTitle');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Show corresponding section
            const sectionId = item.dataset.section;
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                sectionTitle.textContent = item.querySelector('span').textContent;
            }
        });
    });
    
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('userData');
        sessionStorage.removeItem('userData');
        window.location.href = 'index.html';
    });
}

function setupMobileMenu() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

function setupFileUploads() {
    // Quick upload area
    const quickUploadArea = document.getElementById('quickUploadArea');
    const quickFileInput = document.getElementById('quickFileInput');
    
    if (quickUploadArea && quickFileInput) {
        quickUploadArea.addEventListener('click', () => {
            quickFileInput.click();
        });
        
        quickUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            quickUploadArea.classList.add('drag-over');
        });
        
        quickUploadArea.addEventListener('dragleave', () => {
            quickUploadArea.classList.remove('drag-over');
        });
        
        quickUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            quickUploadArea.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleQuickUpload(files[0]);
            }
        });
        
        quickFileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleQuickUpload(e.target.files[0]);
            }
        });
    }
}

function handleQuickUpload(file) {
    if (file.name.endsWith('.blend') || file.name.endsWith('.obj') || file.name.endsWith('.fbx')) {
        showNotification(`Archivo "${file.name}" subido. Iniciando render express...`, 'success');
        
        // Simulate quick render process
        setTimeout(() => {
            addNewProject(file.name, 'express');
            showNotification('Render express completado. Revisa tu sección de proyectos.', 'success');
        }, 3000);
    } else {
        showNotification('Formato no soportado. Use .blend, .obj o .fbx', 'warning');
    }
}

function setupDemoFunctionality() {
    // Add funds button
    const addFundsBtn = document.querySelector('.add-funds-btn');
    addFundsBtn.addEventListener('click', () => {
        showFundsModal();
    });
    
    // New project button
    const newProjectBtn = document.getElementById('newProjectBtn');
    if (newProjectBtn) {
        newProjectBtn.addEventListener('click', () => {
            window.location.href = 'render.html';
        });
    }
    
    // Template and upload buttons
    const templatesBtn = document.getElementById('templatesBtn');
    const uploadRenderBtn = document.getElementById('uploadRenderBtn');
    
    if (templatesBtn) {
        templatesBtn.addEventListener('click', () => {
            showTemplatesModal();
        });
    }
    
    if (uploadRenderBtn) {
        uploadRenderBtn.addEventListener('click', () => {
            window.location.href = 'render.html';
        });
    }
    
    // Demo real-time updates
    startRealTimeUpdates();
}

function showFundsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>Agregar Fondos</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="funds-options">
                    <div class="fund-option" data-amount="5000">
                        <div class="amount">$5,000 ARS</div>
                        <div class="description">~10 minutos de render 4K</div>
                    </div>
                    <div class="fund-option" data-amount="15000">
                        <div class="amount">$15,000 ARS</div>
                        <div class="description">~30 minutos de render 4K</div>
                    </div>
                    <div class="fund-option selected" data-amount="25000">
                        <div class="amount">$25,000 ARS</div>
                        <div class="description">~50 minutos de render 4K</div>
                    </div>
                    <div class="fund-option" data-amount="50000">
                        <div class="amount">$50,000 ARS</div>
                        <div class="description">~100 minutos de render 4K</div>
                    </div>
                </div>
                <div class="payment-method">
                    <h4>Método de Pago</h4>
                    <div class="payment-options">
                        <div class="payment-option selected">
                            <i class="fab fa-cc-mastercard"></i>
                            <span>MercadoPago</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary modal-cancel">Cancelar</button>
                <button class="btn btn-primary" id="confirmPayment">Pagar $25,000 ARS</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.modal-cancel');
    const confirmBtn = modal.querySelector('#confirmPayment');
    const fundOptions = modal.querySelectorAll('.fund-option');
    
    let selectedAmount = 25000;
    
    fundOptions.forEach(option => {
        option.addEventListener('click', () => {
            fundOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedAmount = parseInt(option.dataset.amount);
            confirmBtn.textContent = `Pagar $${selectedAmount.toLocaleString()} ARS`;
        });
    });
    
    closeBtn.addEventListener('click', () => modal.remove());
    cancelBtn.addEventListener('click', () => modal.remove());
    
    confirmBtn.addEventListener('click', () => {
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        setTimeout(() => {
            modal.remove();
            showNotification(`¡Fondos agregados! +$${selectedAmount.toLocaleString()} ARS`, 'success');
            updateBalance(selectedAmount);
        }, 2000);
    });
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showTemplatesModal() {
    const templates = [
        {
            name: 'Arquitectura Moderna',
            description: 'Template para renders arquitectónicos',
            preview: '🏢',
            time: '~3 min/frame'
        },
        {
            name: 'Producto E-commerce',
            description: 'Setup optimizado para productos',
            preview: '📦',
            time: '~1 min/frame'
        },
        {
            name: 'Personaje 3D',
            description: 'Iluminación para personajes',
            preview: '👤',
            time: '~5 min/frame'
        },
        {
            name: 'Motion Graphics',
            description: 'Template para animaciones',
            preview: '🎬',
            time: '~2 min/frame'
        }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal large">
            <div class="modal-header">
                <h3>Templates de Render</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="templates-grid">
                    ${templates.map(template => `
                        <div class="template-card">
                            <div class="template-preview">
                                <span class="template-icon">${template.preview}</span>
                            </div>
                            <div class="template-info">
                                <h4>${template.name}</h4>
                                <p>${template.description}</p>
                                <small>${template.time}</small>
                            </div>
                            <button class="btn btn-primary template-use">Usar Template</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Template selection
    const templateCards = modal.querySelectorAll('.template-use');
    templateCards.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            modal.remove();
            showNotification(`Template "${templates[index].name}" aplicado. Redirigiendo...`, 'success');
            setTimeout(() => {
                window.location.href = 'render.html';
            }, 1500);
        });
    });
    
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function addNewProject(filename, type = 'normal') {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;
    
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.innerHTML = `
        <div class="project-thumbnail">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='150' viewBox='0 0 200 150'%3E%3Crect fill='%23e2e8f0' width='200' height='150'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='Inter' font-size='12' fill='%236b7280'%3E${filename}%3C/text%3E%3C/svg%3E" alt="Proyecto">
        </div>
        <div class="project-info">
            <h3>${filename.replace(/\.[^/.]+$/, "")}</h3>
            <p>${type === 'express' ? 'Render express automático' : 'Proyecto personalizado'}</p>
            <div class="project-meta">
                <span class="project-status completed">Completado</span>
                <span class="project-date">Ahora</span>
            </div>
            <div class="project-stats">
                <span>1080p • 1 frame • $${type === 'express' ? '500' : '1,500'} ARS</span>
            </div>
        </div>
        <div class="project-actions">
            <button class="action-btn"><i class="fas fa-download"></i></button>
            <button class="action-btn"><i class="fas fa-eye"></i></button>
            <button class="action-btn"><i class="fas fa-copy"></i></button>
        </div>
    `;
    
    projectsGrid.insertBefore(projectCard, projectsGrid.firstChild);
    
    // Animate new project
    projectCard.style.opacity = '0';
    projectCard.style.transform = 'translateY(20px)';
    setTimeout(() => {
        projectCard.style.transition = 'all 0.5s ease';
        projectCard.style.opacity = '1';
        projectCard.style.transform = 'translateY(0)';
    }, 100);
}

function updateBalance(amount) {
    const balanceElement = document.querySelector('.stat-value');
    if (balanceElement) {
        const currentBalance = parseInt(balanceElement.textContent.replace(/[^0-9]/g, ''));
        const newBalance = currentBalance + amount;
        balanceElement.textContent = `$${newBalance.toLocaleString()} ARS`;
    }
}

function startRealTimeUpdates() {
    // Simulate real-time GPU stats updates
    setInterval(() => {
        const gpuCount = document.querySelector('.stat-card .stat-number');
        if (gpuCount && Math.random() > 0.7) {
            const current = parseInt(gpuCount.textContent);
            const change = Math.random() > 0.5 ? 1 : -1;
            const newCount = Math.max(45, Math.min(50, current + change));
            gpuCount.textContent = newCount;
        }
    }, 5000);
    
    // Simulate queue updates
    setInterval(() => {
        const queueCount = document.querySelectorAll('.stat-card .stat-number')[2];
        if (queueCount && Math.random() > 0.6) {
            const current = parseInt(queueCount.textContent);
            const change = Math.floor(Math.random() * 3) - 1;
            const newCount = Math.max(0, Math.min(20, current + change));
            queueCount.textContent = newCount;
        }
    }, 3000);
    
    // Random activity notifications
    const activities = [
        'Nuevo render completado en GPU Rig #23',
        'Usuario conectado a sesión de gaming',
        'Modelo de IA entrenado exitosamente',
        'Mantenimiento programado en GPU Rig #15'
    ];
    
    setInterval(() => {
        if (Math.random() > 0.8) {
            const activity = activities[Math.floor(Math.random() * activities.length)];
            showNotification(activity, 'info');
        }
    }, 12000);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : type === 'info' ? 'ℹ️' : '❌'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            z-index: 1001;
            animation: slideIn 0.3s ease;
            max-width: 350px;
        }
        .notification-content {
            display: flex;
            align-items: center;
            padding: 1rem;
            gap: 0.75rem;
        }
        .notification-close {
            background: none;
            border: none;
            font-size: 1.25rem;
            cursor: pointer;
            color: #9ca3af;
            margin-left: auto;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        .modal {
            background: white;
            border-radius: 1rem;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            animation: modalSlideIn 0.3s ease;
        }
        .modal.large {
            max-width: 800px;
        }
        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1.5rem;
            border-bottom: 1px solid #e5e7eb;
        }
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #6b7280;
        }
        .modal-body {
            padding: 1.5rem;
        }
        .modal-footer {
            display: flex;
            gap: 1rem;
            padding: 1.5rem;
            border-top: 1px solid #e5e7eb;
            justify-content: flex-end;
        }
        .funds-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        .fund-option {
            padding: 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 0.75rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
        }
        .fund-option:hover {
            border-color: var(--primary-color);
        }
        .fund-option.selected {
            border-color: var(--primary-color);
            background: #f0f4ff;
        }
        .fund-option .amount {
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--text-primary);
        }
        .fund-option .description {
            font-size: 0.875rem;
            color: var(--text-secondary);
            margin-top: 0.25rem;
        }
        .payment-options {
            display: flex;
            gap: 1rem;
        }
        .payment-option {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 0.5rem;
            cursor: pointer;
        }
        .payment-option.selected {
            border-color: var(--primary-color);
            background: #f0f4ff;
        }
        .templates-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
        }
        .template-card {
            border: 1px solid #e5e7eb;
            border-radius: 0.75rem;
            padding: 1.5rem;
            text-align: center;
            transition: all 0.3s ease;
        }
        .template-card:hover {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }
        .template-preview {
            margin-bottom: 1rem;
        }
        .template-icon {
            font-size: 3rem;
        }
        .template-info h4 {
            margin-bottom: 0.5rem;
        }
        .template-info p {
            color: var(--text-secondary);
            margin-bottom: 0.5rem;
        }
        .template-info small {
            color: var(--accent-color);
            font-weight: 600;
        }
        .template-use {
            margin-top: 1rem;
            width: 100%;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes modalSlideIn {
            from { transform: scale(0.9) translateY(-10px); opacity: 0; }
            to { transform: scale(1) translateY(0); opacity: 1; }
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}