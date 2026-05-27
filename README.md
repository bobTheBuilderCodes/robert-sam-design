# Premium Designer Portfolio

A full-stack portfolio starter built with React, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, and MongoDB.

## Apps

- `client`: public portfolio website plus protected admin dashboard
- `server`: API, authentication, content management, uploads, analytics, and MongoDB models

## Highlights

- Dark-first premium portfolio experience with responsive pages
- Dynamic projects, testimonials, skills, and experience content
- Protected admin CMS with draft/publish controls and homepage featuring
- SEO metadata model, contact submissions, and analytics placeholders
- Reusable design system with motion, gradients, and glassmorphism

## Local setup

1. Install dependencies in the root workspace with `npm install`
2. Create `server/.env` from `server/.env.example`
3. Run the API with `npm run dev:server`
4. Run the frontend with `npm run dev:client`

## Admin login seed

Use `npm run seed --workspace server` after setting MongoDB credentials. The seed script creates a default admin user and sample content.
