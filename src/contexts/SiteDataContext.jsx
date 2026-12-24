import { createContext, useContext } from "react";
import { DEFAULT_PROFILE } from "../data/profile";
import { PUBLIC_PROJECTS } from "../services/contentService";

// Edits made in the admin are saved to the database only. They do not change the public site.
const SITE_DATA = {
  profile: DEFAULT_PROFILE,
  projects: PUBLIC_PROJECTS,
  certificates: [],
  paymentProofs: [],
  settings: {},
  loading: false,
  refresh: async () => {},
};

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  return <SiteDataContext.Provider value={SITE_DATA}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const value = useContext(SiteDataContext);
  if (!value) throw new Error("useSiteData must be used inside SiteDataProvider");
  return value;
}
