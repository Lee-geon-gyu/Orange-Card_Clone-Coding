console.clear();

// header)nav hover text mechanism //
function NavHover__init() {
  $(".top_section > .header > .nav_box > ul ul > li").hover(function () {
    $(this).parent().parent().toggleClass("hovered");
  });
}
// header)nav hover background and dropdown mechanism //
function HeaderBox__init() {
  $(document).ready(function () {
    const header = $(".top_section > .header");
    const hoverItems = "> .bg_container, > .nav_box > ul ul";

    header.mouseenter(function () {
      $(this).find(hoverItems).addClass("show").removeClass("hide");
    });

    header.mouseleave(function () {
      $(this).find(hoverItems).addClass("hide").removeClass("show");
    });
  });
}
// header)mobile menu mechanism //
function MenuBox__init() {
  const header = document.querySelector(".top_section > .header");
  const menuButton = header.querySelector(".menu_box");
  const navBox = header.querySelector(".nav_box");
  const closeButton = navBox.querySelector(".menu_close");
  const groupList = navBox.querySelector("ul");
  const groups = [...groupList.children];
  const mobile = window.matchMedia("(width < 768px)");
  const menuList = document.createElement("div");
  menuList.className = "menu_list";

  function selectGroup(index) {
    groups.forEach((group, groupIndex) => {
      const selected = groupIndex === index;
      group.classList.toggle("selected", selected);
      menuList.children[groupIndex].setAttribute("aria-pressed", selected);
    });
    groupList.scrollTop = 0;
  }

  groups.forEach((group, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = group.firstElementChild.textContent.trim();
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectGroup(index));
    menuList.append(button);
  });
  navBox.prepend(menuList);

  function setMenu(open) {
    header.classList.toggle("menu_animate", mobile.matches);
    header.classList.toggle("menu_open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.inert = open;
    if (open) selectGroup(-1);
  }

  function closeMenu() {
    setMenu(false);
    menuButton.focus({ preventScroll: true });
  }

  menuButton.addEventListener("click", () => {
    setMenu(true);
    closeButton.focus({ preventScroll: true });
  });

  closeButton.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("menu_open")) {
      closeMenu();
    }
  });

  mobile.addEventListener("change", (event) => {
    if (!event.matches) setMenu(false);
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

    function showTextLines(lines, interval = 300, delay = 0) {
      lines.forEach((line, index) => {
        setTimeout(
          () => {
            line.classList.add("visible");
          },
          delay + index * interval,
        );
      });
    }

    const titleLines = firstTextBox.querySelectorAll(".text_line");
    showTextLines(titleLines);
    showTextLines(
      firstButtonBox.querySelectorAll(".text_line"),
      100,
      titleLines.length * 300 + 500,
    );

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showTextLines(entry.target.querySelectorAll(".text_line"));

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
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 10,
    loop: true,
    breakpoints: {
      768: {
        slidesPerView: 1,
        centeredSlides: false,
        spaceBetween: 30,
      },
    },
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
        const total = this.slides.length;
        document.querySelector(".swiper-pagination-fraction").textContent =
          `${current} / ${total}`;
      },
    },
  });

  const playPauseBtn = document.querySelector(".swiper-play-pause");
  const playPauseIcon = playPauseBtn.querySelector("img");

  const playIconSrc =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABIBAMAAACnw650AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAbUExURUdwTBISEhYWFhMTExISEhMTExQUFBMTExISEm00mdcAAAAIdFJOUwDmGZRwv0Bdl1Zo8gAAAKZJREFUSMft1b0NwjAQhuFAAzXyAJ7Bo0QotUdgBStYurFR+AlJ4fveDgn56qd45ZydYejT53dzzAAdyk2js80RIAsE2YUgSwSp+CdS8S8k4t/Ij/8gN35FXvyKvPgvcuI3qB2/Rc34HWrF75DdCZoJGgEKILxGjUoG55TAiU/gAwewKjVqVDLYzAR2fAJXKoDLWaNGJYO3IOlHTEUvc7r2X0KfP5wHX5uOHHbAp9gAAAAASUVORK5CYII=";
  const pauseIconSrc = playPauseIcon.src;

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
MenuBox__init();
Observer__init();
pageSlide__init();
BottomDropUp__init();
BottomScrolled__init();
