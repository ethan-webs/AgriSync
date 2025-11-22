// AgriSync - Interactive Dashboard and Data Visualization

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard with live data simulation
    initializeDashboard();
    
    // Initialize case study chart
    initializeYieldChart();
    
    // Add smooth scrolling for navigation links
    addSmoothScrolling();
    
    // Add scroll animations
    addScrollAnimations();
});

// Dashboard Live Data Simulation
function initializeDashboard() {
    const metrics = {
        'soil-moisture': { min: 60, max: 80, current: 68 },
        'temperature': { min: 20, max: 28, current: 24 },
        'crop-health': { min: 85, max: 95, current: 92 },
        'humidity': { min: 40, max: 60, current: 45 }
    };
    
    // Update metrics every 3 seconds
    setInterval(() => {
        Object.keys(metrics).forEach(metricId => {
            const metric = metrics[metricId];
            const variation = (Math.random() - 0.5) * 4; // ±2 variation
            const newValue = Math.max(metric.min, Math.min(metric.max, metric.current + variation));
            metric.current = Math.round(newValue);
            
            const element = document.getElementById(metricId);
            if (element) {
                // Add animation class
                element.classList.add('metric-updating');
                
                // Update value with animation
                setTimeout(() => {
                    if (metricId === 'temperature') {
                        element.textContent = `${Math.round(metric.current)}°C`;
                    } else {
                        element.textContent = `${Math.round(metric.current)}%`;
                    }
                    element.classList.remove('metric-updating');
                }, 200);
            }
        });
    }, 3000);
}

// Case Study Yield Chart
function initializeYieldChart() {
    const ctx = document.getElementById('yieldChart');
    if (!ctx) return;
    
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
            datasets: [{
                label: 'Before AgriSync',
                data: [120, 125, 118, 130, 128, 135],
                borderColor: '#A1887F',
                backgroundColor: 'rgba(161, 136, 127, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: '#A1887F',
                pointBorderColor: '#A1887F',
                pointRadius: 6
            }, {
                label: 'After AgriSync',
                data: [120, 125, 118, 130, 128, 135, 159],
                borderColor: '#66BB6A',
                backgroundColor: 'rgba(102, 187, 106, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: '#66BB6A',
                pointBorderColor: '#66BB6A',
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#FFFDE7',
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#FFFDE7',
                    bodyColor: '#FFFDE7',
                    borderColor: '#66BB6A',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#FFFDE7',
                        font: {
                            family: 'Inter'
                        }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#FFFDE7',
                        font: {
                            family: 'Inter'
                        },
                        callback: function(value) {
                            return value + ' bu/ac';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
    
    // Animate chart on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                chart.update('active');
            }
        });
    });
    
    observer.observe(ctx);
}

// Smooth Scrolling for Navigation
function addSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offset = headerHeight + topBarHeight + 20;
                
                window.scrollTo({
                    top: targetSection.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .partner-logo, .metric-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .metric-updating {
        animation: metricPulse 0.3s ease-in-out;
    }
    
    @keyframes metricPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .feature-card,
    .testimonial-card,
    .partner-logo,
    .metric-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .feature-card.animate-in,
    .testimonial-card.animate-in,
    .partner-logo.animate-in,
    .metric-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .feature-card:hover,
    .testimonial-card:hover {
        transform: translateY(-5px);
    }
    
    .partner-logo:hover {
        transform: translateY(-5px) scale(1.05);
    }
`;
document.head.appendChild(style);

// CTA Button Click Handler
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-button')) {
        e.preventDefault();
        
        // Add click animation
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
        
        // Show demo request modal or redirect
        alert('Demo request form would open here. This is a demo landing page.');
    }
});

// Add loading animation for dashboard
window.addEventListener('load', function() {
    const dashboard = document.querySelector('.dashboard-container');
    if (dashboard) {
        dashboard.style.opacity = '0';
        dashboard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            dashboard.style.transition = 'all 0.8s ease-out';
            dashboard.style.opacity = '1';
            dashboard.style.transform = 'translateY(0)';
        }, 500);
    }
});

// Mobile menu enhancement
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            // Add mobile menu animation
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.style.animation = 'slideUp 0.3s ease-out';
            } else {
                navbarCollapse.style.animation = 'slideDown 0.3s ease-out';
            }
        });
    }
});

// Add mobile menu animation CSS
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(mobileStyle);

