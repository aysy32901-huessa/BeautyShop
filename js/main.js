// main.js

// ----------------------
// Buy Now popup
// ----------------------
const buyButtons = document.querySelectorAll('.buy-now');

buyButtons.forEach(button => {
  button.addEventListener('click', () => {
    showPopup('🎉 تمت عملية الشراء بنجاح!');
  });
});

// ----------------------
// Contact Form popup
// ----------------------
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.querySelector('.contact-form');

  if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showPopup('📩 تم إرسال الرسالة بنجاح!');
      contactForm.reset(); // تنظيف الفورم بعد الإرسال
    });
  }
});

// ----------------------
// دالة عامة لعرض popup
// ----------------------
function showPopup(message) {
  const popup = document.createElement('div');
  popup.classList.add('buy-popup');
  popup.textContent = message;

  // تصميم الصندوق
  Object.assign(popup.style, {
    position: 'fixed',
    top: '-50px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#000',
    padding: '15px 25px',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
    zIndex: '9999',
    opacity: '0',
    transition: '0.5s ease, top 0.5s ease'
  });

  document.body.appendChild(popup);

  // ظهور تدريجي
  setTimeout(() => {
    popup.style.top = '20px';
    popup.style.opacity = '1';
  }, 50);

  // اهتزاز خفيف طبيعي
  setTimeout(() => {
    popup.style.transform = 'translateX(-50%) rotate(-2deg)';
    setTimeout(() => {
      popup.style.transform = 'translateX(-50%) rotate(2deg)';
      setTimeout(() => {
        popup.style.transform = 'translateX(-50%) rotate(0deg)';
      }, 100);
    }, 100);
  }, 600);

  // اختفاء تدريجي بعد ثانيتين
  setTimeout(() => {
    popup.style.opacity = '0';
    popup.style.top = '-50px';
    setTimeout(() => popup.remove(), 500);
  }, 2000);
}



