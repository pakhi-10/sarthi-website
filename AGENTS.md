# Sarthi Academy Website — Project Summary (`AGENTS.md`)

## 1. Project Purpose
A static frontend digital home for **Sarthi Academy** (`sarthi.graphy.com`), built to help parents and students understand Sarthi within seconds around its five core pillars:
- **Self-Confidence**
- **Self-Discipline**
- **Training**
- **Life Skills**
- **Mentorship**

Tone: Reliable, direct, and grounded—avoiding generic course-store language or "BUY NOW" buttons on the home page.

---

## 2. Design & Visual Rules
- **Automatic Theme (No Toggle):** Follows browser/OS preference via `@media (prefers-color-scheme: dark)`.
  - **Light Mode:** Background `#FAF4D3`, Surface `#F3ECC2`, Text/Borders `#393A10`, Primary `#5A9367`, Accent `#D1AC00`, Teal `#69A297`.
  - **Dark Mode:** Background `#131311`, Surface `#20201c`, Text `#ceccc0`, Olive `#afb231`, Primary `#75ab81`, Accent `#eecd31`, Teal `#619288`.
- **No Emojis:** Zero emojis anywhere in copy or UI.
- **Shapes & Borders:**
  - Sharp architectural corners (`0px`) by default.
  - Subtle rounding (`border-radius: 10px`) on the 5 Core Focus cards (`.pillar-card`) and photo frames (`.photo-placeholder`, `.student-portrait`).
  - Faint circular side arrows (`<` and `>`) on the Student Voices carousel.
- **Pyramid Structure (`index.html`):**
  - Inline SVG triangle divided into 3 tactile, clickable tiers with downward chevrons (`v`), hover lift, and press-down states:
    - **Apex:** Level 3 — Personal Mentorship (`1 - ON - 1`)
    - **Middle:** Level 2 — Personalized Leadership & Life Skills (`TAILORED`)
    - **Base:** Level 1 — Leadership & Life Skills Training (`ACTIVITY-BASED`)
- **Images:**
  - `images/hero.jpg` (Hero right column)
  - `images/training.jpg` (Core Focus banner, `170px` tall, cropped with `object-position: center 70%` to hide faces)
  - Student portrait placeholders in the carousel (ready for `parikshit.jpg`, `mohid.jpg`, `vatsal.jpg`, `sneha.jpg`).

---

## 3. File Structure
- `index.html` — Home page: Hero, 5 Core Focus cards, 3-tier SVG Pyramid, borderless Student Voices sliding carousel (exact quotes from Parikshit Agarwal, Mohid Alam, Vatsal Sharma, Sneha Verma), and CTAs (`Talk to a Mentor`, `Free Trial Consultation Session` in the hero; `Let's Connect` only under Student Voices).
- `student-choose.html` — Signed-in (or post-auth) chooser for School Student vs College Student; clicking either redirects to `student-next.html`.
- `student-next.html` — Post-selection page showing the chosen student type with `Free Consultation` -> `consultation.html` and `Structured Program` -> `index.html#pyramid`.
- `scheduling.html` — Fallback consultation status page: "Slots will be available soon." if the Calendly event is unavailable.
- `consultation.html` — **Leadership & Growth Assessment Session** (`30 min`, Real Life Report Card requirement, 1-on-1 discussion details). `Start Real Life Report Card` opens the Google Form (`https://forms.gle/MY9ATQxpaWcS8XNa9`) in a new tab; `Schedule session` opens the Calendly event (`https://calendly.com/sarthi-graphy/leadership-growth-assessment-session`), auth-gated (signed-in goes straight to Calendly; signed-out goes to `auth.html?next=<Calendly>` first).
- `auth.html` — Frontend-only Sign Up / Login (`localStorage` key `sarthi_user`), preserving target `?level=1|2|3`.
- `course.html` — Course Details page for Levels 1, 2, and 3 (unboxed headings/lists with exact descriptions, `Lifetime` label, Key Highlights, What You Will Learn, `sarthi.graphy@gmail.com` contact, blank placeholders for `Number of Hours:`, `Mode:`, `Instructors:`, `Homework`, `Lesson Plan`, and `Sign Up for This Course` button).
- `enroll.html` — Student enrollment form (`Name of Student`, `Email`, `Phone Number`, and non-redirecting `Pay Now` button).
- `styles.css` — Shared design system, automatic light/dark tokens, scroll-reveal transitions, SVG pyramid styling, and carousel styling.
- `app.js` — Client-side auth session, header user-circle icon + smaller username display, course switching/rendering, scroll-reveal `IntersectionObserver`, and carousel auto-slide/controls.
- `images/` — Local image assets (`hero.jpg`, `training.jpg`).

---

## 4. Navigation Flow
1. **Home (`index.html`)**
   - `Talk to a Mentor` / `Let's Connect` -> `student-choose.html` (School Student / College Student). Clicking either redirects to `student-next.html?type=school|college` with `Free Consultation` -> `consultation.html` and `Structured Program` -> `index.html#pyramid`. Signed-out users are sent to `auth.html?next=student-choose.html` first.
   - `Free Trial Consultation Session` -> `consultation.html`
   - Pyramid Tier (Level 1 / 2 / 3) -> `auth.html?level=X` (if signed out) -> `course.html?level=X`
2. **Consultation (`consultation.html`)**
   - `Schedule session` -> Calendly event if signed in; otherwise `auth.html?next=<Calendly>` first, then Calendly. `Start Real Life Report Card` opens the Google Form in a new tab.
3. **Course Details (`course.html`)**
   - `Sign Up for This Course` -> `enroll.html?level=X`
4. **Enrollment (`enroll.html`)**
   - `Pay Now` (currently prevents default with no redirect).

---

## 5. Pending Items & Next Steps
- **Calendly event:** Confirm with the company that `https://calendly.com/sarthi-graphy/leadership-growth-assessment-session` is the active, correct 30-minute event. If they provide a different link, replace it in `consultation.html` and the `data-next` value.
- **Real Life Report Card:** The Google Form is live at `https://forms.gle/MY9ATQxpaWcS8XNa9` (2 pages). Optionally add a "completed" confirmation in Google Forms with a return link to `consultation.html`.
- **Student Portraits:** Add `parikshit.jpg`, `mohid.jpg`, `vatsal.jpg`, and `sneha.jpg` to `images/` and replace the 4 `.student-portrait` text placeholders in `index.html`.
- **Course Metadata:** Fill in `Number of Hours`, `Mode`, `Instructors`, `Homework`, and `Lesson Plan` in `app.js` when finalized.
- **GitHub Pages Deployment:** Repo is `pakhi-10/sarthi-website` (`main` branch). Enable **Settings -> Pages -> Deploy from a branch (`main`, `/ (root)`)** to publish live at `https://pakhi-10.github.io/sarthi-website/`.
