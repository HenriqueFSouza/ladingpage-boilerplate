/* ============================================
   VIVER DE PADARIA - LANDING PAGE SCRIPTS
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

/* ============================================
   INITIALIZE APPLICATION
   ============================================ */
function initializeApp() {
  initializeFormValidation();
  initializePhoneMask();
  initializeScrollBehavior();
  initializeButtonInteractions();
  initializeTrackingEvents();
  loadSavedFormData();
}

/* ============================================
   FORM VALIDATION
   ============================================ */
function initializeFormValidation() {
  const form = document.getElementById('leadForm');
  const formInputs = form.querySelectorAll('.form-input');
  
  // Real-time validation on blur
  formInputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    // Clear error on focus
    input.addEventListener('focus', function() {
      clearFieldError(this);
    });
    
    // Save form data to localStorage on change
    input.addEventListener('change', function() {
      saveFormData();
    });
  });
  
  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleFormSubmit(form);
  });
}

/* ============================================
   FIELD VALIDATION
   ============================================ */
function validateField(field) {
  const fieldId = field.id;
  const fieldValue = field.value.trim();
  let isValid = true;
  let errorMessage = '';
  
  // Required field check
  if (!fieldValue) {
    isValid = false;
    errorMessage = 'Este campo é obrigatório';
  } else {
    // Specific validation based on field type
    switch(fieldId) {
      case 'name':
        if (fieldValue.length < 3) {
          isValid = false;
          errorMessage = 'Nome deve ter pelo menos 3 caracteres';
        } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(fieldValue)) {
          isValid = false;
          errorMessage = 'Nome deve conter apenas letras';
        }
        break;
        
      case 'phone':
        const phoneDigits = fieldValue.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
          isValid = false;
          errorMessage = 'Telefone inválido. Use o formato (00) 00000-0000';
        }
        break;
        
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fieldValue)) {
          isValid = false;
          errorMessage = 'E-mail inválido. Use o formato: seu@email.com';
        }
        break;
        
      case 'income':
        if (!fieldValue) {
          isValid = false;
          errorMessage = 'Selecione uma opção';
        }
        break;
        
      case 'challenge':
        if (fieldValue.length < 10) {
          isValid = false;
          errorMessage = 'Descreva seu desafio com pelo menos 10 caracteres';
        }
        break;
    }
  }
  
  // Display error or success
  if (!isValid) {
    showFieldError(field, errorMessage);
  } else {
    showFieldSuccess(field);
  }
  
  return isValid;
}

function showFieldError(field, message) {
  const errorElement = document.getElementById(field.id + 'Error');
  field.classList.add('error');
  field.classList.remove('success');
  
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('active');
  }
}

function showFieldSuccess(field) {
  const errorElement = document.getElementById(field.id + 'Error');
  field.classList.remove('error');
  field.classList.add('success');
  
  if (errorElement) {
    errorElement.classList.remove('active');
  }
}

function clearFieldError(field) {
  const errorElement = document.getElementById(field.id + 'Error');
  field.classList.remove('error');
  
  if (errorElement) {
    errorElement.classList.remove('active');
  }
}

/* ============================================
   PHONE MASKING (BRAZILIAN FORMAT)
   ============================================ */
function initializePhoneMask() {
  const phoneInput = document.getElementById('phone');
  
  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    // Limit to 11 digits (DDD + 9 digits)
    value = value.substring(0, 11);
    
    // Apply mask
    if (value.length > 0) {
      if (value.length <= 2) {
        value = `(${value}`;
      } else if (value.length <= 7) {
        value = `(${value.substring(0, 2)}) ${value.substring(2)}`;
      } else {
        value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7)}`;
      }
    }
    
    e.target.value = value;
  });
  
  // Prevent non-numeric input (except backspace, delete, etc.)
  phoneInput.addEventListener('keydown', function(e) {
    const allowedKeys = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    
    if (!allowedKeys.includes(e.key) && !/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  });
}

/* ============================================
   FORM SUBMISSION
   ============================================ */
function handleFormSubmit(form) {
  const formInputs = form.querySelectorAll('.form-input');
  const submitButton = document.getElementById('formSubmit');
  let isFormValid = true;
  
  // Validate all fields
  formInputs.forEach(input => {
    const fieldValid = validateField(input);
    if (!fieldValid) {
      isFormValid = false;
    }
  });
  
  if (!isFormValid) {
    // Scroll to first error
    const firstError = form.querySelector('.form-input.error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
    return;
  }
  
  // Disable submit button
  submitButton.disabled = true;
  submitButton.textContent = 'Enviando...';
  
  // Collect form data
  const formData = {
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    income: document.getElementById('income').value,
    challenge: document.getElementById('challenge').value.trim(),
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    pageUrl: window.location.href
  };
  
  // Track form submission event
  trackEvent('form_submission_attempt', formData);
  
  // Simulate API call (replace with actual endpoint)
  setTimeout(() => {
    // In production, replace this with actual API call
    // Example:
    // fetch('/api/submit-lead', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //   showSuccessMessage();
    //   trackEvent('form_submission_success', formData);
    // })
    // .catch(error => {
    //   showErrorMessage();
    //   trackEvent('form_submission_error', { error: error.message });
    // });
    
    // For now, just show success
    showSuccessMessage();
    trackEvent('form_submission_success', formData);
    clearFormData();
    
    // Reset button
    submitButton.disabled = false;
    submitButton.textContent = 'Quero garantir minha vaga';
    
    // Reset form after 2 seconds
    setTimeout(() => {
      form.reset();
      formInputs.forEach(input => {
        input.classList.remove('success', 'error');
      });
    }, 2000);
  }, 1500);
}

function showSuccessMessage() {
  const successMsg = document.getElementById('successMessage');
  const errorMsg = document.getElementById('errorMessage');
  
  errorMsg.classList.remove('active');
  successMsg.classList.add('active');
  
  setTimeout(() => {
    successMsg.classList.remove('active');
  }, 5000);
}

function showErrorMessage() {
  const successMsg = document.getElementById('successMessage');
  const errorMsg = document.getElementById('errorMessage');
  
  successMsg.classList.remove('active');
  errorMsg.classList.add('active');
  
  setTimeout(() => {
    errorMsg.classList.remove('active');
  }, 5000);
}

/* ============================================
   LOCAL STORAGE (FORM DATA PERSISTENCE)
   ============================================ */
function saveFormData() {
  const formData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    income: document.getElementById('income').value,
    challenge: document.getElementById('challenge').value
  };
  
  try {
    localStorage.setItem('padaria_lp_form_data', JSON.stringify(formData));
  } catch (e) {
    console.error('Error saving form data:', e);
  }
}

function loadSavedFormData() {
  try {
    const savedData = localStorage.getItem('padaria_lp_form_data');
    if (savedData) {
      const formData = JSON.parse(savedData);
      
      // Restore form fields
      if (formData.name) document.getElementById('name').value = formData.name;
      if (formData.phone) document.getElementById('phone').value = formData.phone;
      if (formData.email) document.getElementById('email').value = formData.email;
      if (formData.income) document.getElementById('income').value = formData.income;
      if (formData.challenge) document.getElementById('challenge').value = formData.challenge;
    }
  } catch (e) {
    console.error('Error loading form data:', e);
  }
}

function clearFormData() {
  try {
    localStorage.removeItem('padaria_lp_form_data');
  } catch (e) {
    console.error('Error clearing form data:', e);
  }
}

/* ============================================
   SCROLL BEHAVIOR
   ============================================ */
function initializeScrollBehavior() {
  // Smooth scroll to form when header CTA is clicked
  const headerCta = document.getElementById('headerCta');
  
  if (headerCta) {
    headerCta.addEventListener('click', function(e) {
      e.preventDefault();
      const formCard = document.querySelector('.form-card');
      
      if (formCard) {
        formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Focus on first input after scroll
        setTimeout(() => {
          document.getElementById('name').focus();
        }, 500);
        
        // Track CTA click
        trackEvent('cta_click', { location: 'header' });
      }
    });
  }
}

/* ============================================
   BUTTON INTERACTIONS
   ============================================ */
function initializeButtonInteractions() {
  const buttons = document.querySelectorAll('.cta-button');
  
  buttons.forEach(button => {
    // Add ripple effect on click
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
  
  // Add ripple animation to CSS dynamically
  if (!document.querySelector('#ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(2);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ============================================
   TRACKING EVENTS
   ============================================ */
function initializeTrackingEvents() {
  // Track page load
  trackEvent('page_load', {
    url: window.location.href,
    referrer: document.referrer,
    timestamp: new Date().toISOString()
  });
  
  // Track form field interactions
  const formInputs = document.querySelectorAll('.form-input');
  formInputs.forEach(input => {
    let hasInteracted = false;
    
    input.addEventListener('focus', function() {
      if (!hasInteracted) {
        trackEvent('form_field_focus', { field: this.id });
        hasInteracted = true;
      }
    });
  });
  
  // Track page visibility
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      trackEvent('page_hidden', { timestamp: new Date().toISOString() });
    } else {
      trackEvent('page_visible', { timestamp: new Date().toISOString() });
    }
  });
  
  // Track scroll depth
  let maxScroll = 0;
  window.addEventListener('scroll', debounce(function() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    if (scrollPercentage > maxScroll) {
      maxScroll = scrollPercentage;
      
      if (maxScroll >= 25 && maxScroll < 50) {
        trackEvent('scroll_depth', { depth: '25%' });
      } else if (maxScroll >= 50 && maxScroll < 75) {
        trackEvent('scroll_depth', { depth: '50%' });
      } else if (maxScroll >= 75 && maxScroll < 90) {
        trackEvent('scroll_depth', { depth: '75%' });
      } else if (maxScroll >= 90) {
        trackEvent('scroll_depth', { depth: '90%' });
      }
    }
  }, 500));
}

/* ============================================
   TRACKING FUNCTION (INTEGRATE WITH GTM/GA)
   ============================================ */
function trackEvent(eventName, eventData = {}) {
  console.log('📊 Track Event:', eventName, eventData);
  
  // Google Tag Manager integration
  if (typeof window.dataLayer !== 'undefined') {
    window.dataLayer.push({
      event: eventName,
      eventData: eventData
    });
  }
  
  // Facebook Pixel integration
  if (typeof window.fbq !== 'undefined') {
    window.fbq('trackCustom', eventName, eventData);
  }
  
  // Add your custom tracking integrations here
  // Example: Google Analytics 4
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', eventName, eventData);
  // }
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/* ============================================
   ERROR HANDLING
   ============================================ */
window.addEventListener('error', function(e) {
  console.error('JavaScript Error:', e.error);
  trackEvent('javascript_error', {
    message: e.message,
    filename: e.filename,
    lineno: e.lineno,
    colno: e.colno
  });
});

/* ============================================
   CONSOLE MESSAGE
   ============================================ */
console.log('%c🍞 Viver de Padaria - Landing Page Loaded', 'color: #E18F27; font-size: 16px; font-weight: bold;');
console.log('%cVersion 1.0.0', 'color: #666; font-size: 12px;');
