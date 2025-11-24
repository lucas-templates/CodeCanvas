// Live Customizer Functionality
document.addEventListener('DOMContentLoaded', function() {
    const primaryColorInput = document.getElementById('primaryColor');
    const accentColorInput = document.getElementById('accentColor');
    const fontStyleSelect = document.getElementById('fontStyle');
    const layoutStyleSelect = document.getElementById('layoutStyle');
    const aiPreview = document.getElementById('aiPreview');
    const aiGenerateBtn = document.getElementById('aiGenerateBtn');
    const startDesignBtn = document.getElementById('startDesignBtn');

    // Update preview based on color changes
    function updatePreview() {
        const primaryColor = primaryColorInput.value;
        const accentColor = accentColorInput.value;
        const fontStyle = fontStyleSelect.value;
        const layoutStyle = layoutStyleSelect.value;

        // Update CSS variables
        document.documentElement.style.setProperty('--accent-purple', primaryColor);
        document.documentElement.style.setProperty('--accent-blue', accentColor);

        // Update preview background gradient
        const previewFeatures = aiPreview.querySelectorAll('.preview-feature');
        previewFeatures.forEach(feature => {
            feature.style.background = `linear-gradient(135deg, ${primaryColor}, ${accentColor})`;
        });

        // Update preview hero text gradient
        const previewHero = aiPreview.querySelector('.preview-hero h4');
        if (previewHero) {
            previewHero.style.background = `linear-gradient(135deg, ${primaryColor}, ${accentColor})`;
            previewHero.style.webkitBackgroundClip = 'text';
            previewHero.style.webkitTextFillColor = 'transparent';
            previewHero.style.backgroundClip = 'text';
        }

        // Apply font style
        document.body.style.fontFamily = fontStyle + ', sans-serif';

        // Apply layout style
        applyLayoutStyle(layoutStyle);
    }

    // Apply different layout styles
    function applyLayoutStyle(style) {
        const previewContent = aiPreview.querySelector('.preview-content');
        
        // Reset classes
        previewContent.className = 'preview-content';
        
        switch(style) {
            case 'minimal':
                previewContent.style.padding = '10px';
                previewContent.style.background = 'transparent';
                break;
            case 'bold':
                previewContent.style.padding = '30px';
                previewContent.style.background = 'rgba(0, 0, 0, 0.05)';
                break;
            case 'elegant':
                previewContent.style.padding = '25px';
                previewContent.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.5), transparent)';
                break;
            default: // modern
                previewContent.style.padding = '20px';
                previewContent.style.background = 'transparent';
        }
    }

    // AI Generate Design Function
    function generateAIDesign() {
        aiGenerateBtn.disabled = true;
        aiGenerateBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Generating...';
        aiPreview.classList.add('ai-generating');

        // Simulate AI generation with random design variations
        setTimeout(() => {
            // Random colors
            const colors = [
                ['#6F42C1', '#007BFF'],
                ['#E91E63', '#9C27B0'],
                ['#00BCD4', '#009688'],
                ['#FF5722', '#FF9800'],
                ['#3F51B5', '#2196F3']
            ];
            
            const randomColors = colors[Math.floor(Math.random() * colors.length)];
            primaryColorInput.value = randomColors[0];
            accentColorInput.value = randomColors[1];

            // Random font
            const fonts = ['Inter', 'Poppins', 'Roboto', 'Montserrat'];
            fontStyleSelect.value = fonts[Math.floor(Math.random() * fonts.length)];

            // Random layout
            const layouts = ['modern', 'minimal', 'bold', 'elegant'];
            layoutStyleSelect.value = layouts[Math.floor(Math.random() * layouts.length)];

            // Update preview
            updatePreview();

            // Reset button
            aiGenerateBtn.disabled = false;
            aiGenerateBtn.innerHTML = '<i class="bi bi-stars"></i> AI Generate Design';
            aiPreview.classList.remove('ai-generating');

            // Show success animation
            aiPreview.style.animation = 'fadeIn 0.5s ease';
            setTimeout(() => {
                aiPreview.style.animation = '';
            }, 500);
        }, 2000);
    }

    // Event Listeners
    primaryColorInput.addEventListener('input', updatePreview);
    accentColorInput.addEventListener('input', updatePreview);
    fontStyleSelect.addEventListener('change', updatePreview);
    layoutStyleSelect.addEventListener('change', updatePreview);
    aiGenerateBtn.addEventListener('click', generateAIDesign);

    // Start Design Button
    startDesignBtn.addEventListener('click', function() {
        // Smooth scroll to customizer
        const customizerPanel = document.querySelector('.customizer-panel');
        customizerPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Highlight the customizer
        customizerPanel.style.animation = 'pulse 1s ease';
        setTimeout(() => {
            customizerPanel.style.animation = '';
        }, 1000);
    });

    // Initialize preview
    updatePreview();

    // Add smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animation for feature cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

