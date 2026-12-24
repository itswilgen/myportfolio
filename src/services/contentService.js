import { PROJECT_RECORDS } from "../data/projects";

const legacyImages = Object.fromEntries(PROJECT_RECORDS.map((project) => [project.id, project.image]));

export const profileFromRow = (row = {}) => ({
  id: row.id,
  name: row.name,
  professionalTitle: row.professional_title,
  heroIntro: row.hero_intro,
  biography: row.biography,
  currentFocus: row.current_focus,
  location: row.location,
  education: row.education,
  availability: row.availability,
  profileImagePath: row.profile_image_path,
  resumePath: row.resume_path,
  resumeUrl: row.resume_url,
  email: row.email,
  socialLinks: row.social_links || {},
  heroStats: row.hero_stats || [],
  updatedAt: row.updated_at,
});

export const projectFromRow = (row = {}) => ({
  id: row.slug || row.id,
  databaseId: row.id,
  slug: row.slug,
  title: row.title,
  subtitle: row.subtitle,
  description: row.short_description,
  longDescription: row.full_description,
  problem: row.problem,
  purpose: row.purpose,
  imagePath: row.cover_image_path,
  image: row.cover_image_url || legacyImages[row.slug] || null,
  imageAlt: row.cover_image_alt,
  tags: row.technologies || [],
  category: row.category,
  status: row.status,
  features: row.features || [],
  stack: {
    frontend: row.frontend_stack || [],
    backend: row.backend_stack || [],
    database: row.database_stack || [],
  },
  github: row.github_url,
  demo: row.demo_url,
  featured: Boolean(row.featured),
  published: Boolean(row.published),
  displayOrder: row.display_order ?? 0,
  screenshots: row.screenshots || [],
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  color: "#0891b2",
});

export const certificateFromRow = (row = {}) => ({
  id: row.id,
  databaseId: row.id,
  slug: row.slug,
  title: row.title,
  issuer: row.issuer,
  category: row.category,
  description: row.description || "",
  issueDate: row.issue_date,
  expirationDate: row.expiration_date || "",
  doesNotExpire: Boolean(row.does_not_expire),
  credentialId: row.credential_id || "",
  verificationUrl: row.verification_url || "",
  skills: row.skills || [],
  imageUrl: row.image_url || "",
  imagePath: row.image_path || "",
  pdfUrl: row.pdf_url || "",
  pdfPath: row.pdf_path || "",
  imageAlt: row.image_alt || "",
  allowDownload: Boolean(row.allow_download),
  featured: Boolean(row.is_featured),
  published: Boolean(row.is_published),
  displayOrder: row.display_order ?? 0,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const toPublicProject = (project, index) => ({
  ...project,
  slug: project.id,
  databaseId: project.id,
  category: project.tags[0] || "Web application",
  problem: "",
  purpose: "",
  featured: true,
  published: true,
  displayOrder: index,
  screenshots: [],
});

// Public pages read their content from the code, so they work without the database.
export const PUBLIC_PROJECTS = PROJECT_RECORDS.filter((project) => project.published !== false).map(toPublicProject);

export const getPublicProject = (slug) => PUBLIC_PROJECTS.find((project) => project.slug === slug) || null;
