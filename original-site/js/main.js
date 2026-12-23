/* ==========================================================================
   Portfolio – interactions
   - sticky header + active menu link while scrolling
   - mobile menu
   - typing effect in the hero
   - scroll reveal animations + skill bars
   - portfolio filter
   - contact form (opens the visitor's email app)
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("primaryNav");
  var navToggle = document.getElementById("navToggle");
  var backToTop = document.getElementById("backToTop");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  /* ---------- Header state, active link, back-to-top ---------- */
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActiveLink() {
    // the current section is the last one whose top has passed 1/3 of the screen
    var marker = window.innerHeight / 3;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    // at the very bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach(function (link) {
      var isActive = current && link.getAttribute("href") === "#" + current.id;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 30);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
      setActiveLink();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 992 && nav.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Typing effect ---------- */
  var typed = document.querySelector("[data-typed]");
  var cursor = document.querySelector(".typed-cursor");

  if (typed && !reduceMotion) {
    var words = typed
      .getAttribute("data-typed")
      .split("|")
      .map(function (w) { return w.trim(); })
      .filter(Boolean);

    if (words.length > 1) {
      var wordIndex = 0;
      var text = words[0];
      var deleting = true;

      var TYPE_SPEED = 95;
      var DELETE_SPEED = 45;
      var HOLD_FULL = 2200;
      var HOLD_EMPTY = 400;

      var tick = function () {
        var word = words[wordIndex];
        var delay;

        if (deleting) {
          text = word.slice(0, text.length - 1);
          delay = DELETE_SPEED;
          if (text.length === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = HOLD_EMPTY;
          }
        } else {
          text = word.slice(0, text.length + 1);
          delay = TYPE_SPEED;
          if (text === word) {
            deleting = true;
            delay = HOLD_FULL;
          }
        }

        typed.textContent = text;
        if (cursor) cursor.classList.toggle("is-typing", delay < HOLD_EMPTY);
        window.setTimeout(tick, delay);
      };

      // the first word is already on screen; wait before starting
      window.setTimeout(tick, HOLD_FULL);
    }
  }

  /* ---------- Scroll reveal + skill bars ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Portfolio filter ---------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var workItems = Array.prototype.slice.call(document.querySelectorAll(".work-card"));

  // when an odd number of projects is shown, mark the last one so CSS can
  // centre it on tablets (2-column grid) instead of leaving it alone on the left
  function markLastOdd() {
    var visible = workItems.filter(function (item) { return !item.hidden; });
    workItems.forEach(function (item) { item.classList.remove("is-last-odd"); });
    if (visible.length % 2 === 1) visible[visible.length - 1].classList.add("is-last-odd");
  }
  markLastOdd();

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      workItems.forEach(function (item) {
        var show = filter === "all" || item.getAttribute("data-category") === filter;
        item.hidden = !show;
        if (show) item.classList.add("is-visible");
      });
      markLastOdd();
    });
  });

  /* ---------- Contact form (Formspree, with email-app fallback) ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var FORM_ID_PLACEHOLDER = "YOUR_FORM_ID";

  // Shows a message under the form. If `email` is given, it is added as a clickable link.
  function setStatus(text, isError, email) {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle("is-error", !!isError);
    if (email) {
      var link = document.createElement("a");
      link.href = "mailto:" + email;
      link.textContent = email;
      status.appendChild(link);
      status.appendChild(document.createTextNode("."));
    }
  }

  if (form) {
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim() || "New message from " + name;
      var message = String(data.get("message") || "").trim();
      var to = form.getAttribute("data-email");
      var action = form.getAttribute("action") || "";

      // Formspree not set up yet (or very old browser): open the visitor's email app instead.
      if (!action || action.indexOf(FORM_ID_PLACEHOLDER) !== -1 || !window.fetch) {
        var body = message + "\n\n" + name + "\n" + email;
        window.location.href =
          "mailto:" + to +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        setStatus("Thank you! Your email app is opening with your message ready to send.");
        form.reset();
        return;
      }

      // Send the message to Formspree, which emails it to you.
      data.set("_subject", subject);
      if (submitBtn) submitBtn.disabled = true;
      setStatus("Sending your message...");

      fetch(action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (res.ok) {
            setStatus("Thank you! Your message has been sent. I'll get back to you soon.");
            form.reset();
            return;
          }
          // Formspree explains what went wrong in its JSON reply.
          return res.json().then(
            function (json) {
              var reason = json && json.errors
                ? json.errors.map(function (err) { return err.message; }).join(", ")
                : "";
              var serverError = new Error(reason);
              serverError.fromServer = true;
              throw serverError;
            },
            function () { throw new Error(""); }
          );
        })
        .catch(function (err) {
          // Only show Formspree's own explanation; network errors get the plain message.
          var reason = err && err.fromServer && err.message ? " (" + err.message + ")" : "";
          setStatus("Sorry, your message could not be sent" + reason + ". Please email me directly at ", true, to);
        })
        .then(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  /* ---------- Live clock in the hero ---------- */
  var clock = document.getElementById("heroClock");

  if (clock && window.Intl && Intl.DateTimeFormat) {
    var clockTime = clock.querySelector(".hero-clock-time");
    var clockMeta = clock.querySelector(".hero-clock-meta");
    var place = clock.getAttribute("data-place") || "";
    var zone = clock.getAttribute("data-timezone") || undefined;
    var timeFormat;

    try {
      timeFormat = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: zone });
    } catch (err) {
      // unknown time zone name: fall back to the visitor's own time
      timeFormat = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" });
      place = "";
    }

    clockMeta.textContent = place || "Local time";

    var updateClock = function () {
      clockTime.textContent = timeFormat.format(new Date());
    };

    // reserve room for the widest possible time so the box never changes size
    var fixClockWidth = function () {
      var current = clockTime.textContent;
      var widest = 0;
      clockTime.style.minWidth = "";
      ["10:58:58 AM", "10:58:58 PM", "12:58:58 AM", "12:58:58 PM", "10:00:00 AM", "12:00:00 PM"].forEach(function (sample) {
        clockTime.textContent = sample;
        widest = Math.max(widest, clockTime.getBoundingClientRect().width);
      });
      clockTime.style.minWidth = Math.ceil(widest) + "px";
      clockTime.textContent = current;
    };

    updateClock();
    clock.hidden = false;
    fixClockWidth();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixClockWidth);
    // start ticking exactly on the next full second, then every second
    window.setTimeout(function () {
      updateClock();
      window.setInterval(updateClock, 1000);
    }, 1000 - (Date.now() % 1000));
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
