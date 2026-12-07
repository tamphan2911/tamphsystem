// Set CAM_REPORTS_ENABLED=true to restore the Reports tab and AI reviews.
export function camReportsEnabled() {
  return process.env.CAM_REPORTS_ENABLED === "true";
}
