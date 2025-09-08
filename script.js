document.querySelectorAll('.products .product').forEach((el, idx) => {
  const btn = el.querySelector('.buy-btn');
  const id = idx + 1; // ترتيب المنتج => id
  if (btn) {
    btn.addEventListener('click', () => {
      window.location.href = `product.html?id=${id}`;
    });
  }
});
function openModal(section) {
  let modal = document.getElementById("modal");
  let body = document.getElementById("modal-body");

  if (section === "apps") {
    body.innerHTML = "<h3>📱 التطبيقات</h3><p>تطبيق iOS - تطبيق Android - نسخة PWA.</p>";
  } 
  else if (section === "support") {
    body.innerHTML = "<h3>💬 الدعم</h3><p>للتواصل: mahmoud37medo@gmail.com<br>واتساب: +201019639296</p>";
  } 
  else if (section === "policy") {
    body.innerHTML = "<h3>📜 سياسة الاستخدام</h3><p>باستخدامك للموقع فإنك توافق على الشروط والأحكام.</p>";
  } 
  else if (section === "dev") {
  body.innerHTML = `
    <h3>👨‍💻 مطور الموقع</h3>
    <p>تم تطوير الموقع بواسطة 
      <a href="https://www.instagram.com/youseph_wa7eed/?next=%2F" target="_blank" class="dev-link">YOUSEF WAHEED</a>
    </p>`;
}


  modal.style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
let btn = document.getElementById("menuBtn");
let sideMenu = document.getElementById("sideMenu");

btn.addEventListener("click", function() {
  sideMenu.classList.toggle("active");
});
