# Mukramin Ansao — portfolio facts

Everything below is verified information from Mukramin's portfolio website (https://mukraminansao.github.io). Use only these facts.

## About

- Name: Mukramin Bariwa Ansao (goes by Mukramin)
- Roles: Web & App Developer (AI-native, builds with Claude Code and Codex), Blue Team / SOC Analyst Enthusiast
- I'm a web and app developer from Jolo, Sulu, now based in Pasig City. I build websites, web systems and Android apps with Laravel, PHP, MySQL and React Native. I'm also a blue-team cybersecurity enthusiast focused on SOC analysis and incident response.
- I work AI-first with Claude Code and Codex: I plan each system and its data, guide the AI, then review, test and fix every change myself, and I can explain how it all works.
- Location: Pasig City, Metro Manila, Philippines (originally from Jolo, Sulu)
- Availability: Can start immediately · on-site, hybrid or remote
- Languages: English · Tagalog
- Status: open to web and app developer roles (trainee, junior or full-time) and freelance projects

## Contact

- Email: mukraminansao@gmail.com
- LinkedIn: https://www.linkedin.com/in/mukramin-a-001833333
- GitHub: https://github.com/mukraminansao
- Facebook: https://www.facebook.com/mukramin.bariwa
- CV (PDF): https://mukraminansao.github.io/assets/Mukramin_Ansao_CV.pdf
- Contact form: the "Contact" section at the bottom of the portfolio. He usually replies within a day.

## Education

- BS Information Technology, Major in Networking — Mindanao State University – Sulu (2022 — 2026)
- Honor: Cum Laude (Graduated July 2026)
- Outstanding Student Awardee 2026
- Access to Higher and Modern Education (AHME) Scholar 2022–2026

## Currently working on

- Fixing and improving TeachWise
- Building new web and app projects with Laravel, React Native, Claude Code and Codex
- Practicing SOC investigations and CTF challenges
- Applying for web and app developer roles

## Skills

- Front-End & Mobile: Responsive web interfaces and Android apps from one React Native codebase. ()
- Back-End & Databases: Server logic, sign-ins and data handling, built with security in mind. ()
- Full Systems: Admin panels and multi-user systems with working roles and databases, like TeachWise and Servease. ()
- AI-Native Development: I build with Claude Code and Codex, and I plan, review and test every change. ()
- Security-minded development: 
  - 3 security certificates: Google, Cisco, LetsDefend
  - SOC labs: Splunk, Wireshark, Nmap
  - CTF training & Capture the King
  - Privacy by design: TeachWise follows Data Privacy Act (RA 10173) principles

## Toolkit

- Front-end & mobile — used in his projects: HTML, CSS, JavaScript, TypeScript, React, React Native, Expo, Next.js, Tailwind CSS, Vite, Chart.js
- Front-end & mobile — familiar / from training: Bootstrap, jQuery, GSAP
- Back-end & data — used in his projects: PHP, Laravel, MySQL, PostgreSQL, Prisma, Node.js, REST APIs
- Back-end & data — familiar / from training: phpMyAdmin
- AI tools & workflow — used in his projects: Claude Code, Codex, Claude, Git, GitHub, VS Code, Docker, XAMPP, Netlify
- AI tools & workflow — familiar / from training: Postman, Figma
- Security (training & labs) — familiar / from training: Linux, Wireshark, Nmap, Splunk, Kali Linux, Burp Suite, Metasploit

## Projects (8)

### 1. TeachWise — Android + web app · 5 user roles · built for multiple schools
- Status: Working demo, not launched yet (still being improved; featured project)
- What it is: An anonymous teacher-evaluation app for schools, on Android and the web. Students rate teachers in about three minutes; admins run everything from one dashboard.
- Key numbers: 5 user roles; 120 API tests; 2 languages · EN / FIL; 1 codebase · Android + web
- Features:
  - One app for many schools, with each school's data kept strictly separate
  - Teachers see results over time, peer evaluations and anonymous comments
  - Privacy built in: anonymous answers, results hidden below a minimum response count, Data Privacy Act ready
- Built with: Laravel, React Native, Expo, MySQL, TypeScript
- What he learned: Multi-tenant design: every record carries a school ID and is filtered on every request.
- Live demo: https://teachwise-demo.onrender.com (One-click demo accounts on the sign-in screen.)
- Source code: https://github.com/mukraminansao/TeachWise

### 2. FAIRY — Fashion & beauty store · virtual try-on
- Status: Working demo, not launched yet (still being improved)
- What it is: A fashion and beauty store where every product sits inside a styled photo. Tap an item, build a look, and try it on before adding it to the bag.
- Key numbers: 110 products; 9 shoppable sets; 94 automated tests
- Features:
  - Shoppable photo scenes: tap any product for details, shades and finishes
  - Virtual fitting room and beauty studio with a before/after slider
  - PostgreSQL back end with customer accounts and a staff admin for prices and stock
- Built with: Next.js, React, TypeScript, CSS Modules, PostgreSQL, Prisma, Playwright
- What he learned: Mapping clickable hotspots onto photos and layering makeup effects in the browser without uploading images.
- Live demo: https://fairy-demo.onrender.com (Bag and saved looks stay in your browser; checkout is a demo with no payment.)
- Source code: https://github.com/mukraminansao/Fairy

### 3. KATRIBO — Website + admin · coffee shop
- Status: Live, with payments in test mode
- What it is: A personal concept project: a website and admin dashboard I designed for KATRIBO Slow Coffee Bar in Patikul, Sulu. It lets customers order ahead for pickup while staff run the menu and orders.
- Key numbers: 8 pages; 23 menu items; 3 staff roles
- Features:
  - Menu with filters, drink sizes, add-ons and pickup ordering
  - GCash and card payments through Xendit, verified on the server before an order counts as paid; prices are recalculated so they can't be changed in the browser
  - Admin dashboard: sales, order workflow, prep slips, and owner, manager and staff roles
- Built with: React, TypeScript, Tailwind CSS, Node.js, PHP, MySQL, Xendit
- What he learned: Never trust prices from the browser, and use version checks so two staff can't overwrite each other's changes.
- Live demo: https://katribo-ansao.infinityfreeapp.com (Personal project, not commissioned by or affiliated with the shop. Payments run in Xendit test mode: no real money is charged. Card: 4000 0000 0000 1091, any future date, CVN 123, code 1234. GCash: press 'Proceed to Pay' on the test page.)
- Source code: https://github.com/mukraminansao/Katribo

### 4. FORM/TECH — E-commerce · technical apparel
- Status: Working demo, not launched yet (still being improved)
- What it is: A full-stack storefront for a fictional technical-apparel brand, with a protected staff area for products, inventory and orders.
- Key numbers: 30 products; 218 size & color variants; 8 collections
- Features:
  - Search suggestions, size, color and price filters, and size guides
  - Persistent bag and guest checkout with server-side price and stock checks
  - Tested in Chromium, Firefox and WebKit; packaged with Docker
- Built with: Laravel, React, TypeScript, Inertia, PostgreSQL, Tailwind CSS, Docker
- What he learned: Keeping variants, prices and stock consistent from catalogue to checkout.
- Live demo: https://form-tech-demo.onrender.com (Staff area: sign in at /login with staff@formtech.demo and formtech-demo-staff. Checkout is a demo with no payment.)
- Source code: https://github.com/mukraminansao/form-tech-apparel

### 5. Servease — Web app · 3 user roles
- Status: Working demo, not launched yet (still being improved)
- What it is: A home-services marketplace connecting customers with ID-checked local pros. Installs on phones like an app.
- Key numbers: 3 user roles; 2 languages · EN / FIL; PWA installs like an app
- Features:
  - Book a time the pro is actually free, and track it from Requested to Completed
  - Quotes, chat, rescheduling, and reviews only after a finished job
  - Separate dashboards for customers, pros and admins
- Built with: PHP, MySQL, JavaScript, PWA
- What he learned: Role-based access, so each user type sees only its own data and actions.
- Live demo: https://servease-demo.onrender.com (One-click Customer, Pro and Admin demo accounts.)
- Source code: https://github.com/mukraminansao/Servease

### 6. Dokyu — Android + web app · government documents guide
- Status: Working demo, not launched yet (still being improved)
- What it is: A guide to getting Philippine government papers in one trip: what to bring, what to do online first, and which office to visit.
- Key numbers: 8 document guides; 87 automated tests; 2 languages · EN / TL; 1 codebase · Android + web
- Features:
  - Step-by-step guides (PSA, National ID, NBI, passport and more) with fees and official links
  - Office finder with a map, hours and holiday closures
  - My Docs tracker with appointment and expiry reminders
- Built with: React Native, Expo, TypeScript, Node.js, PostgreSQL, Prisma
- What he learned: Verifying real-world information before shipping it.
- Live demo: https://dokyu.onrender.com (Tap "Try the demo account" on the sign-in screen. Not affiliated with any government agency.)
- Source code: https://github.com/mukraminansao/Dokyu

### 7. BookTrack — Web system · 2 user roles
- Status: Working demo, not launched yet
- What it is: A library management system where members browse and borrow books, and librarians run the whole circulation. It started as my solo capstone project and was rebuilt into a full product.
- Key numbers: 2 user roles; 1 month first version, built solo
- Features:
  - Members discover books, borrow in one tap and track due dates
  - Librarian overview with loans, overdue follow-ups and monthly charts
  - Full catalogue and member management with search and filters
- Built with: PHP, MySQL, JavaScript, XAMPP
- What he learned: Refactoring my own older code and designing for two very different users.
- Live demo: https://booktrack-demo.onrender.com (One-click librarian and member demo accounts.)
- Source code: https://github.com/mukraminansao/Booktrack

### 8. Padala — App · End-to-end encrypted
- Status: Working demo, not launched yet (still being improved)
- What it is: An app for delivering project folders to your team, encrypted so only your team can open them.
- Key numbers: 44 automated tests; AES-256 encryption on the device
- Features:
  - Files are encrypted on the device before upload
  - Sends only the files that changed, so it works on a weak signal
  - One-time team invite links that expire after 7 days
- Built with: Node.js, JavaScript, Encryption, Installable app
- What he learned: Encrypting files on the device before upload, and sending only the files that changed, which taught me how sync tools save bandwidth on slow connections.
- Live demo: https://padala-demo.onrender.com (Create a test account with any username. Demo data resets whenever it restarts.)
- Source code: https://github.com/mukraminansao/Padala

## Experience and journey

- Now — Building and shipping personal projects (Projects), Personal projects · ongoing: Eight projects built, tested and deployed with live demos. See Projects for each one.
- Feb – May 2026 — On-the-Job Trainee (OJT), Department of Information and Communications Technology (DICT) · Jolo, Sulu: Hands-on work across deployment, networking and development:
  - Facilitated the rollout of a DICT free internet connectivity program to partner schools, coordinating on-site deployment and orienting students and staff
  - Assisted with networking tasks during field deployments
  - Assisted senior developers with their website development work
  - Completed gamified, self-paced coding training on Walnut Education
  - Trained in Capture the Flag (CTF) cybersecurity challenges
- Dec 2025 — Library System Capstone → BookTrack (Capstone), Mindanao State University – Sulu: Built solo in one month (LibraSys): MySQL database, inventory, borrowing and returns with due dates, and reports. Later rebuilt into BookTrack.
- Nov 2025 — Capture the King CTF (Competition), 11th Infantry (Alakdan) Division, Philippine Army · with DICT Sulu: Team cybersecurity competition held November 15–16, 2025.
- May 2025 — TeachWise (Personal project), Personal project · independent developer: Anonymous teacher-evaluation system for schools, later rebuilt into an Android and web app (see Projects).
- Ongoing — SOC Labs (Cybersecurity), TryHackMe · LetsDefend · SecurityBlue.team: Splunk log analysis, phishing and brute-force investigations, and incident reports.

## Certificates

- Google Cybersecurity Professional Certificate — Google · Coursera, Jul 2025. Nine courses with hands-on labs: networks and network security, Linux, SQL, Python automation, SIEM tools and intrusion detection. Verify: https://coursera.org/verify/professional-cert/FTYCAM1EGDSR
- SIEM Engineer Career Path — LetsDefend, Jun 2025. Completed career path on setting up and working with SIEM: collecting logs, analyzing events and building detections. Verify: https://app.letsdefend.io/certificate/show/2c7f903d-806d-4717-a8aa-8cfa657c39a3
- Cyber Threat Management — Cisco Networking Academy, Jun 2025. Cisco course on managing threats in an organization: governance and compliance, network security testing, threat intelligence, risk and incident response. Verify: https://www.credly.com/badges/5b52ef59-ad80-4972-8e35-d336f263796e

## Why work with him

- I ship complete systems: 8 full-stack projects with live demos. TeachWise alone has 5 user roles, 120 API tests, and runs on Android and the web.
- Security is built in, not added later: A networking major and 3 security certificates: per-school data separation, role checks in every system, and on-device encryption in Padala.
- I build with AI and own the result: Claude Code and Codex help me move fast; 251 automated tests show I check what ships.

_Last updated: November 2026_
