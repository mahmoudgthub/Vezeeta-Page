document.addEventListener("DOMContentLoaded", function () {
    // تشغيل الـ Tabs في محرك البحث
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // التعامل مع القوائم المنسدلة في محرك البحث
    const dropdownFields = document.querySelectorAll('.search-field.has-dropdown');
    dropdownFields.forEach(field => {
        field.addEventListener('click', function (e) {
            e.stopPropagation();
            dropdownFields.forEach(otherField => {
                if (otherField !== field) {
                    otherField.querySelector('.dropdown-options').classList.remove('show');
                }
            });
            const currentDropdown = this.querySelector('.dropdown-options');
            currentDropdown.classList.toggle('show');
        });
    });

    // اختيار عنصر من القائمة المنسدلة
    const optionItems = document.querySelectorAll('.dropdown-options li');
    optionItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.stopPropagation();
            const parentField = this.closest('.search-field');
            const valueDisplay = parentField.querySelector('.field-value');
            valueDisplay.textContent = this.textContent;
            valueDisplay.style.color = '#333333';
            this.closest('.dropdown-options').classList.remove('show');
        });
    });

    // إغلاق القوائم المنسدلة عند النقر في أي مكان آخر
    document.addEventListener('click', function () {
        document.querySelectorAll('.dropdown-options').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    });

    // إرسال بيانات البحث
    const searchForm = document.getElementById('search-form');
    if(searchForm) {
        searchForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const targetPage = "search-results.html";
            const specialty = document.getElementById('specialty-value').textContent;
            const governorate = document.getElementById('governorate-value').textContent;
            const area = document.getElementById('area-value').textContent;
            const doctorName = document.getElementById('doctor-input').value;

            const finalUrl = `${targetPage}?specialty=${encodeURIComponent(specialty)}&gov=${encodeURIComponent(governorate)}&area=${encodeURIComponent(area)}&search=${encodeURIComponent(doctorName)}`;
            window.location.href = finalUrl;
        });
    }

    // ==========================================
    // تهيئة سلايدر الأطباء الأكثر اختياراً (تم إضافته لإصلاح المشكلة)
    // ==========================================
    const doctorSwiper = new Swiper(".doctorSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: ".top-doctors .swiper-button-next",
            prevEl: ".top-doctors .swiper-button-prev",
        },
        breakpoints: {
            576: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            992: { slidesPerView: 4 }
        }
    });

    // ==========================================
    // تهيئة سلايدر التخصصات
    // ==========================================
    const specialitySwiper = new Swiper(".specialitySwiper", {
        slidesPerView: 4,
        slidesPerGroup: 4,
        spaceBetween: 25,
        loop: true,
        navigation: {
            nextEl: ".specialitySwiper .swiper-button-next",
            prevEl: ".specialitySwiper .swiper-button-prev",
        },
        breakpoints: {
            0: { slidesPerView: 1, slidesPerGroup: 1 },
            768: { slidesPerView: 2, slidesPerGroup: 2 },
            992: { slidesPerView: 4, slidesPerGroup: 4 }
        }
    });
});