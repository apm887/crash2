document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('.imageInput');

  inputs.forEach(input => {
    input.addEventListener('change', function(e) {
      const files = e.target.files;
      if (!files || files.length === 0) return;
      const currentLk = this.closest('.lk, .lk2');
      const gallery = currentLk.querySelector('.gallery');
      const defaultPreview = currentLk.querySelector('.preview');
      if (gallery) gallery.innerHTML = ''; 
      if (defaultPreview) defaultPreview.style.display = 'none';
      Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) return; 
        const reader = new FileReader();
        reader.onload = function(event) {
          const previewItem = document.createElement('div');
          previewItem.className = 'preview-item';
          const img = document.createElement('img');
          img.src = event.target.result;
          previewItem.appendChild(img);
          if (gallery) gallery.appendChild(previewItem);
        };
        reader.readAsDataURL(file);
      });
      uploadMultipleImages(files);
    });
  });
});
async function uploadMultipleImages(files) {
    const formData = new FormData();
    for (let file of files) {
        formData.append('images[]', file);
    }
    try {
        const response = await fetch('/multi-upload', {method: 'POST', body: formData});
        if (!response.ok) throw new Error(`Статус сервера: ${response.status}`);
        const result = await response.json();
        console.log('Успешно отправлено:', result);
    } catch (error) {
        console.warn('Сервер не принял файлы:', error.message);
    }
}