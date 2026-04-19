// VenueFlow App Logic

// Simple Map Generator using SVG
function renderHeatmap() {
    const container = document.getElementById('map-container');
    
    // Simulate venue sections
    const svg = `
        <svg width="100%" height="100%" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg">
            <!-- Field -->
            <rect x="50" y="30" width="200" height="90" fill="#2d3748" rx="10"/>
            <line x1="150" y1="30" x2="150" y2="120" stroke="#4a5568" stroke-width="2"/>
            <circle cx="150" cy="75" r="20" fill="none" stroke="#4a5568" stroke-width="2"/>
            
            <!-- Stands -->
            <!-- North (High Traffic) -->
            <path d="M 50 20 L 250 20 L 240 5 L 60 5 Z" fill="rgba(239, 68, 68, 0.6)"/>
            <text x="150" y="15" fill="white" font-size="8" text-anchor="middle">North (Crowded)</text>
            
            <!-- South (Low Traffic) -->
            <path d="M 50 130 L 250 130 L 240 145 L 60 145 Z" fill="rgba(16, 185, 129, 0.6)"/>
            <text x="150" y="142" fill="white" font-size="8" text-anchor="middle">South (Clear)</text>
            
            <!-- West (Medium) -->
            <path d="M 40 30 L 40 120 L 25 110 L 25 40 Z" fill="rgba(245, 158, 11, 0.6)"/>
            
            <!-- East (Low Traffic) -->
            <path d="M 260 30 L 260 120 L 275 110 L 275 40 Z" fill="rgba(16, 185, 129, 0.6)"/>
            
            <!-- User Location -->
            <circle cx="265" cy="75" r="4" fill="#3b82f6">
                <animate attributeName="r" values="4; 8; 4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1; 0.5; 1" dur="2s" repeatCount="indefinite" />
            </circle>
        </svg>
    `;
    
    container.innerHTML = svg;
}

// Modal Logic
function openModal(id) {
    const overlay = document.getElementById('modal-overlay');
    overlay.style.display = 'flex';
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.style.display = 'none';
}

// Order Logic
let activeOrder = false;

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function placeOrder(itemName) {
    if (activeOrder) {
        showToast('You already have an active order!');
        return;
    }
    
    closeModal();
    showToast(`Added ${itemName} to your order.`);
    
    // Simulate order placement delay
    setTimeout(() => {
        document.getElementById('active-orders').style.display = 'block';
        activeOrder = true;
        
        let timeRemaining = 5;
        const timeEl = document.getElementById('prep-time');
        const progressFill = document.querySelector('.progress-fill');
        
        // Update countdown
        const interval = setInterval(() => {
            timeRemaining--;
            timeEl.textContent = timeRemaining;
            progressFill.style.width = `${(5 - timeRemaining) / 5 * 100}%`;
            
            if (timeRemaining <= 0) {
                clearInterval(interval);
                timeEl.parentElement.innerHTML = '<strong>Ready for pickup!</strong>';
                progressFill.style.background = 'var(--status-green)';
                document.querySelector('.status-text.warning').textContent = 'Ready';
                document.querySelector('.status-text.warning').style.color = 'var(--status-green)';
                showToast('Your order is ready for pickup at Stand 4!');
                
                // Add shake animation to phone notification button
                document.getElementById('notification-btn').classList.add('shake');
                setTimeout(() => document.getElementById('notification-btn').classList.remove('shake'), 1000);
            }
        }, 1000); // 1 second per minute for demo purposes
        
    }, 1500);
}

// Navigation Logic
document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
    });
});

// Init
window.onload = () => {
    renderHeatmap();
};

// Add basic shake animation to CSS programmatically for alerts
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
.shake {
    animation: shake 0.4s ease-in-out 2;
}
`;
document.head.appendChild(style);
