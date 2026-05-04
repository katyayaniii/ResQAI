# ResQAI – Emergency Response System

ResQAI is a browser-based emergency decision-support tool that helps users instantly assess the severity of any medical or physical emergency and receive clear, step-by-step first aid guidance — no installation required.

> ⚠️ **Disclaimer:** ResQAI is a decision-support tool only. It is **NOT** a replacement for professional medical advice or emergency services. Always call **112** (India) or your local emergency number in a life-threatening situation.

---

## What is ResQAI?

ResQAI is not just a first aid guide. It is a smart emergency triage tool that:

- Accepts a plain-text description of any emergency situation
- Automatically detects the risk level (High / Medium / Low)
- Gives step-by-step first aid instructions based on the detected risk
- Surfaces emergency contact numbers instantly via a Kill Switch
- Works entirely in the browser — no backend, no installation

---

## How It Works

1. **Sign up or log in** to access the dashboard
2. **Describe the emergency** in the text area (e.g. "Person is unconscious and not breathing")
3. **Click Analyze Emergency** (or press `Ctrl + Enter`)
4. ResQAI scans your description and classifies the risk level:
   - 🔴 **High** — Life-threatening (cardiac arrest, choking, severe bleeding, stroke, etc.)
   - 🟡 **Medium** — Needs medical attention (fracture, high fever, fainting, asthma attack, etc.)
   - 🟢 **Low** — Manageable at home (minor cuts, insect bites, mild headache, cold/flu, etc.)
5. The dashboard instantly shows:
   - Risk Assessment with animated level bars
   - Detected issue summary
   - Numbered first aid steps
   - Suggested action (call 112 / visit ER / monitor at home)

---

## Interface

### Auth Page
- Sign In and Create Account tabs
- Email + password fields with show/hide toggle
- Live password strength meter on signup
- Form validation before entering the dashboard

### Dashboard
- **Emergency Description Box** — Type your situation (up to 500 characters with live counter)
- **Quick Examples** — One-click chips to fill in pre-written scenarios:
  - Cardiac Arrest, Severe Allergy, Fracture, High Fever, Minor Cut
- **Risk Assessment Card** — Animated bars showing Low / Medium / High probability
- **Detection Result Card** — Situation summary, detected issue, and risk label
- **First Aid Steps Card** — Numbered steps tailored to the detected risk level
- **Emergency Override (Kill Switch)** — Red button that opens a full-screen overlay with all emergency numbers (112, 108, 101, 100)

---

## Features

**Emergency Analysis**
- Keyword-based risk detection across 100+ emergency terms
- Three risk tiers: High, Medium, Low
- Fallback regex matching for broad terms (pain, bleeding, swelling, etc.)
- Animated results with risk bars and step-by-step first aid

**Quick Examples**
- Pre-filled scenario chips for instant testing
- Covers cardiac, allergic, trauma, fever, and minor injury cases

**Emergency Override**
- Kill Switch button always visible on the dashboard
- Opens an overlay with Indian emergency numbers: 112, 108, 101, 100
- Inline alert also appears below the button when activated

**Authentication**
- Sign up and login with client-side validation
- Password strength indicator (Weak → Very Strong)
- Show/hide password toggle

**Keyboard Shortcut**
- `Ctrl + Enter` triggers analysis from anywhere in the form

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, animations) |
| Logic | Vanilla JavaScript |
| Icons | Inline SVG sprite |
| Fonts | Google Fonts (Inter, Syne) |

No frameworks. No build tools. No dependencies.

---

## Project Structure

```
resqai/
├── index.html   # App shell, page layouts, SVG icon sprite
├── style.css    # All styling — auth, dashboard, cards, overlays
└── app.js       # Risk database, detection logic, UI rendering
```

---

## Setup

No installation needed.

```
1. Download or clone the project
2. Open index.html in any modern browser
3. Sign up and start analyzing
```

---

## Future Improvements

- AI/LLM-powered free-form emergency understanding
- Location-based emergency number detection
- History of past analyzed emergencies
- Voice input support
- Offline PWA support
- Localization for multiple countries

---

## Contributing

Contributions are welcome. Open an issue before making major changes.
