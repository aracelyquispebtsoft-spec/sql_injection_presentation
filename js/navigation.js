let currentSlide = 0;
const totalSlides = 12;

function updateSlide() {
    const container = document.getElementById('slidesContainer');
    container.style.transform = `translateX(-${currentSlide * 100}vw)`;
    
    // Update progress bar
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    
    // Update buttons
    document.getElementById('prevBtn').disabled = currentSlide === 0;
    document.getElementById('nextBtn').disabled = currentSlide === totalSlides - 1;
    
    // Update next button text
    if (currentSlide === totalSlides - 1) {
        document.getElementById('nextBtn').textContent = '✓ Fin';
    } else {
        document.getElementById('nextBtn').textContent = 'Siguiente →';
    }
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
    updateSlide();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') changeSlide(-1);
    if (e.key === 'ArrowRight') changeSlide(1);
    if (e.key === 'Home') {
        currentSlide = 0;
        updateSlide();
    }
    if (e.key === 'End') {
        currentSlide = totalSlides - 1;
        updateSlide();
    }
});

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left
        changeSlide(1);
    }
    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right
        changeSlide(-1);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateSlide();
});
