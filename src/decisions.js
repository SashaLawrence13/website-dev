// Preview-only switches for Vik's decisions page. In a normal build
// (no VITE_DECISIONS=1) this is always an empty object and every new
// piece shows. Nothing here reaches the production site.
function read() {
  if (import.meta.env.VITE_DECISIONS !== "1") return {};
  try {
    return JSON.parse(window.localStorage.getItem("msDecisions") || "{}");
  } catch {
    return {};
  }
}
export const flags = read();
