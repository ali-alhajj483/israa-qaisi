document.addEventListener("scroll", () => {
  document.querySelectorAll(".fade-in").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
});


// script.js - Form Validation for Landing Page

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("orderForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();

    if (name === "") {
      alert("يرجى إدخال اسمك");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("يرجى إدخال بريد إلكتروني صحيح");
      return;
    }

    if (!/^[0-9]{8,15}$/.test(phone)) {
      alert("يرجى إدخال رقم هاتف صحيح (من 8 إلى 15 رقم)");
      return;
    }

    alert("تم إرسال النموذج بنجاح!");
    form.submit();
  });
});
