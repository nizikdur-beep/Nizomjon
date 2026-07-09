// --- DOM Elements & Navigation Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Navigation Menu Placeholder ---
const mobileToggle = document.getElementById('mobile-toggle');
mobileToggle.addEventListener('click', () => {
    alert("In a production application, this opens a fully responsive slide-out drawer navigation menu.");
});

// --- Interactive Terminal Demo Simulator ---
const scenarios = {
    deploy: [
        { text: "$ nizomjon-ai run deploy --production", type: "prompt" },
        { text: "➔ Launching autonomous agent 'Deployer_Pro'...", type: "info" },
        { text: "➔ Scanning project configurations (JavaScript/HTML)...", type: "info" },
        { text: "✓ Validating environment setups...", type: "success" },
        { text: "✓ Compiling production assets...", type: "success" },
        { text: "➔ Uploading bundle to Vercel CDN network...", type: "info" },
        { text: "✓ Deployment completed successfully!", type: "success" },
        { text: "● App URL: https://nizomjon-startup.vercel.app", type: "success" }
    ],
    debug: [
        { text: "$ nizomjon-ai bug-hunter --url /api/login", type: "prompt" },
        { text: "➔ Spawning debugger agent...", type: "info" },
        { text: "➔ Recreating user navigation paths & request payloads...", type: "info" },
        { text: "⚠ Found potential vulnerability: Null Pointer in payload validation.", type: "danger" },
        { text: "➔ Applying hotfix to api.js (Line 14)...", type: "info" },
        { text: "✓ Run regression tests: 14/14 passed.", type: "success" },
        { text: "✓ Production patch successfully applied and committed.", type: "success" }
    ],
    report: [
        { text: "$ nizomjon-ai report --quarter q2 --format pdf", type: "prompt" },
        { text: "➔ Fetching billing statistics & user registration data...", type: "info" },
        { text: "➔ Computing subscription revenue growth rates (+28% MoM)...", type: "info" },
        { text: "✓ Chart rendering complete: q2_revenue_breakdown.png", type: "success" },
        { text: "✓ PDF Document compiled: Nizomjon_AI_Q2_Report.pdf", type: "success" },
        { text: "● Log: Report dispatched to management email list.", type: "success" }
    ]
};

const termScreen = document.getElementById('terminal-screen');
const scenarioBtns = document.querySelectorAll('.demo-opt-btn');

function runTerminalSimulation(scenarioName) {
    termScreen.innerHTML = '';
    const lines = scenarios[scenarioName];
    let index = 0;

    function printNextLine() {
        if (index < lines.length) {
            const lineData = lines[index];
            const div = document.createElement('div');
            div.className = 'terminal-line';
            
            if (lineData.type === 'prompt') {
                div.innerHTML = `<span class="t-prompt">$</span> ${lineData.text.replace('$ ', '')}`;
            } else if (lineData.type === 'success') {
                div.className += ' t-success';
                div.textContent = lineData.text;
            } else if (lineData.type === 'info') {
                div.className += ' t-info';
                div.textContent = lineData.text;
            } else {
                div.style.color = '#ef4444'; // Red for errors/vulnerabilities
                div.textContent = lineData.text;
            }
            
            termScreen.appendChild(div);
            termScreen.scrollTop = termScreen.scrollHeight;
            index++;
            setTimeout(printNextLine, 600);
        }
    }
    printNextLine();
}

scenarioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        scenarioBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const scenario = btn.getAttribute('data-scenario');
        runTerminalSimulation(scenario);
    });
});

// Run initial simulation on load
runTerminalSimulation('deploy');

// --- Pricing Toggle (Monthly vs Yearly) ---
const billingToggle = document.getElementById('billing-toggle');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');
const priceVals = document.querySelectorAll('.price-val');

billingToggle.addEventListener('change', () => {
    const isYearly = billingToggle.checked;
    
    if (isYearly) {
        monthlyLabel.classList.remove('active');
        yearlyLabel.classList.add('active');
    } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
    }
    
    priceVals.forEach(val => {
        const targetPrice = isYearly ? val.getAttribute('data-yearly') : val.getAttribute('data-monthly');
        
        // Counter animation
        let startVal = parseInt(val.textContent);
        const endVal = parseInt(targetPrice);
        
        if (startVal === endVal) return;
        
        const duration = 300; // ms
        const steps = 10;
        const stepTime = duration / steps;
        const diff = (endVal - startVal) / steps;
        let step = 0;
        
        const timer = setInterval(() => {
            step++;
            val.textContent = Math.round(startVal + (diff * step));
            if (step >= steps) {
                clearInterval(timer);
                val.textContent = endVal;
            }
        }, stepTime);
    });
});

// --- Testimonials Slider ---
const slides = document.querySelectorAll('.testimonial-slide');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
let activeSlideIndex = 0;

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    activeSlideIndex = (index + slides.length) % slides.length;
    slides[activeSlideIndex].classList.add('active');
}

prevBtn.addEventListener('click', () => showSlide(activeSlideIndex - 1));
nextBtn.addEventListener('click', () => showSlide(activeSlideIndex + 1));

// Auto slide every 8 seconds
setInterval(() => {
    showSlide(activeSlideIndex + 1);
}, 8000);

// --- Lead Capture Form Handling ---
const leadForm = document.getElementById('lead-form');
const successMsg = document.getElementById('form-success-msg');

leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API request submission
    leadForm.style.display = 'none';
    successMsg.style.display = 'flex';
    
    const userName = document.getElementById('user-name').value;
    const successTitle = successMsg.querySelector('p');
    successTitle.textContent = `We've sent an onboarding package to ${document.getElementById('user-email').value}. Welcome, ${userName}!`;
});
