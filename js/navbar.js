// navbar.js
// وظيفة: إنشاء ناف بار ديناميكي وإضافته في كل صفحة

// تحديد الـ body
const body = document.body;

// إنشاء عنصر الناف بار
const navbar = document.createElement('nav');
navbar.classList.add('navbar');

// إضافة محتوى HTML للناف بار
navbar.innerHTML = `
  <div class="logo">EA Shop</div>

  <ul class="nav-links">
    <li><a href="index.html">الرئيسية</a></li>
    <li><a href="products.html">المنتجات</a></li>
    <li><a href="about.html">من نحن</a></li>
    <li><a href="contact.html">اتصل بنا</a></li>
  </ul>

  <!-- أيقونة العربة -->
  <div class="cart-icon">
      <i class="fa-solid fa-cart-shopping"></i>
  </div>
`;

// إضافة الناف بار في أول الـ body
body.prepend(navbar);


const links = navbar.querySelectorAll("a");
links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});
