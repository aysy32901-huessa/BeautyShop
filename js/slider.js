// slider.js
// وظيفة: تحريك السلايدر تلقائيًا وإضافة الأسهم والدواير

const slides = document.querySelectorAll('.slide'); // كل الصور
const dots = document.querySelectorAll('.dot'); // الدواير
const prev = document.querySelector('.slider-arrow.left'); // سهم يسار
const next = document.querySelector('.slider-arrow.right'); // سهم يمين
let current = 0;

// تحديث السلايدر والدواير
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        dots[i].classList.toggle('active', i === index);
    });
    current = index;
}

// الأسهم
prev.addEventListener('click', () => {
    showSlide((current - 1 + slides.length) % slides.length);
});
next.addEventListener('click', () => {
    showSlide((current + 1) % slides.length);
});

// الدواير
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        showSlide(Number(dot.dataset.index));
    });
});

// السلايدر يتحرك تلقائي كل 5 ثواني
setInterval(() => {
    showSlide((current + 1) % slides.length);
}, 5000);


// slider.js أو main.js حسب تنظيمك
const slideButtons = document.querySelectorAll('.slide-btn');

slideButtons.forEach(button => {
  button.addEventListener('click', () => {
    // تحويل المستخدم لصفحة المنتجات
    window.location.href = 'products.html';
  });
});
