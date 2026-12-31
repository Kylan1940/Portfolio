# AGENTS.md

## Project Overview

This repository contains Portfolio V2, a complete redesign of the existing Portfolio V1 project.

The goal is to create a modern, distinctive, professional, and visually engaging personal portfolio for Valerian Kevin Casendra (Kylan1940).

Portfolio V2 should look and feel significantly different from V1. Do not simply recreate the old design with different colors. You are encouraged to explore new layouts, visual concepts, interactions, animations, and component implementations.

However, existing project architecture, essential integrations, and core user experience must be preserved unless there is a clear technical reason to change them.

## 1. Reference Project

Original repository:

https://github.com/Kylan1940/Portfolio

Design color reference:

https://www.mapsai.site/

Before making changes:

1. Inspect the existing source code and understand how the current application works.
2. Review existing API endpoints, database types, environment variables, and integrations.
3. Understand the current Hero/Intro and Navbar behavior.
4. Identify existing reusable logic before implementing replacements.
5. Never assume an existing implementation is unused without checking its references.

The existing repository is the source of truth for functionality and project configuration.

## 2. Technology Stack

Keep the existing technology stack:

- React
- TypeScript
- Vite
- CSS
- Tailwind CSS (already installed)
- Supabase
- Vercel Serverless Functions
- Resend
- GitHub GraphQL API

Use the existing dependencies whenever possible.

### Technology Change Policy

You may recommend changing a framework, library, build tool, or other major technology if there is a genuine technical reason.

However:

- Do not replace technologies simply because you prefer another solution.
- Explain the technical problem with the existing approach.
- Explain the proposed alternative and its advantages.
- Explain possible compatibility, maintenance, and deployment impacts.
- Obtain user approval before performing major technology migrations.

The user is familiar with React, TypeScript, and Vite. Keep implementations understandable and maintainable.

## 3. Directory Structure

**IMPORTANT: Preserve the existing directory structure from V1.**

The directory organization is a project constraint, not a suggestion.

Expected structure:

```text
Portfolio/
├── api/
│   ├── certificates.ts
│   ├── contact.ts
│   ├── github-contributions.ts
│   └── projects.ts
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   ├── lib/
│   │   ├── data.ts
│   │   └── database.types.ts
│   ├── index.css
│   ├── layout.tsx
│   ├── main.tsx
│   └── section.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── AGENTS.md
```

### Directory Rules

- Keep `api/` at the project root.
- Keep `public/` at the project root.
- Keep application components inside `src/components/`.
- Keep shared data, types, and utilities inside `src/lib/`.
- Do not introduce new top-level source directories.
- Do not move existing directories to another location.
- Do not create alternative application architectures.

You may freely:

- Rename existing component files.
- Create new component files.
- Remove unused components.
- Split large components into smaller components.
- Merge components when appropriate.
- Rewrite component implementations.
- Organize component files differently within the existing `src/components/` directory.

The component structure does not need to resemble V1.

The directory structure must remain compatible with V1.

## 4. Design Direction

Create a completely refreshed visual identity.

The design should be inspired by MapsAI's green and yellow color palette.

### Color Palette

- Green: Primary brand color.
- Yellow: Secondary brand color and visual accent.
- White and warm neutral colors: Main backgrounds and surfaces.
- Dark neutral colors: Text and contrast.

Use a consistent set of CSS variables for the design system.

Do not blindly copy MapsAI's layout, components, or overall interface. Only use it as a color reference.

Choose appropriate shades of green and yellow that provide good contrast, readability, and visual consistency.

### Theme

- Light theme only.
- Do not implement dark mode.
- Do not add theme switching functionality.
- Do not introduce automatic dark mode based on system preferences.

Dark mode may be considered in a future version, but it is explicitly outside the scope of V2.

### Visual Quality

The portfolio should feel:

- Modern and professional.
- Distinctive rather than template-like.
- Clean and well-organized.
- Visually interesting without unnecessary decoration.
- Consistent across all sections.
- Suitable for a professional developer portfolio.

Avoid generic AI-generated portfolio aesthetics, excessive gradients, excessive glassmorphism, and unnecessary animations.

Do not sacrifice readability for visual effects.

## 5. Hero / Intro

The Hero section is an important part of the existing V1 experience.

Preserve its fundamental interaction and animation concept.

Requirements:

- The Hero must be the initial screen when visitors open the website.
- It should occupy the available viewport height appropriately.
- The Navbar must not be visible while the visitor is still viewing the Hero.
- Preserve the transition from the introductory screen into the About section.
- Preserve the original concept of introducing the portfolio before exposing the main navigation.

You may redesign:

- Typography.
- Layout.
- Background.
- Animation style.
- Decorative elements.
- Transition effects.
- Interactive elements.

The implementation does not need to resemble the original Hero component.

## 6. Navbar

Preserve the original Navbar visibility behavior.

Required behavior:

1. Hidden while the Hero section is visible.
2. Appears when the visitor leaves the Hero section and enters the main portfolio content.
3. Remains fixed and accessible while scrolling through the portfolio.
4. Provides navigation to the main portfolio sections.
5. Supports responsive navigation on mobile devices.

The Navbar must not appear on top of the initial Hero experience.

You may completely redesign its appearance, animations, positioning, and navigation interactions.

Make sure the Navbar does not obscure section headings or important content.

## 7. Portfolio Sections

Keep the essential sections from V1.

Expected sections and order:

1. Hero / Intro
2. About
3. Experience
4. Skills
5. Projects
6. Certificates
7. Contact
8. Footer

### About

Contains personal information, introduction, background, and current focus.

**GitHub Contributions must remain inside the About section**, following the V1 concept.

Do not turn GitHub Contributions into an independent main portfolio section.

### Experience

Present relevant professional and project experience in a clear and readable format.

### Skills

Present technical skills, tools, and other relevant capabilities.

### Projects

Display project information retrieved from the existing Supabase API.

### Certificates

Display certificate information retrieved from the existing Supabase API.

### Contact

Provide a functional contact form that sends messages through the existing contact API.

### Footer

Provide relevant portfolio information and navigation or external links.

All sections may receive completely new layouts and visual implementations.

## 8. Supabase Integration

Supabase integration is essential and must be preserved.

Two main data sources must remain functional:

### Certificates

Existing endpoint:

`GET /api/certificates`

Expected response:

```json
{
  "certificates": []
}
```

The endpoint retrieves records from the `certificates` table.

The frontend must fetch certificate data through this API.

### Projects

Existing endpoint:

`GET /api/projects`

Expected response:

```json
{
  "projects": []
}
```

The endpoint retrieves records from the `projects` table.

The frontend must fetch project data through this API.

### Important Rules

- Do not replace database records with hardcoded arrays.
- Do not use static data as the primary data source.
- Do not remove existing database fields without checking their usage.
- Preserve compatibility with `src/lib/database.types.ts`.
- Preserve existing sorting and filtering capabilities where applicable.
- Implement appropriate loading, error, and empty states.
- Ensure the application remains usable when an API request fails.
- Do not expose private credentials in frontend code.

You may redesign the fetching logic and user interface, but the actual data must continue coming from Supabase.

## 9. GitHub Contributions

Preserve the existing GitHub Contributions functionality.

Existing endpoint:

`GET /api/github-contributions?year=YYYY`

The endpoint uses GitHub GraphQL API to retrieve contribution calendar information.

GitHub username:

`Kylan1940`

Requirements:

- Fetch contribution information dynamically.
- Preserve year selection functionality.
- Display total contributions.
- Display contribution activity across the calendar.
- Provide loading and error states.
- Keep the feature inside the About section.

Do not replace actual GitHub contribution data with mock data.

Never expose `GITHUB_TOKEN` to the browser.

## 10. Contact API

Preserve the existing email functionality.

Existing endpoint:

`POST /api/contact`

The API uses Resend to send contact form submissions.

Expected request body:

```json
{
  "name": "Example Name",
  "email": "example@email.com",
  "subject": "Project Inquiry",
  "message": "Hello!"
}
```

Required fields:

- name
- email
- subject
- message

Requirements:

- Preserve compatibility with the existing API.
- Validate form input.
- Provide submission loading states.
- Display clear success and error messages.
- Prevent accidental duplicate submissions.
- Handle API errors gracefully.
- Do not expose Resend credentials in frontend code.

Do not replace the existing email integration with `mailto:` as the primary contact form implementation.

## 11. Environment Variables

Preserve the existing environment variable configuration.

Expected variables:

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
RESEND_API_KEY=
GITHUB_TOKEN=
```

Never commit actual secrets or credentials.

Do not modify `.env` or expose its contents.

If new environment variables become necessary, explain their purpose and update the relevant configuration documentation.

## 12. Responsive Design

The portfolio must work properly across:

- Desktop.
- Laptop.
- Tablet.
- Mobile devices.

Requirements:

- No horizontal overflow.
- Responsive typography.
- Appropriate content spacing.
- Responsive Navbar.
- Properly sized images and media.
- Functional touch interactions.
- Readable content on narrow screens.

Do not design exclusively for a desktop viewport.

### Short Viewport Handling

Pay particular attention to devices with limited screen height.

The About section and other content sections must not use unnecessarily restrictive fixed heights.

Use natural document flow and appropriate minimum heights.

Visitors should be able to see the beginning of subsequent content when the viewport is short, where the layout allows it.

Do not force all section content into a fixed `100vh` container.

## 13. Animations and Interactions

You are encouraged to create new animations and interactions.

However:

- Animations must serve a purpose.
- Avoid excessive motion.
- Keep transitions smooth.
- Avoid unnecessary layout shifts.
- Respect `prefers-reduced-motion`.
- Ensure animations do not interfere with scrolling or navigation.
- Avoid expensive continuous animations that negatively affect performance.

Prioritize a smooth and responsive experience.

## 14. Accessibility and SEO

Follow basic accessibility practices.

- Use semantic HTML.
- Provide accessible labels.
- Maintain sufficient color contrast.
- Support keyboard navigation.
- Provide meaningful alternative text for relevant images.
- Use appropriate heading hierarchy.
- Ensure interactive elements have clear accessible names.

Preserve and improve existing SEO configuration where appropriate.

Check:

- Page title.
- Meta description.
- Open Graph metadata.
- Favicon.
- `robots.txt`.
- `sitemap.xml`.

Do not remove existing SEO-related files without a valid reason.

## 15. Code Quality

Write clean, maintainable, and properly typed code.

Requirements:

- Use TypeScript appropriately.
- Avoid unnecessary `any`.
- Avoid duplicated logic.
- Keep components reasonably focused.
- Use reusable components where they provide real value.
- Handle asynchronous operations correctly.
- Clean up event listeners and observers.
- Avoid unnecessary dependencies.
- Avoid unused imports and variables.
- Follow the existing ESLint configuration.

Do not overengineer simple features.

## 16. Performance

Prioritize:

- Fast initial loading.
- Efficient React rendering.
- Optimized assets.
- Appropriate lazy loading.
- Minimal unnecessary dependencies.
- Efficient animations.
- Proper API loading and error handling.

Avoid introducing large libraries for functionality that can reasonably be implemented with existing dependencies.

## 17. Development and Validation

Before considering an implementation complete, run:

```bash
npm run lint
npm run build
```

Resolve relevant errors before finishing.

Also verify:

- Hero and Navbar transitions.
- Navigation between sections.
- Mobile responsiveness.
- Supabase certificate fetching.
- Supabase project fetching.
- GitHub Contributions fetching.
- Contact form submission.
- Loading, error, and empty states.
- Vercel API compatibility.

Do not claim a feature works if it has not been tested or verified.

## 18. Working Principles

Follow these principles throughout development:

1. Understand existing functionality before modifying it.
2. Preserve the original directory architecture.
3. Keep all essential integrations functional.
4. Prefer a fresh design over copying V1.
5. Do not introduce unnecessary architectural complexity.
6. Do not replace working technologies without justification.
7. Explain significant technical decisions.
8. Never silently remove existing functionality.
9. Do not use mock data as a replacement for real integrations.
10. Prioritize maintainability and user experience.

When a requirement is ambiguous or a major architectural change is necessary, explain the situation and ask the user before proceeding.

---

## Final Objective

Build a Portfolio V2 that feels like a completely new portfolio rather than a visual update of V1.

The visual identity should be built around green and yellow, with a modern light interface, thoughtful animations, responsive layouts, and a distinctive design language.

At the same time, preserve the original project architecture, Hero-to-Navbar interaction, Supabase integrations, GitHub Contributions, and functional email contact system.

**Freedom in design. Consistency in architecture. Reliability in functionality.**