// Render service functionality
document.addEventListener('DOMContentLoaded', () => {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const renderSettings = document.getElementById('renderSettings');
    const renderProgress = document.getElementById('renderProgress');
    
    const qualitySelect = document.getElementById('qualitySelect');
    const resolutionSelect = document.getElementById('resolutionSelect');
    const framesInput = document.getElementById('framesInput');
    const engineSelect = document.getElementById('engineSelect');
    
    const estimatedTime = document.getElementById('estimatedTime');
    const estimatedCost = document.getElementById('estimatedCost');
    const startRenderBtn = document.querySelector('.start-render');

    // File upload handling
    uploadArea.addEventListener('click', () => fileInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    function handleFileSelect(file) {
        if (file.name.endsWith('.blend') || file.name.endsWith('.obj') || file.name.endsWith('.fbx')) {
            showNotification(`Archivo "${file.name}" cargado exitosamente`, 'success');
            uploadArea.style.display = 'none';
            renderSettings.style.display = 'block';
            updateEstimate();
        } else {
            showNotification('Formato de archivo no soportado. Use .blend, .obj o .fbx', 'warning');
        }
    }

    // Cost estimation
    const renderTimes = {
        draft: 1,
        medium: 3,
        high: 5,
        ultra: 8
    };

    const resolutionMultipliers = {
        720: 1,
        1080: 1.5,
        1440: 2.5,
        2160: 4
    };

    function updateEstimate() {
        const quality = qualitySelect.value;
        const resolution = resolutionSelect.value;
        const frames = parseInt(framesInput.value) || 1;
        const engine = engineSelect.value;

        let baseTime = renderTimes[quality] || 3;
        let resMultiplier = resolutionMultipliers[resolution] || 1.5;
        let engineMultiplier = engine === 'cycles' ? 1 : 0.7;

        const totalMinutes = Math.ceil(baseTime * resMultiplier * engineMultiplier * frames);
        const totalCost = totalMinutes * 500; // $500 ARS per minute

        estimatedTime.textContent = `~${totalMinutes} minutos`;
        estimatedCost.textContent = `$${totalCost.toLocaleString()} ARS`;
    }

    // Event listeners for estimate updates
    [qualitySelect, resolutionSelect, framesInput, engineSelect].forEach(element => {
        element.addEventListener('change', updateEstimate);
        element.addEventListener('input', updateEstimate);
    });

    // Start render simulation
    startRenderBtn.addEventListener('click', () => {
        renderSettings.style.display = 'none';
        renderProgress.style.display = 'block';
        simulateRenderProcess();
    });

    function simulateRenderProcess() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        const progressPercent = document.getElementById('progressPercent');
        const timeRemaining = document.getElementById('timeRemaining');
        
        let progress = 0;
        const totalTime = parseInt(estimatedTime.textContent.match(/\d+/)[0]) * 60; // Convert to seconds
        const steps = [
            'Preparando proyecto...',
            'Validando archivos...',
            'Asignando GPU...',
            'Iniciando renderizado...',
            'Procesando frame 1...',
            'Optimizando shaders...',
            'Calculando iluminación...',
            'Aplicando materiales...',
            'Finalizando render...',
            'Guardando resultados...'
        ];
        
        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5; // Random progress increment
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                progressText.textContent = '¡Renderizado completado!';
                timeRemaining.textContent = 'Finalizado';
                
                setTimeout(() => {
                    showNotification('¡Render completado! Descarga disponible en tu dashboard', 'success');
                    // Reset demo
                    setTimeout(() => {
                        renderProgress.style.display = 'none';
                        uploadArea.style.display = 'block';
                        progress = 0;
                        progressFill.style.width = '0%';
                    }, 3000);
                }, 1000);
            } else {
                const stepIndex = Math.floor((progress / 100) * (steps.length - 1));
                progressText.textContent = steps[stepIndex];
                
                const remainingSeconds = Math.floor(((100 - progress) / 100) * totalTime);
                const minutes = Math.floor(remainingSeconds / 60);
                const seconds = remainingSeconds % 60;
                timeRemaining.textContent = `~${minutes}min ${seconds}s`;
            }
            
            progressFill.style.width = `${progress}%`;
            progressPercent.textContent = `${Math.floor(progress)}%`;
            
        }, 800);
    }

    // Notification system (if not already loaded from main script)
    if (typeof showNotification === 'undefined') {
        window.showNotification = function(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <div class="notification-content">
                    <span class="notification-icon">${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                    <span class="notification-message">${message}</span>
                    <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 5000);
        };
    }

    // Demo project suggestions
    const demoProjects = [
        {
            name: 'Donut Tutorial.blend',
            description: 'El clásico donut de Blender Guru',
            time: '2 minutos',
            cost: '$1,000 ARS'
        },
        {
            name: 'Architectural Render.blend',
            description: 'Render arquitectónico de alta calidad',
            time: '8 minutos',
            cost: '$4,000 ARS'
        },
        {
            name: 'Character Animation.blend',
            description: 'Animación de personaje 3D',
            time: '15 minutos',
            cost: '$7,500 ARS'
        }
    ];

    // Add demo project buttons
    const demoContainer = document.createElement('div');
    demoContainer.className = 'demo-projects';
    demoContainer.innerHTML = `
        <h4>O prueba con proyectos de ejemplo:</h4>
        <div class="demo-list">
            ${demoProjects.map(project => `
                <div class="demo-project" data-project="${project.name}">
                    <div class="demo-info">
                        <strong>${project.name}</strong>
                        <p>${project.description}</p>
                        <small>${project.time} • ${project.cost}</small>
                    </div>
                    <button class="demo-btn">Usar</button>
                </div>
            `).join('')}
        </div>
    `;
    
    uploadArea.appendChild(demoContainer);

    // Demo project selection
    document.querySelectorAll('.demo-btn').forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const project = demoProjects[index];
            showNotification(`Proyecto "${project.name}" seleccionado`, 'success');
            uploadArea.style.display = 'none';
            renderSettings.style.display = 'block';
            updateEstimate();
        });
    });
});

// Add demo project styles
const demoStyles = `
    .demo-projects {
        margin-top: 2rem;
        padding-top: 2rem;
        border-top: 1px solid var(--border);
    }
    
    .demo-projects h4 {
        font-size: 1.125rem;
        margin-bottom: 1rem;
        color: var(--text-primary);
    }
    
    .demo-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .demo-project {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem;
        background: var(--surface);
        border-radius: 0.5rem;
        border: 1px solid var(--border);
        transition: all 0.3s ease;
    }
    
    .demo-project:hover {
        border-color: var(--primary-color);
        background: #fafbff;
    }
    
    .demo-info strong {
        display: block;
        color: var(--text-primary);
        margin-bottom: 0.25rem;
    }
    
    .demo-info p {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: 0.25rem;
    }
    
    .demo-info small {
        color: var(--accent-color);
        font-weight: 600;
    }
    
    .demo-btn {
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s ease;
    }
    
    .demo-btn:hover {
        background: var(--secondary-color);
    }
    
    @media (max-width: 768px) {
        .demo-project {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
        
        .demo-btn {
            align-self: stretch;
        }
    }
`;

// Inject demo styles
const styleSheet = document.createElement('style');
styleSheet.textContent = demoStyles;
document.head.appendChild(styleSheet);