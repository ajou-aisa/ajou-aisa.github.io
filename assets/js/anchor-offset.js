document.addEventListener("DOMContentLoaded", function () {
  const OFFSET_Y = 70; // ← Customize this value

  document.querySelectorAll("a[href^='#']").forEach(function (anchor) {
  // document.querySelectorAll("a.citation[href^='#']").forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const yOffset = -OFFSET_Y;
        const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({top:y, behavior:"instant"});
        history.pushState(null, null, `#${targetId}`);
      }
    });
  });
});
