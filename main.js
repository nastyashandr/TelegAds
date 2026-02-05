$(function () {
  $("a[href^='#']").on("click", function (e) {
    // Проверяем, что это не пустая ссылка
    if ($(this).attr("href") !== "#") {
      e.preventDefault();
      var id = $(this).attr("href");

      // Проверяем, существует ли элемент с таким id
      if ($(id).length) {
        var top = $(id).offset().top;
        $("body,html").animate({ scrollTop: top }, 800);
      }
    }
  });

  $(".burger, .overlay, .header__adaptive a").on("click", function (e) {
    e.preventDefault();
    $(".header__adaptive").toggleClass("header__adaptive--open");
    $(".overlay").toggleClass("overlay--show");
  });

  $(".footer__nav-title").on("click", function (e) {
    $(this).toggleClass("active");
    $(this).next().slideToggle();
  });
});
