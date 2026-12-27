// F-21.R1: the admin app runs on its own port, where every non-admin path leads back to /admin; links to the public
// pages (an artist, a work) therefore carry the public site's origin. Set NEXT_PUBLIC_SITE_URL at build time.
export const publicUrl = (path: string) => `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}${path}`;
