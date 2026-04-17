(function () {
  var body = document.body;
  var html = document.documentElement;
  var sidebar = document.getElementById("sidebar");
  var sidebarToggle = document.getElementById("sidebarToggle");
  var themeToggle = document.getElementById("themeToggle");
  if (!sidebar || !sidebarToggle || !themeToggle) return;

  sidebarToggle.addEventListener("click", function () {
    if (window.innerWidth < 992) body.classList.toggle("sidebar-open");
    else body.classList.toggle("sidebar-collapsed");
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) body.classList.remove("sidebar-open");
  });

  document.addEventListener("click", function (event) {
    var isMobile = window.innerWidth < 992;
    var clickedInsideSidebar = sidebar.contains(event.target);
    var clickedToggle = sidebarToggle.contains(event.target);
    if (isMobile && body.classList.contains("sidebar-open") && !clickedInsideSidebar && !clickedToggle) {
      body.classList.remove("sidebar-open");
    }
  });

  themeToggle.addEventListener("click", function () {
    var current = html.getAttribute("data-bs-theme") || "light";
    var next = current === "light" ? "dark" : "light";
    html.setAttribute("data-bs-theme", next);
    themeToggle.innerHTML = next === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  });
})();
