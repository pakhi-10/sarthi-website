(function () {
  const STORAGE_USER_KEY = "sarthi_user";
  const STORAGE_ENROLLED_KEY = "sarthi_enrolled_levels";

  const COURSES = {
    "1": {
      tag: "Level 1 / Foundation",
      title: "Leadership & Life Skills Training Program",
      description:
        "An activity-based foundational program designed to help school and college students build core self-confidence, clear communication, public presence, and practical life skills that standard classrooms do not teach.",
      hours: "24 Hours (12 Sessions x 2 Hours)",
      mode: "Live Online / In-Person Group Sessions",
      instructors: "Lead Life-Skills Trainer & Cohort Mentors (Instructor profiles to be assigned)",
      assignments: [
        {
          title: "Communication & Public Speaking Drills",
          detail: "Structured speaking exercises in front of peers to build clarity and composure.",
          mode: "Mode: Live In-Session Activity"
        },
        {
          title: "Daily Habit & Time Tracking Log",
          detail: "Weekly tracking of study blocks, wake-up routine, and personal commitments.",
          mode: "Mode: Offline Execution + Weekly Written Check-In"
        },
        {
          title: "Team Decision-Making Scenarios",
          detail: "Practical group exercises focused on responsibility and collaboration.",
          mode: "Mode: Guided Group Workshop"
        }
      ],
      flowchart: [
        { step: "Stage 01", title: "Orientation & Baseline Check", desc: "Assess current confidence, communication habits, and daily routine." },
        { step: "Stage 02", title: "Core Life Skills Modules", desc: "Structured sessions on self-confidence, active listening, and discipline." },
        { step: "Stage 03", title: "Activity-Based Practice", desc: "Live speaking drills, scenario exercises, and peer collaboration." },
        { step: "Stage 04", title: "Real-World Homework", desc: "Apply habits at home and school; submit weekly reflection logs." },
        { step: "Stage 05", title: "Mentor Review & Completion", desc: "Feedback summary and readiness assessment for Level 2." }
      ]
    },
    "2": {
      tag: "Level 2 / Intermediate",
      title: "Personalized Leadership & Life Skill Training Program",
      description:
        "An advanced, tailored training program focused on self-awareness, structured decision-making, emotional regulation, and real-world execution—adapting exercises to each student's specific strengths and gaps.",
      hours: "36 Hours (18 Sessions x 2 Hours)",
      mode: "Hybrid (Live Interactive Coaching + Guided Practice)",
      instructors: "Senior Leadership Coach & Dedicated Program Mentor (Instructor profiles to be assigned)",
      assignments: [
        {
          title: "Personal Decision-Making Casebooks",
          detail: "Analyzing real academic and personal choices using structured frameworks.",
          mode: "Mode: Digital / Written Submission + 1-on-1 Review"
        },
        {
          title: "Accountability & Discipline Sprints",
          detail: "14-day self-discipline challenges with measurable daily targets.",
          mode: "Mode: Offline Daily Execution + Mentor Check-In"
        },
        {
          title: "Leadership Execution Project",
          detail: "Planning and leading a small initiative or presentation from start to finish.",
          mode: "Mode: Practical Real-World Project + Live Presentation"
        }
      ],
      flowchart: [
        { step: "Stage 01", title: "Individual Skill Mapping", desc: "Identify specific communication, focus, and decision-making gaps." },
        { step: "Stage 02", title: "Tailored Coaching Modules", desc: "Deep-dive sessions on self-awareness, leadership, and problem-solving." },
        { step: "Stage 03", title: "Discipline Sprints", desc: "Structured 2-week execution cycles with daily accountability tracking." },
        { step: "Stage 04", title: "Applied Leadership Project", desc: "Plan, execute, and present a real-world task with mentor feedback." },
        { step: "Stage 05", title: "Progress Evaluation", desc: "Detailed parent-student review and transition plan to Level 3." }
      ]
    },
    "3": {
      tag: "Level 3 / Apex",
      title: "Personal Mentorship Program",
      description:
        "A dedicated one-on-one mentorship program built around career clarity, long-term goal setting, time management, and sustained self-discipline—providing direct guidance and regular feedback loops.",
      hours: "48 Hours (Ongoing 1-on-1 Mentorship & Weekly Reviews)",
      mode: "1-on-1 Live Online / In-Person Mentorship",
      instructors: "Principal Mentor & Career Clarity Advisor (Instructor profiles to be assigned)",
      assignments: [
        {
          title: "Career & Academic Roadmap",
          detail: "Researching pathways, clarifying strengths, and building a 12-month action plan.",
          mode: "Mode: Written Roadmap + Live Mentor Strategy Session"
        },
        {
          title: "Weekly Time-Management Audits",
          detail: "Reviewing actual hours spent vs. planned priorities every week.",
          mode: "Mode: Digital Log + Weekly 1-on-1 Review"
        },
        {
          title: "Independent Execution Milestones",
          detail: "Self-directed goals tracked over the mentorship cycle with regular feedback.",
          mode: "Mode: Self-Directed Offline Work + Mentor Accountability"
        }
      ],
      flowchart: [
        { step: "Stage 01", title: "1-on-1 Diagnostic & Goal Setting", desc: "Define clear academic, personal, and career objectives." },
        { step: "Stage 02", title: "Custom Discipline Architecture", desc: "Build a realistic weekly schedule, study system, and habit tracker." },
        { step: "Stage 03", title: "Career Clarity & Pathway Planning", desc: "Explore options, remove confusion, and lock in concrete next steps." },
        { step: "Stage 04", title: "Weekly Feedback Loops", desc: "Regular mentor check-ins to audit progress and correct course early." },
        { step: "Stage 05", title: "Independent Readiness", desc: "Student operates with sustained self-discipline and clear direction." }
      ]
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

  // Update header auth link
  const navAuthLink = document.getElementById("nav-auth-link");
  const currentUser = getUser();
  if (navAuthLink && currentUser) {
    navAuthLink.textContent = currentUser.name ? currentUser.name : "Signed In";
    navAuthLink.href = "course.html";
  }

  // Gate pyramid links if not signed in
  document.querySelectorAll("[data-requires-auth='true']").forEach(function (el) {
    el.addEventListener("click", function (e) {
      const user = getUser();
      const level = el.getAttribute("data-level") || "1";
      if (!user) {
        e.preventDefault();
        window.location.href = "auth.html?level=" + encodeURIComponent(level);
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

      const targetLevel = getQueryParam("level") || "1";
      window.location.href = "course.html?level=" + encodeURIComponent(targetLevel);
    });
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

      const assignmentsHtml = course.assignments
        .map(function (a) {
          return (
            '<div class="assignment-card">' +
            "<h4>" + escapeHtml(a.title) + "</h4>" +
            "<p>" + escapeHtml(a.detail) + "</p>" +
            '<span class="assignment-mode">' + escapeHtml(a.mode) + "</span>" +
            "</div>"
          );
        })
        .join("");

      const flowchartHtml = course.flowchart
        .map(function (node, idx) {
          const arrow =
            idx < course.flowchart.length - 1
              ? '<div class="flow-arrow" aria-hidden="true">' +
                '<svg width="20" height="24" viewBox="0 0 20 24" fill="none">' +
                '<line x1="10" y1="0" x2="10" y2="18" stroke="currentColor" stroke-width="2"/>' +
                '<polyline points="4,13 10,20 16,13" fill="none" stroke="currentColor" stroke-width="2"/>' +
                "</svg></div>"
              : "";
          return (
            '<div class="flow-node">' +
            '<div class="flow-step">' + escapeHtml(node.step) + "</div>" +
            '<div class="flow-title">' + escapeHtml(node.title) + "</div>" +
            '<p class="flow-desc">' + escapeHtml(node.desc) + "</p>" +
            "</div>" +
            arrow
          );
        })
        .join("");

      courseContainer.innerHTML =
        '<div class="callout-box">' +
        '<span class="section-label">' + escapeHtml(course.tag) + "</span>" +
        "<h2>" + escapeHtml(course.title) + "</h2>" +
        "<p>" + escapeHtml(course.description) + "</p>" +
        "</div>" +
        '<div class="specs-grid">' +
        '<div class="spec-box"><div class="spec-label">Number of Hours</div><div class="spec-value">' + escapeHtml(course.hours) + "</div></div>" +
        '<div class="spec-box"><div class="spec-label">Mode</div><div class="spec-value">' + escapeHtml(course.mode) + "</div></div>" +
        '<div class="spec-box"><div class="spec-label">Instructors</div><div class="spec-value">' + escapeHtml(course.instructors) + "</div></div>" +
        "</div>" +
        "<h3>Assignments &amp; Homework (With Modes)</h3>" +
        '<div class="assignments-list">' + assignmentsHtml + "</div>" +
        '<div class="flowchart-wrap">' +
        '<span class="section-label">Lesson Plan Flowchart</span>' +
        "<h3>Step-by-Step Progression</h3>" +
        '<div class="flowchart-track">' + flowchartHtml + "</div>" +
        "</div>" +
        '<div class="btn-group">' +
        (isEnrolled
          ? '<button type="button" class="btn btn-accent" disabled>Signed Up for Level ' + escapeHtml(levelKey) + " — Ready for Mentor Onboarding</button>"
          : '<button type="button" class="btn btn-primary" id="enroll-btn">Sign Up for This Course</button>') +
        '<a href="consultation.html" class="btn btn-outline">Free Trial Consultation Session</a>' +
        '<button type="button" class="btn btn-outline" id="logout-btn">Sign Out</button>' +
        "</div>";

      const enrollBtn = document.getElementById("enroll-btn");
      if (enrollBtn) {
        enrollBtn.addEventListener("click", function () {
          const updated = getEnrolled();
          if (updated.indexOf(activeLevel) === -1) {
            updated.push(activeLevel);
            saveEnrolled(updated);
          }
          renderCourse(activeLevel);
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
