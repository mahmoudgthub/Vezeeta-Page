/*=============================
    تفعيل إظهار وإخفاء القوائم الجانبية (حدد بحثك)
==============================*/
const filterBoxes = document.querySelectorAll(".filter-box");

filterBoxes.forEach(box => {
    const title = box.querySelector(".filter-title");
    const content = box.querySelector(".filter-content");
    const arrow = box.querySelector(".arrow");

    if (title) {
        title.addEventListener("click", () => {
            content.classList.toggle("active");
            arrow.classList.toggle("rotate");
        });
    }
});

/*=============================
    البيانات (المحافظات والمناطق)
==============================*/
const areas = {
    "القاهرة": [
        "مدينة نصر", "المعادي", "التجمع", "حلوان", "الزمالك"
    ],
    "الجيزة": [
        "الدقي", "المهندسين", "الهرم", "فيصل", "6 أكتوبر"
    ],
    "الإسكندرية": [
        "سموحة", "سيدي جابر", "العجمي", "ميامي"
    ]
};

/*=============================
    تحديث نصوص البحث المستدلة (التخصص والتأمين)
==============================*/
const updateDropdownText = (selector, targetId) => {
    document.querySelectorAll(selector).forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById(targetId).innerText = this.innerText;
        });
    });
};

updateDropdownText(".speciality-item", "specialityText");
updateDropdownText(".insurance-item", "insuranceText");

/*=============================
    اختيار المحافظة والمنطقة المعتمدة عليها
==============================*/
const govText = document.getElementById("govText");
const areaText = document.getElementById("areaText");
const areaList = document.getElementById("areaList");

document.querySelectorAll(".gov-item").forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        let gov = this.innerText;
        govText.innerText = gov;
        areaText.innerText = "اختر المنطقة"; // إعادة التعيين
        areaList.innerHTML = ""; // تفريغ القائمة
        
        // بناء قائمة المناطق بناءً على المحافظة
        areas[gov].forEach(area => {
            areaList.innerHTML += `
            <li>
                <a href="#" class="dropdown-item area-item">${area}</a>
            </li>`;
        });

        // تفعيل النقر على المناطق الجديدة
        document.querySelectorAll(".area-item").forEach(areaItem => {
            areaItem.addEventListener('click', function(e) {
                e.preventDefault();
                areaText.innerText = this.innerText;
            });
        });
    });
});

/*=============================
    إضافة كلاس show لتحريك الأسهم في الـ Dropdown
==============================*/
document.querySelectorAll(".dropdown").forEach(drop => {
    drop.addEventListener("show.bs.dropdown", () => {
        drop.classList.add("show");
    });
    drop.addEventListener("hide.bs.dropdown", () => {
        drop.classList.remove("show");
    });
});