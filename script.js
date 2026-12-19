(function () {
  var WA = window.__RIMZO_WA || "201000000000"; /* __RIMZO_WA: من لوحة الإدارة */
  var picked = { roast: "", grind: "" };
  var hint = document.getElementById("opts-hint");
  var hintText = hint ? hint.textContent : "";

  document.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      var g = c.getAttribute("data-group");
      picked[g] = c.getAttribute("data-value");
      document.querySelectorAll('.chip[data-group="' + g + '"]').forEach(function (o) {
        o.setAttribute("aria-pressed", o === c ? "true" : "false");
      });
      if (hint && picked.roast && picked.grind) {
        hint.classList.remove("is-error");
        hint.textContent = "الدرجة: " + picked.roast + " · الطحن: " + picked.grind;
      }
      document.querySelectorAll(".js-wa-beans").forEach(function (a) {
        a.setAttribute("href", buildHref(a));
      });
    });
  });

  function buildHref(a) {
    var weight = a.getAttribute("data-weight");
    var price = a.getAttribute("data-price");
    var roast = picked.roast || "لسه ما اخترتهاش";
    var grind = picked.grind || "لسه ما اخترتهوش";
    var msg = weight
      ? "أهلاً حَبَّة، عايز " + weight + " حبة قهوة (" + price + " ج.م).\n"
      : "أهلاً حَبَّة، عايز أطلب بن محمص.\nالوزن: 200 جرام / 500 جرام / 1 كيلو\n";
    msg += "الدرجة: " + roast + "\nالطحن: " + grind + "\n" +
           "هستلم من المحل ولا توصيل؟ ";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }

  document.querySelectorAll(".js-wa-beans").forEach(function (a) {
    a.setAttribute("href", buildHref(a));
    a.addEventListener("click", function (e) {
      if (picked.roast && picked.grind) return;
      e.preventDefault();
      if (hint) {
        hint.classList.add("is-error");
        hint.textContent = "اختار الدرجة والطحن الأول، وبعدين دوس على الوزن.";
        hint.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    });
  });
})();
