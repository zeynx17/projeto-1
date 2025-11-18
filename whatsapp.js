// WhatsApp Integration

// Configuration
const WHATSAPP_CONFIG = {
    phoneNumber: '5511999999999', // Replace with actual phone number (country code + number)
    defaultMessage: 'Olá! Gostaria de saber mais sobre as tintas.',
};

// Open WhatsApp with custom message
function openWhatsApp(customMessage = '') {
    const message = customMessage || WHATSAPP_CONFIG.defaultMessage;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappURL, '_blank');
    
    // Track event (if analytics is set up)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': 'WhatsApp Contact'
        });
    }
}

// Product inquiry via WhatsApp
function inquireProduct(productName, productPrice) {
    const message = `Olá! Tenho interesse no produto: ${productName} (${productPrice}). Gostaria de mais informações.`;
    openWhatsApp(message);
}

// Color inquiry via WhatsApp
function inquireColor(colorCode) {
    const message = `Olá! Gostaria de saber mais sobre a cor ${colorCode}. Podem me ajudar?`;
    openWhatsApp(message);
}

// Budget request via WhatsApp
function requestBudget(details = {}) {
    let message = 'Olá! Gostaria de solicitar um orçamento.\n\n';
    
    if (details.area) {
        message += `Área a pintar: ${details.area}m²\n`;
    }
    if (details.color) {
        message += `Cor desejada: ${details.color}\n`;
    }
    if (details.product) {
        message += `Produto: ${details.product}\n`;
    }
    if (details.additionalInfo) {
        message += `\nInformações adicionais: ${details.additionalInfo}`;
    }
    
    openWhatsApp(message);
}

// Floating WhatsApp Button
function createFloatingWhatsAppButton() {
    const button = document.createElement('div');
    button.id = 'floating-whatsapp';
    button.innerHTML = `
        <div class="whatsapp-pulse"></div>
        <svg viewBox="0 0 32 32" width="32" height="32">
            <path fill="white" d="M16 0C7.164 0 0 7.164 0 16c0 2.825.736 5.477 2.024 7.776L0 32l8.416-2.208A15.937 15.937 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.333c-2.547 0-4.96-.708-7.013-1.947l-.504-.296-5.227 1.371 1.395-5.099-.325-.523A13.267 13.267 0 012.667 16c0-7.364 5.969-13.333 13.333-13.333S29.333 8.636 29.333 16 23.364 29.333 16 29.333z"/>
            <path fill="white" d="M23.547 19.427c-.384-.192-2.277-1.125-2.629-1.253-.352-.128-.608-.192-.864.192-.256.384-.992 1.253-1.216 1.509-.224.256-.448.288-.832.096-.384-.192-1.621-.597-3.088-1.904-1.141-.992-1.909-2.219-2.133-2.603-.224-.384-.024-.592.168-.784.173-.171.384-.448.576-.672.192-.224.256-.384.384-.64.128-.256.064-.48-.032-.672-.096-.192-.864-2.085-1.184-2.853-.32-.747-.64-.64-.864-.64-.224 0-.48-.032-.736-.032s-.672.096-.992.48c-.32.384-1.248 1.216-1.248 2.965s1.28 3.445 1.472 3.701c.192.256 2.592 3.968 6.293 5.568.88.384 1.568.608 2.101.779.885.277 1.691.235 2.325.141.709-.107 2.277-.928 2.597-1.824.32-.896.32-1.664.224-1.824-.096-.16-.352-.256-.736-.448z"/>
        </svg>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        #floating-whatsapp {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #25D366, #128C7E);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 9999;
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.5);
            transition: all 0.3s ease;
            animation: slideInUp 0.5s ease;
        }
        
        #floating-whatsapp:hover {
            transform: scale(1.1) translateY(-5px);
            box-shadow: 0 6px 30px rgba(37, 211, 102, 0.7);
        }
        
        #floating-whatsapp svg {
            position: relative;
            z-index: 2;
        }
        
        .whatsapp-pulse {
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: rgba(37, 211, 102, 0.4);
            animation: pulse 2s ease-in-out infinite;
        }
        
        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
                opacity: 1;
            }
            50% {
                transform: scale(1.3);
                opacity: 0;
            }
        }
        
        @keyframes slideInUp {
            from {
                transform: translateY(100px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @media (max-width: 768px) {
            #floating-whatsapp {
                bottom: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
            }
            
            #floating-whatsapp svg {
                width: 28px;
                height: 28px;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(button);
    
    // Add click event
    button.addEventListener('click', () => {
        openWhatsApp();
    });
}

// Initialize floating button when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit before showing the button
    setTimeout(() => {
        createFloatingWhatsAppButton();
    }, 2000);
});

// Paint Calculator
function calculatePaintAmount(area, coats = 2, coverage = 10) {
    // coverage is m² per liter (typical is 10-12 m²/L)
    const litersNeeded = (area * coats) / coverage;
    const cansNeeded = Math.ceil(litersNeeded / 3.6); // 3.6L per can
    
    return {
        liters: litersNeeded.toFixed(2),
        cans: cansNeeded,
        estimatedPrice: (cansNeeded * 89.90).toFixed(2)
    };
}

// Request budget with calculator
function requestBudgetWithCalculator() {
    const area = prompt('Qual a área a ser pintada? (em m²)');
    
    if (area && !isNaN(area)) {
        const calculation = calculatePaintAmount(parseFloat(area));
        
        const message = `Olá! Gostaria de um orçamento para pintura.\n\n` +
                       `Área: ${area}m²\n` +
                       `Quantidade estimada: ${calculation.liters}L (${calculation.cans} latas)\n` +
                       `Valor estimado: R$ ${calculation.estimatedPrice}\n\n` +
                       `Podem me enviar um orçamento detalhado?`;
        
        openWhatsApp(message);
    }
}

// Export functions for use in other scripts
window.WhatsAppIntegration = {
    open: openWhatsApp,
    inquireProduct,
    inquireColor,
    requestBudget,
    requestBudgetWithCalculator,
    calculatePaintAmount
};

console.log('📱 WhatsApp Integration loaded successfully!');
