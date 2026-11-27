export const UMAMI_DOMAIN = process.env.UMAMI_DOMAIN || "";
export const UMAMI_SRC = UMAMI_DOMAIN;
export const UMAMI_ORIGIN = UMAMI_DOMAIN
  ? (() => {
    try {
      return new URL(UMAMI_DOMAIN).origin;
    } catch {
      return "";
    }
  })()
  : "";
