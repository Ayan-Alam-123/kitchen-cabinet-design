// ---------Shop Flooring By type-----
$(document).ready(function () {
  $(".shop-Flooring-type").slick({
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,

    prevArrow:
      '<button class="slick-prev custom-prev card-prev"><i class="fa-solid fa-chevron-left"></i></button>',
    nextArrow:
      '<button class="slick-next custom-next card-next"><i class="fa-solid fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3.5,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
// ------- Shop Flooring By Color-----
$(document).ready(function () {
  $(".shop-flooring-color").slick({
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,

    prevArrow:
      '<button class="slick-prev custom-prev card-prev"><i class="fa-solid fa-chevron-left"></i></button>',
    nextArrow:
      '<button class="slick-next custom-next card-next"><i class="fa-solid fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3.5,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
// ------------Shop Vinyl Flooring-------
$(document).ready(function () {
  $(".shop-Flooring-vinyl").slick({
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,

    prevArrow:
      '<button class="slick-prev custom-prev card-prev"><i class="fa-solid fa-chevron-left"></i></button>',
    nextArrow:
      '<button class="slick-next custom-next card-next"><i class="fa-solid fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3.5,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
// ------------------------------------
$(document).ready(function () {
  $(".multiple-items-card").slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,

    prevArrow:
      '<button class="slick-prev custom-prev card-prev"><i class="fa-solid fa-chevron-left"></i></button>',
    nextArrow:
      '<button class="slick-next custom-next card-next"><i class="fa-solid fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.9,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
// -----Finished Project Section Slider
$(document).ready(function () {
  $(".finish-project-card").slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,

    prevArrow:
      '<button class="slick-prev custom-prev card-prev"><i class="fa-solid fa-chevron-left"></i></button>',
    nextArrow:
      '<button class="slick-next custom-next card-next"><i class="fa-solid fa-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3.5,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.9,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
//-------Kitche Design FAQs----

const mBtn = document.querySelectorAll(".accordion-item");
mBtn.forEach((item) => {
  const myBtn = item.querySelector(".accordion-title");

  myBtn.addEventListener("click", (e) => {
    mBtn.forEach((addbtn) => {
      console.log(addbtn);
      if (addbtn != item) {
        addbtn.classList.remove("active");
      }
    });
    item.classList.toggle("active");
  });
});
