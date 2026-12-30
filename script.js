
// دریافت تمام گزینه های منوی سایت

const menuLinks = document.querySelectorAll(".nav-menu a");

// بررسی تمام گزینه های منو

menuLinks.forEach(function(link) {

    // گوش دادن به کلیک کاربر

    link.addEventListener("click", function() {

        // حذف رنگ فعال از تمام گزینه ها

        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // فعال کردن گزینه انتخاب شده

        this.classList.add("active");

    });

});

// انتخاب تمام تصاویر گالری
const galleryImages = document.querySelectorAll(".gallery-grid .card img");

// انتخاب پنجره نمایش تصویر بزرگ
const lightbox = document.getElementById("lightbox");

// انتخاب تصویر داخل پنجره
const lightboxImage = document.getElementById("lightboxImage");

// انتخاب دکمه بستن
const lightboxClose = document.getElementById("lightboxClose");

// باز کردن تصویر با کلیک روی آن
galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightboxImage.src = image.src;

        lightbox.style.display = "flex";

    });

});

// بستن تصویر با کلیک روی دکمه ضربدر

lightboxClose.addEventListener("click", function() {

    lightbox.style.display = "none";

});

// بستن تصویر با کلیک روی فضای تیره

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// بستن تصویر با کلید Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        lightbox.style.display = "none";

    }

});

// انتخاب تمام لینک های داخلی سایت

const scrollLinks = document.querySelectorAll('a[href^="#"]');

// بررسی لینک ها

scrollLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        // جلوگیری از اجرای لینک خالی

        if (targetId === "#") {
            return;
        }

        // پیدا کردن بخش مقصد

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            // حرکت نرم به بخش موردنظر

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// انتخاب دکمه بازگشت به بالا

const backToTop = document.querySelector(".back-to-top");

// بررسی کلیک روی دکمه

backToTop.addEventListener("click", function(event) {

    event.preventDefault();

    // حرکت نرم به ابتدای صفحه

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// انتخاب دکمه های دسته بندی منو

const filterButtons = document.querySelectorAll(".filter-btn");

// انتخاب تمام کارت های محصولات

const menuCards = document.querySelectorAll(".menu-card");

// بررسی کلیک روی دکمه های دسته بندی

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // دریافت دسته بندی انتخاب شده

        const selectedCategory = this.dataset.filter;

        // حذف کلاس فعال از تمام دکمه ها

        filterButtons.forEach(function(item) {

            item.classList.remove("active");

        });

        // فعال کردن دکمه انتخاب شده

        this.classList.add("active");

        // بررسی تمام محصولات

        menuCards.forEach(function(card) {

            // دریافت دسته بندی محصول

            const productCategory = card.dataset.category;

            // نمایش همه محصولات

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {

                card.style.display = "";

            } else {

                // مخفی کردن محصولات نامرتبط

                card.style.display = "none";

            }

        });

    });

});

// منوی موبایل
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// باز و بسته کردن منو با کلیک روی همبرگری
menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    // تغییر وضعیت دسترسی منو
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// بستن منو بعد از کلیک روی لینک‌ها
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// فرم رزرو میز کافه آبان

const reservationForm = document.querySelector(".reservation-form form");

const dateSelect = document.querySelector("#reserve-date");
const timeSelect = document.querySelector("#reserve-time");

// اضافه کردن تاریخ‌های قابل رزرو
for (let i = 0; i < 14; i++) {

    const date = new Date();

    date.setDate(date.getDate() + i);

    const dateValue = date.toISOString().split("T")[0];

    const dateText = date.toLocaleDateString("fa-IR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const option = document.createElement("option");

    option.value = dateValue;
    option.textContent = dateText;

    dateSelect.appendChild(option);

}

// اضافه کردن ساعت‌های رزرو
for (let hour = 9; hour <= 23; hour++) {

    const option = document.createElement("option");

    const time = String(hour).padStart(2, "0") + ":00";

    option.value = time;
    option.textContent = hour.toLocaleString("fa-IR") + ":۰۰";

    timeSelect.appendChild(option);

}


// بررسی اطلاعات فرم هنگام ثبت
reservationForm.addEventListener("submit", function(event) {

    // جلوگیری از ارسال واقعی فرم
    event.preventDefault();

    const fullName = document.querySelector("#full-name").value.trim();

    const phone = document.querySelector("#phone").value.trim();

    const reserveDate = dateSelect.value;

    const reserveTime = timeSelect.value;

    const guests = document.querySelector("#guests").value;


    // تبدیل اعداد فارسی و عربی به انگلیسی
    const englishPhone = phone
        .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
        .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));


    // بررسی نام
    if (fullName.length < 3) {

        alert("لطفاً نام و نام خانوادگی خود را وارد کنید.");

        return;

    }

    // بررسی شماره موبایل
    if (!/^09\d{9}$/.test(englishPhone)) {

        alert("لطفاً شماره موبایل معتبر وارد کنید.");

        return;

    }

    // بررسی تاریخ، ساعت و تعداد نفرات
    if (!reserveDate || !reserveTime || !guests) {

        alert("لطفاً تاریخ، ساعت و تعداد نفرات را انتخاب کنید.");

        return;

    }

    // نمایش پیام موفقیت
    alert("درخواست رزرو شما با موفقیت ثبت شد! ☕");

    reservationForm.reset();

});