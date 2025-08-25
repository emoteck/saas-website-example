// Pricing toggle functionality
document.addEventListener('DOMContentLoaded', function() {
  const pricingToggle = document.querySelector('.pricing-toggle-switch');
  const monthlyPrices = document.querySelectorAll('.price-monthly');
  const yearlyPrices = document.querySelectorAll('.price-yearly');
  const monthlyText = document.querySelector('.pricing-toggle-text.monthly');
  const yearlyText = document.querySelector('.pricing-toggle-text.yearly');
  const monthlyBilled = document.querySelectorAll('.billed-monthly');
  const yearlyBilled = document.querySelectorAll('.billed-yearly');
  
  if (pricingToggle) {
    // Initialize pricing display
    updatePricingDisplay();
    
    // Toggle pricing on click
    pricingToggle.addEventListener('click', function() {
      this.classList.toggle('yearly');
      updatePricingDisplay();
    });
    
    // Update pricing display based on toggle state
    function updatePricingDisplay() {
      const isYearly = pricingToggle.classList.contains('yearly');
      
      // Update toggle text styling
      if (monthlyText && yearlyText) {
        if (isYearly) {
          monthlyText.classList.remove('active');
          yearlyText.classList.add('active');
        } else {
          monthlyText.classList.add('active');
          yearlyText.classList.remove('active');
        }
      }
      
      // Update price display
      if (monthlyPrices && yearlyPrices) {
        monthlyPrices.forEach(price => {
          price.style.display = isYearly ? 'none' : 'block';
        });
        
        yearlyPrices.forEach(price => {
          price.style.display = isYearly ? 'block' : 'none';
        });
      }
      
      // Update billing text
      if (monthlyBilled && yearlyBilled) {
        monthlyBilled.forEach(text => {
          text.style.display = isYearly ? 'none' : 'block';
        });
        
        yearlyBilled.forEach(text => {
          text.style.display = isYearly ? 'block' : 'none';
        });
      }
    }
  }
  
  // Add hover effect to pricing cards
  const pricingCards = document.querySelectorAll('.pricing-card');
  
  pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      if (!this.classList.contains('popular')) {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 16px 32px rgba(0, 0, 0, 0.1)';
      } else {
        this.style.transform = 'scale(1.05) translateY(-10px)';
        this.style.boxShadow = '0 24px 48px rgba(0, 0, 0, 0.15)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      if (!this.classList.contains('popular')) {
        this.style.transform = '';
        this.style.boxShadow = '';
      } else {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 16px 32px rgba(0, 0, 0, 0.1)';
      }
    });
  });
});