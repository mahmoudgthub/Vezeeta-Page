const themeBtn = document.getElementById("themeBtn");

// تحميل آخر وضع
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");

    if(themeBtn){
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}

// تغيير الوضع
if(themeBtn){

    themeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("theme","dark");
            themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

        }else{

            localStorage.setItem("theme","light");
            themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

        }

    });

}