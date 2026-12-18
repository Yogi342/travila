(function () {
  "use strict";

  // 1. Scroll Progress Bar
  var progressBar = document.createElement("div");
  progressBar.id = "scrollProgressBar";
  document.body.appendChild(progressBar);

  function updateScrollUI() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";

    var header = document.getElementById("header");
    if (header) {
      if (scrollTop > 40) {
        header.classList.add("changeColor");
      } else {
        header.classList.remove("changeColor");
      }
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Toast helper
  window.showTravilaToast = function (message) {
    var toastEl = document.getElementById("travilaToast");
    var bodyEl = document.getElementById("travilaToastBody");
    if (toastEl && bodyEl && window.bootstrap) {
      bodyEl.textContent = message;
      bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 }).show();
    }
  };

  // 3. Animated Stat Counters (IntersectionObserver)
  var statNodes = document.querySelectorAll("[data-count-to]");
  if (statNodes.length && "IntersectionObserver" in window) {
    var statObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.dataset.countTo);
          var prefix = el.dataset.prefix || "";
          var suffix = el.dataset.suffix || "";
          var duration = 1400;
          var start = performance.now();

          function tick(now) {
            var elapsed = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - elapsed, 3);
            var current = Math.round(target * eased);
            el.textContent = prefix + current + suffix;
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = prefix + target + suffix;
            }
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    statNodes.forEach(function (n) {
      statObserver.observe(n);
    });
  }

  // 4. Subtle 3D Tilt Motion on Cards (desktop pointer only)
  if (window.matchMedia("(pointer: fine)").matches) {
    var tiltCards = document.querySelectorAll(".journey, .popular-places .part, .video-card");
    tiltCards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 4).toFixed(2) + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  // 5. Language & Currency Switcher
  document.querySelectorAll(".lang-option").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      var lbl = document.querySelector(".lang-label");
      if (lbl) lbl.textContent = item.dataset.lang;
      window.showTravilaToast("Language switched to " + item.textContent.trim());
    });
  });

  document.querySelectorAll(".currency-option").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      var lbl = document.querySelector(".currency-label");
      if (lbl) lbl.textContent = item.dataset.currency;
      window.showTravilaToast("Currency switched to " + item.textContent.trim());
    });
  });

  // 6. Favorite Heart Toggle
  document.querySelectorAll(".fav").forEach(function (fav) {
    fav.style.cursor = "pointer";
    fav.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      fav.classList.toggle("is-favorited");
      window.showTravilaToast(
        fav.classList.contains("is-favorited") ? "Saved to your wishlist!" : "Removed from wishlist."
      );
    });
  });

  // 7. Newsletter & Sign-in Forms
  var newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = document.getElementById("newsletterEmail");
      if (emailInput && emailInput.value.trim()) {
        window.showTravilaToast("Subscribed " + emailInput.value.trim() + " to Travila 2026 deals!");
        newsletterForm.reset();
      }
    });
  }

  var signinForm = document.getElementById("signinForm");
  if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var modalEl = document.getElementById("signinModal");
      var modal = modalEl && window.bootstrap ? bootstrap.Modal.getInstance(modalEl) : null;
      if (modal) modal.hide();
      window.showTravilaToast("Welcome back! You are signed in.");
      signinForm.reset();
    });
  }
})();
