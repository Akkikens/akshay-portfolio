import { apps, projects } from "./content";

/**
 * Frame numbers in the order frames appear on the home page (SPEC §11.1):
 * the hero portrait, the filmstrip, the featured captures, the app screens.
 * Derived from the content arrays so they never drift.
 */
export const featuredProjects = projects.filter((p) => p.featured && p.image);
export const screenedApps = apps.filter((a) => a.status !== "concept" && a.screen);

export const FRAME_START = {
  hero: 1,
  filmstrip: 2,
  projects: 2 + featuredProjects.length + screenedApps.length,
  apps: 2 + 2 * featuredProjects.length + screenedApps.length,
};
