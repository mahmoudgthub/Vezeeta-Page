const doctorSwiper = new Swiper(".doctorSwiper", {

    slidesPerView: 4,

    grid: {
        rows: 2,
        fill: "row"
    },

    spaceBetween: 20,

    navigation: {
        nextEl: ".doctorSwiper .swiper-button-next",
        prevEl: ".doctorSwiper .swiper-button-prev",
    },

    breakpoints:{
        0:{
            slidesPerView:1,
            grid:{rows:1}
        },
        576:{
            slidesPerView:2,
            grid:{rows:2}
        },
        992:{
            slidesPerView:3,
            grid:{rows:2}
        },
        1200:{
            slidesPerView:4,
            grid:{rows:2}
        }
    }

});


const specialitySwiper = new Swiper(".specialitySwiper", {

    slidesPerView:4,
    slidesPerGroup:4,
    spaceBetween:25,
    loop:true,

    navigation:{
        nextEl:".specialitySwiper .swiper-button-next",
        prevEl:".specialitySwiper .swiper-button-prev",
    },

    breakpoints:{
        0:{
            slidesPerView:1,
            slidesPerGroup:1
        },
        768:{
            slidesPerView:2,
            slidesPerGroup:2
        },
        992:{
            slidesPerView:4,
            slidesPerGroup:4
        }
    }

});