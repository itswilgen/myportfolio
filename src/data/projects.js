import aquaFillPreview from "../components/images/AquaFill.webp";
import ayosPreview from "../components/images/Ayos.webp";
import clsPreview from "../components/images/Cls.webp";
import daleiPreview from "../components/images/Dalei.webp";
import petronPreview from "../components/images/Petron.webp";
import saninaPreview from "../components/images/Sanina.webp";
import tanawPreview from "../components/images/Tanaw.webp";
import whisperPreview from "../components/images/Whisper.webp";

export const PROJECT_RECORDS = [
  {
    id: "ayos",
    title: "AYOS",
    subtitle: "Local Services Marketplace",
    description:
      "A marketplace for finding trusted local help in the Philippines. Customers find an approved provider, send a request, and follow the job until it is done.",
    longDescription:
      "AYOS connects people with skilled workers near them, for jobs like aircon cleaning, plumbing, wiring and phone repair. Every provider is reviewed before they can accept work. Providers see only a broad area until they accept a request, and only the customer can confirm that a job is complete. The React app uses a Laravel API and a PostgreSQL database. It runs on my own server with Docker, with two copies of the API so an update does not take the site offline.",
    tags: ["React", "TypeScript", "Laravel", "PostgreSQL", "Redis", "Docker"],
    image: ayosPreview,
    imageAlt: "AYOS homepage with the headline The right help, right around you",
    color: "#2563eb",
    status: "Live",
    github: "https://github.com/itswilgen/AYOS",
    demo: "https://ayosofficial.com",
    features: [
      "Provider applications reviewed by an admin",
      "Search by service and city",
      "Job tracking from request to completion",
      "Live chat between customer and provider",
      "Reviews from customers with completed jobs",
      "Email verification and two-step sign-in",
    ],
    stack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP"],
      backend: ["Laravel 13", "Sanctum", "Fortify", "Reverb"],
      database: ["PostgreSQL", "Redis"],
      hosting: ["Docker", "Caddy", "Hostinger VPS"],
    },
  },
  {
    id: "dalei-reservation",
    title: "Da'Lei Pickleball Courts",
    subtitle: "Court Reservation System",
    description:
      "A booking system for four pickleball courts in San Jose, Negros Oriental. Players see open hours, book a court, and pay with cash or GCash.",
    longDescription:
      "Da'Lei is a reservation and operations system for a pickleball venue. Players check the live schedule, book by the hour, upload a GCash receipt, and manage their bookings. Staff and admins get their own tools. The hardest part was stopping double bookings, so there are three layers: a ten-minute hold in Redis, a lock per court, and a PostgreSQL rule that refuses overlapping bookings even if the app makes a mistake.",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    image: daleiPreview,
    imageAlt: "Da'Lei homepage with the headline Four courts, one sea breeze",
    color: "#facc15",
    status: "Completed",
    github: "", // The code is in a private repository.
    demo: "", // Add https://daleipickleballcourts.com when its server answers again.
    features: [
      "Live court schedule",
      "Three layers of double-booking protection",
      "Day and night prices",
      "Cash and GCash with receipt upload",
      "Reschedule and cancel",
      "Separate tools for staff and admins",
    ],
    stack: {
      frontend: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query"],
      backend: ["Node.js", "Express 5", "Prisma", "JWT cookie sessions"],
      database: ["PostgreSQL", "Redis"],
      hosting: ["Docker", "Nginx", "Hostinger VPS"],
    },
  },
  {
    id: "cls-website",
    title: "CLS Website",
    subtitle: "Lights and Sound Rental",
    description:
      "A website for Cotejar Lights and Sounds in Bindoy, Negros Oriental. As you scroll, a dark 3D stage comes alive with sound and lights.",
    longDescription:
      "Cotejar Lights and Sounds (CLS) rents lights and sound for events. The site opens on an empty stage, and scrolling brings in the speakers, the lights and the crowd. After the show, visitors can compare 21 packages with real prices and build their own show. People who turn off motion on their device get a calmer version.",
    tags: ["React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    image: clsPreview,
    imageAlt: "CLS website with a 3D stage, colored lights and the words Then it's showtime",
    color: "#dc2626",
    status: "Live",
    github: "https://github.com/itswilgen/CLS-Website",
    demo: "https://cls-website-4nt.pages.dev",
    features: [
      "3D stage that follows the scroll",
      "21 packages with prices and stage drawings",
      "Build your show package picker",
      "Common questions and contact buttons",
      "Event photo gallery",
      "Calmer version for reduced motion",
    ],
    stack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS v4"],
      motion: ["Three.js", "React Three Fiber", "GSAP ScrollTrigger", "Lenis"],
      hosting: ["Cloudflare Pages"],
    },
  },
  {
    id: "sanina",
    title: "SANINA",
    subtitle: "Online Clothing Shop",
    description:
      "A unisex clothing shop with its own admin. The website and the store will share one stock count, so an item is never sold twice.",
    longDescription:
      "SANINA is a practice project that I am still building. Shoppers can browse by size and color, save items in a bag, and make an account with their addresses. Staff sign in with their own role: admin, manager or cashier. Next are online payments in test mode and a point-of-sale screen for the store.",
    tags: ["React", "TypeScript", "Laravel", "PostgreSQL", "Three.js", "Docker"],
    image: saninaPreview,
    imageAlt: "SANINA homepage with clothes on a rail and the headline Wear less. Mean more.",
    color: "#7f1d1d",
    status: "In Development",
    github: "", // Not on GitHub yet.
    demo: "", // Not online yet.
    features: [
      "Shop filters for category, size and color",
      "One stock count for every size and color",
      "Shopping bag for guests and members",
      "Customer accounts with saved addresses",
      "Admin, manager and cashier roles",
      "Product and stock management",
    ],
    stack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "GSAP"],
      backend: ["Laravel 13", "Sanctum"],
      database: ["PostgreSQL 17"],
      tools: ["Docker"],
    },
  },
  {
    id: "tanaw-coffee",
    title: "Tanaw Coffee",
    subtitle: "Café Landing Page",
    description:
      "A landing page for a sample specialty café that serves Philippine coffee. It has a full menu, the coffee story, and a live open or closed sign.",
    longDescription:
      "Tanaw Coffee is a design project for a sample café in Baguio, so the address and contact details are not real. All the text, prices and hours come from simple data files, so an owner could change the menu without touching the design. The page is built ahead of time into plain files, with no server or database, to keep it fast.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "Vite"],
    image: tanawPreview,
    imageAlt: "Tanaw Coffee homepage with the headline Highland coffee, poured by hand",
    color: "#b45309",
    status: "Completed",
    github: "https://github.com/itswilgen/TANAW",
    demo: "https://tanaw-eta.vercel.app",
    features: [
      "Menu with categories and prices",
      "Open or closed sign in Philippine time",
      "Coffee process and photo gallery",
      "Text and prices kept in simple data files",
      "Search and sharing details made at build time",
    ],
    stack: {
      frontend: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Motion"],
      hosting: ["Vercel"],
    },
  },
  {
    id: "aquafill",
    title: "AquaFill",
    subtitle: "Water Refilling Station System",
    description:
      "Full-stack management system for water refilling businesses. Features a customer portal, billing management, order tracking, Firebase Google Auth, real-time dashboards with Recharts, and a responsive mobile layout.",
    longDescription:
      "AquaFill is a complete business management solution for water refilling stations. The system includes an admin dashboard for managing orders, tracking deliveries, generating bills, and viewing analytics. The customer portal allows users to place orders, view order history, track bills, and manage their profile. Authentication is handled via Firebase Google OAuth, with JWT tokens securing all API endpoints on the Node.js/Express backend.",
    tags: ["React", "Vite", "Node.js", "Express", "MariaDB", "Firebase"],
    image: aquaFillPreview,
    imageAlt: "AquaFill landing page preview",
    color: "#0ea5e9",
    status: "Completed",
    github: "https://github.com/itswilgen/AquaFill",
    demo: "https://aqua-fill-zeta.vercel.app/",
    features: [
      "Customer portal with order tracking",
      "Admin dashboard with analytics",
      "Firebase Google OAuth",
      "JWT-secured REST API",
      "Billing and invoice generation",
      "Responsive mobile layout",
    ],
    stack: {
      frontend: ["React 18", "Vite", "React Router", "Axios", "Recharts", "Firebase Auth"],
      backend: ["Node.js", "Express", "OOP Architecture", "JWT"],
      database: ["MariaDB", "phpMyAdmin", "XAMPP"],
    },
  },
  {
    id: "petron-inventory",
    title: "Petron Inventory",
    subtitle: "Gasoline Inventory & Sales System",
    description:
      "A thesis-level web-based gasoline inventory and sales management system inspired by real Petron station operations, developed using PHP MVC, JavaScript, Tailwind CSS, and MySQL with POS, inventory, delivery, and reporting functionalities.",
    longDescription:
      "Petron Inventory is a web-based inventory and sales management system designed for gasoline stations, specifically inspired by real-world Petron operations in the Philippines. The system streamlines fuel inventory tracking, POS transactions, delivery monitoring, and sales reporting through a modern and efficient management platform. It includes real-time fuel stock tracking, automatic low stock detection, secure authentication and session handling, organized MVC project architecture, an optimized database structure for scalability, and printable reports with a receipt-ready workflow. This project demonstrates my skills in backend system development, database management, MVC architecture, business logic implementation, and modern frontend design. The system was developed as a thesis-level full-stack project focused on solving real operational challenges in fuel station management.",
    tags: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
    image: petronPreview,
    imageAlt: "Petron Inventory dashboard preview",
    color: "#ef4444",
    status: "Completed",
    github: "https://github.com/itswilgen/petron-system",
    demo: "", // https://petron-inventory.free.nf no longer exists.
    features: [
      "Fuel inventory monitoring",
      "POS transaction system",
      "Fuel delivery management",
      "Daily and monthly sales reports",
      "Low stock warning alerts",
      "Tank capacity validation",
      "Role-based authentication",
      "Dashboard analytics and KPI monitoring",
      "Printable reports and receipt-ready workflow",
    ],
    stack: {
      frontend: ["HTML", "JavaScript", "Tailwind CSS"],
      backend: ["PHP", "OOP", "MVC Architecture", "XAMPP"],
      database: ["MySQL"],
    },
  },
  {
    id: "whisper",
    published: false, // Hidden until its demo and code links are fixed.
    title: "Whisper",
    subtitle: "Anonymous Confession Platform",
    description:
      "Whisper is a modern anonymous confession platform developed using Laravel, JavaScript, and SQLite, featuring responsive UI/UX, secure backend architecture, and real-time community interaction.",
    longDescription:
      "Whisper is a modern anonymous confession platform built for the NORSU community, allowing users to freely share thoughts, experiences, and stories in a safe and engaging environment. The platform focuses on clean UI/UX design, smooth user interaction, anonymity, and responsive performance across devices. Whisper showcases my full-stack development skills using Laravel and JavaScript, including backend logic, database management, MVC architecture, and responsive frontend design. The project demonstrates my ability to create modern, scalable, and user-centered web applications.",
    tags: ["Laravel", "JavaScript", "SQLite"],
    image: whisperPreview,
    imageAlt: "Whisper confession wall preview",
    color: "#22c55e",
    status: "In Development",
    github: "https://github.com/pinoywebs123/forum",
    demo: "https://norsuconfession.com/",
    features: [
      "Anonymous posting system",
      "Modern and responsive user interface",
      "Community confession feed",
      "Content moderation system",
      "Secure backend authentication and handling",
      "Lightweight SQLite database integration",
    ],
    stack: {
      frontend: ["JavaScript", "HTML", "CSS"],
      backend: ["Laravel Framework", "MVC Architecture"],
      database: ["SQLite"],
    },
  },
];
