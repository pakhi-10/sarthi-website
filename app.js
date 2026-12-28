(function () {
  const STORAGE_USER_KEY = "sarthi_user";
  const STORAGE_ENROLLED_KEY = "sarthi_enrolled_levels";

  const COURSES = {
    "1": {
      tag: "Level 1 / Course",
      title: "Leadership & Life Skills Training Program",
      access: "Lifetime",
      description:
        "A comprehensive program designed to enhance leadership skills and cultivate essential life skills for personal and professional development.",
      highlights: [
        "Interactive training sessions",
        "Practical exercises and simulations",
        "Expert guidance and mentorship"
      ],
      learn: [
        "Effective Communication Skills",
        "Strategic Decision-Making",
        "Team Building and Collaboration"
      ],
      contact: "sarthi.graphy@gmail.com"
    },
    "2": {
      tag: "Level 2 / Course",
      title: "Personalized Leadership & Life Skill Training Program",
      access: "Lifetime",
      description:
        "A comprehensive training program that focuses on developing personalized leadership skills in various aspects of life, alongside enhancing essential life skills.",
      highlights: [
        "Customized leadership training",
        "Practical life skill development"
      ],
      learn: [
        "Effective Communication Skills",
        "Strategic Decision Making",
        "Emotional Intelligence Mastery"
      ],
      contact: "sarthi.graphy@gmail.com"
    },
    "3": {
      tag: "Level 3 / Course",
      title: "Personal Mentorship Program",
      access: "Lifetime",
      description:
        "A personalized mentorship program designed to help you reach your full potential.",
      highlights: [
        "One-on-one guidance from experienced mentors",
        "Customized learning plans tailored to your goals",
        "Regular feedback and support to track your progress"
      ],
      learn: [
        "Setting Clear Goals",
        "Effective Time Management",
        "Communication Skills"
      ],
      contact: "sarthi.graphy@gmail.com"
    }
  };

  function getUser() {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function getEnrolled() {
    try {
      const raw = localStorage.getItem(STORAGE_ENROLLED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveEnrolled(list) {
    localStorage.setItem(STORAGE_ENROLLED_KEY, JSON.stringify(list));
  }

function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }

function safeNext(value) {
  if (!value) return null;
  if (value.startsWith("//")) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) {
    try {
      const url = new URL(value);
      return url.hostname === "calendly.com" || url.hostname === "www.calendly.com" ? value : null;
    } catch (e) {
      return null;
    }
  }
  if (value.includes("://")) return null;
  return value;
}

  function resolvePostAuthTarget() {
    const next = safeNext(getQueryParam("next"));
    const level = getQueryParam("level");
    if (next) return next;
    if (level) return "course.html?level=" + encodeURIComponent(level);
    return "course.html?level=1";
  }

  // Update header auth link
  const navAuthLink = document.getElementById("nav-auth-link");
  const currentUser = getUser();
  if (navAuthLink && currentUser) {
    const displayName = currentUser.name ? currentUser.name : "Signed In";
    navAuthLink.innerHTML =
      '<svg class="nav-user-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<circle cx="12" cy="9.5" r="3"/>' +
      '<path d="M6.2 19.2c1.4-2.5 3.6-3.7 5.8-3.7s4.4 1.2 5.8 3.7"/>' +
      "</svg>" +
      '<span class="nav-user-name">' + escapeHtml(displayName) + "</span>";
    navAuthLink.href = "course.html";
  }

  // Gate protected links when not signed in
  document.querySelectorAll("[data-requires-auth='true']").forEach(function (el) {
    el.addEventListener("click", function (e) {
      const user = getUser();
      if (user) return;
      e.preventDefault();
      const next = safeNext(el.getAttribute("data-next") || el.getAttribute("href"));
      const level = el.getAttribute("data-level");
      if (level) {
        let target = "auth.html?level=" + encodeURIComponent(level);
        if (next) target += "&next=" + encodeURIComponent(next);
        window.location.href = target;
      } else {
        window.location.href = "auth.html?next=" + encodeURIComponent(next || "course.html?level=1");
      }
    });
  });

  // Auth page logic
  const authForm = document.getElementById("auth-form");
  if (authForm) {
    let mode = "signup";
    const tabs = document.querySelectorAll(".auth-tab");
    const nameField = document.getElementById("name-field");
    const nameInput = document.getElementById("auth-name");
    const heading = document.getElementById("auth-heading");
    const submitBtn = document.getElementById("auth-submit");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        mode = tab.getAttribute("data-mode");
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");

        if (mode === "login") {
          nameField.style.display = "none";
          nameInput.required = false;
          heading.textContent = "Login to Your Account";
          submitBtn.textContent = "Login & View Course Details";
        } else {
          nameField.style.display = "block";
          nameInput.required = true;
          heading.textContent = "Create Your Account";
          submitBtn.textContent = "Sign Up & View Course Details";
        }
      });
    });

    authForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const identifier = document.getElementById("auth-identifier").value.trim();
      const nameVal = nameInput.value.trim();
      const displayName = mode === "signup" && nameVal ? nameVal : identifier;

      localStorage.setItem(
        STORAGE_USER_KEY,
        JSON.stringify({ name: displayName, identifier: identifier, mode: mode })
      );

      window.location.href = resolvePostAuthTarget();
    });
  }

  // Student type chooser and next-steps pages
  const studentChoosePage = document.getElementById("student-choose-page");
  if (studentChoosePage && !getUser()) {
    window.location.href = "auth.html?next=student-choose.html";
  }

  const studentNextPage = document.getElementById("student-next-page");
  if (studentNextPage) {
    if (!getUser()) {
      window.location.href = "auth.html?next=student-next.html";
    } else {
      const typeParam = getQueryParam("type");
      const typeLabel =
        typeParam === "college" ? "College Student" :
        typeParam === "school" ? "School Student" : "Student";
      const label = document.getElementById("selected-student-type");
      if (label) label.textContent = "You selected: " + typeLabel + ".";
    }
  }

  // Course page logic
  const courseContainer = document.getElementById("course-content");
  if (courseContainer) {
    const user = getUser();
    const levelParam = getQueryParam("level") || "1";
    let activeLevel = COURSES[levelParam] ? levelParam : "1";

    if (!user) {
      window.location.href = "auth.html?level=" + encodeURIComponent(activeLevel);
      return;
    }

    const greeting = document.getElementById("user-greeting");
    if (greeting) {
      greeting.style.display = "block";
      greeting.innerHTML =
        "Signed in as <strong>" +
        escapeHtml(user.name) +
        "</strong>. Select a level below to review the full curriculum and sign up.";
    }

    const levelTabs = document.querySelectorAll(".level-tab");

    function renderCourse(levelKey) {
      activeLevel = levelKey;
      const course = COURSES[levelKey];
      const enrolled = getEnrolled();
      const isEnrolled = enrolled.indexOf(levelKey) !== -1;

      levelTabs.forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-level") === levelKey);
      });

      const highlightsHtml = course.highlights
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");

      const learnHtml = course.learn
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");

      courseContainer.innerHTML =
        '<div class="course-detail-flow">' +
        '<p class="course-meta-line">' + escapeHtml(course.tag) + " &middot; " + escapeHtml(course.access) + "</p>" +
        "<h2>" + escapeHtml(course.title) + "</h2>" +
        "<p>" + escapeHtml(course.description) + "</p>" +
        "<h3>Key Highlights</h3>" +
        "<ul>" + highlightsHtml + "</ul>" +
        "<h3>What You Will Learn</h3>" +
        "<ul>" + learnHtml + "</ul>" +
        '<div class="course-blank-fields">' +
        "<p><strong>Number of Hours:</strong></p>" +
        "<p><strong>Mode:</strong></p>" +
        "<p><strong>Instructors:</strong></p>" +
        '<p><strong>Contact:</strong> <a href="mailto:' + escapeHtml(course.contact) + '">' + escapeHtml(course.contact) + "</a></p>" +
        "</div>" +
        "<h3>Homework</h3>" +
        "<h3>Lesson Plan</h3>" +
        "</div>" +
        '<div class="btn-group">' +
        '<button type="button" class="btn btn-primary" id="enroll-btn">Sign Up for This Course</button>' +
        "</div>";

      const enrollBtn = document.getElementById("enroll-btn");
      if (enrollBtn) {
        enrollBtn.addEventListener("click", function () {
          window.location.href = "enroll.html?level=" + encodeURIComponent(activeLevel);
        });
      }

      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
          localStorage.removeItem(STORAGE_USER_KEY);
          window.location.href = "index.html";
        });
      }
    }

    levelTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const lvl = tab.getAttribute("data-level");
        window.history.replaceState(null, "", "course.html?level=" + encodeURIComponent(lvl));
        renderCourse(lvl);
      });
    });

    renderCourse(activeLevel);
  }

  // Enrollment details page logic (enroll.html)
  const enrollForm = document.getElementById("enroll-form");
  if (enrollForm) {
    const levelParam = getQueryParam("level") || "1";
    const course = COURSES[levelParam] || COURSES["1"];
    const tagEl = document.getElementById("enroll-course-tag");
    const titleEl = document.getElementById("enroll-course-title");

    if (tagEl) tagEl.textContent = course.tag;
    if (titleEl) titleEl.textContent = course.title;

    enrollForm.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Scroll reveal transitions
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Student Voices sliding carousel (1 quote at a time)
  const carousel = document.getElementById("student-carousel");
  const track = document.getElementById("carousel-track");
  if (carousel && track) {
    const slides = track.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dot");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    let current = 0;
    let timer = null;

    function goToSlide(idx) {
      current = (idx + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === current);
      });
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(function () {
        goToSlide(current + 1);
      }, 5000);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToSlide(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToSlide(current + 1);
        startAuto();
      });
    }
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const idx = parseInt(dot.getAttribute("data-index"), 10) || 0;
        goToSlide(idx);
        startAuto();
      });
    });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    startAuto();
  }
})();
