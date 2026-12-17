(function () {
  var WA = "201006732194";

  // كل حبة ليها رسالة فيها الوزن والسعر، فالصنف يوصلنا كامل من أول ضغطة.
  document.querySelectorAll(".js-wa-beans").forEach(function (a) {
    var weight = a.getAttribute("data-weight");
    var price = a.getAttribute("data-price");
    var msg = weight
      ? "أهلاً حَبَّة، عايز " + weight + " حبة قهوة (" + price + " ج.م).\n" +
        "الدرجة: فاتح / وسط / غامق\n" +
        "هستلم من المحل ولا توصيل؟ "
      : "أهلاً حَبَّة، عايز أحجز حبة قهوة.\n" +
        "الوزن: 200 جرام / 500 جرام / 1 كيلو\n" +
        "الدرجة: فاتح / وسط / غامق\n" +
        "هستلم من المحل ولا توصيل؟ ";
    a.setAttribute("href", "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg));
  });
})();
