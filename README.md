<div align="center">

<img src="./public/ccc-logo.png" alt="Cloud Computing Cell Logo" width="76" />

# CCC Event Registration Portal

**A modern, responsive event registration frontend crafted for the Cloud Computing Cell (CCC), Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad.**

![React](https://img.shields.io/badge/React-18-141418?style=for-the-badge&logo=react&logoColor=E2C07D)
![Vite](https://img.shields.io/badge/Vite-7-141418?style=for-the-badge&logo=vite&logoColor=E2C07D)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-141418?style=for-the-badge&logo=tailwindcss&logoColor=E2C07D)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-141418?style=for-the-badge&logo=framer&logoColor=E2C07D)

</div>

---

## Overview

Built for upcoming **1st-year (2026 batch)** campus technical events hosted by **Cloud Computing Cell (CCC), AKGEC**. Instead of a long scrolling landing page, the interface works as a focused, interactive registration portal with smooth transitions, an animated CCC space-orbit backdrop, and a macOS-inspired Registration Desk window.

---

## Key Highlights

- **Matte Obsidian & Warm Champagne Gold Aesthetic** — Refined dark editorial palette designed for high contrast and zero visual clutter.
- **Live Shooting-Star & Orbit Backdrop** — 60fps HTML5 `<canvas>` diagonal shooting-star streaks, subtle twinkling stars, and 3 counter-rotating concentric orbital rings framing the centered CCC emblem.
- **macOS-Style Registration Window** — Clicking **Register Now** launches the Registration Desk with spring-zoom animation and working close/minimize (`Esc`) controls.
- **Registration-First Navigation** — Smooth in-place switching between `Home`, `About`, `Highlights`, and `Register`, plus a quick `Receipt` lookup dialog.
- **Solo & Team Participation** — Supports both individual entries and 2-member teams (`Team Leader` + `Teammate`) with clear step-by-step progress.
- **Editable Event Placeholders** — Event title, schedule, venue, and coordinator details live in a single configuration file for quick updates.
- **Fully Responsive** — Tested across mobile (`390px+`), tablet, and desktop (`1280px+`) viewports with zero horizontal overflow.

---

## Color Palette

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Background** | `#0B0B0D` | Main page canvas and input fields |
| **Surface** | `#111115` / `#141418` | Navbar, window titlebar, and frosted containers |
| **Elevated Cards** | `#1A1A20` | Quick-fact tiles, secondary buttons, and badges |
| **Borders** | `#27272E` / `#363640` | Subtle hairline dividers |
| **Primary Text** | `#F4F3EE` | Headings, labels, and active text |
| **Muted Text** | `#9A9AA2` | Helper text and secondary descriptions |
| **Primary Accent** | `#E2C07D` | Primary CTAs, active tabs, and progress indicators |

---

## Tech Stack

- **Frontend:** React 18, Vite 7
- **Styling:** Tailwind CSS 3.4, PostCSS, Autoprefixer
- **Motion & Graphics:** Framer Motion, HTML5 Canvas 2D
- **Icons & Typography:** Lucide React, Inter, JetBrains Mono
- **Linting:** ESLint 9

---

## Project Structure

```text
CCC-Event-Registration-page-/
├── public/
│   └── ccc-logo.png                  # Official CCC emblem & favicon
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx          # Event overview tab view
│   │   ├── CccBackdrop.jsx           # Shooting stars, orbits & CCC watermark
│   │   ├── CccLogo.jsx               # CCC logo component
│   │   ├── EventHighlights.jsx       # Event details grid view
│   │   ├── Footer.jsx                # Society identity, contacts & socials
│   │   ├── FormField.jsx             # Accessible field & validation wrapper
│   │   ├── HeroSection.jsx           # Compact event cover & quick-fact cards
│   │   ├── LoadingButton.jsx         # Animated button with loading states
│   │   ├── Navbar.jsx                # Sticky navigation & mobile drawer
│   │   ├── OtpVerification.jsx       # Email verification step
│   │   ├── ParticipantForm.jsx       # Participant details form
│   │   ├── ReceiptLookupModal.jsx    # Receipt lookup dialog
│   │   ├── RegistrationReview.jsx    # Pre-submission review step
│   │   ├── RegistrationSection.jsx   # macOS-style Registration Desk window
│   │   ├── RegistrationSuccess.jsx   # Confirmation pass view
│   │   ├── RegistrationTypeSelector.jsx
│   │   └── TurnstileWidget.jsx
│   ├── config/
│   │   └── eventConfig.js            # Editable event title, dates & contacts
│   ├── services/
│   │   └── apiService.js
│   ├── utils/
│   │   ├── formStyles.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── tailwind.config.js
```

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/muskanji1007-lang/CCC-Event-Registration-page-.git
cd CCC-Event-Registration-page-

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts local development server (`http://localhost:5173`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run lint` | Runs ESLint across all source files |
| `npm run preview` | Previews the production build locally |

---

## Customizing Event Details

Update `src/config/eventConfig.js` whenever the finalized event name, schedule, venue, or coordinator contacts are ready — no component changes required.

---

<div align="center">

Built for **Cloud Computing Cell (CCC)** · Ajay Kumar Garg Engineering College, Ghaziabad  
*Think · Develop · Deploy*

</div>
