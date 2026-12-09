/**
 * Shared site layout: top bar, header/navigation and footer.
 *
 * This is the single place to edit the site's menu, contact info, social
 * links and footer. Each page includes this script where the markup should
 * appear, naming the part with a data-part attribute:
 *
 *   <script src="/assets/js/layout.js" data-part="header"></script>
 *   ...
 *   <script src="/assets/js/layout.js" data-part="footer"></script>
 *
 * The script inserts the markup in its own place and then removes itself, so
 * the resulting page is the same as if the markup had been written inline.
 * It must load synchronously (no async/defer) and before /assets/js/main.js.
 *
 * The current page's menu link is highlighted automatically from the URL.
 */
(function () {
  "use strict";

  // ======= Navigation menu =======
  // To hide a menu item without deleting it, add `hidden: true`.
  var MENU = [
    { label: "Home", href: "/", id: "lnkHome" },
    { label: "Hire", href: "/hire", id: "lnkHire" },
    { label: "Lessons", href: "/lessons", id: "lnkLessons" },
    {
      label: "About",
      children: [
        { label: "Roster", href: "/roster" },
        { label: "Competitions", href: "/competitions" },
        { label: "History", href: "/history" },
        { label: "Comp/Workshop", href: "/comp", hidden: true }
      ]
    },
    { label: "Calendar", href: "/calendar", id: "lnkCalendar" },
    { label: "Donate", href: "/donate", id: "lnkDonate" },
    { label: "Contact", href: "/contact", id: "lnkContact" }
    // { label: "Log In", href: "/login", id: "lnkLogIn", hidden: true }
  ];

  var SOCIAL_LINKS =
    '<a href="https://www.facebook.com/Caledonians" target="_blank" class="facebook"><i class="bi bi-facebook"></i></a>\n' +
    '<a href="https://www.instagram.com/cincinnati_caledonian/" target="_blank" class="instagram"><i class="bi bi-instagram"></i></a>\n' +
    '<a href="https://www.youtube.com/channel/UCHfKPxVhum9OzRAvQkgvxHg" target="_blank" class="youtube"><i class="bi bi-youtube"></i></a>';

  // ======= Helpers =======

  // "/hire", "/hire/" and "/hire/index.html" all become "/hire"; "/" stays "/".
  function normalizePath(path) {
    path = path.replace(/index\.html?$/i, "").replace(/\/+$/, "");
    return path === "" ? "/" : path;
  }

  var currentPath = normalizePath(window.location.pathname);

  function isActive(item) {
    if (item.children) {
      for (var i = 0; i < item.children.length; i++) {
        // Hidden items still count, so e.g. /comp keeps "About" highlighted.
        if (isActive(item.children[i])) return true;
      }
      return false;
    }
    return normalizePath(item.href) === currentPath;
  }

  function renderLink(item) {
    var attrs = "";
    if (item.id) attrs += ' id="' + item.id + '"';
    if (isActive(item)) attrs += ' class="active"';
    attrs += ' href="' + item.href + '"';
    if (item.id) attrs += ' data-suffix="' + item.label + '"';
    return "<a" + attrs + ">" + item.label + "</a>";
  }

  function renderMenu(items) {
    var html = "";
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (item.hidden) continue;
      if (item.children) {
        html +=
          '<li class="dropdown"><a' + (isActive(item) ? ' class="active"' : "") +
          ' href="#"><span>' + item.label + '</span> <i class="bi bi-chevron-down"></i></a>' +
          "<ul>" + renderMenu(item.children) + "</ul></li>";
      } else {
        html += "<li>" + renderLink(item) + "</li>";
      }
    }
    return html;
  }

  // ======= Markup =======

  function headerHtml() {
    return (
      '<!-- ======= Top Bar ======= -->\n' +
      '<section id="topbar" class="d-flex align-items-center">\n' +
      '  <div class="container d-flex justify-content-center justify-content-md-between">\n' +
      '    <div class="contact-info d-flex align-items-center">\n' +
      '      <i class="bi bi-envelope d-flex align-items-center"><a href="mailto:contact@cincypipesanddrums.org">contact@cincypipesanddrums.org</a></i>\n' +
      '    </div>\n' +
      '    <div class="social-links d-none d-md-flex align-items-center">\n' +
             SOCIAL_LINKS + '\n' +
      '    </div>\n' +
      '  </div>\n' +
      '</section>\n' +
      '\n' +
      '<!-- ======= Header ======= -->\n' +
      '<header id="header" class="d-flex align-items-center">\n' +
      '  <div class="container d-flex justify-content-between">\n' +
      '    <div class="logo">\n' +
      '      <h1 class="text-light"><a href="/">Cincinnati Caledonian Pipes &amp; Drums Band</a></h1>\n' +
      '    </div>\n' +
      '    <nav id="navbar" class="navbar">\n' +
      '      <ul>' + renderMenu(MENU) + '</ul>\n' +
      '      <i class="bi bi-list mobile-nav-toggle"></i>\n' +
      '    </nav>\n' +
      '  </div>\n' +
      '</header><!-- End Header -->\n'
    );
  }

  function footerHtml() {
    return (
      '<!-- ======= Footer ======= -->\n' +
      '<footer id="footer">\n' +
      '  <div class="footer-top">\n' +
      '    <div class="container">\n' +
      '      <div class="row">\n' +
      '        <div class="col-lg-6 col-md-6 footer-contact">\n' +
      '          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3088.52448236935!2d-84.48527328467925!3d39.27635457951395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88404e872adf5bd5%3A0xc1c58d34e2c96c84!2sSNC%20Springdale!5e0!3m2!1sen!2sus!4v1656297520824!5m2!1sen!2sus" width="100%" style="min-height:300px; border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>\n' +
      '        </div>\n' +
      '        <div class="col-lg-3 col-md-6 footer-links">\n' +
      '          <h4>Practice/Lessons Location</h4>\n' +
      '          <p>Springdale Nazarene Church<br>\n' +
      '            (Second Floor)<br>\n' +
      '            11177 Springfield Pike<br>\n' +
      '            Cincinnati, OH 45246<br>\n' +
      '            United States <br><br>\n' +
      '          </p>\n' +
      '        </div>\n' +
      '        <div class="col-lg-3 col-md-6 footer-links">\n' +
      '          <h4>Upcoming Events</h4>\n' +
      '          <iframe src="https://calendar.google.com/calendar/embed?height=200&mode=AGENDA&wkst=1&bgcolor=%23ffffff&ctz=America%2FNew_York&showTitle=0&showNav=0&showTabs=0&showDate=0&showPrint=0&showCalendars=0&showTz=0&src=Y185dmdib20wYzhlOGZvMG11a29tYWxyMnY1MEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%23EF6C00&color=%230B8043" style="border:solid 1px #777" width="300" height="200" frameborder="0" scrolling="no"></iframe>\n' +
      '        </div>\n' +
      '      </div>\n' +
      '    </div>\n' +
      '  </div>\n' +
      '  <div class="container d-md-flex py-4">\n' +
      '    <div class="me-md-auto text-center text-md-start">\n' +
      '      <div class="copyright">\n' +
      '        &copy; <strong><span>Cincinnati Caledonian Pipes &amp; Drums Band</span></strong>. All Rights Reserved\n' +
      '      </div>\n' +
      '      <div class="credits">\n' +
      // Template license (https://bootstrapmade.com/license/) requires this credit link to remain.
      '        Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>\n' +
      '      </div>\n' +
      '    </div>\n' +
      '    <div class="social-links text-center text-md-right pt-3 pt-md-0">\n' +
             SOCIAL_LINKS + '\n' +
      '    </div>\n' +
      '  </div>\n' +
      '</footer><!-- End Footer -->\n'
    );
  }

  // ======= Insert into the page =======

  var script = document.currentScript;
  if (!script) return;

  var part = script.getAttribute("data-part");
  var html = part === "header" ? headerHtml() : part === "footer" ? footerHtml() : null;

  if (html) {
    script.insertAdjacentHTML("beforebegin", html);
  }
  // Remove the script tag so the surrounding DOM matches the original inline markup
  // (main.js relies on the header's next sibling being the page content).
  script.parentNode.removeChild(script);
})();
