document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    function showSlide(index) {
        slides[currentIndex].classList.remove('active');
        currentIndex = index;
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }
        if (currentIndex < 0) {
            currentIndex = slides.length - 1;
        }
        slides[currentIndex].classList.add('active');
    }
    nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
    });
    prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
    });
});