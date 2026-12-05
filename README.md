# CCC Event Registration — Frontend

> **Registration Notice**  
> Upcoming technical event registration for **1st-year (2026 batch)** students of **Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad**, hosted by the **Cloud Computing Cell (CCC)**. Registration is completely free. Event title, schedule, and venue placeholders can be updated in a single configuration file once finalized.

A responsive, modern React + Vite frontend for **Cloud Computing Cell (CCC), AKGEC** featuring a dark editorial layout, official CCC branding, Solo & Team registration flows, institutional email verification UI, and Cloudflare Turnstile integration.

---

## Table of Contents

1. [Overview & Highlights](#1-overview--highlights)
2. [Tech Stack](#2-tech-stack)
3. [Visual Design & Color Palette](#3-visual-design--color-palette)
4. [Page Sections & Registration Flow](#4-page-sections--registration-flow)
5. [Solo & Team Participation Rules](#5-solo--team-participation-rules)
6. [Client-Side Form Validation](#6-client-side-form-validation)
7. [Architecture & Folder Structure](#7-architecture--folder-structure)
8. [Customizing Event Placeholders](#8-customizing-event-placeholders)
9. [Installation & Local Setup](#9-installation--local-setup)
10. [Frontend Environment Configuration](#10-frontend-environment-configuration)
11. [Available Scripts](#11-available-scripts)
12. [Vercel Deployment Guide](#12-vercel-deployment-guide)

---

## 1. Overview & Highlights

This repository contains the **frontend web application** for CCC's upcoming campus event for **1st-year (2026 batch)** students:
- **Clean Editorial Aesthetic**: Deep charcoal surfaces paired with crisp typography and subtle lime-green highlights, free from heavy neon glows or cluttered animations.
- **Responsive Across Devices**: Designed for mobile (`390px+`), tablet, and desktop (`1280px+`) viewports with zero horizontal overflow.
- **Official CCC Branding**: Custom SVG triple-C Cloud Computing Cell emblem in the navbar, footer, and browser favicon.
- **Single-File Content Config**: All unfinalized placeholders (event name, date, venue, coordinators, social links) live in `src/config/eventConfig.js`.
- **4-Step Registration Workflow**: Guided steps covering participant details, Turnstile CAPTCHA + 6-digit OTP verification, pre-flight review, and confirmation receipt lookup.

---

## 2. Tech Stack

- **UI Library**: React 18 (`react`, `react-dom`)
- **Build Tool**: Vite 7 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 3.4 + PostCSS + Autoprefixer
- **Icons**: `lucide-react`
- **Typography**: `Inter` (UI & headings) and `JetBrains Mono` (tags, student numbers, OTP inputs, registration IDs)
- **Code Quality**: ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **CAPTCHA Widget**: Cloudflare Turnstile (`render=explicit` client script)

---

## 3. Visual Design & Color Palette

| Role | Color | Usage |
|------|-------|-------|
| Main Background | `#101113` | Primary page canvas and form inputs |
| Secondary Surface | `#181A1E` | Alternating section bands, brief card, inner form groups |
| Elevated Cards | `#1C1F24` / `#202329` | Highlight cards, main registration card, secondary buttons |
| Borders | `#2A2E37` / `#373C47` | Subtle hairline card dividers and input outlines |
| Primary Text | `#F5F5F5` | Headings, values, active form labels |
| Muted Text | `#9CA3AF` / `#6B7280` | Body copy, helper hints, metadata labels |
| Accent | `#B6E36A` (hover `#C5EC82`) | Primary CTAs, active step pills, verified badges, focus states |

---

## 4. Page Sections & Registration Flow

1. **Sticky Navbar (`Navbar.jsx`)**:
   - CCC emblem + `CCC | AKGEC` identity, navigation links (`About`, `Highlights`, `Register Now`), and a collapsible mobile navigation drawer.
2. **Hero Section (`HeroSection.jsx`)**:
   - Bold headline (`"Something New Is Taking Shape."`), editable event name badge, short introduction for 2026-batch students, primary CTA, and a structured `Event Brief` summary card.
3. **About the Event (`AboutSection.jsx`)**:
   - Two-column editorial overview paired with three focused pillar cards (`Practical Engineering Focus`, `Solo or Duo Participation`, `Verified Campus Community`).
4. **Event Highlights & Information (`EventHighlights.jsx`)**:
   - Responsive 6-card grid displaying Event Title, Date & Schedule, Venue, Eligibility (`1st Year (2026 Batch)`), Team Format, and Free Registration Fee.
5. **Registration Section (`RegistrationSection.jsx`)**:
   - **Step 01 — Details**: Mode selector (`Solo` or `Team`), Team Name, participant details, and `@akgec.ac.in` email generation.
   - **Step 02 — Verify Email**: Cloudflare Turnstile challenge, 6-digit OTP entry, and 60-second resend countdown per participant.
   - **Step 03 — Review**: Full summary of team/participant details before final confirmation, with an option to go back and edit.
   - **Step 04 — Confirmed**: Displays confirmed Registration ID (with copy button), registration status, and a receipt verification drawer.
6. **Footer (`Footer.jsx`)**:
   - Cloud Computing Cell (CCC) identity, coordinator contact placeholders, social link placeholders, and `"Think · Develop · Deploy"` tagline.

---

## 5. Solo & Team Participation Rules

- **Eligibility**: Restricted to **1st-year (2026 batch)** AKGEC students (`26` student number prefix).
- **Solo Registration**:
  - Single participant (`Team Leader`).
  - Requires a unique team/participant alias and email verification.
- **Team Registration**:
  - Exactly **2 participants**: `Member 01 · Team Leader` and `Member 02 · Teammate`.
  - Both participants must enter distinct `26`-batch student numbers and verify their respective `@akgec.ac.in` emails independently.

---

## 6. Client-Side Form Validation

Implemented in `src/utils/validation.js` with accessible field-level feedback:

| Field | Rules |
|-------|-------|
| **Full Name** | Required, 2–100 characters, letters and spaces only |
| **Student Number** | Required, 7 or 8 digits starting with `26` (`/^26\d{5,6}$/`) |
| **Phone Number** | Required, 10-digit Indian mobile number (`/^[6-9]\d{9}$/`) |
| **Branch** | Required selection from `CSE`, `CSE(AIML)`, `CSE(DS)`, `CSIT`, `CS`, `CS(Hindi)`, `AIML`, `IT`, `ECE`, `EN`, `Mechanical`, `Civil` |
| **Gender** | Required (`Male` or `Female`) |
| **Residence** | Required (`Hosteller` or `Day Scholar`) |
| **Team Name** | Required, 2–50 characters |

Editing a participant's Full Name or Student Number automatically clears any previously generated/verified college email so stale verification is never carried forward.

---

## 7. Architecture & Folder Structure

```text
ccc-event-registration/
├── public/
│   └── ccc-logo.svg                        # Official CCC triple-C SVG logo & favicon
├── .env.example                            # Frontend environment variable template
├── .gitignore                              # Excludes node_modules, dist, and .env files
├── eslint.config.js                        # ESLint 9 configuration
├── index.html                              # Fonts, favicon, and Turnstile client script
├── package.json                            # Dependencies and npm scripts
├── postcss.config.js                       # PostCSS plugins
├── tailwind.config.js                      # Custom color & font theme tokens
├── vite.config.js                          # Vite React configuration
└── src/
    ├── App.jsx                             # Root layout
    ├── index.css                           # Tailwind base styles & grid background utility
    ├── main.jsx                            # React entry point
    ├── config/
    │   └── eventConfig.js                  # Editable event placeholders & contacts
    ├── services/
    │   └── apiService.js                   # HTTP request helper & API client
    ├── utils/
    │   ├── formStyles.js                   # Shared input styling helper
    │   └── validation.js                   # Form field validation helpers
    └── components/
        ├── AboutSection.jsx                # Editorial event overview section
        ├── CccLogo.jsx                     # Reusable CCC monogram SVG component
        ├── EventHighlights.jsx             # 6-card event details grid
        ├── Footer.jsx                      # Footer with CCC identity, contacts & socials
        ├── FormField.jsx                   # Accessible label & validation message wrapper
        ├── HeroSection.jsx                 # Hero headline, CTAs, and Event Brief panel
        ├── LoadingButton.jsx               # Button with variants & loading spinner
        ├── Navbar.jsx                      # Sticky header & mobile navigation drawer
        ├── OtpVerification.jsx             # Turnstile + 6-digit OTP verification cards
        ├── ParticipantForm.jsx             # Reusable participant form fields
        ├── RegistrationReview.jsx          # Pre-submission review summary
        ├── RegistrationSection.jsx         # 4-step registration controller & receipt lookup
        ├── RegistrationSuccess.jsx         # Confirmed registration card & ID copy
        ├── RegistrationTypeSelector.jsx    # Solo vs Team radio selector
        └── TurnstileWidget.jsx             # Cloudflare Turnstile explicit widget wrapper
```

---

## 8. Customizing Event Placeholders

Open `src/config/eventConfig.js` to update event details whenever finalized:

- `eventName`: Replace `'Event Name — TBA'` with your finalized event title.
- `eventStatusBadge`: Update status badge text (e.g., `'Registrations Open'`).
- `heroHeadline` & `heroDescription`: Adjust hero messaging.
- `about`: Edit overview paragraphs and pillar cards.
- `highlights`: Update **Event Title**, **Date & Schedule**, **Venue**, **Eligibility**, **Team Format**, and **Registration Fee**.
- `coordinators` & `socials`: Add real coordinator numbers and official CCC social URLs.

---

## 9. Installation & Local Setup

### Prerequisites
- Node.js `v18+` (tested on `v24.21.0`)
- npm `v9+` (tested on `v11.19.0`)

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/muskanji1007-lang/CCC-Event-Registration-page-.git
   cd CCC-Event-Registration-page-
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your local `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 10. Frontend Environment Configuration

| Variable | Purpose | Example |
|----------|---------|---------|
| `VITE_API_BASE_URL` | Base URL for registration requests | `http://localhost:3000` (local) |
| `VITE_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile Site Key | `1x00000000000000000000AA` (dev test key) |

> Only public frontend keys (`VITE_*`) belong in the frontend environment. Never commit `.env` files with private credentials.

---

## 11. Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Runs the Vite development server on `http://localhost:5173` |
| `npm run build` | Creates an optimized production build inside `dist/` |
| `npm run lint` | Runs ESLint checks across all `.js` and `.jsx` files |
| `npm run preview` | Serves the production `dist/` bundle locally |

---

## 12. Vercel Deployment Guide

1. Push your updates to the `main` branch on GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Keep **Framework Preset** as `Vite` and **Root Directory** as `./`.
4. Add your `VITE_API_BASE_URL` and public `VITE_TURNSTILE_SITE_KEY` in Vercel Project Environment Variables.
5. Deploy and verify responsive behavior on desktop and mobile viewports.

---

*Built for the **Cloud Computing Cell (CCC)**, Ajay Kumar Garg Engineering College, Ghaziabad.*
