export const PROJECTS = [
  {
    slug: "darnqach",
    title: "Dar Nqach",
    pitch:
      "A WordPress and WooCommerce store for Moroccan-inspired decor, featuring product categories, individual product pages, a blog, and SEO configuration with Rank Math.",

    tags: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Astra",
      "Rank Math SEO",
      "E-Commerce",
      "SEO",
    ],

    liveUrl: null,
    repoUrl: null,
    featured: true,

    brief:
      "Dar Nqach is an e-commerce project focused on Moroccan-inspired decorative objects. The goal was to bring the shop, product catalog, editorial content, and decor inspiration together in one WordPress website.",

    build: [
      {
        title: "Setting up the WordPress and WooCommerce store",
        desc: "Built the site on WordPress with WooCommerce, using the Astra theme and Elementor. Organized the main pages around the shop, customer journey, blog, and decor inspiration section.",
      },
      {
        title: "Structuring the product catalog",
        desc: "Created product pages and grouped the published products into categories, giving visitors clear ways to explore the decor collection. The store uses Moroccan dirhams (MAD) for its pricing.",
      },
      {
        title: "Configuring SEO with Rank Math",
        desc: "Configured Rank Math for search appearance, including SEO titles and meta descriptions for published content, canonical URLs, indexation settings, and XML sitemaps.",
      },
      {
        title: "Connecting editorial content and inspiration",
        desc: "Included a blog and a dedicated decor inspiration page alongside the shop, extending the site beyond product listings and creating additional paths for visitors to explore.",
      },
    ],

    gallery: [
      "/Gallery/darnqach1.png",
      "/Gallery/darnqach2.png",
      "/Gallery/darnqach3.png",
    ],

    outcome:
      "Delivered a WordPress and WooCommerce storefront for Moroccan-inspired decor, bringing together product categories, product pages, blog content, and a decor inspiration section. The project also includes a Rank Math SEO setup with configured metadata and XML sitemaps.",
  },
  {
    slug: "assurvexa",
    title: "Assurvexa",
    pitch:
      "A full-stack insurance management platform built with React, Laravel, and MySQL, featuring a decoupled REST API architecture, user onboarding, and structured data workflows.",
    tags: [
      "React",
      "Laravel",
      "MySQL",
      "REST API",
      "Docker",
      "Full-Stack",
      "Authentication",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/SaouiYassir/Assurvexa",
    featured: true,

    brief:
      "Assurvexa was built as a full-stack web application designed to modernize insurance management workflows. The objective was to create a reliable, scalable platform that connects a responsive React interface to a structured Laravel API and relational MySQL database.",

    build: [
      {
        title: "Architecting a decoupled full-stack foundation",
        desc: "Separated the codebase into dedicated Assurvexa-Frontend (React) and Assurvexa-Backend (Laravel) modules communicating over RESTful endpoints. This architecture keeps UI development and server-side business logic independent, maintainable, and ready to scale.",
      },
      {
        title: "Building the Laravel REST API & MySQL database",
        desc: "Designed the relational MySQL schema and implemented Laravel controllers to handle core CRUD operations, validation, and data persistence. Focused on clean MVC structure and reliable endpoint behavior for creating, updating, and deleting records.",
      },
      {
        title: "Developing the React interface & API integration",
        desc: "Built an interactive React frontend connected directly to the Laravel backend, including API-driven user registration and structured management views. Prioritized responsive layouts and clear form feedback so daily operations stay fast and intuitive.",
      },
      {
        title: "Code quality & iterative refinement",
        desc: "Maintained a structured multi-branch workflow across backend controllers and frontend screens, resolving edge cases in record deletion and API synchronization to deliver a stable, portfolio-ready full-stack application.",
      },
    ],

    gallery: [
      "/Gallery/assurvexa1.png",
      "/Gallery/assurvexa2.png",
      "/Gallery/assurvexa3.png",
    ],

    outcome:
      "Delivered a full-stack insurance management platform combining a React frontend, a Laravel REST API, and a MySQL database. The project demonstrates end-to-end engineering across database design, backend controller logic, API integration, and responsive UI development.",
  },
  {
    slug: "casablanca-location",
    title: "Casablanca Location",
    pitch:
      "A modern car rental platform designed for a Casablanca agency, featuring a premium UI, responsive catalogue, WhatsApp reservations, and SEO-first architecture.",
    tags: [
      "React",
      "React Router",
      "EmailJS",
      "WhatsApp Booking",
      "SEO",
      "Design System",
    ],
    liveUrl: "https://casablanca-agency.vercel.app/",
    repoUrl: null,
    featured: true,

    brief:
      "Casablanca Location was built as a complete digital experience for a Moroccan car rental agency. The objective was to create a modern website that inspires trust, showcases the vehicle fleet, and allows customers to request reservations without requiring a complex backend.",

    build: [
      {
        title: "Designing a complete booking experience",
        desc: "Designed a responsive booking journey centered around a searchable vehicle catalogue, detailed car pages, and reservation requests sent directly through WhatsApp and EmailJS. The experience minimizes friction while remaining simple for both customers and the agency.",
      },
      {
        title: "Creating the Atlas Warm design system",
        desc: "Developed a reusable design system built around warm neutral colors, terracotta accents, elegant typography (Fraunces + Inter), consistent spacing tokens, reusable UI components, and accessibility-first principles. The result is a premium visual identity tailored to the Moroccan market.",
      },
      {
        title: "Building an SEO-first React architecture",
        desc: "Implemented reusable SEO components with dynamic meta tags, Open Graph support, canonical URLs, structured data (Schema.org AutoRental), sitemap generation, robots.txt, and optimized social sharing to improve discoverability and search engine visibility.",
      },
      {
        title: "Performance & user experience",
        desc: "Optimized responsive layouts, lazy-loaded media, accessible navigation, smooth animations, and reusable React components to deliver a fast, maintainable, and production-ready application across desktop, tablet, and mobile devices.",
      },
    ],

    gallery: [
      "/Gallery/casablanca-location-1.png",
      "/Gallery/casablanca-location-2.png",
      "/Gallery/casablanca-location-3.png",
      "/Gallery/casablanca-location-4.png",
    ],

    outcome:
      "Delivered a production-ready React application featuring a responsive vehicle catalogue, WhatsApp reservation workflow, contact forms powered by EmailJS, comprehensive SEO optimization, and a scalable design system. The project serves as a reusable foundation for future rental agencies while providing a polished showcase piece for the portfolio.",
  },
  {
    slug: "marrakech-location",
    title: "Marrakech Location",
    pitch:
      "A full car-rental platform shipped for a Moroccan agency — booking flow, live catalogue, zero backend cost.",
    tags: ["React", "WhatsApp booking", "EmailJS"],
    liveUrl: "https://marrakech-agency.vercel.app/",
    repoUrl: null,
    featured: true,
    brief:
      "A Marrakech-based car rental agency needed an online presence that could showcase their fleet and let customers request bookings — without the cost or complexity of a custom backend.",
    build: [
      {
        title: "Starting with zero backend cost",
        desc: "Early data lived in a Google Sheet fetched client-side, with WhatsApp `wa.me` links handling bookings. This let the client launch fast and validate demand before any backend investment was justified.",
      },
      {
        title: "Fixing a stacking-context bug",
        desc: "The booking modal was getting trapped behind other elements due to nested stacking contexts. Rendering it through `ReactDOM.createPortal` instead of inline solved it cleanly, independent of parent layout.",
      },
      {
        title: "Building the Atlas Warm design system",
        desc: "The original dark navy and rust palette was replaced with a warm cream, terracotta, and gold system — paired with Fraunces and Inter — to feel more inviting for a customer-facing booking site.",
      },
    ],
    gallery: [
      "/Gallery/marrakech-location-1.jpg",
      "/Gallery/marrakech-location-2.jpg",
      "/Gallery/marrakech-location-3.jpg",
    ],
    outcome:
      "Delivered as a three-route React app with a filterable 30-car catalogue, WhatsApp-based booking, and SEO metadata per page — presented to the client and shared publicly as a portfolio case study.",
  },
  {
    slug: "portfolio",
    title: "Personal portfolio",
    pitch:
      "This site — designed and built from scratch with a custom theming system, responsive layouts, and polished route-based interactions.",
    tags: ["React", "Vite", "Design system"],
    liveUrl: "https://yassirsaoui.vercel.app/",
    repoUrl: null,
    featured: true,
    brief:
      "I needed a portfolio that could represent both sides of my work — a CS student's technical grounding and a freelancer's ability to ship real, polished projects — without relying on a template.",
    build: [
      {
        title: "Persistent dark/light theme",
        desc: "Built with React state, localStorage, and CSS custom properties that toggle a `body.dark-mode` class. The selected theme is preserved between visits without relying on a third-party theme library.",
      },
      {
        title: "Fixing a flash-of-wrong-theme on load",
        desc: "Since theme state initializes from `localStorage` inside React, there was a brief flash before first paint. Solved with a small inline script in `index.html` that sets the class before the app bundle even loads.",
      },
      {
        title: "Consolidating a scattered CSS variable system",
        desc: "Audited every raw color value across components and moved them into `:root` tokens — turning a working-but-messy CSS foundation into a documented, reusable design system.",
      },
    ],
    gallery: ["/Gallery/portfolio-1.jpg", "/Gallery/portfolio-2.jpg"],
    outcome:
      "A responsive portfolio with route-based project case studies, dark/light mode, reusable components, dynamic metadata, and a centralized CSS design system.",
  },
  {
    slug: "minigame",
    title: "Mini Game C++",
    pitch:
      "Polished 2D SFML mini-game with smooth physics, collision response, health HUD, and modular OOP design.",
    tags: ["C++", "OOP", "SFML", "Open source"],
    liveUrl: null,
    repoUrl: "https://github.com/SaouiYassir/miniGame_cpp",
    featured: true,
    brief:
      "I kept rebuilding game loops and entity management from scratch for each small project. I wanted a reusable foundation — clean OOP architecture, smooth animations, and robust collision — that I could extend without rewriting core systems every time.",
    build: [
      {
        title: "Modular OOP architecture",
        desc: "Built with scalable class hierarchy (Entity, Player, Enemy, Projectile) — separation of concerns makes adding new game elements straightforward without touching core engine logic.",
      },
      {
        title: "Smooth physics & collision response",
        desc: "Implements deltaTime-based movement for frame-independent animations, plus AABB collision detection with proper resolution — no jitter or ghosting during gameplay.",
      },
      {
        title: "Health UI & real-time feedback",
        desc: "Integrated HUD with health bars and damage indicators that update dynamically — player feedback feels immediate and polished.",
      },
    ],
    gallery: [
      "/Gallery/minigame1.png",
      "/Gallery/minigame2.png",
      "/Gallery/minigame3.png",
    ],
    outcome:
      "A complete, polished mini-game foundation in C++/SFML — reusable as a template for future 2D projects, eliminating the overhead of rebuilding rendering loops, collision, and UI from scratch each time.",
  },
];

export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);

export const getProjectLink = (project) => `/projects/${project.slug}`;

export const getFeaturedProjects = (limit = 3) =>
  PROJECTS.filter((p) => p.featured).slice(0, limit);

export const getNextProject = (currentSlug) => {
  const i = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (i === -1) return PROJECTS[0];
  return PROJECTS[(i + 1) % PROJECTS.length];
};
