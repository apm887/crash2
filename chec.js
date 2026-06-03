document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('carForm');
  const vinInput = document.getElementById('vinNumber');
  const stsInput = document.getElementById('stsNumber');
  const stsDateInput = document.getElementById('stsDate');
  const brandInput = document.getElementById('carBrandModel');
  const phoneInput = document.getElementById('userPhone');
  const carInputs = [vinInput, stsInput, stsDateInput, brandInput, phoneInput];
  const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i;
  const stsRegex = /^[A-Z0-9А-Я]{2}\s[A-Z0-9А-Я]{2}\s\d{6}$/i;
  function validateCarData(input) {
    if (!input) return true;
    const formGroup = input.closest('.form-group');
    if (!formGroup) return true;
    
    let isValid = true;
    if (input.id === 'vinNumber') {
      isValid = vinRegex.test(input.value);
    } 
    else if (input.id === 'stsNumber') {
      isValid = stsRegex.test(input.value);
    } 
    else if (input.id === 'stsDate') {
      const selectedDate = new Date(input.value);
      const today = new Date();
      isValid = input.value !== '' && selectedDate <= today;
    }
    else if (input.id === 'carBrandModel') {
      isValid = input.value.trim().length >= 2;
    }
    else if (input.id === 'userPhone') {
      isValid = input.value.trim().length >= 10;
    }
    if (!isValid) {
      formGroup.classList.remove('valid');
      formGroup.classList.add('invalid');
    } else {
      formGroup.classList.remove('invalid');
      formGroup.classList.add('valid');
    }

    return isValid;
  }
  carInputs.forEach(input => {
    if (input) {
      input.addEventListener('blur', () => validateCarData(input));
      input.addEventListener('input', () => {
        // Убираем красную рамку сразу, как только пользователь начал вводить текст заново
        input.closest('.form-group').classList.remove('invalid');
      });
    }
  });
  if (vinInput) {
    vinInput.addEventListener('input', function() {
      this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });
  }
  if (stsInput) {
    stsInput.addEventListener('input', function() {
      let matrix = this.value.replace(/\s/g, '').toUpperCase(); 
      let formatted = '';
      if (matrix.length > 0) formatted += matrix.substring(0, 2);
      if (matrix.length > 2) formatted += ' ' + matrix.substring(2, 4);
      if (matrix.length > 4) formatted += ' ' + matrix.substring(4, 10);
      this.value = formatted;
    });
  }
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      let isFormValid = true;
      carInputs.forEach(input => {
        if (input) {
          const isValid = validateCarData(input);
          if (!isValid) isFormValid = false;
        }
      });

      if (isFormValid) {
        alert('Форма заполнена успешно. ожидайте звонка.');
        const allFiles = [];
        document.querySelectorAll('.imageInput').forEach(inp => {
          Array.from(inp.files).forEach(file => allFiles.push(file));
        });
        uploadMultipleImages(allFiles);
      } else {
        const firstInvalid = form.querySelector('.form-group.invalid');
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }
});