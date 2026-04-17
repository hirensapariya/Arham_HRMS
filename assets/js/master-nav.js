/**
 * Injects the shared AHRM sidebar into #ahrmMasterNav and highlights the current route.
 * Load after Bootstrap (collapse markup). Requires #ahrmMasterNav in the DOM.
 */
(function () {
  var mount = document.getElementById("ahrmMasterNav");
  if (!mount) return;

  var html =
    '<div class="menu-group-title">HRMS Navigation</div>' +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuDashboard" aria-expanded="false">' +
    '<i class="menu-icon bi bi-speedometer2"></i><span class="menu-text">Dashboard</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuDashboard">' +
    '<a href="index.html" class="submenu-item">Master layout</a>' +
    '<a href="hr_dashboard.html" class="submenu-item">HR Dashboard</a>' +
    '<a href="employee_dashboard.html" class="submenu-item">Employee Dashboard</a>' +
    '<a href="hod_dashboard.html" class="submenu-item">HOD Dashboard</a>' +
    '<a href="#" class="submenu-item">Director Dashboard</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuOrganization" aria-expanded="false">' +
    '<i class="menu-icon bi bi-diagram-3"></i><span class="menu-text">Organization</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuOrganization">' +
    '<a href="company_management.html" class="submenu-item">Company</a>' +
    '<a href="branch_management.html" class="submenu-item">Branch</a>' +
    '<a href="department_management.html" class="submenu-item">Department</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuEmployee" aria-expanded="false">' +
    '<i class="menu-icon bi bi-people"></i><span class="menu-text">Employee Management</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuEmployee">' +
    '<a href="employee_list.html" class="submenu-item">Employee List</a>' +
    '<a href="add_employee.html" class="submenu-item">Add Employee</a>' +
    '<a href="#" class="submenu-item">Employee Profile</a>' +
    '<a href="#" class="submenu-item">Documents</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuComponents" aria-expanded="false">' +
    '<i class="menu-icon bi bi-palette"></i><span class="menu-text">UI Component Library</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuComponents">' +
    '<a href="components.html" class="submenu-item">Overview</a>' +
    '<a href="components.html#comp-inputs" class="submenu-item">Input fields</a>' +
    '<a href="components.html#comp-select" class="submenu-item">Select dropdown</a>' +
    '<a href="components.html#comp-multiselect" class="submenu-item">Multi-select</a>' +
    '<a href="components.html#comp-buttons" class="submenu-item">Buttons</a>' +
    '<a href="components.html#comp-cards" class="submenu-item">Cards</a>' +
    '<a href="components.html#comp-tables" class="submenu-item">Tables &amp; badges</a>' +
    '<a href="components.html#comp-upload" class="submenu-item">File upload</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuAttendance" aria-expanded="false">' +
    '<i class="menu-icon bi bi-calendar-check"></i><span class="menu-text">Attendance</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuAttendance">' +
    '<a href="attendance_dashboard.html" class="submenu-item">Attendance Dashboard</a>' +
    '<a href="daily_attendance.html" class="submenu-item">Daily Attendance</a>' +
    '<a href="monthly_attendance.html" class="submenu-item">Monthly Attendance</a>' +
    '<a href="attendance_regularization.html" class="submenu-item">Attendance Regularization</a>' +
    '<a href="bulk_attendance.html" class="submenu-item">Bulk Attendance</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuGeo" aria-expanded="false">' +
    '<i class="menu-icon bi bi-geo-alt"></i><span class="menu-text">Geo Location</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuGeo">' +
    '<a href="geo_location_management.html" class="submenu-item">Location List</a>' +
    '<a href="geo_location_management.html" class="submenu-item">Add Location</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuShift" aria-expanded="false">' +
    '<i class="menu-icon bi bi-clock-history"></i><span class="menu-text">Shift Management</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuShift">' +
    '<a href="shift_list.html" class="submenu-item">Shift List</a>' +
    '<a href="shift_rules.html" class="submenu-item">Shift Rules</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuHoliday" aria-expanded="false">' +
    '<i class="menu-icon bi bi-calendar-event"></i><span class="menu-text">Holiday Management</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuHoliday">' +
    '<a href="#" class="submenu-item">Holiday List</a>' +
    '<a href="#" class="submenu-item">Add Holiday</a>' +
    '<a href="#" class="submenu-item">Suspension Holiday</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuLeave" aria-expanded="false">' +
    '<i class="menu-icon bi bi-person-check"></i><span class="menu-text">Leave Management</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuLeave">' +
    '<a href="#" class="submenu-item">Leave Requests</a>' +
    '<a href="#" class="submenu-item">Apply Leave</a>' +
    '<a href="#" class="submenu-item">Leave Approval</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuPayroll" aria-expanded="false">' +
    '<i class="menu-icon bi bi-cash-coin"></i><span class="menu-text">Payroll</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuPayroll">' +
    '<a href="#" class="submenu-item">Salary Structure</a>' +
    '<a href="#" class="submenu-item">Payroll Processing</a>' +
    '<a href="#" class="submenu-item">Payslip</a>' +
    '<a href="#" class="submenu-item">Payroll Reports</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuReports" aria-expanded="false">' +
    '<i class="menu-icon bi bi-graph-up"></i><span class="menu-text">Reports</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuReports">' +
    '<a href="#" class="submenu-item">Attendance Reports</a>' +
    '<a href="#" class="submenu-item">Salary Reports</a>' +
    '<a href="#" class="submenu-item">Employee Reports</a>' +
    "</div>" +
    '<a href="#" class="menu-item" data-bs-toggle="collapse" data-bs-target="#menuSettings" aria-expanded="false">' +
    '<i class="menu-icon bi bi-gear"></i><span class="menu-text">Settings</span><i class="menu-arrow bi bi-chevron-right"></i></a>' +
    '<div class="collapse submenu" id="menuSettings">' +
    '<a href="#" class="submenu-item">Role &amp; Permission</a>' +
    '<a href="#" class="submenu-item">System Settings</a>' +
    "</div>";

  mount.innerHTML = html;

  function parseHref(href) {
    if (!href || href === "#" || href.charAt(0) === "#") return null;
    var parts = href.split("#");
    var file = (parts[0].replace(/\\/g, "/").split("/").pop() || "").toLowerCase();
    var h = (parts[1] || "").toLowerCase();
    return { file: file, hash: h };
  }

  function activateFromLocation() {
    var path = ((location.pathname || "").replace(/\\/g, "/").split("/").pop() || "index.html").toLowerCase();
    var locHash = (location.hash || "").replace(/^#/, "").toLowerCase();

    document.querySelectorAll("#ahrmMasterNav .menu-item").forEach(function (el) {
      el.classList.remove("active");
      if (el.getAttribute("data-bs-toggle") === "collapse") {
        el.setAttribute("aria-expanded", "false");
      }
    });
    document.querySelectorAll("#ahrmMasterNav .submenu-item").forEach(function (el) {
      el.classList.remove("active");
    });
    document.querySelectorAll("#ahrmMasterNav .collapse.submenu").forEach(function (panel) {
      panel.classList.remove("show");
    });

    var best = null;
    var bestScore = -1;

    mount.querySelectorAll("a.submenu-item[href]").forEach(function (a) {
      var raw = a.getAttribute("href");
      if (!raw || raw === "#") return;
      var p = parseHref(raw);
      if (!p || p.file !== path) return;
      var score = 0;
      if (p.hash && locHash && p.hash === locHash) score = 3;
      else if (!p.hash && !locHash) score = 2;
      if (score > bestScore) {
        bestScore = score;
        best = a;
      }
    });

    if (best && bestScore >= 2) {
      best.classList.add("active");
      var panel = best.closest(".collapse.submenu");
      if (panel && panel.id) {
        panel.classList.add("show");
        var trigger = document.querySelector('#ahrmMasterNav a.menu-item[data-bs-target="#' + panel.id + '"]');
        if (trigger) {
          trigger.classList.add("active");
          trigger.setAttribute("aria-expanded", "true");
        }
      }
    }
  }

  activateFromLocation();
  window.addEventListener("hashchange", activateFromLocation);
})();
