// ============================
// CASA Principle: Expertise - Plain Language Explanations
// ============================
const tooltipData = {
    cnic: {
        title: "CNIC (Computerized National Identity Card)",
        content: "This is your national identity card number. It's a 13-digit number separated by dashes (like 12345-1234567-1). We need this to verify your identity and ensure your tax return is filed correctly."
    },
    ntn: {
        title: "National Tax Number",
        content: "Your NTN is your unique tax identification number issued by FBR. If you're filing for the first time, don't worry – we can help you get one. It's usually 7 digits followed by a dash and one more digit."
    },
    employer: {
        title: "Your Employer's Name",
        content: "Simply enter the name of the company or organization you work for. This helps us verify your salary information with your employer's tax records. Make sure the spelling matches your salary certificate."
    },
    "gross-salary": {
        title: "Gross Salary (Total Annual Income)",
        content: "This is the total amount you earned from your job in the entire year before any deductions. You can find this on your annual salary certificate. Include your basic pay, allowances, and bonuses – everything your employer paid you."
    },
    "tax-deducted": {
        title: "Tax Already Deducted by Employer",
        content: "Your employer automatically deducts tax from your monthly salary. This is the total amount they deducted throughout the year. Check your salary slips or ask your HR department for this figure."
    },
    property: {
        title: "Property Acquisition or Value",
        content: "This is where you tell us about any property (house, plot, apartment) you bought this year or already own. Enter the market value or purchase price. If you don't own any property, simply enter 0."
    },
    expenditure: {
        title: "Annual Expenditure (How You Spent Money)",
        content: "This is an estimate of how much you spent this year on living expenses – rent, food, utilities, education, medical, etc. It helps verify that your reported income matches your lifestyle. Be realistic and honest."
    },
    bank: {
        title: "Bank Balance (As of December 31)",
        content: "Enter the total amount of money you had in all your bank accounts combined on the last day of the year (December 31). You can get this from your bank statements."
    }
};

// ============================
// CASA Principle: Politeness - Empathetic Error Messages
// ============================
const politeErrorMessages = {
    empty: {
        cnic: "Excuse us! We need your CNIC number to proceed. Please enter your 13-digit CNIC in the format 12345-1234567-1.",
        ntn: "We kindly request your NTN (National Tax Number). If you don't have one yet, please contact our helpline and we'll guide you through the process.",
        employer: "We'd appreciate if you could provide your employer's name. This helps us match your records correctly.",
        "gross-salary": "Please share your gross annual salary. We understand gathering this information takes effort, and we appreciate your cooperation.",
        "tax-deducted": "Kindly enter the tax amount already deducted by your employer. This information is available on your salary slips.",
        expenditure: "We need your annual expenditure estimate. Don't worry about being exact – a reasonable estimate is perfectly fine.",
        "bank-balance": "Please provide your bank balance as of December 31. This information helps complete your wealth statement."
    },
    invalid: {
        cnic: "We noticed the CNIC format doesn't look quite right. Please ensure it's in the format 12345-1234567-1 (13 digits with dashes).",
        ntn: "The NTN format seems incorrect. It should be 7 digits, a dash, then 1 digit (e.g., 1234567-8).",
        "gross-salary": "We noticed the salary amount might need correction. Please enter a valid number without commas or currency symbols.",
        "tax-deducted": "Please ensure the tax amount is a valid number. It should be less than or equal to your gross salary.",
        expenditure: "Kindly verify the expenditure amount. Please enter a positive number.",
        "bank-balance": "Please enter a valid bank balance amount (numbers only, without commas)."
    }
};

// ============================
// CASA Principle: Trust - Dynamic Facilitator Messages
// ============================
const facilitatorMessages = {
    welcome: "Assalam-o-Alaikum! I'm here to make your tax filing simple and stress-free. Hover over any term for help, and I'll guide you through each step.",
    filling: "Excellent progress! You're doing great. Remember, I'm here to explain anything that seems confusing. Just hover over the ℹ️ icons.",
    validating: "Thank you for your patience! I'm checking your information to make sure everything is complete and accurate. This won't take long.",
    submitting: "Almost there! Your return is being securely submitted. We appreciate the time and care you've taken to complete this important duty.",
    success: "Shukriya! 🎉 Your return has been filed successfully. We understand filing taxes is complex, and we truly appreciate your diligence."
};

// ============================
// Initialize Application
// ============================
// (Main initialization is at the end of the file)

// ============================
// Tooltip System (CASA: Expertise)
// ============================
function initializeTooltips() {
    const tooltipTriggers = document.querySelectorAll('.tooltip-trigger');
    const tooltipContainer = document.getElementById('tooltip-container');
    const tooltipContent = document.getElementById('tooltip-content');
    
    tooltipTriggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', function() {
            const tooltipKey = this.getAttribute('data-tooltip');
            const data = tooltipData[tooltipKey];
            
            if (data) {
                showTooltip(data);
            }
        });
        
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const tooltipKey = this.getAttribute('data-tooltip');
            const data = tooltipData[tooltipKey];
            
            if (data) {
                showTooltip(data);
            }
        });
    });
    
    function showTooltip(data) {
        tooltipContent.innerHTML = `<strong>${data.title}</strong><br><br>${data.content}`;
        tooltipContainer.classList.remove('hidden');
        
        // Auto-hide after 10 seconds
        setTimeout(() => {
            tooltipContainer.classList.add('hidden');
        }, 10000);
        
        // Update facilitator message
        updateFacilitatorMessage("I'm glad you asked! I hope that explanation helps. Feel free to hover over any other ℹ️ icon if you need more clarity.");
    }
    
    // Close tooltip when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.tooltip-trigger') && !e.target.closest('.tooltip-container')) {
            tooltipContainer.classList.add('hidden');
        }
    });
}

// ============================
// Form Validation (CASA: Politeness)
// ============================
function initializeFormValidation() {
    console.log('initializeFormValidation called');
    const form = document.getElementById('tax-form');
    console.log('Form found in validation init:', form);
    const inputs = form.querySelectorAll('input');
    console.log('Inputs found:', inputs.length);
    
    // Real-time validation and formatting
    inputs.forEach(input => {
        // Add formatting
        formatNumberInput(input);
        formatIdentifierInput(input);
        
        input.addEventListener('blur', function() {
            validateField(this);
            // Auto-save on blur
            setTimeout(() => {
                const savedDraft = localStorage.getItem('fbr_tax_draft');
                if (savedDraft) {
                    const formData = new FormData(form);
                    const data = {};
                    formData.forEach((value, key) => data[key] = value);
                    localStorage.setItem('fbr_tax_draft', JSON.stringify(data));
                }
            }, 100);
        });
        
        input.addEventListener('input', function() {
            // Clear error when user starts typing
            if (this.classList.contains('error')) {
                this.classList.remove('error');
                const errorElement = document.getElementById(`${this.id}-error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        console.log('FORM SUBMIT EVENT FIRED!');
        e.preventDefault();
        console.log('Default prevented, calling handleFormSubmission...');
        handleFormSubmission();
    });
    
    // Also add direct button click handler as backup
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            console.log('SUBMIT BUTTON CLICKED DIRECTLY!');
        });
    }
}

function validateField(field) {
    const fieldId = field.id;
    const value = field.value.trim();
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    let isValid = true;
    let errorMessage = '';
    
    // Check if required field is empty
    if (field.hasAttribute('required') && value === '') {
        isValid = false;
        errorMessage = politeErrorMessages.empty[fieldId] || 'This field is required.';
    }
    // Specific validation rules
    else if (value !== '') {
        switch(fieldId) {
            case 'cnic':
                if (!/^\d{5}-\d{7}-\d{1}$/.test(value)) {
                    isValid = false;
                    errorMessage = politeErrorMessages.invalid.cnic;
                }
                break;
            case 'ntn':
                if (!/^\d{7}-\d{1}$/.test(value)) {
                    isValid = false;
                    errorMessage = politeErrorMessages.invalid.ntn;
                }
                break;
            case 'gross-salary':
            case 'tax-deducted':
            case 'expenditure':
            case 'bank-balance':
            case 'property-value':
                if (isNaN(value.replace(/,/g, '')) || parseFloat(value.replace(/,/g, '')) < 0) {
                    isValid = false;
                    errorMessage = politeErrorMessages.invalid[fieldId] || 'Please enter a valid number.';
                }
                break;
        }
    }
    
    if (!isValid) {
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
        return false;
    } else {
        field.classList.remove('error');
        field.classList.add('success-border');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
        return true;
    }
}

// ============================
// Auto-formatting for Number Fields
// ============================
function formatNumberInput(input) {
    const numericFields = ['gross-salary', 'tax-deducted', 'expenditure', 'bank-balance', 'property-value'];
    
    if (numericFields.includes(input.id)) {
        input.addEventListener('input', function(e) {
            // Remove all non-digit characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Store cursor position
            let cursorPosition = e.target.selectionStart;
            let oldLength = e.target.value.length;
            
            // Format with commas
            if (value !== '') {
                let formatted = parseInt(value, 10).toLocaleString('en-US');
                e.target.value = formatted;
                
                // Adjust cursor position after formatting
                let newLength = formatted.length;
                cursorPosition = cursorPosition + (newLength - oldLength);
                e.target.setSelectionRange(cursorPosition, cursorPosition);
            } else {
                e.target.value = '';
            }
        });
        
        input.addEventListener('blur', function(e) {
            let value = e.target.value.replace(/,/g, '');
            if (!isNaN(value) && value !== '') {
                e.target.value = parseInt(value, 10).toLocaleString('en-US');
            }
        });
    }
}

// Auto-format CNIC and NTN
function formatIdentifierInput(input) {
    if (input.id === 'cnic') {
        input.addEventListener('input', function(e) {
            // Remove all non-digits
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 13 digits
            value = value.slice(0, 13);
            
            // Format as 12345-1234567-1
            let formatted = '';
            if (value.length > 0) {
                formatted = value.slice(0, 5);
            }
            if (value.length > 5) {
                formatted += '-' + value.slice(5, 12);
            }
            if (value.length > 12) {
                formatted += '-' + value.slice(12, 13);
            }
            
            e.target.value = formatted;
        });
    }
    
    if (input.id === 'ntn') {
        input.addEventListener('input', function(e) {
            // Remove all non-digits
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 8 digits
            value = value.slice(0, 8);
            
            // Format as 1234567-8
            let formatted = '';
            if (value.length > 0) {
                formatted = value.slice(0, 7);
            }
            if (value.length > 7) {
                formatted += '-' + value.slice(7, 8);
            }
            
            e.target.value = formatted;
        });
    }
}

// ============================
// Form Submission Handler
// ============================
function handleFormSubmission() {
    console.log('=== handleFormSubmission CALLED ===');
    
    const form = document.getElementById('tax-form');
    console.log('Form element:', form);
    
    const inputs = form.querySelectorAll('input[required]');
    console.log('Required inputs found:', inputs.length);
    
    let isFormValid = true;
    
    // Validate all required fields
    inputs.forEach(input => {
        const valid = validateField(input);
        console.log(`Field ${input.id}: ${valid ? 'valid' : 'INVALID'}`);
        if (!valid) {
            isFormValid = false;
        }
    });
    
    console.log('Form valid:', isFormValid);
    
    if (!isFormValid) {
        console.log('Form validation FAILED - stopping submission');
        updateFacilitatorMessage("We noticed a few fields need your attention. Please review the highlighted items above. We're here to help if you have any questions! 😊");
        
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    
    console.log('Form validation PASSED - proceeding with submission');
    
    // Show loading overlay
    console.log('Creating loading overlay...');
    showLoadingOverlay('Validating your information...');
    
    // Disable submit button
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.classList.add('btn-loading');
        submitBtn.disabled = true;
        console.log('Submit button disabled');
    }
    
    // Show validating message
    updateFacilitatorMessage(facilitatorMessages.validating);
    console.log('Facilitator message updated');
    
    console.log('Starting form submission with setTimeout...');
    
    // Simulate submission process
    const timeout1 = setTimeout(() => {
        console.log('=== TIMEOUT 1 EXECUTED (1.5s) ===');
        console.log('Phase 1: Updating loading text...');
        updateLoadingText('Securely submitting your tax return...');
        updateFacilitatorMessage(facilitatorMessages.submitting);
        
        // Show success page after 2 seconds
        const timeout2 = setTimeout(() => {
            console.log('=== TIMEOUT 2 EXECUTED (2s) ===');
            console.log('Phase 2: Hiding loading overlay...');
            hideLoadingOverlay();
            
            // Small delay to ensure overlay is hidden
            setTimeout(() => {
                console.log('Phase 3: Showing success page...');
                showSuccessPage();
                
                console.log('Phase 4: Applying success page styles...');
                applySuccessPageStyles();
                
                console.log('=== ALL PHASES COMPLETE ===');
            }, 100);
        }, 2000);
        console.log('Timeout 2 set, ID:', timeout2);
    }, 1500);
    console.log('Timeout 1 set, ID:', timeout1);
}

// ============================
// Facilitator Interaction (CASA: Trust & Reciprocity)
// ============================
function initializeFacilitatorInteraction() {
    const form = document.getElementById('tax-form');
    let filledFields = 0;
    const totalFields = form.querySelectorAll('input[required]').length;
    
    // Track form progress
    form.addEventListener('input', function() {
        const filled = Array.from(form.querySelectorAll('input[required]')).filter(input => input.value.trim() !== '').length;
        
        if (filled > filledFields && filled > totalFields / 2) {
            updateFacilitatorMessage("MashAllah! You're making excellent progress. You're more than halfway there! Keep going! 💪");
            filledFields = filled;
        }
    });
}

function updateFacilitatorMessage(message) {
    const facilitatorText = document.getElementById('facilitator-text');
    facilitatorText.style.opacity = '0';
    
    setTimeout(() => {
        facilitatorText.textContent = message;
        facilitatorText.style.opacity = '1';
    }, 200);
}

// ============================
// Success Page (CASA: Reciprocity)
// ============================
function showSuccessPage() {
    console.log('=== showSuccessPage CALLED ===');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
    console.log('Scrolled to top');
    
    // Create success page
    const mainContainer = document.querySelector('.main-container');
    console.log('Main container found:', !!mainContainer);
    
    if (!mainContainer) {
        console.error('ERROR: Main container not found!');
        alert('Error: Could not find main container');
        return;
    }
    
    console.log('Setting innerHTML...');
    mainContainer.innerHTML = `
        <div class="success-page" style="grid-column: 1 / -1;">
            <div class="success-card">
                <div class="success-icon">
                    <svg width="100" height="100" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="48" fill="#10b981" stroke="#4ade80" stroke-width="2"/>
                        <path d="M 30 50 L 45 65 L 70 35" stroke="white" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                
                <h1 class="success-title">Shukriya! شکریہ</h1>
                <h2 class="success-subtitle">Your Tax Return Has Been Successfully Filed</h2>
                
                <div class="success-message-box">
                    <div class="avatar-small">
                        <svg width="50" height="50" viewBox="0 0 50 50">
                            <circle cx="25" cy="25" r="23" fill="#1a472a" stroke="#4ade80" stroke-width="1"/>
                            <circle cx="25" cy="20" r="8" fill="#4ade80"/>
                            <path d="M 12 40 Q 25 30, 38 40" fill="#4ade80"/>
                        </svg>
                    </div>
                    <p class="aitebaar-message">
                        <strong>Aitebaar says:</strong> We understand that filing taxes is complex and can be stressful. 
                        Thank you for taking the time and care to complete this crucial national duty. Your contribution 
                        helps build a stronger Pakistan! 🇵🇰
                    </p>
                </div>
                
                <div class="receipt-info">
                    <h3>📋 Filing Receipt</h3>
                    <div class="receipt-details">
                        <div class="receipt-row">
                            <span class="label">Receipt Number:</span>
                            <span class="value">FBR-2025-${Math.floor(Math.random() * 1000000)}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="label">Filing Date:</span>
                            <span class="value">${new Date().toLocaleDateString('en-GB')}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="label">Status:</span>
                            <span class="value status-success">✓ Successfully Filed</span>
                        </div>
                    </div>
                    <button class="btn btn-secondary" onclick="window.print()" style="margin-top: 1rem;">
                        🖨️ Download Receipt PDF
                    </button>
                </div>
                
                <!-- CASA Reciprocity: Personalized Checklist -->
                <div class="reciprocity-section">
                    <h3>🎁 Your Personalized Action Checklist (A Gift from Aitebaar)</h3>
                    <p class="reciprocity-intro">
                        Now that your filing is complete, here's a <strong>free, personalized checklist</strong> 
                        to save you time and stress next year:
                    </p>
                    
                    <div class="checklist">
                        <div class="checklist-item">
                            <div class="checkbox">✓</div>
                            <div class="checklist-content">
                                <h4>📁 Create a "Tax Documents 2026" Folder</h4>
                                <p>Save these documents now for easy access next year:</p>
                                <ul>
                                    <li>Monthly salary slips (all 12 months)</li>
                                    <li>Annual salary certificate from employer</li>
                                    <li>Bank statements (December 31st snapshot)</li>
                                    <li>Property documents (if applicable)</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="checklist-item">
                            <div class="checkbox">✓</div>
                            <div class="checklist-content">
                                <h4>📅 Set Reminders for Key Dates</h4>
                                <p>We'll help you stay on top of deadlines:</p>
                                <ul>
                                    <li><strong>August 2026:</strong> Start gathering documents (2 months before deadline)</li>
                                    <li><strong>September 2026:</strong> File your return early to avoid last-minute rush</li>
                                    <li><strong>December 31, 2026:</strong> Take a snapshot of your bank balance</li>
                                </ul>
                                <button class="btn-link">📧 Send me email reminders</button>
                            </div>
                        </div>
                        
                        <div class="checklist-item highlight">
                            <div class="checkbox">💡</div>
                            <div class="checklist-content">
                                <h4>🌟 Bonus Tip: Simplify Next Year's Filing</h4>
                                <p>Based on your current income sources (salaried income), you might benefit from:</p>
                                <ul>
                                    <li><strong>Automatic Tax Deduction:</strong> Your employer already deducts tax, which simplifies your filing</li>
                                    <li><strong>Digital Record Keeping:</strong> Consider using our mobile app to photograph receipts throughout the year</li>
                                    <li><strong>Pre-filled Forms:</strong> Next year, most of your information will be saved and pre-filled</li>
                                </ul>
                                <button class="btn-link">📖 Read our Plain-Language Tax Guide for Salaried Individuals</button>
                            </div>
                        </div>
                        
                        <div class="checklist-item">
                            <div class="checkbox">✓</div>
                            <div class="checklist-content">
                                <h4>📱 Download FBR IRIS Mobile App</h4>
                                <p>Track your filing status, receive notifications, and access tax calculators on the go.</p>
                                <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
                                    <button class="btn-link">📱 Download for Android</button>
                                    <button class="btn-link">📱 Download for iOS</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="next-steps">
                    <h3>What Happens Next?</h3>
                    <div class="steps-grid">
                        <div class="step-card">
                            <div class="step-number">1</div>
                            <h4>Processing</h4>
                            <p>Your return will be processed within 5-7 business days</p>
                        </div>
                        <div class="step-card">
                            <div class="step-number">2</div>
                            <h4>Verification</h4>
                            <p>We may contact you if we need any clarification</p>
                        </div>
                        <div class="step-card">
                            <div class="step-number">3</div>
                            <h4>Confirmation</h4>
                            <p>You'll receive a final confirmation via email and SMS</p>
                        </div>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="location.href='index.html'">
                        🏠 Return to Dashboard
                    </button>
                    <button class="btn btn-secondary" onclick="window.print()">
                        📄 Print Summary
                    </button>
                </div>
                
                <div class="support-box">
                    <h4>Need Help?</h4>
                    <p>Our support team is available 24/7:</p>
                    <div class="contact-options">
                        <a href="tel:051111772772" class="contact-link">📞 Helpline: 051-111-772-772</a>
                        <a href="mailto:support@fbr.gov.pk" class="contact-link">📧 Email: support@fbr.gov.pk</a>
                        <a href="#" class="contact-link">💬 Live Chat Support</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    console.log('innerHTML set successfully!');
    
    // Clear the saved draft from localStorage
    localStorage.removeItem('fbr_tax_draft');
    console.log('Draft cleared from localStorage');
    
    console.log('=== showSuccessPage COMPLETED ===');
}

// ============================
// Success Page Styles
// ============================
function applySuccessPageStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .success-page {
            padding: 2rem;
            animation: fadeIn 0.5s ease-in;
        }
        
        .success-card {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            border-radius: 16px;
            padding: 3rem;
            box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        }
        
        .success-icon {
            text-align: center;
            margin-bottom: 2rem;
            animation: scaleIn 0.5s ease-out;
        }
        
        @keyframes scaleIn {
            from { transform: scale(0); }
            to { transform: scale(1); }
        }
        
        .success-title {
            text-align: center;
            font-size: 2.5rem;
            color: var(--primary-green);
            margin-bottom: 0.5rem;
        }
        
        .success-subtitle {
            text-align: center;
            font-size: 1.25rem;
            color: var(--text-gray);
            margin-bottom: 2rem;
        }
        
        .success-message-box {
            background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
            border: 2px solid var(--light-green);
            border-radius: 12px;
            padding: 1.5rem;
            margin: 2rem 0;
            display: flex;
            gap: 1rem;
            align-items: start;
        }
        
        .avatar-small {
            flex-shrink: 0;
        }
        
        .aitebaar-message {
            line-height: 1.6;
            color: var(--text-dark);
        }
        
        .receipt-info {
            background: #f9fafb;
            border-radius: 12px;
            padding: 1.5rem;
            margin: 2rem 0;
        }
        
        .receipt-info h3 {
            color: var(--primary-green);
            margin-bottom: 1rem;
        }
        
        .receipt-details {
            margin: 1rem 0;
        }
        
        .receipt-row {
            display: flex;
            justify-content: space-between;
            padding: 0.75rem 0;
            border-bottom: 1px solid var(--border-color);
        }
        
        .receipt-row:last-child {
            border-bottom: none;
        }
        
        .receipt-row .label {
            font-weight: 600;
            color: var(--text-gray);
        }
        
        .receipt-row .value {
            color: var(--text-dark);
            font-weight: 600;
        }
        
        .status-success {
            color: var(--success-green);
        }
        
        .reciprocity-section {
            background: linear-gradient(135deg, #fef3c7 0%, #fef9e7 100%);
            border: 2px solid #f59e0b;
            border-radius: 12px;
            padding: 2rem;
            margin: 2rem 0;
        }
        
        .reciprocity-section h3 {
            color: #92400e;
            margin-bottom: 1rem;
        }
        
        .reciprocity-intro {
            color: #78350f;
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        
        .checklist {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }
        
        .checklist-item {
            background: white;
            border-radius: 8px;
            padding: 1.25rem;
            display: flex;
            gap: 1rem;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .checklist-item.highlight {
            border: 2px solid #f59e0b;
            background: #fffbeb;
        }
        
        .checkbox {
            width: 32px;
            height: 32px;
            background: var(--light-green);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            flex-shrink: 0;
        }
        
        .checklist-item.highlight .checkbox {
            background: #f59e0b;
            font-size: 1.25rem;
        }
        
        .checklist-content h4 {
            color: var(--primary-green);
            margin-bottom: 0.5rem;
            font-size: 1.1rem;
        }
        
        .checklist-content p {
            color: var(--text-gray);
            margin-bottom: 0.5rem;
            line-height: 1.5;
        }
        
        .checklist-content ul {
            margin: 0.5rem 0 0.5rem 1.5rem;
            color: var(--text-dark);
        }
        
        .checklist-content li {
            margin: 0.25rem 0;
            line-height: 1.5;
        }
        
        .btn-link {
            background: none;
            border: none;
            color: var(--primary-green);
            font-weight: 600;
            cursor: pointer;
            text-decoration: underline;
            padding: 0.5rem 0;
            font-size: 0.95rem;
        }
        
        .btn-link:hover {
            color: var(--accent-green);
        }
        
        .next-steps {
            margin: 2rem 0;
        }
        
        .next-steps h3 {
            text-align: center;
            color: var(--primary-green);
            margin-bottom: 1.5rem;
        }
        
        .steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
        }
        
        .step-card {
            background: #f9fafb;
            border-radius: 12px;
            padding: 1.5rem;
            text-align: center;
        }
        
        .step-number {
            width: 50px;
            height: 50px;
            background: var(--light-green);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            font-weight: bold;
            color: white;
            margin: 0 auto 1rem;
        }
        
        .step-card h4 {
            color: var(--primary-green);
            margin-bottom: 0.5rem;
        }
        
        .step-card p {
            color: var(--text-gray);
            font-size: 0.9rem;
            line-height: 1.4;
        }
        
        .action-buttons {
            display: flex;
            gap: 1rem;
            margin: 2rem 0;
            justify-content: center;
        }
        
        .support-box {
            background: #f0fdf4;
            border: 1px solid var(--light-green);
            border-radius: 12px;
            padding: 1.5rem;
            text-align: center;
        }
        
        .support-box h4 {
            color: var(--primary-green);
            margin-bottom: 0.5rem;
        }
        
        .contact-options {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            justify-content: center;
            margin-top: 1rem;
        }
        
        .contact-link {
            color: var(--primary-green);
            text-decoration: none;
            font-weight: 600;
            padding: 0.5rem 1rem;
            background: white;
            border-radius: 6px;
            transition: background 0.3s;
        }
        
        .contact-link:hover {
            background: var(--bg-light);
        }
    `;
    document.head.appendChild(style);
}

// ============================
// Additional Helper Functions
// ============================

// ============================
// Loading Overlay
// ============================
function showLoadingOverlay(text = 'Processing...') {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="spinner"></div>
            <div class="loading-text" id="loading-text">${text}</div>
        </div>
    `;
    document.body.appendChild(overlay);
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }
}

function updateLoadingText(text) {
    const loadingText = document.getElementById('loading-text');
    if (loadingText) {
        loadingText.style.opacity = '0';
        setTimeout(() => {
            loadingText.textContent = text;
            loadingText.style.opacity = '1';
        }, 200);
    }
}

// ============================
// Progress Tracking
// ============================
function initializeProgressTracking() {
    const form = document.getElementById('tax-form');
    const progressBar = document.querySelector('.progress-bar');
    
    // Add progress fill element
    const progressFill = document.createElement('div');
    progressFill.className = 'progress-fill';
    progressBar.insertBefore(progressFill, progressBar.firstChild);
    
    form.addEventListener('input', function() {
        const totalFields = form.querySelectorAll('input[required]').length;
        const filledFields = Array.from(form.querySelectorAll('input[required]')).filter(input => input.value.trim() !== '').length;
        const percentage = (filledFields / totalFields) * 100;
        progressFill.style.width = percentage + '%';
    });
}

// ============================
// Save Draft Functionality
// ============================
function initializeSaveDraft() {
    const saveDraftBtn = document.getElementById('save-draft-btn');
    const form = document.getElementById('tax-form');
    
    saveDraftBtn.addEventListener('click', function() {
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => data[key] = value);
        
        // Save to localStorage
        localStorage.setItem('fbr_tax_draft', JSON.stringify(data));
        
        // Show success notification
        showNotification('Draft saved successfully! ✓', 'success');
        updateFacilitatorMessage("Your progress has been saved! You can come back anytime to complete your filing. We'll keep your information secure.");
    });
    
    // Load draft on page load
    const savedDraft = localStorage.getItem('fbr_tax_draft');
    if (savedDraft) {
        const data = JSON.parse(savedDraft);
        Object.keys(data).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
            }
        });
        showNotification('Previous draft loaded', 'info');
    }
}

// ============================
// Input Animations
// ============================
function addInputAnimations() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

// ============================
// Notification System
// ============================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function initializeNotifications() {
    // Add notification animations to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Format currency for Pakistani Rupees
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Progress tracking (legacy function for success page)
function updateProgress(step) {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((s, index) => {
        if (index < step) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
}

// ============================
// Initialize Everything on Page Load
// ============================
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM CONTENT LOADED ===');
    console.log('Initializing FBR IRIS Portal...');
    
    // Initialize all features
    try {
        console.log('Initializing tooltips...');
        initializeTooltips();
        
        console.log('Initializing form validation...');
        initializeFormValidation();
        
        console.log('Initializing facilitator...');
        initializeFacilitatorInteraction();
        
        console.log('Initializing progress tracking...');
        initializeProgressTracking();
        
        console.log('Initializing save draft...');
        initializeSaveDraft();
        
        console.log('Adding input animations...');
        addInputAnimations();
        
        console.log('Initializing notifications...');
        initializeNotifications();
        
        console.log('Initializing progress navigation...');
        initializeProgressNavigation();
        
        // Initial facilitator message
        updateFacilitatorMessage(facilitatorMessages.welcome);
        
        console.log('=== FBR IRIS Portal initialized successfully! ===');
    } catch (error) {
        console.error('ERROR during initialization:', error);
    }
});

// ============================
// Progress Step Navigation
// ============================
function initializeProgressNavigation() {
    const progressSteps = document.querySelectorAll('.progress-step');
    
    progressSteps.forEach(step => {
        step.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Update active state
                progressSteps.forEach(s => s.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}
