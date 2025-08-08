// DOM Elements
const predictionForm = document.getElementById('predictionForm');
const resultContainer = document.getElementById('resultContainer');
const predictedPrice = document.getElementById('predictedPrice');
const resultBox = document.querySelector('.result-box');

// Form submission handler
predictionForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(predictionForm);
    const data = {
        Ram: parseFloat(formData.get('Ram')),
        Weight: parseFloat(formData.get('Weight')),
        Company: formData.get('Company'),
        TypeName: formData.get('TypeName'),
        OpSys: formData.get('OpSys'),
        Cpu: formData.get('Cpu'),
        Gpu: formData.get('Gpu'),
        Touchscreen: formData.get('Touchscreen') === 'on',
        IPS: formData.get('IPS') === 'on'
    };
    
    // Validate form data
    if (!validateForm(data)) {
        return;
    }
    
    // Show loading state
    showLoading();
    
    try {
        // Send prediction request
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Display the prediction with typing animation
            displayPrediction(result.prediction);
        } else {
            showError(result.error || 'Prediction failed. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Network error. Please check your connection and try again.');
    }
});

// Form validation
function validateForm(data) {
    const requiredFields = ['Ram', 'Weight', 'Company', 'TypeName', 'OpSys', 'Cpu', 'Gpu'];
    
    for (const field of requiredFields) {
        if (!data[field] || data[field] === '') {
            showError(`Please fill in all required fields. Missing: ${field.replace('_', ' ')}`);
            return false;
        }
    }
    
    if (data.Ram < 1 || data.Ram > 128) {
        showError('RAM must be between 1 and 128 GB');
        return false;
    }
    
    if (data.Weight < 0.5 || data.Weight > 10) {
        showError('Weight must be between 0.5 and 10 kg');
        return false;
    }
    
    return true;
}

// Show loading state
function showLoading() {
    const btn = document.querySelector('.predict-btn');
    const btnText = btn.querySelector('.btn-text');
    
    btn.disabled = true;
    btnText.innerHTML = '<span class="loading"></span> Predicting...';
    
    // Hide previous result
    resultContainer.classList.remove('show');
    resultContainer.classList.add('hidden');
}

// Show error message
function showError(message) {
    const btn = document.querySelector('.predict-btn');
    const btnText = btn.querySelector('.btn-text');
    
    btn.disabled = false;
    btnText.textContent = 'Predict Price';
    
    // Create and show error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff0000, #ff4444);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(255, 0, 0, 0.3);
        z-index: 1000;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        errorDiv.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 300);
    }, 5000);
}

// Display prediction with typing animation
function displayPrediction(price) {
    const btn = document.querySelector('.predict-btn');
    const btnText = btn.querySelector('.btn-text');
    
    // Reset button
    btn.disabled = false;
    btnText.textContent = 'Predict Price';
    
    // Show result container
    resultContainer.classList.remove('hidden');
    resultContainer.classList.add('show');
    
    // Add typing class to result box
    resultBox.classList.add('typing');
    
    // Clear previous price
    predictedPrice.textContent = '';
    
    // Start typing animation
    typePrice(price);
}

// Typing animation function
function typePrice(price) {
    let index = 0;
    const typingSpeed = 100; // milliseconds per character
    
    function typeNextChar() {
        if (index < price.length) {
            predictedPrice.textContent += price[index];
            index++;
            
            // Add typing sound effect (optional)
            playTypingSound();
            
            setTimeout(typeNextChar, typingSpeed);
        } else {
            // Typing complete
            finishTyping();
        }
    }
    
    typeNextChar();
}

// Finish typing animation
function finishTyping() {
    // Remove typing class
    resultBox.classList.remove('typing');
    
    // Add final class for pulse effect
    predictedPrice.classList.add('final');
    
    // Remove final class after animation
    setTimeout(() => {
        predictedPrice.classList.remove('final');
    }, 500);
}

// Typing sound effect (optional)
function playTypingSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        // Ignore audio errors (browsers may block audio without user interaction)
    }
}

// Add CSS animations for error notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll to result when prediction is made
    const smoothScrollToResult = () => {
        resultContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    };
    
    // Override the displayPrediction function to include scrolling
    const originalDisplayPrediction = displayPrediction;
    window.displayPrediction = function(price) {
        originalDisplayPrediction(price);
        setTimeout(smoothScrollToResult, 100);
    };
});

// Add form input animations
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        // Add focus animation
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Add input validation feedback
        input.addEventListener('input', function() {
            if (this.checkValidity()) {
                this.style.borderColor = '#00ff00';
                setTimeout(() => {
                    this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }, 1000);
            }
        });
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        predictionForm.dispatchEvent(new Event('submit'));
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        predictionForm.reset();
        resultContainer.classList.remove('show');
        resultContainer.classList.add('hidden');
    }
});

// Add form reset functionality
function resetForm() {
    predictionForm.reset();
    resultContainer.classList.remove('show');
    resultContainer.classList.add('hidden');
    predictedPrice.textContent = '';
}

// Add a reset button (optional)
const resetBtn = document.createElement('button');
resetBtn.textContent = 'Reset Form';
resetBtn.className = 'reset-btn';
resetBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    padding: 10px 15px;
    border-radius: 8px;
    cursor: pointer;
    font-family: 'Poppins', sans-serif;
    transition: all 0.3s ease;
    z-index: 1000;
`;

resetBtn.addEventListener('mouseenter', function() {
    this.style.background = 'rgba(255, 255, 255, 0.2)';
    this.style.transform = 'scale(1.05)';
});

resetBtn.addEventListener('mouseleave', function() {
    this.style.background = 'rgba(255, 255, 255, 0.1)';
    this.style.transform = 'scale(1)';
});

resetBtn.addEventListener('click', resetForm);
document.body.appendChild(resetBtn); 