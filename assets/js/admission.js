document.addEventListener('DOMContentLoaded', function() {
    // Form Navigation
    const formSections = document.querySelectorAll('.form-section');
    const steps = document.querySelectorAll('.step');
    let currentSection = 0;
  
    // Show first section by default
    showSection(currentSection);
  
    // Next button click handler
    document.querySelectorAll('.btn-next').forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const activeSection = document.querySelector('.form-section.active');
        
        if (validateCurrentSection(activeSection)) {
          activeSection.classList.remove('active');
          currentSection++;
          formSections[currentSection].classList.add('active');
          updateProgressSteps();
          updateNavigationButtons();
          formSections[currentSection].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  
    // Previous button click handler
    document.querySelectorAll('.btn-prev').forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        formSections[currentSection].classList.remove('active');
        currentSection--;
        formSections[currentSection].classList.add('active');
        updateProgressSteps();
        updateNavigationButtons();
      });
    });
  
    // File input change handler
    document.querySelectorAll('input[type="file"]').forEach(input => {
      input.addEventListener('change', function() {
        const fileName = this.files.length > 1 ? 
          `${this.files.length} files selected` : 
          this.files[0]?.name || 'No file chosen';
        
        const fileNameElement = this.closest('.file-upload').querySelector('.file-name');
        fileNameElement.textContent = fileName;
      });
    });
  
    // Form submission
    document.getElementById('pmciAdmissionForm').addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateCurrentSection(formSections[formSections.length - 1])) {
        alert('Application submitted successfully!');
        this.reset();
        currentSection = 0;
        showSection(currentSection);
        updateProgressSteps();
        updateNavigationButtons();
        document.querySelectorAll('.file-name').forEach(el => {
          el.textContent = 'No file chosen';
        });
      }
    });
  
    // Helper functions
    function showSection(index) {
      formSections.forEach((section, i) => {
        section.classList.toggle('active', i === index);
      });
      updateNavigationButtons();
    }
  
    function updateProgressSteps() {
      steps.forEach((step, index) => {
        if (index <= currentSection) {
          step.classList.add('active');
          step.classList.remove('inactive');
        } else {
          step.classList.add('inactive');
          step.classList.remove('active');
        }
      });
    }
  
    function updateNavigationButtons() {
      const prevButtons = document.querySelectorAll('.btn-prev');
      const nextButtons = document.querySelectorAll('.btn-next');
      const submitButton = document.querySelector('.btn-submit');
  
      // Previous buttons
      prevButtons.forEach(btn => {
        if (currentSection === 0) {
          btn.classList.add('inactive');
          btn.classList.remove('active');
        } else {
          btn.classList.add('active');
          btn.classList.remove('inactive');
        }
      });
  
      // Next buttons
      nextButtons.forEach(btn => {
        if (currentSection >= formSections.length - 1) {
          btn.classList.add('inactive');
          btn.classList.remove('active');
        } else {
          btn.classList.add('active');
          btn.classList.remove('inactive');
        }
      });
  
      // Submit button
      if (currentSection >= formSections.length - 1) {
        submitButton.classList.add('active');
        submitButton.classList.remove('inactive');
      } else {
        submitButton.classList.add('inactive');
        submitButton.classList.remove('active');
      }
    }
  
    function validateCurrentSection(section) {
      const requiredInputs = section.querySelectorAll('[required]');
      let isValid = true;
  
      requiredInputs.forEach(input => {
        if (input.type === 'file') return;
        
        if (!input.value.trim()) {
          input.style.borderColor = 'var(--secondary-color)';
          const label = input.closest('.form-group').querySelector('label');
          if (label) label.style.color = 'var(--secondary-color)';
          isValid = false;
          
          if (!isValid) {
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            input.focus();
          }
        } else {
          input.style.borderColor = '';
          const label = input.closest('.form-group').querySelector('label');
          if (label) label.style.color = '';
        }
      });
  
      // Checkbox validation
      const requiredCheckboxes = section.querySelectorAll('input[type="checkbox"][required]');
      requiredCheckboxes.forEach(checkbox => {
        if (!checkbox.checked) {
          const label = checkbox.closest('.checkbox-group').querySelector('label');
          if (label) label.style.color = 'var(--secondary-color)';
          isValid = false;
          
          if (!isValid) {
            checkbox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        } else {
          const label = checkbox.closest('.checkbox-group').querySelector('label');
          if (label) label.style.color = '';
        }
      });
  
      return isValid;
    }
  });