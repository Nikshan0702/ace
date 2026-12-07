export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Sends a standard Meta Pixel event if the pixel is configured and loaded.
export function trackMetaEvent(name, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  window.fbq('track', name, params);
}
