
/*=============================
    البيانات
==============================*/

const areas = {
    "القاهرة" : [
        "مدينة نصر",
        "المعادي",
        "التجمع",
        "حلوان",
        "الزمالك"
    ],
    "الجيزة" : [
        "الدقي",
        "المهندسين",
        "الهرم",
        "فيصل",
        "6 أكتوبر"
    ],
    "الإسكندرية" : [
        "سموحة",
        "سيدي جابر",
        "العجمي",
        "ميامي"
    ]
};


/*=============================
    التخصص
==============================*/

document.querySelectorAll(".speciality-item").forEach(item => {

    item.onclick = function(e){

        e.preventDefault();

        document.getElementById("specialityText").innerText =
        this.innerText;

    }

});


/*=============================
    التأمين
==============================*/

document.querySelectorAll(".insurance-item").forEach(item => {

    item.onclick = function(e){

        e.preventDefault();

        document.getElementById("insuranceText").innerText =
        this.innerText;

    }

});


/*=============================
    المحافظة والمنطقة
==============================*/

const govText=document.getElementById("govText");
const areaText=document.getElementById("areaText");
const areaList=document.getElementById("areaList");


document.querySelectorAll(".gov-item").forEach(item=>{

    item.onclick=function(e){

        e.preventDefault();

        let gov=this.innerText;

        govText.innerText=gov;

        areaText.innerText="اختر المنطقة";

        areaList.innerHTML="";

        areas[gov].forEach(area=>{

            areaList.innerHTML += `
            <li>
                <a href="#"
                   class="dropdown-item area-item">
                    ${area}
                </a>
            </li>
            `;

        });


        document.querySelectorAll(".area-item").forEach(item=>{

            item.onclick=function(e){

                e.preventDefault();

                areaText.innerText=this.innerText;

            }

        });

    }

});
document.querySelectorAll(".dropdown").forEach(drop => {

    drop.addEventListener("show.bs.dropdown", () => {

        drop.classList.add("show");

    });

    drop.addEventListener("hide.bs.dropdown", () => {

        drop.classList.remove("show");

    });

});





