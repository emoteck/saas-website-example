// Footer functionality
document.addEventListener('DOMContentLoaded', function() {
  // Footer navigation toggle for mobile
  const footerNavs = document.querySelectorAll('.footer-nav');
  
  footerNavs.forEach(nav => {
    const title = nav.querySelector('.footer-nav-title');
    const toggle = nav.querySelector('.footer-nav-toggle');
    
    if (toggle) {
      toggle.addEventListener('click', function() {
        nav.classList.toggle('active');
      });
    }
    
    // Also make the title clickable on mobile
    if (title && window.innerWidth <= 768) {
      title.addEventListener('click', function(e) {
        // Only toggle if the click wasn't on the toggle button itself
        if (e.target !== toggle && !toggle.contains(e.target)) {
          nav.classList.toggle('active');
        }
      });
    }
  });
  
  // Newsletter form submission
  const newsletterForm = document.querySelector('.footer-newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = this.querySelector('.footer-newsletter-input');
      const email = emailInput.value.trim();
      
      if (validateEmail(email)) {
        // Show success message
        showNewsletterMessage('Thank you for subscribing!', 'success');
        emailInput.value = '';
      } else {
        // Show error message
        showNewsletterMessage('Please enter a valid email address.', 'error');
      }
    });
  }
  
  // Validate email format
  function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
  
  // Show newsletter message
  function showNewsletterMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.newsletter-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `newsletter-message ${type}`;
    messageElement.textContent = message;
    
    // Style the message
    messageElement.style.marginTop = '0.5rem';
    messageElement.style.fontSize = '0.875rem';
    messageElement.style.fontWeight = '500';
    
    if (type === 'success') {
      messageElement.style.color = 'var(--accent-teal)';
    } else {
      messageElement.style.color = '#ef4444';
    }
    
    // Add message to the DOM
    const newsletterForm = document.querySelector('.footer-newsletter-form');
    newsletterForm.parentNode.insertBefore(messageElement, newsletterForm.nextSibling);
    
    // Remove message after 5 seconds
    setTimeout(() => {
      messageElement.remove();
    }, 5000);
  }
  
  // Current year for copyright
  const yearElement = document.querySelector('.current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});