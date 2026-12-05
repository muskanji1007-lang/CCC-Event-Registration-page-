# CCC Event Registration — Frontend

> **📢 EVENT REGISTRATION NOTICE**  
> Upcoming technical event registrations for **Cloud Computing Cell (CCC), AKGEC** are completely **free** (₹0 participation fee). Registrations are confirmed immediately upon official `@akgec.ac.in` email verification and validation. Event details marked `TBA` can be updated in a single config file once finalized.

A responsive, production-ready React + Vite frontend for managing **Solo** and **Team** event registrations for the **Cloud Computing Cell (CCC)** of **Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad**, integrated with the hardened **DeBugX** REST API backend.

---

## Table of Contents

1. [Project Purpose & Overview](#1-project-purpose--overview)
2. [Tech Stack](#2-tech-stack)
3. [Key Features & Registration Flow](#3-key-features--registration-flow)
4. [Solo and Team Leader Rules](#4-solo-and-team-leader-rules)
5. [Visual Design & Color Palette](#5-visual-design--color-palette)
6. [Architecture & Folder Structure](#6-architecture--folder-structure)
7. [Customizing Event Placeholders](#7-customizing-event-placeholders)
8. [Installation & Local Setup](#8-installation--local-setup)
9. [Environment Variables & Test Keys](#9-environment-variables--test-keys)
10. [Backend API Integration Reference](#10-backend-api-integration-reference)
11. [Strict Validation Rules](#11-strict-validation-rules)
12. [Cloudflare Turnstile & OTP Flow](#12-cloudflare-turnstile--otp-flow)
13. [Available Scripts](#13-available-scripts)
14. [Vercel Deployment Guide](#14-vercel-deployment-guide)
15. [Troubleshooting Guide](#15-troubleshooting-guide)

---

## 1. Project Purpose & Overview

**CCC Event Registration Frontend** provides an editorial dark-themed landing experience and a complete 4-step registration workflow for AKGEC students:
- Presenting the event overview, editable event highlights, and CCC AKGEC identity cleanly across desktop, tablet, and mobile viewports.
- Supporting both **Solo** (1 participant) and **Team** (2 participants) registrations with strict client-side validation matching the backend authority.
- Deriving official institutional emails (`firstName + studentNumber + @akgec.ac.in`) directly from the backend API rather than manual email entry.
- Protecting OTP dispatch with **Cloudflare Turnstile CAPTCHA** (single-use tokens + 60-second resend cooldown).
- Validating submissions via pre-flight review before persisting confirmed registrations and displaying verifiable receipts.

---

## 2. Tech Stack

- **Framework**: React 18 (`react`, `react-dom`)
- **Build Tool**: Vite 7 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 3.4 + PostCSS + Autoprefixer
- **Icons**: `lucide-react`
- **Typography**: `Inter` (UI & headings) and `JetBrains Mono` (technical metadata, student numbers, OTPs, registration IDs)
- **Linting**: ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Bot Protection**: Cloudflare Turnstile (`render=explicit` script in `index.html`)

---

## 3. Key Features & Registration Flow

### Key Features
- **Zero-Placeholder Guesswork**: Unfinalized event name, dates, venue, coordinator contacts, and social links are centralized in `src/config/eventConfig.js`.
- **No Fake Success States**: Review, OTP verification, and final submission strictly depend on authoritative backend responses.
- **Canonical Email Generation**: Official `@akgec.ac.in` addresses are generated via `POST /api/otp/generate-email` and automatically invalidated if the user edits their name or student number.
- **Independent Team Verification**: Both Team Leader and Teammate complete Turnstile + 6-digit OTP verification independently.
- **Receipt Lookup Drawer**: Existing participants can retrieve persisted receipts anytime using their `Registration ID` and `Student Number`.
- **Responsive & Accessible**: Semantic HTML, visible labels, `aria-invalid` / `role="alert"` validation feedback, and zero horizontal overflow down to mobile viewports.

### Registration Workflow Diagram

```text
[Step 01: Details & Mode Selection]
   ├─ Select Solo or Team (2 Members) + Enter Team Name
   ├─ Fill Participant Fields (Name, 24/25 Student No., Phone, Branch, Gender, Residence)
   └─ Derive Official Email (POST /api/otp/generate-email)
          │
          ▼
[Step 02: Email Verification (Independent per Member)]
   ├─ Solve Cloudflare Turnstile Challenge (single-use token)
   ├─ Request 6-Digit OTP (POST /api/otp/send | /api/otp/resend with 60s cooldown)
   └─ Verify 6-Digit Code within 5 Minutes (POST /api/otp/verify)
          │
          ▼
[Step 03: Pre-Flight Review]
   └─ Validate Full Payload & Uniqueness without DB Write (POST /api/registrations/review)
          │
          ▼
[Step 04: Confirmed Registration & Receipt]
   ├─ Save Confirmed Record (POST /api/registrations)
   ├─ Confirmation Email Sent STRICTLY to Team Leader
   └─ Optional Receipt Lookup (GET /api/registrations/:id?studentNumber=...)
```

---

## 4. Solo and Team Leader Rules

### Solo Registration (`registrationType: "solo"`)
1. A solo participant is designated as their own **Team Leader** (`isLeader: true`).
2. Submitted as a flat solo payload containing **one** participant plus a unique `teamName`.
3. Only one institutional email verification (Turnstile + OTP) is required.
4. Official confirmation email is sent directly to the solo participant's verified AKGEC email.

### Team Registration (`registrationType: "team"`)
1. A team consists of **exactly two** participants:
   - `members[0]`: **Team Leader** (`isLeader: true`)
   - `members[1]`: **Teammate** (`isLeader: false`)
2. Both members must have distinct `24`/`25` student numbers and independently verify their own `@akgec.ac.in` email.
3. The official registration confirmation email is sent **strictly to the Team Leader**.

---

## 5. Visual Design & Color Palette

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| Primary Background | `#101113` | Main page canvas, input surfaces |
| Secondary Surface | `#181A1E` | Section bands, form sub-cards, brief panel |
| Elevated Card | `#1C1F24` / `#202329` | Main registration container, highlight cards, secondary buttons |
| Hairline Border | `#2A2E37` / `#373C47` | Clean architectural borders and dividers |
| Primary Text | `#F5F5F5` | Headings, values, active labels |
| Secondary Text | `#9CA3AF` / `#6B7280` | Body copy, hints, metadata keys |
| Accent | `#B6E36A` (hover `#C5EC82`) | Primary CTAs, active step pills, verified badges, focus borders |

---

## 6. Architecture & Folder Structure

```text
ccc-event-registration/
├── .env.example                            # Template for VITE_API_BASE_URL & VITE_TURNSTILE_SITE_KEY
├── .gitignore                              # Ignores node_modules, dist, .env*
├── eslint.config.js                        # ESLint 9 flat config for React + Vite
├── index.html                              # Fonts + Cloudflare Turnstile explicit script
├── package.json                            # Dependencies and npm scripts
├── postcss.config.js                       # PostCSS plugins (Tailwind + Autoprefixer)
├── tailwind.config.js                      # Custom charcoal, ink, and limeaccent tokens
├── vite.config.js                          # Vite React plugin configuration
└── src/
    ├── App.jsx                             # Root layout assembling all sections
    ├── index.css                           # Tailwind layers & subtle editorial grid pattern
    ├── main.jsx                            # React DOM entry point
    ├── config/
    │   └── eventConfig.js                  # Editable event title, schedule, venue & contacts
    ├── services/
    │   └── apiService.js                   # Fetch wrapper & DeBugX backend API client
    ├── utils/
    │   ├── formStyles.js                   # Shared dark input class helper
    │   └── validation.js                   # Client-side validation rules & branch constants
    └── components/
        ├── AboutSection.jsx                # 01 // About the Event editorial section
        ├── EventHighlights.jsx             # 02 // Event Highlights & Information grid
        ├── Footer.jsx                      # CCC AKGEC identity, coordinators & social links
        ├── FormField.jsx                   # Accessible form field wrapper & error display
        ├── HeroSection.jsx                 # Editorial hero + Event Brief card
        ├── LoadingButton.jsx               # Button with primary/secondary/ghost & spinner states
        ├── Navbar.jsx                      # Sticky top navigation + mobile menu drawer
        ├── OtpVerification.jsx             # Independent Turnstile + 6-digit OTP verification cards
        ├── ParticipantForm.jsx             # Reusable participant form + backend email generator
        ├── RegistrationReview.jsx          # Pre-flight review summary before final submission
        ├── RegistrationSection.jsx         # 4-step workflow coordinator + receipt lookup drawer
        ├── RegistrationSuccess.jsx         # Confirmation screen + ID copy + live receipt fetch
        ├── RegistrationTypeSelector.jsx    # Solo vs Team radio card selector
        └── TurnstileWidget.jsx             # Explicit Cloudflare Turnstile widget wrapper
```

---

## 7. Customizing Event Placeholders

When the event name, date, venue, or coordinator contacts are finalized, update **`src/config/eventConfig.js`** without modifying any UI component:

- `eventName`: Replace `'Event Name — TBA'` with the finalized event title.
- `eventStatusBadge`: Update status label (e.g., `'REGISTRATIONS OPEN'`).
- `heroHeadline` & `heroDescription`: Customize hero copy.
- `about`: Update editorial description and pillar cards.
- `highlights`: Update **Event Title**, **Date & Schedule**, **Venue**, **Eligibility**, **Team Format**, and **Registration Fee**.
- `coordinators` & `socials`: Add real coordinator phone numbers and official CCC social URLs.

---

## 8. Installation & Local Setup

### Prerequisites
- Node.js `v18+` (tested on `v24.21.0`)
- npm `v9+` (tested on `v11.19.0`)
- Running instance of the DeBugX backend locally (`http://localhost:3000`) or pointing to the Render backend (`https://registration-form-for-event.onrender.com`)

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
3. Create your local environment file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 9. Environment Variables & Test Keys

| Variable | Required | Default / Example | Purpose |
|----------|:--------:|-------------------|---------|
| `VITE_API_BASE_URL` | **Yes** | `http://localhost:3000` (local) / `https://registration-form-for-event.onrender.com` (prod) | Base URL of the registration backend API |
| `VITE_TURNSTILE_SITE_KEY` | **Yes** | `1x00000000000000000000AA` (dev test key) | Public Cloudflare Turnstile Site Key |

### Cloudflare Public Development Site Keys

| Behavior | `VITE_TURNSTILE_SITE_KEY` | Notes |
|----------|---------------------------|-------|
| **Always Passes** | `1x00000000000000000000AA` | Development test key only (requires matching test secret on backend) |
| **Always Blocks** | `2x00000000000000000000AB` | Useful for testing CAPTCHA failure UI |
| **Forces Interactive** | `3x00000000000000000000FF` | Forces interactive challenge |

> [!CAUTION]
> Never place backend secrets (`MONGO_URI`, `BREVO_API_KEY`, `OTP_SECRET`, or `TURNSTILE_SECRET_KEY`) in frontend code or `.env` files shipped to the browser.

---

## 10. Backend API Integration Reference

All API calls are implemented in `src/services/apiService.js` with network failure handling, non-JSON guards, and preservation of backend HTTP `400`, `409`, `429`, and `500` error messages.

| Function | Method & Endpoint | Purpose |
|----------|-------------------|---------|
| `generateCollegeEmail(fullName, studentNumber)` | `POST /api/otp/generate-email` | Derives official `@akgec.ac.in` email without sending OTP |
| `sendOtp({ fullName, studentNumber, email, turnstileToken })` | `POST /api/otp/send` | Sends 6-digit OTP (protected by Turnstile) |
| `resendOtp({ fullName, studentNumber, email, turnstileToken })` | `POST /api/otp/resend` | Resends OTP after 60s cooldown with fresh Turnstile token |
| `verifyOtp({ email, otp })` | `POST /api/otp/verify` | Verifies 6-digit single-use OTP |
| `reviewRegistration(payload)` | `POST /api/registrations/review` | Pre-flight validation of OTP status & uniqueness |
| `submitRegistration(payload)` | `POST /api/registrations` | Persists confirmed registration in MongoDB |
| `getRegistrationReceipt(registrationId, studentNumber)` | `GET /api/registrations/:id?studentNumber=...` | Fetches confirmed registration receipt |

---

## 11. Strict Validation Rules

Client-side validation in `src/utils/validation.js` mirrors the backend Zod schemas:

| Field | Constraints | Pattern / Options |
|-------|-------------|-------------------|
| `fullName` | Required, `2–100` chars, letters & spaces only | `/^[A-Za-z\s]+$/` |
| `studentNumber` | Required, `7` or `8` digits starting with `24` or `25` | `/^(?:24|25)\d{5,6}$/` |
| `phone` | Required, `10`-digit Indian mobile number | `/^[6-9]\d{9}$/` |
| `branch` | Required, exact 12 AKGEC branches | `CSE`, `CSE(AIML)`, `CSE(DS)`, `CSIT`, `CS`, `CS(Hindi)`, `AIML`, `IT`, `ECE`, `EN`, `Mechanical`, `Civil` |
| `gender` | Required | `Male`, `Female` |
| `residence` | Required | `Hosteller`, `Day Scholar` |
| `teamName` | Required, `2–50` chars | Trimmed string |

In **Team** mode, Leader and Teammate student numbers must also differ. The backend remains the final authority for all validation and duplicate checks.

---

## 12. Cloudflare Turnstile & OTP Flow

- **Explicit Widget Lifecycle**: `TurnstileWidget.jsx` waits for `window.turnstile` from `index.html`, renders with `action: 'otp_send'` and `theme: 'dark'`, and exposes `reset()`.
- **Single-Use Token Enforcement**: Tokens are cleared and the widget is reset immediately after every `sendOtp`, `resendOtp`, or API error.
- **60-Second Cooldown & 5-Minute Expiry**: `OtpVerification.jsx` enforces a live 60s countdown before `Resend OTP` becomes enabled and accepts only 6 numeric digits.
- **Stale Verification Protection**: Editing `fullName` or `studentNumber` in Step 1 clears `collegeEmail` and resets `emailVerified` to `false`.

---

## 13. Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts local Vite dev server (`http://localhost:5173`) |
| `npm run build` | Builds optimized production bundle into `dist/` |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files |
| `npm run preview` | Previews the built `dist/` bundle locally |

---

## 14. Vercel Deployment Guide

1. Push this repository to GitHub (`main` branch).
2. Import the repository in [Vercel](https://vercel.com).
3. Keep **Framework Preset** as `Vite` and **Root Directory** as `./`.
4. Add the production **Environment Variables** in Vercel Project Settings:
   - `VITE_API_BASE_URL`: `https://registration-form-for-event.onrender.com`
   - `VITE_TURNSTILE_SITE_KEY`: Your production Cloudflare Turnstile Site Key configured for your Vercel domain.
5. Ensure the Render backend's `FRONTEND_ORIGIN` environment variable includes your deployed Vercel URL (without a trailing slash).

---

## 15. Troubleshooting Guide

1. **CAPTCHA fails or OTP never sends in production**
   - Verify `VITE_TURNSTILE_SITE_KEY` in Vercel matches your Cloudflare Turnstile widget for the deployed domain (do not use `1x00000000000000000000AA` in production).
2. **CORS error when calling the backend**
   - Confirm `VITE_API_BASE_URL` points to `https://registration-form-for-event.onrender.com` and that your frontend origin is listed in the backend's `FRONTEND_ORIGIN`.
3. **Validation Error: `Student number must start with 24 or 25.`**
   - Eligibility is restricted by the backend to `24`-batch and `25`-batch AKGEC students.
4. **Slow first API response on Render**
   - Render free-tier services sleep after inactivity; the initial request may take 20–50 seconds while the backend wakes up.

---

*Built for the **Cloud Computing Cell (CCC)**, Ajay Kumar Garg Engineering College, Ghaziabad.*
