# Navneet Sharma — Backend Developer Portfolio

Personal developer portfolio showcasing backend engineering projects, database and API optimization benchmarks, education, virtual internship experience, and certifications.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), Vite 8
- **Styling:** Tailwind CSS v4
- **Animations & Smooth Scroll:** GSAP 3 (`ScrollTrigger`), Lenis
- **Contact Form:** EmailJS (`@emailjs/browser`) with `mailto:` fallback

## Local Development

```bash
npm install
npm run dev
```

Create a `.env` file based on `.env.example` with your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Build & Lint

```bash
npm run lint
npm run build
```
