document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const images = card.querySelectorAll('.card-images img');
    let currentImg = 0;

    const leftArrow = card.querySelector('.card-arrow.left');
    const rightArrow = card.querySelector('.card-arrow.right');

    // اظهار أول صورة فقط
    images.forEach((img, index) => {
      img.style.display = index === 0 ? 'block' : 'none';
    });

    rightArrow.addEventListener('click', () => {
      images[currentImg].style.display = 'none';
      currentImg = (currentImg + 1) % images.length;
      images[currentImg].style.display = 'block';
    });

    leftArrow.addEventListener('click', () => {
      images[currentImg].style.display = 'none';
      currentImg = (currentImg - 1 + images.length) % images.length;
      images[currentImg].style.display = 'block';
    });
  });
});
