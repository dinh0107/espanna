$(function () {
  var $mobileNav = $("#mobile-nav");
  var $navLinks = $(".site-nav-link, .site-mobile-nav-link");
  var $siteHeader = $("#site-header");
  var $backToTop = $("#back-to-top");
  var activeNavHref = $navLinks.filter(".is-active").first().attr("href") || "";
  var isNavScrolling = false;
  var navScrollTicking = false;
  var navSections = [];

  $(".site-nav-link").each(function () {
    var href = $(this).attr("href");
    if (href && href.charAt(0) === "#") {
      var $section = $(href);
      if ($section.length) {
        navSections.push({ href: href, $section: $section });
      }
    }
  });

  function setActiveNav(href) {
    if (!href || href === activeNavHref) {
      return;
    }
    activeNavHref = href;
    $navLinks.removeClass("is-active");
    $navLinks.filter('[href="' + href + '"]').addClass("is-active");
  }

  function updateActiveNavOnScroll() {
    var scrollTop = $(window).scrollTop();
    $backToTop.toggleClass("is-visible", scrollTop > 300);

    if (isNavScrolling || !navSections.length) {
      return;
    }
    var headerH = $siteHeader.outerHeight() || 0;
    var activeHref = navSections[0].href;

    if (scrollTop + $(window).height() >= $(document).height() - 4) {
      activeHref = navSections[navSections.length - 1].href;
    } else {
      var triggerY = scrollTop + headerH + 80;
      for (var i = 0; i < navSections.length; i++) {
        if (navSections[i].$section.offset().top <= triggerY) {
          activeHref = navSections[i].href;
        }
      }
    }
    setActiveNav(activeHref);
  }

  $(window).on("scroll resize", function () {
    if (navScrollTicking) {
      return;
    }
    navScrollTicking = true;
    window.requestAnimationFrame(function () {
      navScrollTicking = false;
      updateActiveNavOnScroll();
    });
  });

  updateActiveNavOnScroll();

  var scrollRafId = null;

  function cancelSmoothScroll() {
    if (scrollRafId) {
      window.cancelAnimationFrame(scrollRafId);
      scrollRafId = null;
      isNavScrolling = false;
    }
  }

  $(window).on("wheel touchstart", cancelSmoothScroll);

  function smoothScrollTo(topPos, lockSpy) {
    cancelSmoothScroll();
    var startY = window.scrollY || window.pageYOffset || 0;
    var targetY = Math.max(0, Math.round(topPos));
    var diff = targetY - startY;
    if (Math.abs(diff) < 2) {
      return;
    }
    var duration = Math.min(1100, Math.max(600, Math.abs(diff) * 0.12));
    var startTime = null;
    if (lockSpy) {
      isNavScrolling = true;
    }
    function step(now) {
      if (startTime === null) {
        startTime = now;
      }
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = Math.sin((progress * Math.PI) / 2);
      window.scrollTo(0, Math.round(startY + diff * eased));
      if (progress < 1) {
        scrollRafId = window.requestAnimationFrame(step);
      } else {
        scrollRafId = null;
        isNavScrolling = false;
      }
    }
    scrollRafId = window.requestAnimationFrame(step);
  }

  function scrollToTarget($target, lockSpy) {
    if (!$target.length) {
      return;
    }
    var runScroll = function () {
      var headerH = $siteHeader.outerHeight() || 0;
      smoothScrollTo($target.offset().top - headerH, lockSpy);
    };
    if ($mobileNav.length && $mobileNav.hasClass("show") && window.bootstrap && window.bootstrap.Offcanvas) {
      var drawer = window.bootstrap.Offcanvas.getInstance($mobileNav[0]);
      if (drawer) {
        $mobileNav.one("hidden.bs.offcanvas", runScroll);
        drawer.hide();
        return;
      }
    }
    runScroll();
  }

  $navLinks.on("click", function (e) {
    var targetHref = $(this).attr("href");
    var $target = $(targetHref);

    if ($target.length) {
      e.preventDefault();
      setActiveNav(targetHref);
      scrollToTarget($target, true);
    }
  });

  $("#back-to-top").on("click", function (e) {
    e.preventDefault();
    smoothScrollTo(0, false);
  });

  $(".btn-espana[href^='#']").on("click", function (e) {
    var $target = $($(this).attr("href"));
    if ($target.length) {
      e.preventDefault();
      scrollToTarget($target, false);
    }
  });

  var $mobileSliders = $(".mobile-owl-slider");
  var mobileSliderMq = window.matchMedia("(max-width: 61.99875rem)");

  function syncMobileSliders() {
    if (!$mobileSliders.length || !$.fn.owlCarousel) {
      return;
    }
    $mobileSliders.each(function () {
      var $slider = $(this);
      var isOwl = $slider.hasClass("owl-loaded");
      if (mobileSliderMq.matches && !isOwl) {
        var mdItems = Number($slider.attr("data-mobile-items-md")) || 1;
        $slider.addClass("owl-carousel").owlCarousel({
          margin: 16,
          loop: false,
          nav: false,
          dots: true,
          smartSpeed: 350,
          responsive: {
            0: { items: 1 },
            768: { items: mdItems }
          }
        });
      } else if (!mobileSliderMq.matches && isOwl) {
        $slider.trigger("destroy.owl.carousel").removeClass("owl-carousel owl-loaded");
      }
    });
  }

  syncMobileSliders();
  $(window).on("resize", syncMobileSliders);

  var expItems = [
    {
      img: "image/exp-1.jpg",
      video: "video/video-1.mp4",
      name: "Thái Công",
      role: "KOL",
      quote: "Thái Công từng chia sẻ trải nghiệm thưởng thức đùi heo muối ESPAÑA Ibérico Limited Edition với sự ấn tượng đặc biệt về hương vị và chất lượng. Được ủ tự nhiên trong 60 tháng, giới hạn chỉ 499 chiếc mỗi năm trên toàn thế giới và có giá trị lên tới 112 triệu đồng, sản phẩm không chỉ là một tuyệt phẩm ẩm thực Tây Ban Nha mà còn là biểu tượng của sự tinh tế, sang trọng và phong cách sống thượng lưu",
      link: "https://www.facebook.com/"
    },
    {
      img: "image/exp-2.jpg",
      video: "video/video-2.mp4",
      name: "Huyền Lizzie",
      role: "KOL",
      quote: "Huyền Lizzie lựa chọn hộp quà đùi heo muối España cho những buổi sum họp ấm cúng và làm quà biếu Tết đẳng cấp. Sự kết hợp tinh tế giữa thịt muối thượng hạng, rượu vang Pháp và phụ kiện chuyên dụng mang đến trải nghiệm thưởng thức trọn vẹn ngay tại nhà.",
      link: "https://www.facebook.com/"
    },
    {
      img: "image/exp-3.jpg",
      embed: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1221292732894399&show_text=false&autoplay=true&t=0",
      name: "Lê Dương Bảo Lâm",
      role: "KOL",
      quote: "Lê Dương Bảo Lâm đặc biệt ấn tượng với hương vị đậm đà, béo bùi đặc trưng của đùi heo muối España Mini Jamón Curado và set salami chuẩn vị Tây Ban Nha — dễ dàng chuẩn bị cho mọi bữa tiệc gia đình và tiếp đãi bạn bè.",
      link: "https://www.facebook.com/reel/1221292732894399"
    },
    {
      img: "image/exp-4.jpg",
      embed: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F932073442620633&show_text=false&autoplay=true&t=0",
      name: "Khách mời España",
      role: "KOL",
      quote: "Hộp quà gỗ sang trọng cùng đùi heo muối España nguyên chiếc tạo điểm nhấn ấn tượng cho bàn tiệc cuối năm, cân bằng hài hòa giữa độ mặn dịu truyền thống và hậu vị thơm bùi đặc trưng của ẩm thực Địa Trung Hải.",
      link: "https://www.facebook.com/reel/932073442620633"
    },
    {
      img: "image/exp-5.jpg",
      embed: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1623343575748868&show_text=false&autoplay=true&t=0",
      name: "Quỳnh Châu",
      role: "KOL",
      quote: "Quỳnh Châu yêu thích sự chỉn chu từ thiết kế hộp quà đến từng lát thịt muối Ibérico mềm mượt tan chảy, mang đến món quà biếu tinh tế, sang trọng và giàu giá trị ẩm thực trong dịp lễ Tết.",
      link: "https://www.facebook.com/reel/1623343575748868"
    }
  ];

  var $expOwl = $("#exp-carousel");
  var $expQuoteCard = $(".exp-quote-card");
  var $expVideo = $('<video class="exp-featured-video" autoplay muted loop playsinline></video>');
  var $expEmbed = $('<iframe class="exp-featured-embed" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen tabindex="-1" aria-hidden="true"></iframe>');
  var currentExpIdx = -1;
  var expRenderToken = 0;
  var expAnimating = false;
  var expRefreshing = false;
  var expAnimTimer = null;
  var expQuoteTimer = null;

  function getRootFontSize() {
    return parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  }

  function getExpDesktopMargin() {
    return Math.round(1.3125 * getRootFontSize());
  }

  // Compute final active 9:16 dimensions upfront so Facebook embeds don't measure mid-transition
  function getExpActiveEmbedSize() {
    var activeRem = window.matchMedia("(min-width: 62rem)").matches ? 23.9375 : 16.5;
    var w = Math.round(activeRem * getRootFontSize());
    return { w: w, h: Math.round(w * 16 / 9) };
  }

  function unlockExpAnim() {
    expAnimating = false;
    if (expAnimTimer) {
      clearTimeout(expAnimTimer);
      expAnimTimer = null;
    }
  }

  function lockExpAnim() {
    expAnimating = true;
    if (expAnimTimer) {
      clearTimeout(expAnimTimer);
    }
    expAnimTimer = setTimeout(unlockExpAnim, 500);
  }

  function updateExpQuote(active, instant) {
    if (expQuoteTimer) {
      clearTimeout(expQuoteTimer);
      expQuoteTimer = null;
    }
    function applyText() {
      $("#exp-quote-text").text(active.quote);
      $("#exp-author-role").text(active.role);
      $("#exp-author-name").text(active.name);
      $("#exp-fb-link").attr("href", active.link);
    }
    if (instant) {
      $expQuoteCard.removeClass("is-switching");
      applyText();
      return;
    }
    $expQuoteCard.addClass("is-switching");
    expQuoteTimer = setTimeout(function () {
      applyText();
      $expQuoteCard.removeClass("is-switching");
      expQuoteTimer = null;
    }, 320);
  }

  function mountExpMedia($activeSlide, normalizedIdx) {
    var token = ++expRenderToken;
    var active = expItems[normalizedIdx];
    var label = active.name + " trải nghiệm đùi heo muối España";
    var videoEl = $expVideo.get(0);

    $expVideo.off(".expReady").removeClass("is-ready").detach();
    $expEmbed.off(".expReady").removeClass("is-ready").attr({ tabindex: "-1", "aria-hidden": "true" }).detach();

    if (active.embed) {
      if (videoEl) {
        videoEl.pause();
      }
      $expEmbed.appendTo($activeSlide);
      var size = getExpActiveEmbedSize();
      var embedSrc = active.embed + "&width=" + size.w + "&height=" + size.h;
      $expEmbed.one("load.expReady", function () {
        if (token === expRenderToken && $expEmbed.attr("src") === embedSrc) {
          $expEmbed.removeAttr("tabindex aria-hidden").addClass("is-ready");
        }
      }).attr({ src: embedSrc, title: label });
    } else {
      if ($expEmbed.attr("src") && $expEmbed.attr("src") !== "about:blank") {
        $expEmbed.attr("src", "about:blank");
      }
      $expVideo.appendTo($activeSlide);
      $expVideo.one("loadeddata.expReady playing.expReady", function () {
        if (token === expRenderToken) {
          $expVideo.addClass("is-ready");
        }
      }).attr({ src: active.video, "aria-label": label });
      if (videoEl) {
        videoEl.load();
        var playPromise = videoEl.play();
        if (playPromise && playPromise.catch) {
          playPromise.catch(function () {});
        }
      }
    }
  }

  function syncExpActiveSlide(owlIndex, relatedTarget, instant, mountMedia) {
    var $items = $expOwl.find(".owl-item");
    var $targetItem = $items.eq(owlIndex);
    var $activeSlide = $targetItem.find(".exp-slide");
    if (!$activeSlide.length) {
      return;
    }

    var alreadyActive = $activeSlide.hasClass("is-active");
    if (!alreadyActive) {
      if (instant) {
        $expOwl.addClass("is-resetting");
      }
      $expOwl.find(".exp-slide.is-active").not($activeSlide).removeClass("is-active");
      $activeSlide.addClass("is-active");
      if (instant) {
        $expOwl[0].offsetWidth;
        $expOwl.removeClass("is-resetting");
      }
    }

    var relIdx = relatedTarget ? relatedTarget.relative(owlIndex) : Number($activeSlide.attr("data-exp-index"));
    var normalizedIdx = (relIdx % expItems.length + expItems.length) % expItems.length;
    if (normalizedIdx !== currentExpIdx) {
      currentExpIdx = normalizedIdx;
      updateExpQuote(expItems[normalizedIdx], instant);
    }
    if (mountMedia && $activeSlide.has($expVideo).length + $activeSlide.has($expEmbed).length === 0) {
      mountExpMedia($activeSlide, normalizedIdx);
    }
  }

  if ($expOwl.length && $.fn.owlCarousel) {
    // Keep slides uniform & media detached during Owl refresh so _widths and clones stay clean
    $expOwl.on("refresh.owl.carousel", function (e) {
      expRefreshing = true;
      $expVideo.off(".expReady").removeClass("is-ready").detach();
      $expEmbed.off(".expReady").removeClass("is-ready").attr({ tabindex: "-1", "aria-hidden": "true" }).detach();
      $expOwl.addClass("is-resetting");
      $expOwl.find(".exp-slide.is-active").removeClass("is-active");
      if (e.relatedTarget && e.relatedTarget.options && e.relatedTarget.options.responsive && e.relatedTarget.options.responsive[992]) {
        e.relatedTarget.options.responsive[992].margin = getExpDesktopMargin();
      }
    });

    $expOwl.on("initialized.owl.carousel refreshed.owl.carousel", function (e) {
      expRefreshing = false;
      syncExpActiveSlide(e.item.index, e.relatedTarget, true, true);
      $expOwl.removeClass("is-resetting");
    });

    $expOwl.owlCarousel({
      loop: true,
      nav: false,
      dots: false,
      smartSpeed: 450,
      responsive: {
        0: { items: 1, autoWidth: false, margin: 12 },
        992: { autoWidth: true, margin: getExpDesktopMargin() }
      }
    });

    $expOwl.on("translate.owl.carousel", function (e) {
      if (expRefreshing) {
        return;
      }
      lockExpAnim();
      $expVideo.off(".expReady").removeClass("is-ready").detach();
      $expEmbed.off(".expReady").removeClass("is-ready").attr({ tabindex: "-1", "aria-hidden": "true" }).detach();
      if (e.item && typeof e.item.index === "number" && e.item.count) {
        syncExpActiveSlide(e.item.index, e.relatedTarget, false, false);
      }
    });

    $expOwl.on("translated.owl.carousel", function (e) {
      if (expRefreshing) {
        return;
      }
      unlockExpAnim();
      if (e.item && typeof e.item.index === "number" && e.item.count) {
        syncExpActiveSlide(e.item.index, e.relatedTarget, true, true);
      }
    });

    $expOwl.on("click", ".exp-slide", function (e) {
      if ($(this).hasClass("is-active") || expAnimating) {
        return;
      }
      e.preventDefault();
      lockExpAnim();
      var idx = Number($(this).attr("data-exp-index"));
      $expOwl.trigger("to.owl.carousel", [idx, 450]);
    });

    $("#exp-prev").on("click", function (e) {
      e.preventDefault();
      if (expAnimating) {
        return;
      }
      lockExpAnim();
      $expOwl.trigger("prev.owl.carousel");
    });

    $("#exp-next").on("click", function (e) {
      e.preventDefault();
      if (expAnimating) {
        return;
      }
      lockExpAnim();
      $expOwl.trigger("next.owl.carousel");
    });
  }

  $("#contact-product").on("change", function () {
    $(this).toggleClass("has-value", $(this).val() !== "");
  });

  $(document).ready(function () {
    // Khởi tạo EmailJS
    emailjs.init({
      publicKey: "D-bHvrtfyqEYyhHrT"
    });

    const $form = $("#contact-form");
    const $submitBtn = $form.find(".contact-submit");

    // Submit form
    $form.on("submit", async function (e) {
      e.preventDefault();

      const name = $.trim($("#contact-name").val());
      const phone = $.trim($("#contact-phone").val());

      const product = $("#contact-product");
      const contactMethod = $form.find('[name="contact_method"]:checked').val();
      const message = $.trim($("#contact-message").val());

      // Validate họ tên
      if (!name) {
        $.toast({
          icon: "error",
          position: "bottom-right",
          heading: "Vui lòng nhập họ và tên!"
        });

        $("#contact-name").trigger("focus");
        return;
      }

      // Validate số điện thoại
      if (!phone) {
        $.toast({
          icon: "error",
          position: "bottom-right",
          heading: "Vui lòng nhập số điện thoại!"
        });

        $("#contact-phone").trigger("focus");
        return;
      }

      const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
      const normalizedPhone = phone.replace(/[\s.-]/g, "");

      if (!phoneRegex.test(normalizedPhone)) {
        $.toast({
          icon: "error",
          position: "bottom-right",
          heading: "Số điện thoại không hợp lệ!"
        });

        $("#contact-phone").trigger("focus");
        return;
      }

      // Dữ liệu gửi EmailJS
      const templateParams = {
        full_name: name,
        phone: phone,
        product: product.find("option:selected").text(),
        contact_method: contactMethod || "",
        message: message
      };

      $submitBtn.prop("disabled", true);

      Swal.fire({
        title: "Đang gửi thông tin...",
        text: "Vui lòng chờ trong giây lát.",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => Swal.showLoading()
      });

      try {
        await emailjs.send(
            "service_z4cb0bt",
            "template_6mkmzde",
            templateParams
        );

        Swal.close();

        $form[0].reset();
        product.removeClass("has-value");

        $.toast({
          icon: "success",
          position: "bottom-right",
          heading: "Gửi thông tin thành công!"
        });

      } catch (error) {
        console.error("EmailJS Error:", error);

        Swal.close();

        $.toast({
          icon: "error",
          position: "bottom-right",
          heading: "Gửi thông tin thất bại!"
        });

      } finally {
        $submitBtn.prop("disabled", false);
      }
    });
  });



});


