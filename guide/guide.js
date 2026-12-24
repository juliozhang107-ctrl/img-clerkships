// On phones the chapter menu starts closed.
(function () {
  var toc = document.querySelector(".g-toc details");
  if (toc && window.matchMedia("(max-width: 820px)").matches) toc.open = false;
})();
