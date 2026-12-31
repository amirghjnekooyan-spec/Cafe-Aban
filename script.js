
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. فعال شدن لینک های منوی سایت
    // ==========================================

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    // ==========================================
    // 2. گالری تصاویر و لایت باکس
    // ==========================================

    const galleryImages = document.querySelectorAll(
        ".gallery-grid .card img"
    );

    const lightbox = document.getElementById("lightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const lightboxClose = document.getElementById("lightboxClose");


    galleryImages.forEach(image => {

        image.addEventListener("click", function () {

            if (!lightbox || !lightboxImage) return;

            lightboxImage.src = this.src;

            lightboxImage.alt = this.alt;

            lightbox.hidden = false;

        });

    });


    function closeLightbox() {

        if (!lightbox || !lightboxImage) return;

        lightbox.hidden = true;

        lightboxImage.src = "";

    }


    if (lightboxClose) {

        lightboxClose.addEventListener("click", closeLightbox);

    }


    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }


    // ==========================================
    // 3. بستن لایت باکس با کلید Escape
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            lightbox &&
            !lightbox.hidden
        ) {

            closeLightbox();

        }

    });


    // ==========================================
    // 4. اسکرول نرم بین بخش های سایت
    // ==========================================

    const allLinks = document.querySelectorAll('a[href^="#"]');

    allLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // ==========================================
    // 5. دکمه بازگشت به بالای صفحه
    // ==========================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==========================================
    // 6. فیلتر محصولات منو
    // ==========================================

    const filterButtons = document.querySelectorAll(".filter-btn");

    const menuCards = document.querySelectorAll(".menu-card");


    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            const selectedCategory = this.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");


            menuCards.forEach(card => {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === cardCategory
                ) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });


    // ==========================================
    // 7. منوی موبایل
    // ==========================================

    const menuToggle = document.querySelector(".menu-toggle");

    const navMenu = document.querySelector(".nav-menu");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });


        navLinks.forEach(link => {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });


        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // ==========================================
    // 8. فرم رزرو میز
    // ==========================================

    const reservationForm = document.getElementById("reservationForm");

    const dateSelect = document.getElementById("reserve-date");

    const timeSelect = document.getElementById("reserve-time");


    // تبدیل اعداد فارسی و عربی به انگلیسی

    function convertToEnglishNumbers(value) {

        const persianNumbers = "۰۱۲۳۴۵۶۷۸۹";

        const arabicNumbers = "٠١٢٣٤٥٦٧٨٩";

        return value.replace(/[۰-۹٠-٩]/g, function (number) {

            let index = persianNumbers.indexOf(number);

            if (index === -1) {
                index = arabicNumbers.indexOf(number);
            }

            return index;

        });

    }


    // ساخت تاریخ های قابل رزرو

    if (dateSelect) {

        const today = new Date();

        for (let i = 0; i < 14; i++) {

            const date = new Date(today);

            date.setDate(today.getDate() + i);

            const year = date.getFullYear();

            const month = String(date.getMonth() + 1).padStart(2, "0");

            const day = String(date.getDate()).padStart(2, "0");

            const dateValue = `${year}-${month}-${day}`;

            const dateText = date.toLocaleDateString("fa-IR");

            const option = document.createElement("option");

            option.value = dateValue;

            option.textContent = dateText;

            dateSelect.appendChild(option);

        }

    }


    // ساخت ساعت های رزرو

    if (timeSelect) {

        for (let hour = 9; hour <= 23; hour++) {

            const option = document.createElement("option");

            option.value = `${String(hour).padStart(2, "0")}:00`;

            option.textContent = `${hour}:00`;

            timeSelect.appendChild(option);

        }

    }


    // بررسی و ارسال فرم رزرو

    if (reservationForm) {

        reservationForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const name = document.getElementById("full-name").value.trim();

            const phone = convertToEnglishNumbers(
                document.getElementById("phone").value.trim()
            );

            const date = dateSelect ? dateSelect.value : "";

            const time = timeSelect ? timeSelect.value : "";

            const guests = document.getElementById("guests").value;


            if (name.length < 3) {

                alert("لطفاً نام خود را به درستی وارد کنید.");

                return;

            }


            if (!/^09\d{9}$/.test(phone)) {

                alert("شماره موبایل وارد شده معتبر نیست.");

                return;

            }


            if (!date || !time || !guests) {

                alert("لطفاً تمام اطلاعات رزرو را تکمیل کنید.");

                return;

            }


            alert(

                "درخواست رزرو شما ثبت شد!\n\n" +

                "نام: " + name + "\n" +

                "شماره تماس: " + phone + "\n" +

                "تاریخ: " + date + "\n" +

                "ساعت: " + time + "\n" +

                "تعداد نفرات: " + guests

            );


            reservationForm.reset();

        });

    }

});
