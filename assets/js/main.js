(function ($) {
    "use strict";

    var $backToTop = $(".tp-back-to-top");
    $backToTop.hide();

    var windowOn = $(window);

    windowOn.on('load',function() {
      $("#loading").fadeOut(500);
    })

    // sticky js 
    windowOn.on('scroll', function () {
      var scroll = windowOn.scrollTop();
      if (scroll < 100) {
        $("#tp-header-sticky").removeClass("header-sticky");
      } else {
        $("#tp-header-sticky").addClass("header-sticky");
      }
    });

    windowOn.on('scroll', function() {
      if ($(this).scrollTop() > 100) {
        $backToTop.fadeIn();
        $(".tp-back-to-top").addClass('tp-back-to-top-open');
      } else {
        $backToTop.fadeOut();
        $(".tp-back-to-top").removeClass('tp-back-to-top-open');
      }
    });

    $backToTop.on('click', function(e) {
      $("html, body").animate({scrollTop: 0}, 500);
    });


    // mobile menu custo 
    let tpMenuHTML = $('.tp-mobile-menu-active > ul').clone();
    let tpOffcanvasMenu = $('.tp-offcanvas-menu > nav');

    tpOffcanvasMenu.append(tpMenuHTML);

    if($(tpOffcanvasMenu).find('.sub-menu').length != 0){
      $(tpOffcanvasMenu).find('.sub-menu').parent().append('<button class="tp-sidemenu-close"><i class="fas fa-chevron-right"></i></button>');
    }
    
    let tpSideMenuToggle = $('button.tp-sidemenu-close');

    $(tpSideMenuToggle).on('click',function(){
         $(this).siblings('.sub-menu').slideToggle();
         $(this).parent().toggleClass('active');
    });


    $('.tp-faq-button').on('click', function() {
          $('.tp-faq-item').removeClass('active');
          $(this).closest('.tp-faq-item').addClass('active');
    });


    // offcanvas 
    $(".tp-header-toogle").on('click',function(){
        $(".tp-offcanvas").addClass("tp-offcanvas-open");
        $(".tp-offcanvas-overlay").addClass("tp-offcanvas-overlay-open");
    });

    $(".tp-offcanvas-close-button,.tp-offcanvas-overlay").on('click',function(){
        $(".tp-offcanvas").removeClass("tp-offcanvas-open");
        $(".tp-offcanvas-overlay").removeClass("tp-offcanvas-overlay-open");
    });


    $(".tp-lang-toggle").on('click',function(){
        $(".tp-lang-submenu").slideToggle();
    });

    // data bg img 
    $("[data-bg-img]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-bg-img") + ")")
    })

    // data border color
    $("[data-border-color]").each(function () {
        $(this).css("border-color", $(this).attr("data-border-color"))
    })

    // data bg color
    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"))
    })

    // data bg color
    $("[data-color]").each(function () {
        $(this).css("color", $(this).attr("data-color"))
    })

    // data circle bar
    $("[data-circle-bar]").each(function () {
        $(this).css("background", $(this).attr("data-circle-bar"))
    })


    $('.popup-image').magnificPopup({
        type: 'image'
        // other options
    });

    $('.popup-video').magnificPopup({
        type: 'iframe'
        // other options
    });

    // tpcauses slider 
    var swiper = new Swiper(".tp-slider-active", {
        slidesPerView: 1,
        effect: "fade",
        navigation: {
            prevEl: ".tp-slider-arrow-prev",
            nextEl: ".tp-slider-arrow-next",
        },
    });

    // tpcauses slider 
    var swiper = new Swiper(".tpcauses-slider-active", {
        slidesPerView: 3,
        spaceBetween: 30,
        navigation: {
            prevEl: ".tp-arrow-prev",
            nextEl: ".tp-arrow-next",
        },
        breakpoints: {
            300: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
        },
    });

    // tpcauses slider 
    var swiper = new Swiper(".tp-gallery-slider-active", {
        slidesPerView: 5,
        spaceBetween: 12,
        breakpoints: {
            300: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 5,
            },
        },
    });

    // tpcauses slider 
    var swiper = new Swiper(".tpcharity-slider-active", {
        slidesPerView: 3,
        spaceBetween: 24,
        navigation: {
            prevEl: ".tp-arrow-prev",
            nextEl: ".tp-arrow-next",
        },
        breakpoints: {
            300: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
        },
    });

    // tpcauses slider 
    var swiper = new Swiper(".tptestimonal-slider-active", {
        slidesPerView: 1,
        spaceBetween: 0,
        navigation: {
            prevEl: ".tp-test-arrow-prev",
            nextEl: ".tp-test-arrow-next",
        },
    });

    // brand slider 
    var swiper = new Swiper(".tpbrand-slider-active", {
        slidesPerView: 6,
        spaceBetween: 24,
        breakpoints: {
            300: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 5,
            },
            1200: {
              slidesPerView: 6,
            },
        },
    });

    // tplpblog slider 
    var swiper = new Swiper(".tplpblog-slider-active", {
        slidesPerView: 3,
        spaceBetween: 24,
        breakpoints: {
            300: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
        },
    });


    // tptext slider 
    var swiper_text = new Swiper(".tpcauses-text-slider-active", {
        slidesPerView: 'auto',
        spaceBetween: 40,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 4000,
        allowTouchMove: false,
        autoplay: {
            delay: 1,
            disableOnInteraction: true,
        }
    });

    $('.tpcauses-text-slider-active').on('hover',function(){
        swiper_text.autoplay.stop();
      }, function(){
        swiper_text.autoplay.start();
    });


    // tplpblog slider 
    var swiper = new Swiper(".tplpblog-gallery-active", {
        slidesPerView: 1,
        spaceBetween: 0,
        navigation: {
            prevEl: ".tp-gallery-arrow-prev",
            nextEl: ".tp-gallery-arrow-next",
        },
    });

   if($('.wow').length) { 
    function wowAnimation() {
          var wow = new WOW({
              boxClass: 'wow',
              animateClass: 'animated',
              offset: 0,
              mobile: false,
              live: true
          });
          wow.init();
      }
      
      var windowOn = $(window);

      windowOn.on('load', function () {
        wowAnimation();
      }); 
  }



})(jQuery);