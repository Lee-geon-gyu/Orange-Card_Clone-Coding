console.clear();

// header)nav hover text mechanism //
function NavHover__init() {
  $(".top_section > .header > .nav_box > ul ul > li").hover(function () {
    $(this).parent().parent().toggleClass("hovered");
  });
}
// header)nav hover background mechanism //
function HeaderBox__init() {
  $(document).ready(function () {
    $(".top_section > .header").mouseenter(function () {
      $(this).find("> .bg_container").addClass("show").removeClass("hide");
    });

    $(".top_section > .header").mouseleave(function () {
      $(this).find("> .bg_container").addClass("hide").removeClass("show");
    });
  });
}
// header)nav hover dropdown keeping mechanism //
function NavDropdown__init() {
  $(document).ready(function () {
    $(".top_section > .header").mouseenter(function () {
      $(this).find("> .nav_box > ul ul").addClass("show").removeClass("hide");
    });

    $(".top_section > .header").mouseleave(function () {
      $(this).find("> .nav_box > ul ul").addClass("hide").removeClass("show");
    });
  });
}
// header)header color change mechanism //
function HeaderColor__init() {
  let $scrollPosition = $(window).scrollTop();

  if ($scrollPosition >= 1) {
    $(".top_section > .header").addClass("invert-color");
  } else {
    $(".top_section > .header").removeClass("invert-color");
  }
  console.log($scrollPosition);
}
// header)header color change mechanism management //
$(window).scroll(function () {
  HeaderColor__init();
});
// main)main opacity observer mechanism //
function Observer__init() {
  document.addEventListener("DOMContentLoaded", () => {
    const firstTextBox = document.querySelector(".title_text");
    const firstButtonBox = document.querySelector(".icon_container");

    const titleLines = firstTextBox.querySelectorAll(".text_line");
    titleLines.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add("visible");
      }, index * 300);
    });

    const delay = titleLines.length * 300 + 500;
    const buttonLines = firstButtonBox.querySelectorAll(".text_line");
    buttonLines.forEach((line, index) => {
      setTimeout(
        () => {
          line.classList.add("visible");
        },
        delay + index * 100,
      );
    });

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lines = entry.target.querySelectorAll(".text_line");

            lines.forEach((line, index) => {
              setTimeout(() => {
                line.classList.add("visible");
              }, index * 300);
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    // main)main opacity dropcount mechanism management //
    document.querySelectorAll(".scroll_reveal").forEach((section) => {
      if (section !== firstTextBox && section !== firstButtonBox) {
        observer.observe(section);
      }
    });
  });
}
// section_5)slide mechanism //
function pageSlide__init() {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      type: "progressbar",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    on: {
      slideChange: function () {
        const current = this.realIndex + 1;
        const total = this.slides.length - this.loopedSlides * 0;
        document.querySelector(".swiper-pagination-fraction").textContent =
          `${current} / ${total}`;
      },
    },
  });

  const playPauseBtn = document.querySelector(".swiper-play-pause");
  const playPauseIcon = playPauseBtn.querySelector("img");

  const playIconSrc =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABIBAMAAACnw650AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAbUExURUdwTBISEhYWFhMTExISEhMTExQUFBMTExISEm00mdcAAAAIdFJOUwDmGZRwv0Bdl1Zo8gAAAKZJREFUSMft1b0NwjAQhuFAAzXyAJ7Bo0QotUdgBStYurFR+AlJ4fveDgn56qd45ZydYejT53dzzAAdyk2js80RIAsE2YUgSwSp+CdS8S8k4t/Ij/8gN35FXvyKvPgvcuI3qB2/Rc34HWrF75DdCZoJGgEKILxGjUoG55TAiU/gAwewKjVqVDLYzAR2fAJXKoDLWaNGJYO3IOlHTEUvc7r2X0KfP5wHX5uOHHbAp9gAAAAASUVORK5CYII=";
  const pauseIconSrc =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABIAQMAAABvIyEEAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAGUExURUdwTB0gI7w34aIAAAABdFJOUwBA5thmAAAAGElEQVQoz2NgGJKA/X/j/wejLJqzhhwAANuNell3bYKaAAAAAElFTkSuQmCC";

  let isPlaying = true;

  playPauseBtn.addEventListener("click", () => {
    if (isPlaying) {
      swiper.autoplay.stop();
      playPauseIcon.src = playIconSrc;
      playPauseIcon.alt = "Play";
    } else {
      swiper.autoplay.start();
      playPauseIcon.src = pauseIconSrc;
      playPauseIcon.alt = "Pause";
    }
    isPlaying = !isPlaying;
  });
}
// bottom_section)page drop up mechanism //
function BottomDropUp__init() {
  const targetSelector = ".bottom_section > .end_box > .end_item > .end_item_6";
  const boxSelector = "> .end_tag_box";

  $(targetSelector).click(function (e) {
    e.stopPropagation();
    const $this = $(this);

    $this.find(boxSelector).toggleClass("drop");
  });

  $(document).click(function (e) {
    if (!$(e.target).closest(targetSelector).length) {
      $(targetSelector).find(boxSelector).removeClass("drop");
    }
  });
}
// bottom_section)page scroll mechanism //
function BottomScrolled__init() {
  $(document).ready(function () {
    const $list = $(".ally_entp_box");
    const $scrollUp = $(".scroll_up");
    const $scrollDown = $(".scroll_down");

    function updateArrows() {
      const scrollTop = $list.scrollTop();
      const scrollHeight = $list.prop("scrollHeight");
      const clientHeight = $list.innerHeight();

      if (scrollTop === 0) {
        $scrollUp.hide();
        $scrollDown.show();
      } else if (scrollTop + clientHeight >= scrollHeight) {
        $scrollUp.show();
        $scrollDown.hide();
      } else {
        $scrollUp.show();
        $scrollDown.show();
      }
    }

    updateArrows();

    $list.on("scroll", updateArrows);
  });
}
// Jquery effect movetools //
NavHover__init();
HeaderBox__init();
NavDropdown__init();
Observer__init();
pageSlide__init();
BottomDropUp__init();
BottomScrolled__init();
