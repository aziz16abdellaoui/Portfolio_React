# Portfolio v2 Launch - LinkedIn Celebration Pack

## Post Draft (Copy/Paste)
Today I am excited to launch the new version of my portfolio website.

This release reflects my growth as a Junior Cybersecurity Analyst focused on Security Automation, Vulnerability Assessment, and SOC-style Monitoring.

What I improved in this version:
- Repositioned my profile to align with my latest CV and real internship outcomes
- Updated About and Experience sections with measurable impact from Amaris Consulting, Defensy, and AGIL TUNISIE
- Introduced a new humanized design direction with better storytelling and stronger visual identity
- Integrated new professional photos for a more personal and authentic presentation
- Hardened the contact flow with anti-spam controls (honeypot, timing checks, cooldown, stricter validation)
- Strengthened security headers and CSP in production
- Added CI/CD security gates (secret scanning, dependency review, production dependency audit)
- Added Dependabot for continuous dependency and GitHub Actions updates
- Deployed securely to Heroku and validated live security headers on production

Live Portfolio:
- https://www.mohamedazizabdellaoui.dev

I am open to Junior Cybersecurity Analyst, SOC Analyst, and Security Automation opportunities.

Feedback is welcome.

#Cybersecurity #SOC #SecurityAutomation #BlueTeam #VulnerabilityAssessment #DevSecOps #Python #Portfolio #OpenToWork

---

## Short Version (Optional)
New portfolio version is live.

Highlights:
- CV-aligned cybersecurity positioning
- Amaris/Defensy/AGIL experience updates
- New humanized UI + professional photos
- Contact form anti-spam hardening
- CI/CD security checks + Dependabot

Live: https://www.mohamedazizabdellaoui.dev

#Cybersecurity #SecurityAutomation #SOC #OpenToWork

---

## Release Highlights (Technical)

### Content & Positioning
- Rewrote core profile messaging around cybersecurity outcomes
- Updated experience timeline with current internships and measurable achievements
- Refreshed metadata and branding to match new professional positioning

### UI/UX Redesign
- Implemented a new visual system with cleaner hierarchy and stronger trust signals
- Refreshed hero and about sections with clearer narrative and impact metrics
- Integrated user-provided portraits into the experience flow

### Security Hardening
- CSP and security headers enforced in production
- Contact form protections:
  - Input sanitization
  - Email validation
  - Honeypot bot trap
  - Minimum fill-time control
  - Submission cooldown/rate-limit behavior
- Environment variable guardrails for contact service availability

### CI/CD & Maintenance
- CI checks: lint, build, audit, CodeQL
- Added secret scanning and dependency review gates
- Added production dependency audit threshold
- Added Dependabot for automated package and workflow updates
- Pinned Node/NPM engines for predictable deploy runtime

---

## Suggested LinkedIn First Comment
If you test the site and notice anything I can improve (content, UX, or security), I would really appreciate your feedback.

---

## Credits / Personal Note
Built and iterated with a security-first mindset: ship fast, verify continuously, and improve in public.
