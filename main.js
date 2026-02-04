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
});
