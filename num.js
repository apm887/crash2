document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.getElementById('userPhone');
  if (phoneInput) {
    phoneInput.addEventListener('focus', function() {
      if (!this.value) {
        this.value = '+7 ';
      }
    });
    phoneInput.addEventListener('blur', function() {
      if (this.value === '+7 ') {
        this.value = '';
      }
    });
    phoneInput.addEventListener('input', function() {
      let digits = this.value.replace(/\D/g, ''); 
      if (digits.length === 0 || digits[0] !== '7') {
        digits = '7' + digits;
      }
      let formatted = '+7';
      if (digits.length > 1) {
        formatted += ' (' + digits.substring(1, 4);
      }
      if (digits.length > 4) {
        formatted += ') ' + digits.substring(4, 7);
      }
      if (digits.length > 7) {
        formatted += '-' + digits.substring(7, 9);
      }
      if (digits.length > 9) {
        formatted += '-' + digits.substring(9, 11);
      }
      this.value = formatted;
    });
    phoneInput.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && this.value.length <= 3) {
        e.preventDefault();
      }
    });
  }
});