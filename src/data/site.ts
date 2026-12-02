/**
 * Password lock on/off. The site is OPEN by default. To lock it, set the environment variable
 * NEXT_PUBLIC_SITE_LOCK to "on" (Vercel: Settings -> Environment Variables) and redeploy; remove it
 * (or set it to anything else) and redeploy to open the site again.
 */
export const lockEnabled = process.env.NEXT_PUBLIC_SITE_LOCK === "on";

export const site = {
  name: "You Rim Nam",
  nickname: "Grace",
  title: "Multi-disciplinary creative",
  description:
    "Multi-disciplinary creative: UX and product design, branding, visual experiences, illustration and creative direction.",

  /** Fixed bar at the bottom of the home page. */
  footerLeft: "All things creative",
  footerRight: "Seoul / Ann Arbor",

  email: "gracenam@umich.edu",
  links: {
    linkedin: "https://www.linkedin.com/in/gracenam4",
  },
} as const;
